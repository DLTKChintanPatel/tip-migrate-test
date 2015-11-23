'use strict';
class IpinspectiondetailController {
        constructor() {
                //var vm = this;
                this.name = 'ipinspectiondetail';
                this.Instructions = "Instructions will be presented to the user at a Criteria Level, including any attachments and Visible Image Presentation.";
                this.StandardRemark = "Example of Standard Remark / Attachment that will auto populate the Result Remarks text box if selected";
                this.NavToShowHeader = () => {
                        console.log("NavToShowHeader");
                        location.href = '#showheader';
                };
                this.NavToIpInspection = () => {
                        console.log("NavToIpInspection");
                        location.href = '#ipinspection';
                };
                this.NavToNcCriteriaSelect = () => {
                        console.log("NavToNcCriteriaSelect");
                        location.href = '#nccriteriaselect';
                };	
                // summary
                // http://js.devexpress.com/Documentation/Guide/UI_Widgets/Data_Grid/Summaries/?version=15_1#Custom_Aggregate_Functions
        
                // config contains devextreme specific config values from
                // http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Configuration/?version=15_1
                var config = {
                        "columns": {
                                "alignment": {
                                        "right": "right",
                                        "left": "left",
                                        "center": "center",
                                        "undefined": undefined
                                },
                                "dataType": {
                                        "string": "string",
                                        "number": "number",
                                        "date": "date",
                                        "boolean": "boolean"
                                },
                                "format": {
                                        "currency": "currency",
                                        "fixedPoint": "fixedPoint",
                                        "percent": "percent",
                                        "decimal": "decimal",
                                        "exponential": "exponential",
                                        "largeNumber": "largeNumber",
                                        "thousands": "thousands",
                                        "millions": "millions",
                                        "billions": "billions",
                                        "trillions": "trillions",
                                        "longDate": "longDate",
                                        "longTime": "longTime",
                                        "monthAndDay": "monthAndDay",
                                        "monthAndYear": "monthAndYear",
                                        "quarterAndYear": "quarterAndYear",
                                        "shortDate": "shortDate",
                                        "shortTime": "shortTime",
                                        "millisecond": "millisecond",
                                        "day": "day",
                                        "month": "month",
                                        "quarter": "quarter",
                                        "year": "year"
                                }
                        },
                        "summaryType": {
                                "sum": "sum",
                                "min": "min",
                                "max": "max",
                                "avg": "avg",
                                "count": "count",
                                "custom": "custom"
                        }
                };

                function RenderTipTech() {

                        // Dummy Data
                        var data = [
                                {
                                        "ID": 1,
                                        "CriteriaCode": "PFA1",
                                        "RowOrder": 1,
                                        "Piece": "001",
                                        "Description": "Pass/Fail Attribute 1",
                                        "SerialNumber": 1,
                                        "VariableActual": null,
                                        "PassFail": 1,
                                        "Target": null,
                                        "SampleQuantity": null,
                                        "DefectCode": 1,
                                        "Status": 1,
                                        "PassQuantity": 1,
                                        "DepartmentID": 123,
                                        "FailQuantity": 0
                                },
                                {
                                        "ID": 2,
                                        "CriteriaCode": "PFA1",
                                        "RowOrder": 2,
                                        "Piece": "002",
                                        "Description": "Pass/Fail Attribute 1",
                                        "SerialNumber": 2,
                                        "VariableActual": null,
                                        "PassFail": 2,
                                        "Target": null,
                                        "SampleQuantity": null,
                                        "DefectCode": 1,
                                        "Status": 1,
                                        "PassQuantity": 0,
                                        "DepartmentID": 2,
                                        "FailQuantity": 1
                                },
                                {
                                        "ID": 3,
                                        "CriteriaCode": "VM1",
                                        "RowOrder": 3,
                                        "Piece": "001",
                                        "Description": "Variable Measure 1",
                                        "SerialNumber": 3,
                                        "VariableActual": 0.506,
                                        "PassFail": 2,
                                        "Target": 0.500,
                                        "SampleQuantity": null,
                                        "DefectCode": 1,
                                        "Status": 1,
                                        "PassQuantity": 0,
                                        "DepartmentID": 3,
                                        "FailQuantity": 1
                                },
                                {
                                        "ID": 4,
                                        "CriteriaCode": "VM1",
                                        "RowOrder": 4,
                                        "Piece": "002",
                                        "Description": "Process Variable",
                                        "SerialNumber": 1,
                                        "VariableActual": 0.500,
                                        "PassFail": 1,
                                        "Target": null,
                                        "SampleQuantity": null,
                                        "DefectCode": 1,
                                        "Status": 1,
                                        "PassQuantity": 1,
                                        "DepartmentID": 21,
                                        "FailQuantity": null
                                },
                                {
                                        "ID": 5,
                                        "CriteriaCode": "VM1",
                                        "RowOrder": 5,
                                        "Piece": "002",
                                        "Description": "Process Variable",
                                        "SerialNumber": 1,
                                        "VariableActual": 0.500,
                                        "PassFail": 1,
                                        "Target": null,
                                        "SampleQuantity": null,
                                        "DefectCode": 1,
                                        "Status": 1,
                                        "PassQuantity": 1,
                                        "DepartmentID": 21,
                                        "FailQuantity": null
                                }
                        ];

                        // Lookup Data for drop downs
                        var serialNumbers = [
                                { key: 1, value: 'GE1234' },
                                { key: 2, value: 'GE1235' },
                                { key: 3, value: 'GE1236' }
                        ];
                        var passFail = [
                                { key: 1, value: 'Pass' },
                                { key: 2, value: 'Fail' }
                        ];
                        var statusCodes = [
                                { key: 1, value: 'COMP' },
                                { key: 2, value: 'HOLD' },
                                { key: 3, value: 'N/A' },
                        ];
                        var defectCode = [
                                { key: 1, value: 'ASSY' },
                                { key: 2, value: 'DIM' },
                                { key: 3, value: 'ENG' },
                                { key: 4, value: 'SU' },
                        ];

                        // Configuration of the lookup datasource
                        var lookups = {
                                serialNumber: {
                                        dataSource: serialNumbers,
                                        valueExpr: 'key',
                                        displayExpr: 'value'
                                },
                                passfail: {
                                        dataSource: passFail,
                                        valueExpr: 'key',
                                        displayExpr: 'value'
                                },
                                statusCodes: {
                                        dataSource: statusCodes,
                                        valueExpr: 'key',
                                        displayExpr: 'value'
                                },
                                defectCode: {
                                        dataSource: defectCode,
                                        valueExpr: 'key',
                                        displayExpr: 'value'
                                }
                        }

                        var gridColumns = [
                                {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Criteria Code',
                                        cssClass: 'readonly',
                                        dataField: 'CriteriaCode',
                                        width: '70px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Description',
                                        cssClass: 'readonly',
                                        dataField: 'Description',
                                        width: '141px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Serial Number',
                                        dataField: 'SerialNumber',
                                        lookup: lookups.serialNumber,
                                        width: '143px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Piece',
                                        dataField: 'Piece',
                                        width: '57px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Variable Actual',
                                        dataField: 'VariableActual',
                                        dataType: config.columns.dataType.number,
                                        format: config.columns.format.decimal,
                                        width: '57px',
                                        cellTemplate: function (container, options) {
                                                console.log("container", container);
                                                console.log("options", options);
                                                if (options.data.VariableActual !== null) {
                                                        container[0].innerText = options.data.VariableActual;
                                                        container.css('background-color', '#01FFFF');
                                                }
                                        }
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Pass/Fail',
                                        dataField: 'PassFail',
                                        lookup: lookups.passfail,
                                        width: '63px',
                                        // cellTemplate: function (container, options) {
                                        //         console.log("container", container);
                                        //         console.log("options", options);
                                        //         if (options.data.VariableActual !== null) {
                                        //                 container[0].innerText = options.data.VariableActual;
                                        //                 container.css('background-color', 'lightblue');
                                        //         }
                                        // }
                                }, {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Target',
                                        cssClass: 'readonly',
                                        dataField: 'Target',
                                        width: '51px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Sample Qty',
                                        cssClass: 'readonly',
                                        dataField: 'SampleQuantity',
                                        width: '57px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Pass Qty',
                                        dataField: 'PassQuantity',
                                        width: '57px',
                                        cellTemplate: function (container, options) {
                                                console.log("container", container);
                                                console.log("options", options);
                                                if (options.data.PassQuantity > 0) {
                                                        container[0].innerText = options.data.PassQuantity;
                                                        container.css('background-color', '#01FF33');
                                                }
                                        }
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Fail Qty',
                                        dataField: 'FailQuantity',
                                        width: '57px',                                        
                                        cellTemplate: function (container, options) {
                                                console.log("container", container);
                                                console.log("options", options);
                                                if (options.data.FailQuantity > 0) {
                                                        container[0].innerText = options.data.FailQuantity;
                                                        container.css('background-color', 'red');
                                                }
                                        }
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Status',
                                        dataField: 'Status',
                                        lookup: lookups.statusCodes,
                                        width: '66px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        caption: 'Defect Code',
                                        dataField: 'DefectCode',
                                        lookup: lookups.defectCode,
                                        width: '66px'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Row Order',
                                        cssClass: 'readonly',
                                        dataField: 'RowOrder',
                                        width: '57px'
                                }
                        ];

                        var gridConfig = {
                                allowColumnReordering: true,
                                allowColumnResizing: true,
                                columnAutoWidth: true,
                                columns: gridColumns,
                                dataSource: data,
                                editing: {
                                        editMode: 'cell',
                                        editEnabled: true
                                },
                                paging: { pageSize: 4 },
                                rowAlternationEnabled: true,
                                selection: { mode: 'single' },
                                wordWrapEnabled: true,                                
                                //scrolling: {
                                //    mode: 'virtual'
                                //},
                                //, stateStoring: {
                                //    enabled: true
                                //    type: 'localStorage'
                                //    storageKey: 'storage'
                                //}
                                // summary: {
                                //         //http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Configuration/summary/?version=15_1
                                //         //http://js.devexpress.com/Demos/WidgetsGallery/#demo/data_grid-data_summaries-custom_summaries
                                //         totalItems: [
                                //                 {
                                //                         column: 'FailQuantity',
                                //                         summaryType: config.summaryType.sum,
                                //                         displayFormat: "{0}"
                                //                 }, {
                                //                         column: 'PassQuantity',
                                //                         summaryType: config.summaryType.sum,
                                //                         displayFormat: "{0}"
                                //                 }
                                //         ]
                                // },
                        }
                        return gridConfig;
                }
                this.gridConfiguration = RenderTipTech();

                function RenderStandardRemarkGrid() {
                        var data = [
                                {
                                        "ID": 1,
                                        "Description": "Example Standard Remark 1",
                                        "BusinessUnit": "PRD"
                                },
                                {
                                        "ID": 2,
                                        "Description": "Example Standard Remark 2",
                                        "BusinessUnit": "PRD"
                                },
                                {
                                        "ID": 3,
                                        "Description": "Example Standard Remark 3",
                                        "BusinessUnit": "PRD"
                                },
                                {
                                        "ID": 4,
                                        "Description": "Example Standard Remark 4",
                                        "BusinessUnit": "PRD"
                                }
                        ];

                        var gridColumns = [
                                {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Description',
                                        // cssClass: 'readonly',
                                        dataField: 'Description'
                                }, {
                                        alignment: config.columns.alignment.center,
                                        allowEditing: false,
                                        caption: 'Business Unit',
                                        // cssClass: 'readonly',
                                        dataField: 'BusinessUnit',
                                }
                        ];

                        var gridConfig = {
                                dataSource: data,
                                allowColumnReordering: true,
                                allowColumnResizing: true,
                                columnAutoWidth: true,
                                editing: {
                                        editMode: 'cell',
                                        editEnabled: true
                                },
                                paging: { pageSize: 3 },
                                wordWrapEnabled: true,
                                selection: { mode: 'single' },
                                columns: gridColumns

                        }
                        return gridConfig;
                }
                this.standardRemarkGridConfiguration = RenderStandardRemarkGrid();
        }
}


export default IpinspectiondetailController;
