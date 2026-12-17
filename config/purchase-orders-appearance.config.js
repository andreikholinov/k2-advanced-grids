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
// Learn more about K2 Advanced Grids: https://k2advancedgrid.pages.dev/
window.K2AdvancedGridsConfig = {
    "language": "auto",
    "defaults": {
        "appearance": {
            "enabled": true,
            "preset": "modern"
        },
        "quickSearch": {
            "enabled": true,
            "showLabel": false,
            "label": "auto",
            "placeholder": "auto",
            "width": 240,
            "alignment": "end",
            "scope": "all",
            "matchMode": "contains",
            "caseSensitive": false,
            "highlight": true,
            "backgroundColor": "#FEF08A",
            "textColor": "auto"
        },
        "export": {
            "enabled": true,
            "showToolbarButton": true,
            "allowUserOptions": true,
            "defaultFormat": "xlsx",
            "defaultScope": "filtered",
            "defaultColumns": "visible",
            "preserveColumnOrder": true,
            "fileName": "PurchaseOrders",
            "appendTimestamp": true,
            "includeSummary": true,
            "includeGrouping": false,
            "includeFormatting": true,
            "csv": {
                "delimiter": ",",
                "includeBOM": true
            },
            "excel": {
                "sheetName": "Data",
                "freezeHeader": true,
                "freezePinned": true,
                "autoFitColumns": true,
                "autoFilter": true,
                "nativeConditionalFormatting": true
            }
        },
        "cardView": {
            "enabled": true,
            "defaultMode": "table",
            "allowUserSwitch": true,
            "showToolbarButton": true,
            "layout": {
                "columns": "auto",
                "minCardWidth": 280,
                "maxCardWidth": 450,
                "gap": 12,
                "density": "comfortable"
            },
            "mapping": {
                "title": "Vendor Name",
                "subtitle": "Order Number",
                "body": "Description",
                "footer": "Expected Delivery Date",
                "linkText": "View Details",
                "linkButton": "ViewDetails_ToolBarButton",
                "linkUrlColumn": null
            },
            "fields": [
                {
                    "column": "Department",
                    "label": "Department"
                },
                {
                    "column": "Order Amount",
                    "label": "Order Amount",
                    "format": "number",
                    "precision": 2
                },
                {
                    "column": "Status",
                    "label": "Status",
                    "format": "badge"
                },
                {
                    "column": "Is Approved",
                    "label": "Approved",
                    "format": "badge"
                },
                {
                    "column": "Is Urgent",
                    "label": "Urgent",
                    "format": "badge"
                },
                {
                    "column": "Delivery Progress",
                    "label": "Delivery Progress"
                }
            ],
            "preserveInPreferences": true,
            "hideTableHeader": true
        },
        "rowContextMenu": {
            "enabled": false,
            "selectRowOnRightClick": true,
            "selectionDelay": 150,
            "showIcons": true,
            "hideSourceButton": false,
            "items": [
                {
                    "button": "ViewDetails_ToolBarButton",
                    "text": "View Details",
                    "icon": "eye"
                },
                {
                    "button": "EditOrder_ToolBarButton",
                    "text": "Edit Order",
                    "icon": "edit",
                    "enabledWhen": {
                        "column": "Status",
                        "operator": "eq",
                        "value": "Draft"
                    }
                },
                {
                    "separator": true
                },
                {
                    "button": "ViewHistory_ToolBarButton",
                    "text": "View History",
                    "icon": "history"
                },
                {
                    "button": "ViewAttachments_ToolBarButton",
                    "text": "View Attachments",
                    "icon": "paperclip"
                },
                {
                    "separator": true
                },
                {
                    "button": "CancelOrder_ToolBarButton",
                    "text": "Cancel Order",
                    "icon": "trash",
                    "color": "#DC2626",
                    "visibleWhen": {
                        "column": "Status",
                        "operator": "notin",
                        "value": [
                            "Cancelled",
                            "Delivered"
                        ]
                    }
                }
            ]
        },
        "rowGrouping": {
            "enabled": true,
            "columns": [],
            "allowUserGrouping": true,
            "collapsedByDefault": false,
            "showGroupingBar": true,
            "showRecordCount": true,
            "showExpandCollapseAll": true,
            "aggregates": [
                {
                    "column": "Order Amount",
                    "operation": "sum",
                    "label": "Total order value",
                    "precision": 2
                },
                {
                    "column": "Budget Variance",
                    "operation": "sum",
                    "label": "Budget variance",
                    "precision": 2
                }
            ]
        },
        "cellMerging": {
            "enabled": false
        },
        "dataVisualization": {
            "enabled": true,
            "scope": "loaded",
            "columns": {
                "Delivery Progress": {
                    "mode": "bar",
                    "min": 0,
                    "max": 100,
                    "positiveColor": "#26845B",
                    "opacity": 0.3,
                    "showZeroAxis": false
                },
                "Order Amount": {
                    "mode": "bar",
                    "scope": "loaded",
                    "positiveColor": "#8439A6",
                    "opacity": 0.25,
                    "showZeroAxis": false
                },
                "Budget Variance": {
                    "mode": "scale",
                    "scope": "loaded",
                    "min": -2000,
                    "max": 2000,
                    "minColor": "#DC2626",
                    "midColor": "#FACC15",
                    "maxColor": "#26845B",
                    "opacity": 0.4
                }
            }
        },
        "conditionalFormatting": {
            "enabled": true,
            "rules": [
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Draft",
                    "style": {
                        "badge": true,
                        "background": "#F1F5F9",
                        "color": "#475569"
                    }
                },
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Pending Approval",
                    "style": {
                        "badge": true,
                        "background": "#FEF3C7",
                        "color": "#92400E"
                    }
                },
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Approved",
                    "style": {
                        "badge": true,
                        "background": "#DCFCE7",
                        "color": "#166534"
                    }
                },
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Partially Delivered",
                    "style": {
                        "badge": true,
                        "background": "#E0E7FF",
                        "color": "#4338CA"
                    }
                },
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Delivered",
                    "style": {
                        "badge": true,
                        "background": "#DBEAFE",
                        "color": "#1D4ED8"
                    }
                },
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Overdue",
                    "style": {
                        "badge": true,
                        "background": "#FEE2E2",
                        "color": "#B91C1C"
                    }
                },
                {
                    "column": "Status",
                    "operator": "eq",
                    "value": "Cancelled",
                    "style": {
                        "badge": true,
                        "background": "#E5E7EB",
                        "color": "#6B7280"
                    }
                }
            ]
        },
        "booleanFormatting": {
            "enabled": true,
            "mode": "icon",
            "alignment": "center",
            "iconSize": 20,
            "trueText": "auto",
            "falseText": "auto",
            "nullText": "—",
            "trueColor": "auto",
            "falseColor": "auto",
            "columns": {}
        },
        "preferences": {
            "enabled": false,
            "namespace": "K2AdvancedGrids",
            "allowBrowserScope": true,
            "saveVisibility": true,
            "saveOrder": true,
            "savePinning": true,
            "saveWidths": true,
            "savePageSize": true
        },
        "columnReordering": {
            "enabled": true,
            "allowUserReordering": true,
            "initialOrder": [
                "Department",
                "Vendor Name",
                "Order Number",
                "Order Amount",
                "Budget Variance",
                "Delivery Progress",
                "Status",
                "Is Approved",
                "Is Urgent"
            ]
        },
        "columnPinning": {
            "enabled": true,
            "allowUserPinning": true,
            "pinnedStart": [],
            "pinnedEnd": [],
            "maxPinnedColumns": 3
        },
        "columnManagement": {
            "enabled": true,
            "showToolbarButton": true,
            "enableHeaderContextMenu": true,
            "visibility": {
                "enabled": true,
                "requiredColumns": [
                    "Order Number"
                ],
                "hiddenByDefault": [
                    "Category",
                    "Description",
                    "Order Date",
                    "Expected Delivery Date",
                    "Created On",
                    "Quantity",
                    "Currency",
                    "Contact Time"
                ],
                "preserveHiddenFilters": true
            }
        },
        "columnResize": {
            "enabled": true,
            "minWidth": 60,
            "maxWidth": 800,
            "handleWidth": 6,
            "fullHeightHandle": true,
            "highlightOnHover": true,
            "indicatorColor": "auto",
            "indicatorWidth": 2,
            "autoFitOnDoubleClick": true
        },
        "horizontalScroll": {
            "enabled": true,
            "defaultColumnWidth": 150,
            "minColumnWidth": 60,
            "maxColumnWidth": 800,
            "columnWidths": {
                "Order Number": 180,
                "Vendor Name": 240,
                "Department": 170,
                "Category": 180,
                "Description": 350,
                "Order Date": 150,
                "Created On": 210,
                "Quantity": 110,
                "Order Amount": 170,
                "Budget Variance": 170,
                "Delivery Progress": 170,
                "Currency": 100,
                "Status": 190,
                "Is Approved": 130,
                "Is Urgent": 130,
                "Contact Time": 140,
                "Expected Delivery Date": 180
            }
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
            "position": "top",
            "layout": "kpi",
            "alignment": "start",
            "showTitle": false,
            "showScope": true,
            "showLabels": true,
            "showSeparators": false,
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
            "areaItemId": "REPLACE_WITH_YOUR_AREAITEMID",
            "enabled": true
        }
    ]
};
window.K2GridFiltersConfig = window.K2AdvancedGridsConfig;
