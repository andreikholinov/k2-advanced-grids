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
-- Version 0.1.0. One stable result set per procedure for K2 SmartObjects.
USE [K2AG_PurchaseOrders];
GO
CREATE OR ALTER PROCEDURE dbo.PurchaseOrders_List @MaxRows int = 250
AS
BEGIN
 SET NOCOUNT ON;
 IF @MaxRows IS NULL OR @MaxRows < 1 OR @MaxRows > 10000 SET @MaxRows=250;
 SELECT TOP (@MaxRows) OrderID,OrderNumber,VendorName,Department,Category,Description,OrderDate,ExpectedDeliveryDate,CreatedOn,Quantity,OrderAmount,BudgetVariance,DeliveryProgress,Currency,Status,IsApproved,IsUrgent,ContactTime,DetailsURL
 FROM dbo.PurchaseOrders WHERE DemoRowNumber IS NOT NULL ORDER BY DemoRowNumber;
END;
GO
CREATE OR ALTER PROCEDURE dbo.PurchaseOrders_Get @OrderID uniqueidentifier
AS
BEGIN
 SET NOCOUNT ON;
 SELECT OrderID,OrderNumber,VendorName,Department,Category,Description,OrderDate,ExpectedDeliveryDate,CreatedOn,Quantity,OrderAmount,BudgetVariance,DeliveryProgress,Currency,Status,IsApproved,IsUrgent,ContactTime,DetailsURL FROM dbo.PurchaseOrders WHERE OrderID=@OrderID;
END;
GO
EXEC dbo.PurchaseOrders_List @MaxRows=250;
GO
