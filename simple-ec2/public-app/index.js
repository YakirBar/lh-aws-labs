const express = require("express");
const { execFile } = require("child_process");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Private EC2 configuration
const PRIVATE_IP = "172.31.1.88";
const PRIVATE_USER = "ec2-user";
const SSH_KEY = "/home/ec2-user/app/key.pem";

const REMOTE_FILE = "/home/ec2-user/seed-data.json";
const LOCAL_FILE = "/home/ec2-user/app/seed-data.json";

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Seed Data</title>
      <style>
        body {
          font-family: Arial;
          margin: 40px;
          background: #f5f5f5;
        }

        h1 {
          color: #333;
        }

        pre {
          background: #222;
          color: #fff;
          padding: 20px;
          border-radius: 8px;
          overflow: auto;
        }

        button {
          padding: 10px 20px;
          cursor: pointer;
        }
      </style>
    </head>

    <body>

      <h1>🌱 Seed Data</h1>

      <button onclick="loadData()">
        Get Seed Data
      </button>

      <pre id="data">Click the button...</pre>

      <script>
        async function loadData() {
          const response = await fetch("/api/seed-data");

          const data = await response.json();

          document.getElementById("data").textContent =
            JSON.stringify(data, null, 2);
        }
      </script>

    </body>
    </html>
  `);
});

app.get("/api/seed-data", (req, res) => {

  console.log("📥 Getting seed data from private EC2...");

  execFile(
    "scp",
    [
      "-i",
      SSH_KEY,

      "-o",
      "StrictHostKeyChecking=no",

      `${PRIVATE_USER}@${PRIVATE_IP}:${REMOTE_FILE}`,

      LOCAL_FILE
    ],
    (error, stdout, stderr) => {

      if (error) {
        console.error("❌ SCP failed:");
        console.error(stderr);

        return res.status(500).json({
          success: false,
          error: "Failed to retrieve seed data"
        });
      }

      try {

        const seedData = JSON.parse(
          fs.readFileSync(LOCAL_FILE, "utf8")
        );

        console.log("✅ Seed data received");

        res.json(seedData);

      } catch (err) {

        console.error("❌ Invalid JSON:", err.message);

        res.status(500).json({
          success: false,
          error: "Invalid seed data"
        });
      }
    }
  );
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});