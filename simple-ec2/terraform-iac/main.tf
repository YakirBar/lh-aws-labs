terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "eu-central-1"
}

# VPC
resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"

  tags = {
    Name = "vpc-lh-dev-centraleu"
  }
}

# Subnet
resource "aws_subnet" "main" {
  vpc_id     = aws_vpc.main.id
  cidr_block = "10.0.1.0/24"
  availability_zone = "eu-central-1a"

  tags = {
    Name = "snet-lh-dev-centraleu-1a"
  }

  depends_on = [aws_vpc.main]
}

# Internet Gateway
resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id

  tags = {
    Name = "igw-lh-dev-centraleu"
  }

  depends_on = [aws_vpc.main]
}

# Route Table
resource "aws_default_route_table" "default" {
  default_route_table_id = aws_vpc.main.default_route_table_id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.main.id
  }

  tags = {
    Name = "rt-lh-dev-centraleu"
  }

  depends_on = [aws_vpc.main, aws_internet_gateway.main]
}

# Public Security Group
# Hands on

# Private Security Group
# Hands on

# Private EC2 Instance
# Hands on

# Deploy seed-data.json
# Hands on

# Public EC2 Instance
# Hands on

# Deploy index.js
# Hands on