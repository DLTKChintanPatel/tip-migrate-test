// LINT_TAG 2D6F81FE311109511728C813FFB13D3BF1865CC65E8F480D2A0C6A1276F51201
'use strict';

class FmeTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;

        this.oneToTen = [
            { "value": null, "label": '' },
            { "value": 1, "label": '1' },
            { "value": 2, "label": '2' },
            { "value": 3, "label": '3' },
            { "value": 4, "label": '4' },
            { "value": 5, "label": '5' },
            { "value": 6, "label": '6' },
            { "value": 7, "label": '7' },
            { "value": 8, "label": '8' },
            { "value": 9, "label": '9' },
            { "value": 10, "label": '10' }
        ];

        this.aToD = [
            { "value": null, "label": '' },
            { "value": 'A', "label": 'A' },
            { "value": 'B', "label": 'B' },
            { "value": 'C', "label": 'C' },
            { "value": 'D', "label": 'D' }        ];
    }

    // getFmeTaskCodeGridColumns(lang) {
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'taskCode',
    //             "caption":   lang.TASK_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'taskDesc',
    //             "caption":   lang.DESCRIPTION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         }
    //     ];
    //     return columns;
    // }

    // getTaskPlanGridTemplateUpperColumns(lang) {
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'gtaskPlanTemplateUpper.templateName',
    //             "caption":   lang.TASK_PLAN_TEMPLATES_NAME
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'gtaskPlanTemplateUpper.templateDesc',
    //             "caption":   lang.TASK_PLAN_DESCRIPTION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'gtaskPlanTemplateUpper.businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         }
    //     ];
    //     return columns;
    // }

    getTaskPlanRecordsForCaColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'item',
                "caption":   lang.ITEMS,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": 'functions',
                "caption":   lang.FUNCTIONS,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": 'requirements',
                "caption":   lang.REQUIREMENTS,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": 'failureMode',
                "caption":   lang.FAILURE_MODE,
                "width":     300
            },
            {
                "alignment": 'center',
                "dataField": 'effects',
                "caption":   lang.EFFECTS,
                "width":     300
            }
        ];
        return columns;
    }

    getFmeTaskPlanGridColumns ( lang, self, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "dataType":     'number',
                "caption":      lang.LINE_NO,
                "allowEditing": false
                // "editCellTemplate": (cellElement, options) => {
                //     $('<div>')
                //         .appendTo(cellElement)
                //         .dxTextBox({
                //             "value":          options.data.taskSequence,
                //             "onValueChanged": (e) => {
                //                 if (self.validateTaskSequence(e.value, options.rowIndex, cellElement, self)) {
                //                     options.setValue(e.value);
                //                 }
                //             }
                //         });
                // }
            },
            {
                "alignment":          'center',
                "dataField":          'item',
                "caption":            lang.ITEM,
                "allowEditing":       true,
                "width":              300,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.append(`${lang.ITEM} (${self.fmeRecord.fmenumber})`);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'functions',
                "caption":      lang.FUNCTIONS,
                "allowEditing": true,
                "width":        300
            },
            {
                "alignment":    'center',
                "dataField":    'requirements',
                "caption":      lang.REQUIREMENTS,
                "allowEditing": true,
                "width":        300
            },
            {
                "alignment":          'center',
                "dataField":          'failureMode',
                "caption":            lang.FAILURE_MODE,
                "allowEditing":       true,
                "width":              300,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    if (self.domain.getFmeType() && self.domain.getFmeType().failureModeVal == 'V') {
                        columnHeader.addClass("red-color");
                        columnHeader.append(`${lang.FAILURE_MODE} *`);
                    } else {
                        columnHeader.append(lang.FAILURE_MODE);
                    }
                },
                "cellTemplate": (container, options) => {
                    if (options.data.failureMode) {
                        container.append(`${options.data.failureMode} `);
                    }
                    if (!self.isScreenReadOnly()) {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openFailureModeFindForm(${options.rowIndex})"></i>`)($scope));
                    }
                },
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.failureMode,
                            "maxLength":      255,
                            "onValueChanged": (e) => {
                                options.setValue(e.value);
                            }
                        });
                    if (!self.isScreenReadOnly()) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openFailureModeFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'effects',
                "caption":      lang.EFFECTS,
                "allowEditing": true,
                "width":        300
            },
            {
                "alignment":          'center',
                "dataField":          'severity',
                "dataType":           'number',
                "caption":            lang.SEVERITY,
                "allowEditing":       true,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.addClass("red-color");
                    columnHeader.append(`${lang.SEVERITY} *`);
                },
                "lookup": {
                    "dataSource":  this.oneToTen,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'klass',
                "caption":      lang.KLASS,
                "allowEditing": true,
                "lookup":       {
                    "dataSource":  this.aToD,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'causes',
                "caption":      lang.CAUSES,
                "allowEditing": true,
                "width":        300
            },
            {
                "alignment": 'center',
                "caption":   lang.CONTROL_METHODS,
                "columns":   [
                    {
                        "alignment":          'center',
                        "dataField":          'preventionControl',
                        "caption":            lang.PREVENTION_CONTROL,
                        "allowEditing":       true,
                        "width":              300,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            if (self.domain.getFmeType() && self.domain.getFmeType().preventionControlVal == 'V') {
                                columnHeader.addClass("red-color");
                                columnHeader.append(`${lang.PREVENTION_CONTROL} *`);
                            } else {
                                columnHeader.append(lang.PREVENTION_CONTROL);
                            }
                        },
                        "cellTemplate": (container, options) => {
                            if (options.data.preventionControl) {
                                container.append(`${options.data.preventionControl} `);
                            }
                            if (!self.isScreenReadOnly()) {
                                container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPreventionControlFindForm(${options.rowIndex})"></i>`)($scope));
                            }
                        },
                        "editCellTemplate": (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":          options.data.preventionControl,
                                    "maxLength":      255,
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value);
                                    }
                                });
                            if (!self.isScreenReadOnly()) {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPreventionControlFindForm(${options.rowIndex})">`;
                                template += `</i>`;
                                cellElement.append($compile(template)($scope));
                            }
                        }
                    },
                    {
                        "alignment":          'center',
                        "dataField":          'occurrence',
                        "dataType":           'number',
                        "caption":            lang.OCCURRENCE,
                        "allowEditing":       true,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            columnHeader.addClass("red-color");
                            columnHeader.append(`${lang.OCCURRENCE} *`);
                        },
                        "lookup": {
                            "dataSource":  this.oneToTen,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":          'center',
                        "dataField":          'detectionControl',
                        "caption":            lang.DETECTION_CONTROL,
                        "allowEditing":       true,
                        "width":              300,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            if (self.domain.getFmeType() && self.domain.getFmeType().detectionControlVal == 'V') {
                                columnHeader.addClass("red-color");
                                columnHeader.append(`${lang.DETECTION_CONTROL} *`);
                            } else {
                                columnHeader.append(lang.DETECTION_CONTROL);
                            }
                        },
                        "cellTemplate": (container, options) => {
                            if (options.data.detectionControl) {
                                container.append(`${options.data.detectionControl} `);
                            }
                            if (!self.isScreenReadOnly()) {
                                container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDetectionControlFindForm(${options.rowIndex})"></i>`)($scope));
                            }
                        },
                        "editCellTemplate": (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":          options.data.detectionControl,
                                    "maxLength":      255,
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value);
                                    }
                                });
                            if (!self.isScreenReadOnly()) {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDetectionControlFindForm(${options.rowIndex})">`;
                                template += `</i>`;
                                cellElement.append($compile(template)($scope));
                            }
                        }
                    },
                    {
                        "alignment":          'center',
                        "dataField":          'detection',
                        "dataType":           'number',
                        "caption":            lang.DETECTION,
                        "allowEditing":       true,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            columnHeader.addClass("red-color");
                            columnHeader.append(`${lang.DETECTION} *`);
                        },
                        "lookup": {
                            "dataSource":  this.oneToTen,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }

                    },
                    {
                        "alignment":          'center',
                        "dataField":          'caRequired',
                        "dataType":           'boolean',
                        "caption":            lang.CA_REQUIRED,
                        "allowEditing":       self.isEditCaRequiredAllowed(),
                        "calculateCellValue": function(data) {
                            let cellvalue = (data.caRequired == 'T' || data.caRequired == true) ? true : false;
                            return cellvalue;
                        },
                        "setCellValue": function(rowData, value) {
                            var newValue = (value == true ? 'T' : 'F');
                            this.defaultSetCellValue(rowData, newValue);
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'canumber',
                        "caption":      lang.CANUMBER,
                        "allowEditing": false,
                        "width":        100
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'caStatus',
                        "caption":      lang.CA_STATUS,
                        "allowEditing": false,
                        "width":        100,
                    },
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'rpn',
                "dataType":     'number',
                "caption":      lang.RPN,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.rpn) {
                        container.css('background-color', self.getRpnColor(options.data.rpn));
                        container.append(options.data.rpn);
                    }
                }
            },
            {
                "alignment": 'center',
                "caption":   lang.RECOMMENDED_ACTION,
                "columns":   [
                    {
                        "alignment":    'center',
                        "dataField":    'action',
                        "caption":      lang.ACTION,
                        "width":        300,
                        "allowEditing": true
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'assignTo',
                        "caption":      lang.ASSIGNED_TO,
                        "cellTemplate": (container, options) => {
                            if (options.data.assignTo) {
                                container.append(`${options.data.assignTo} `);
                                container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                            }
                            if (!self.isScreenReadOnly() && (options.data.dateActionDue || (self.domain.getFmeType() && self.domain.getFmeType().reqTaskActionDueDate != 'T'))) {
                                container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)($scope));
                            }
                        },
                        "editCellTemplate": (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":          options.data.assignTo,
                                    "maxLength":      8,
                                    "onValueChanged": (e) => {
                                        if (self.validateAssignTo(e.value, options.data, options.rowIndex, cellElement, self)) {
                                            if (!e.value && options.data.assignTo) {
                                                self.clearEscalation(options.data);
                                            }
                                            options.setValue(e.value);
                                        }
                                    }
                                });
                            if (!self.isScreenReadOnly() && (options.data.dateActionDue || (self.domain.getFmeType() && self.domain.getFmeType().reqTaskActionDueDate != 'T'))) {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})">`;
                                template += `</i>`;
                                cellElement.append($compile(template)($scope));
                            }
                        }
                    },
                    {
                        "alignment": 'center',
                        "dataField": 'dateActionDue',
                        "caption":   lang.DATE_ACTION_DUE,
                        "dataType":  "date"
                    },
                    {
                        "alignment": 'center',
                        "dataField": 'dateExtended',
                        "caption":   lang.DATE_EXTENDED,
                        "dataType":  "date"
                    },
                ]
            },
            {
                "alignment": 'center',
                "caption":   lang.RE_EVALUATION,
                "columns":   [
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalSeverity',
                        "dataType":     'number',
                        "caption":      lang.SEVERITY,
                        "allowEditing": true,
                        "lookup":       {
                            "dataSource":  this.oneToTen,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalOccurrence',
                        "dataType":     'number',
                        "caption":      lang.OCCURRENCE,
                        "allowEditing": true,
                        "lookup":       {
                            "dataSource":  this.oneToTen,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalDetection',
                        "dataType":     'number',
                        "caption":      lang.DETECTION,
                        "allowEditing": true,
                        "lookup":       {
                            "dataSource":  this.oneToTen,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalRpn',
                        "dataType":     'number',
                        "caption":      lang.RPN,
                        "allowEditing": false,
                        "cellTemplate": (container, options) => {
                            if (options.data.reEvalRpn) {
                                container.css('background-color', self.getRpnColor(options.data.reEvalRpn));
                                container.append(options.data.reEvalRpn);
                            }
                        },
                    },
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang.DATE_NEXT_ESCALATION_DUE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.LAST_ESC_LOGINID,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "caption":   lang.DATE_COMPLETED,
                "dataType":  "date"
            },
            {
                "alignment":    'center',
                "dataField":    'completedBy',
                "caption":      lang.COMPLETED_BY,
                "cssClass":     'readonly',
                "allowEditing": false
            },
        ];
        return columns;
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    // getFmeTaskCodeList(request) {
    //     return this.dataService.getDmTaskCodeList(request).then(result => result.data);
    // }

    getDetectionControlList(request) {
        return this.dataService.getDetectionControlList(request).then(result => result.data);
    }

    getPreventionControlList(request) {
        return this.dataService.getPreventionControlList(request).then(result => result.data);
    }

    getFailureModeList(request) {
        return this.dataService.getFailureModeList(request).then(result => result.data);
    }

    // getFmeTaskPlanTemplateList(request) {
    //     return this.dataService.getFmeTaskPlanTemplates(request).then(result => result.data);
    // }

    // getMemoText(request) {
    //     return this.dataService.getMemo(request).then(result => result.data);
    // }

    saveFmeTaskPlans(request) {
        return this.dataService.saveFmeTaskPlans(request).then(result => result.data);
    }

    getFmeTaskPlanList ( request ) {
        return this.dataService.getFmeTaskPlanList( request ).then( result => result.data );
    }

    static factory(dataService) {
        return new FmeTaskPlanService(dataService);
    }
}

FmeTaskPlanService.factory.$inject = [ 'dataService' ];

export default FmeTaskPlanService;