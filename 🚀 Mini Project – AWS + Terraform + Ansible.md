# 🚀 Mini Project – AWS + Terraform + Ansible

## 🎯 Project Overview

In this project you will build a complete AWS infrastructure using **Terraform** and automate server configuration and application deployment using **Ansible**.

The project will include:

* ☁️ AWS Infrastructure
* 🌐 VPC & Networking
* 🔐 Security Groups
* 🖥️ EC2 Instances
* 🗄️ Amazon EFS
* 🐳 Docker
* ⚙️ Ansible Automation
* 🗂️ Git

The project is divided into **4 main parts**.

---

# 📦 Part 1 – AWS Network Infrastructure with Terraform (25 Points)

## 🎯 Objective

Create the entire AWS networking infrastructure using **Terraform**.

Terraform must be responsible for creating and configuring all AWS infrastructure components.

---

## 🌐 VPC

Create a dedicated VPC.

The VPC must contain **2 subnets**:

* 1 Public Subnet
* 1 Private Subnet

The subnets should be distributed across at least **1 Availability Zone**.

---

## 🌍 Internet Gateway

Create and attach an:

```text
Internet Gateway (IGW)
```

The Internet Gateway must provide internet connectivity to resources located in the public subnet.

---

## 🔄 NAT Gateway

Create a:

```text
NAT Gateway
```

The NAT Gateway must allow resources located in the private subnet to access the internet.

For example:

* Install packages
* Pull Docker images
* Download dependencies

Private EC2 instances must not be directly accessible from the public internet.

---

## 🛣️ Route Tables

Configure the required route tables.

### Public Subnet

```text
Public Subnet
      ↓
Internet Gateway
      ↓
Internet
```

### Private Subnet

```text
Private Subnet
      ↓
NAT Gateway
      ↓
Internet Gateway
      ↓
Internet
```

---

## ⚠️ Terraform Requirement

All AWS infrastructure must be created using Terraform.

Do not manually create AWS resources through the AWS Console.

Terraform must manage:

* VPC
* Subnets
* Route Tables
* Internet Gateway
* NAT Gateway

---

# 🔐 Part 2 – Security Groups & AWS Components (25 Points)

## 🎯 Objective

Create the required AWS components using Terraform and secure communication between them.

---

## 🖥️ EC2 Instances

Terraform must create all required EC2 instances.

### Frontend Servers

Create:

```text
1 Frontend EC2 Instance
```

The frontend server must be located in the **public subnet**.

---

### Backend Servers

Create 2 backend EC2 instances in the **private subnet**.

The backend instances must:

* Not have public IP addresses

---

### Ansible Master

Create:

```text
1 Ansible Master EC2 Instance
```

The Ansible Master must be located in a public subnet.

The Ansible Master will manage the application servers using Ansible.

---

## 🔒 Security Groups

Create dedicated Security Groups using Terraform.

At minimum, create Security Groups for:

* EFS
* Frontend
* Backend
* Ansible Master

Follow the principle of least privilege.

Example:

```text
Internet
   ↓
Frontend : 80/443
   ↓
Backend : Application Port
   ↓
EFS : NFS 2049
```

The backend should only accept application traffic from the APP Security Group.

The Ansible Master should only allow required management access.

---

# 🗄️ Part 3 – EFS & Application Deployment (25 Points)

## 🎯 Objective

Create persistent shared storage and deploy the application using Docker.

---

## 🗄️ Amazon EFS

Create an:

```text
Amazon EFS
```

using Terraform.

The EFS filesystem must be accessible from the backend EC2 instances.

Create the required EFS Mount Targets in the private subnet.

The backend servers must mount the EFS filesystem.

---

## 🐳 Backend Application

Deploy the backend application as a Docker container.

The backend application must:

* Run on private EC2 instances
* Be accessible through the APP
* Run using Docker
* Mount the EFS filesystem where required

---

## 🌐 Frontend Application

Deploy the frontend application on the public EC2 instances.

The frontend application must:

* Run as a Docker container
* Be accessible from the internet
* Communicate with the backend through the Frontend

---

# ⚙️ Part 4 – Ansible Automation (25 Points)

## 🎯 Objective

Use Ansible to automate the configuration and deployment of the EC2 servers created by Terraform.

Terraform is responsible for **infrastructure**.

Ansible is responsible for **configuration and application deployment**.

---

## 📦 Required Installations

Ansible must install the following on the required EC2 instances:

* Docker
* Git

---

## 🚀 Application Deployment

Ansible must be responsible for:

1. Connecting to the EC2 instances
2. Installing Docker
3. Installing Git
4. Pulling the application source code
6. Pulling the required Docker image
7. Stopping the previous application container
8. Running the new Docker container

---

## 🐳 Docker Deployment

Ansible should manage the Docker container lifecycle.

Expected flow:

```text
Ansible Master
      ↓
Install Docker
      ↓
Install Git
      ↓
Authenticate with ECR
      ↓
Pull Docker Image
      ↓
Stop Old Container
      ↓
Run New Container
```

---

## 📁 Ansible Requirements

Create:

* Inventory file
* Installation Playbook
* Deployment Playbook
* Variables

Use Ansible variables to avoid duplicated tasks.

---

# 🏗️ Terraform Requirements

## 🎯 Objective

Terraform must manage the complete AWS infrastructure lifecycle.

---

## Terraform Must Create

At minimum:

```text
VPC
├── Public Subnet
├── Private Subnet

Internet Gateway
NAT Gateway
Route Tables
Security Groups

EC2
├── Ansible Master
├── Backend 1
├── Backend 2
└── Frontend Instance

EFS
EFS Mount Targets

```

---

# 🗂️ Git Requirements

Create a Git repository and manage the entire project code inside it.

The repository should contain:

* Terraform Code
* Ansible Playbooks
* Ansible Inventory
* Dockerfiles
* Application Source Code
* Infrastructure Configuration
* README.md

Use meaningful commit messages and maintain a clean repository structure.

---

# 📁 Recommended Folder Structure

```text
final-project/
│
├── terraform/
│   └── main.tf
│
├── ansible/
│   ├── inventory.ini
│   │
│   ├── playbooks/
│   │   ├── install.yml
│   │   └── deploy.yml
│   │
│   ├── group_vars/
│   │   ├── all.yml
│   │   ├── frontend.yml
│   │   └── backend.yml
│   │
│   └── handlers/
│
├── frontend/
│   ├── Dockerfile
│   └── src/
│
├── backend/
│   ├── Dockerfile
│   └── src/
│
├── .gitignore
│
└── README.md
```

---

# 🧮 Grading Breakdown

| Section                                            | Points  |
| -------------------------------------------------- | ------- |
| Part 1 – AWS Network Infrastructure with Terraform | 25      |
| Part 2 – Security Groups & AWS Components          | 25      |
| Part 3 – EFS & Application Deployment              | 25      |
| Part 4 – Ansible Automation                        | 25      |
| **Total**                                          | **100** |