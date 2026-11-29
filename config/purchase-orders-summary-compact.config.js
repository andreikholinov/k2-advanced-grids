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
/*! K2 Advanced Grids | Author: Andrey Kholinov, 2026 */
window.K2AdvancedGridsConfig = {
    "language": "auto",
    "defaults": {
        "export": {
            "enabled": false
        },
        "cardView": {
            "enabled": false
        },
        "rowContextMenu": {
            "enabled": false
        },
        "rowGrouping": {
            "enabled": false
        },
        "cellMerging": {
            "enabled": false
        },
        "dataVisualization": {
            "enabled": false
        },
        "conditionalFormatting": {
            "enabled": false
        },
        "booleanFormatting": {
            "enabled": false
        },
        "preferences": {
            "enabled": false
        },
        "columnReordering": {
            "enabled": false
        },
        "columnPinning": {
            "enabled": false
        },
        "columnManagement": {
            "enabled": false
        },
        "columnResize": {
            "enabled": false
        },
        "horizontalScroll": {
            "enabled": false
        },
        "verticalScroll": {
            "enabled": false
        },
        "filtering": {
            "enabled": true
        },
        "activeFilters": {
            "enabled": true
        },
        "aggregation": {
            "enabled": true,
            "scope": "filtered",
            "position": "bottom",
            "layout": "compact",
            "alignment": "end",
            "showTitle": true,
            "showScope": true,
            "showLabels": true,
            "showSeparators": true,
            "items": [
                {
                    "operation": "count",
                    "label": "Total Orders"
                },
                {
                    "column": "Order Amount",
                    "operation": "sum",
                    "label": "Total Order Value",
                    "precision": 2
                },
                {
                    "column": "Order Amount",
                    "operation": "avg",
                    "label": "Average Order Value",
                    "precision": 2
                },
                {
                    "column": "Budget Variance",
                    "operation": "sum",
                    "label": "Total Budget Variance",
                    "precision": 2
                }
            ]
        },
        "pagination": {
            "enabled": true,
            "mode": "classic",
            "pageSize": 10,
            "pageSizeOptions": [
                10,
                25,
                50,
                100
            ],
            "allowPageSizeChange": true,
            "showRecordCount": true,
            "showPageCount": true,
            "showFirstLastButtons": true,
            "resetOnFilter": true,
            "preserveOnRefresh": true
        },
        "autoDetectTypes": true
    },
    "grids": [
        {
            // REQUIRED: Set this to your own ListView Area Item ID.
            "areaItemId": "REPLACE_WITH_YOUR_AREAITEMID",
            "enabled": true
        }
    ]
};
window.K2GridFiltersConfig = window.K2AdvancedGridsConfig;
