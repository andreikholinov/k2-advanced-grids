/*!
 * K2 Advanced Grids | SPDX-License-Identifier: MIT
 * MIT License
 * 
 * Copyright (c) 2026 Andrey Kholinov
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
-- K2 Advanced Grids | Purchase Order demo | Author: Andrey Kholinov, 2026
-- Version 0.1.0. Run in SSMS with permission to create a dedicated database.
USE master;
GO
IF DB_ID(N'K2AG_PurchaseOrders') IS NULL CREATE DATABASE [K2AG_PurchaseOrders];
GO
USE [K2AG_PurchaseOrders];
GO
IF OBJECT_ID(N'dbo.PurchaseOrders',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.PurchaseOrders (
  OrderID uniqueidentifier NOT NULL DEFAULT NEWID() PRIMARY KEY,
  OrderNumber nvarchar(30) NOT NULL UNIQUE,
  VendorName nvarchar(100) NOT NULL,
  Department nvarchar(80) NOT NULL,
  Category nvarchar(80) NOT NULL,
  Description nvarchar(max) NULL,
  OrderDate date NOT NULL,
  ExpectedDeliveryDate date NOT NULL,
  CreatedOn datetime2(0) NOT NULL,
  Quantity int NOT NULL CHECK (Quantity > 0),
  OrderAmount decimal(19,4) NOT NULL CHECK (OrderAmount >= 0),
  BudgetVariance decimal(19,4) NOT NULL,
  DeliveryProgress int NOT NULL CHECK (DeliveryProgress BETWEEN 0 AND 100),
  Currency nvarchar(3) NOT NULL,
  Status nvarchar(30) NOT NULL,
  IsApproved bit NOT NULL,
  IsUrgent bit NOT NULL,
  ContactTime time(0) NULL,
  DetailsURL nvarchar(300) NULL,
  DemoRowNumber int NULL
 );
 CREATE UNIQUE INDEX UX_PurchaseOrders_DemoRowNumber ON dbo.PurchaseOrders(DemoRowNumber) WHERE DemoRowNumber IS NOT NULL;
END;
GO
