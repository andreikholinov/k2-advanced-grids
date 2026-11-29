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
-- Version 0.1.0. Re-running inserts missing demo rows only; never deletes records.
USE [K2AG_PurchaseOrders];
GO
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @TargetRows int = 250; -- Change to 500, 1000, 2500, 5000, 10000 for stress tests.
DECLARE @AsOf date = '2026-11-27'; -- Fixed reference date for reproducible statuses.
IF @TargetRows NOT BETWEEN 1 AND 10000 THROW 50001, 'Target must be between 1 and 10000.', 1;
BEGIN TRAN;
;WITH digits AS (SELECT n FROM (VALUES(0),(1),(2),(3),(4),(5),(6),(7),(8),(9)) d(n)),
nums AS (SELECT 1+a.n+10*b.n+100*c.n+1000*d.n AS n FROM digits a CROSS JOIN digits b CROSS JOIN digits c CROSS JOIN digits d),
seed AS (
 SELECT n, CASE n%8 WHEN 0 THEN N'Finance' WHEN 1 THEN N'Procurement' WHEN 2 THEN N'IT' WHEN 3 THEN N'Operations' WHEN 4 THEN N'HR' WHEN 5 THEN N'Facilities' WHEN 6 THEN N'الموارد البشرية' ELSE N'المالية' END AS Dept,
 CASE n%7 WHEN 0 THEN N'IT Equipment' WHEN 1 THEN N'Office Supplies' WHEN 2 THEN N'Professional Services' WHEN 3 THEN N'Facilities Maintenance' WHEN 4 THEN N'Software Licenses' WHEN 5 THEN N'Safety Equipment' ELSE N'Training' END AS Cat,
 CASE (n*13+n/7)%10 WHEN 0 THEN N'Gulf Technologies' WHEN 1 THEN N'Al Noor Trading' WHEN 2 THEN N'Global Industrial' WHEN 3 THEN N'Apex Services' WHEN 4 THEN N'Future Systems' WHEN 5 THEN N'Atlas Office Solutions' WHEN 6 THEN N'Cedar Consulting' WHEN 7 THEN N'شركة النور للتجارة' WHEN 8 THEN N'شركة الخليج للتقنية' ELSE N'Blue Horizon Supplies' END AS Vendor,
 CASE n%10 WHEN 0 THEN N'Draft' WHEN 1 THEN N'Pending Approval' WHEN 2 THEN N'Cancelled' WHEN 3 THEN N'Approved' WHEN 4 THEN N'Overdue' WHEN 5 THEN N'Partially Delivered' WHEN 6 THEN N'Delivered' WHEN 7 THEN N'Delivered' WHEN 8 THEN N'Approved' ELSE N'Overdue' END AS St,
 DATEADD(day,-(15+n*17%180),@AsOf) AS OD,
 CAST(250+(n*7919%240000)+n%97/10000.0 AS decimal(19,4)) AS Amount
 FROM nums WHERE n<=@TargetRows
)
INSERT dbo.PurchaseOrders(OrderNumber,VendorName,Department,Category,Description,OrderDate,ExpectedDeliveryDate,CreatedOn,Quantity,OrderAmount,BudgetVariance,DeliveryProgress,Currency,Status,IsApproved,IsUrgent,ContactTime,DetailsURL,DemoRowNumber)
SELECT CONCAT(N'PO-2026-',RIGHT('00000'+CONVERT(varchar(5),n),5)),Vendor,Dept,Cat,
 CASE WHEN n%19=0 THEN NULL ELSE CONCAT(Cat,N' for ',Dept,N'; request ',n,N'. Confirm delivery with procurement coordinator.') END,
 OD, CASE WHEN St IN (N'Overdue',N'Delivered') THEN DATEADD(day,-(1+n%12),@AsOf) ELSE DATEADD(day,1+n%45,@AsOf) END,
 DATEADD(minute,480+n*37%540,CAST(OD AS datetime2(0))),1+n*11%120,Amount,
 CAST((n*3571%40001-20000)/10.0 AS decimal(19,4)),
 CASE WHEN St=N'Delivered' THEN 100 WHEN St IN (N'Partially Delivered',N'Overdue') THEN 10+n*7%85 ELSE 0 END,
 N'SAR',St,CAST(CASE WHEN St IN (N'Approved',N'Overdue',N'Partially Delivered',N'Delivered') THEN 1 ELSE 0 END AS bit),CAST(CASE WHEN n%7=0 OR St=N'Overdue' THEN 1 ELSE 0 END AS bit),
 CASE WHEN n%13=0 THEN NULL ELSE CAST(DATEADD(minute,480+n*23%540,CAST('2000-01-01' AS datetime2)) AS time(0)) END,NULL,n
FROM seed s WHERE NOT EXISTS (SELECT 1 FROM dbo.PurchaseOrders p WHERE p.DemoRowNumber=s.n);
COMMIT;
SELECT COUNT(*) AS DemoRecords, SUM(OrderAmount) AS TotalAmount FROM dbo.PurchaseOrders WHERE DemoRowNumber IS NOT NULL;
GO
