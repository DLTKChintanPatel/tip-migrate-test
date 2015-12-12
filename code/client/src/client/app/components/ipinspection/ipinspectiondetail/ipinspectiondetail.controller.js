'use strict';
import $log from 'hlog';

class IpinspectiondetailController {
    constructor($log, IpDetailService, $stateParams) {
        this.name = 'ipinspectiondetail';
        this.Instructions = "Instructions will be presented to the user at a Criteria Level, including any attachments and Visible Image Presentation.";
        this.StandardRemark = "Example of Standard Remark / Attachment that will auto populate the Result Remarks text box if selected";
        this.ipdetailservice = IpDetailService;
        this.operationStatus = [];
        this.defectCode = [];
        this.$stateParams = $stateParams;
        $log.info('Detail State Parms ' + JSON.stringify($stateParams));
        this.getGridAndData();

        // summary
        // http://js.devexpress.com/Documentation/Guide/UI_Widgets/Data_Grid/Summaries/?version=15_1#Custom_Aggregate_Functions

        // config contains devextreme specific config values from
        // http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Configuration/?version=15_1
        this.config = {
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
                        alignment: "center",
                        allowEditing: false,
                        caption: 'Description',
                        // cssClass: 'readonly',
                        dataField: 'Description'
                    }, {
                        alignment: "center",
                        allowEditing: false,
                        caption: 'Business Unit',
                        // cssClass: 'readonly',
                        dataField: 'BusinessUnit'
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
            };
            return gridConfig;
        }
        this.standardRemarkGridConfiguration = RenderStandardRemarkGrid();
    }

    NavToShowHeader () {
        $log.info("NavToShowHeader");
        location.href = '#app/ipshowheader';
    };

    NavToIpInspection() {
        $log.info("NavToIpInspection");
        location.href = '#app/ipinspection';
    }

    NavToNcCriteriaSelect() {
        $log.info("NavToNcCriteriaSelect");
        location.href = '#app/ipnccriteriaselect';
    }

    changeInstructions(e) {
        $log.info('changeInstructions');
        $log.info(e.data);

        if (undefined !== e.data){
            $log.info('ip memo()');
            $log.info('e.data')
            let parms = {serialnum: this.$stateParams.serialnum, steporder: this.$stateParams.steporder, substeporder:this.$stateParams.substeporder};

             return this.ipdetailservice.getIpInspectionMemo(parms)
            .then(data => {
                 this.Instructions = data.text;
                return this.gridConfig;
            });
        }
        else {
            this.Instructions = '';
        }
    }

    RenderTipTech() {

            // Lookup Data for drop downs
            var passFail = [
                    { key: 'Pass', value: 'Pass' },
                    { key: 'Fail', value: 'Fail' }
            ];

            // Configuration of the lookup datasource
            var lookups = {
                serialNumber: {
                    dataSource: this.serialList,
                    valueExpr: 'serialNum',
                    displayExpr: 'serialNum'
                },
                passfail: {
                    dataSource: passFail,
                    valueExpr: 'key',
                    displayExpr: 'value'
                },
                statusCodes: {
                    dataSource: this.operationStatus,
                    valueExpr: 'statusCode',
                    displayExpr: 'statusCodeDesc'
                },
                defectCode: {
                    dataSource: this.defectCode,
                    valueExpr: 'businessUnit',
                    displayExpr: 'defectCode'
                }
            };

            var gridColumns = [
                    {
                        alignment: this.config.columns.alignment.center,
                        allowEditing: false,
                        caption: 'Criteria Code',
                        cssClass: 'readonly',
                        dataField: 'critCode',
                        width: '70px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        allowEditing: false,
                        caption: 'Description',
                        cssClass: 'readonly',
                        dataField: 'critDesc',
                        width: '141px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Serial Number',
                        dataField: 'serialNumber',
                        lookup: lookups.serialNumber,
                        width: '143px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Piece',
                        dataField: 'piece',
                        width: '57px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Variable Actual',
                        dataField: 'measure',
                        dataType: this.config.columns.dataType.number,
                        format: this.config.columns.format.decimal,
                        width: '57px',
                        cellTemplate: function (container, options) {
                            $log.info("container", container);
                            $log.info("options", options);
                            $log.info("VariableActual", options.data.measure);
                            if (options.data.measure !== null) {
                                container[0].innerText = options.data.measure;
                                container.css('background-color', '#01FFFF');
                            }
                        }
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Pass/Fail',
                        dataField: 'attribute',
                        lookup: lookups.passfail,
                        width: '63px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        allowEditing: false,
                        caption: 'Target',
                        cssClass: 'readonly',
                        dataField: 'target',
                        width: '51px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        allowEditing: false,
                        caption: 'Sample Qty',
                        cssClass: 'readonly',
                        dataField: 'sampleSize',
                        width: '57px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Pass Qty',
                        dataField: 'passQty',
                        width: '57px',
                        cellTemplate: function (container, options) {
                            $log.info("options", options);
                            if (options.data.passQty > 0) {
                                container[0].innerText = options.data.passQty;
                                container.css('background-color', '#01FF33');
                            }
                        }
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Fail Qty',
                        dataField: 'failQty',
                        width: '57px',
                        cellTemplate: function (container, options) {
                            $log.info("options", options);
                            if (options.data.failQty > 0) {
                                container[0].innerText = options.data.failQty;
                                container.css('background-color', 'red');
                            }
                        }
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Status',
                        dataField: 'operationStatus',
                        lookup: lookups.statusCodes,
                        width: '66px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        caption: 'Defect Code',
                        dataField: 'defectCode',
                        lookup: lookups.defectCode,
                        width: '66px'
                    }, {
                        alignment: this.config.columns.alignment.center,
                        allowEditing: false,
                        caption: 'Row Order',
                        cssClass: 'readonly',
                        dataField: 'rowOrder',
                        width: '57px'
                    }
            ];

            var gridConfig = {
                allowColumnReordering: true,
                allowColumnResizing: true,
                columnAutoWidth: true,
                columns: gridColumns,
                editing: {
                    editMode: 'cell',
                    editEnabled: true
                },
                paging: { pageSize: 4 },
                rowAlternationEnabled: true,
                onRowClick: (e)=> { this.changeInstructions(e);},
                selection: { mode: 'single' },
                wordWrapEnabled: true
            };
            return gridConfig;
        }

    getGridAndData(){
        $log.info('ip details getData()');
        $log.info('parms data ' + JSON.stringify(this.$stateParams.data));

        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data) && angular.isDefined(this.$stateParams.data.serials)){
            return this.ipdetailservice.getIpInspectionDetails(this.$stateParams.data)
            .then(data => {
                $log.info('JSON data :' + JSON.stringify(data));
                //Set the Status dropdown items list
                this.operationStatus = data.gOperationStatusList;
                $log.info('JSON data.gOperationStatusList :' + JSON.stringify(data.gOperationStatusList));
                //Set the Defect Code dropdown items list
                this.defectCode = data.defectCodeList;
                $log.info('JSON data.defectCodeMap :' + JSON.stringify(data.defectCodeMap));
                //Set the list of possible serial numbers on the inpsection.
                this.serialList = data.serialList;
                $log.info('JSON data.serialList :' + JSON.stringify(data.serialList));
                this.gridConfig = this.RenderTipTech();
                this.gridConfig.dataSource = data.specificCriteriaDTOList;
                $log.info('JSON data.specificCriteriaDTOList :' + JSON.stringify(data.specificCriteriaDTOList));
                return this.gridConfig;
            });
        }
        //else{
        //    $log.info('grid and data else ' + JSON.stringify(this.config));
       //     this.gridConfig = this.RenderTipTech();
       //     return this.gridConfig;
       // }
  }
}



export default IpinspectiondetailController;
