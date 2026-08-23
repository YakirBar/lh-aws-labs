const express = require("express");
const { execFile } = require("child_process");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Private EC2 API
const PRIVATE_API = "http://10.0.0.137:3000/api/products";

// Local file on public EC2
const LOCAL_FILE = "/home/ec2-user/app/products.json";

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Products</title>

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

      <h1>🛒 Products</h1>

      <button onclick="loadProducts()">
        Get Products
      </button>

      <pre id="data">Click the button...</pre>

      <script>

        async function loadProducts() {

          try {

            const response = await fetch("/api/products");

            const data = await response.json();

            document.getElementById("data").textContent =
              JSON.stringify(data, null, 2);

          } catch (error) {

            document.getElementById("data").textContent =
              "❌ Error: " + error.message;

          }

        }

      </script>

    </body>
    </html>
  `);
});


app.get("/api/products", (req, res) => {

  console.log("📥 Getting products from private EC2...");
  console.log(`🌐 URL: ${PRIVATE_API}`);

  execFile(
    "curl",
    [
      "-s",
      "-f",
      PRIVATE_API
    ],
    (error, stdout, stderr) => {

      if (error) {

        console.error("❌ CURL failed:");
        console.error(stderr);

        return res.status(500).json({
          success: false,
          error: "Failed to retrieve products"
        });

      }

      try {

        // Validate that the response is valid JSON
        const products = JSON.parse(stdout);

        // Save the data locally
        fs.writeFileSync(
          LOCAL_FILE,
          JSON.stringify(products, null, 2)
        );

        console.log("✅ Products received");
        console.log(`💾 Saved to: ${LOCAL_FILE}`);

        // Return products to browser
        res.json(products);

      } catch (err) {

        console.error("❌ Invalid JSON:", err.message);

        return res.status(500).json({
          success: false,
          error: "Private API returned invalid JSON"
        });

      }

    }
  );

});


app.listen(PORT, "0.0.0.0", () => {

  console.log(
    `🚀 Server running on port ${PORT}`
  );

});