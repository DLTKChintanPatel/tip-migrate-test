// LINT_TAG 946738069938048B6E4F9FA85CCBFDED7D4CFFC598ECA9382391AF16A6A852F2
'use strict';

class RskTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
        this.severityList = [];
        this.likelihoodList = [];
        this.potentialAreasOfImpactList = [];
    }

    getTaskPlanRecordsForCaColumns(lang, self) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'risk',
                "caption":   lang.RISK,
            },
            {
                "alignment": 'center',
                "dataField": 'ptAreasOfImp',
                "caption":   lang.POTENTIAL_AREAS_OF_IMPACT,
            },
            {
                "alignment": 'center',
                "dataField": 'severity',
                "caption":   lang.SEVERITY,
            },
            {
                "alignment": 'center',
                "dataField": 'likelihood',
                "caption":   lang.LIKELIHOOD,
            },
            {
                "alignment":    'center',
                "dataField":    'riskImpact',
                "dataType":     'number',
                "caption":      lang.RISK_IMPACT,
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio || options.data.riskRatio == 0) {
                        container.css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        container.append(options.data.riskImpact ? options.data.riskImpact : '');
                    }
                }
            },
        ];
        return columns;
    }

    getRskTaskPlanGridColumns ( lang, self, $scope, $compile ) {
        this.severityList = [
            { "value": 'Acceptable', "label": lang.ACCEPTABLE },
            { "value": 'Tolerable', "label": lang.TOLERABLE },
            { "value": 'Undesirable', "label": lang.UNDESIRABLE },
            { "value": 'Intolerable', "label": lang.INTOLERABLE },
            { "value": '', "label": '' }
        ];
        this.likelihoodList = [
            { "value": 'Rare', "label": lang.RARE },
            { "value": 'Improbable', "label": lang.IMPROBABLE },
            { "value": 'Possible', "label": lang.POSSIBLE },
            { "value": 'Probable', "label": lang.PROBABLE },
            { "value": '', "label": '' }
        ];
        this.potentialAreasOfImpactList = self.domain.potentialAreasOfImpactList;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "dataType":     'number',
                "caption":      lang.LINE_NO,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'risk',
                "caption":            lang.RISK,
                "width":              300,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.addClass("red-color");
                    columnHeader.append(`${lang.RISK} *`);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'ptAreasOfImp',
                "caption":            lang.POTENTIAL_AREAS_OF_IMPACT,
                "width":              300,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.addClass("red-color");
                    columnHeader.append(`${lang.POTENTIAL_AREAS_OF_IMPACT} *`);
                },
                "lookup": {
                    "dataSource":  this.potentialAreasOfImpactList,
                    "valueExpr":   "potAreaOfImpactName",
                    "displayExpr": "potAreaOfImpactName"
                }
            },
            {
                "alignment":          'center',
                "dataField":          'severity',
                "caption":            lang.SEVERITY,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.addClass("red-color");
                    columnHeader.append(`${lang.SEVERITY} *`);
                },
                "lookup": {
                    "dataSource":  this.severityList,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment":          'center',
                "dataField":          'likelihood',
                "caption":            lang.LIKELIHOOD,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.addClass("red-color");
                    columnHeader.append(`${lang.LIKELIHOOD} *`);
                },
                "lookup": {
                    "dataSource":  this.likelihoodList,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'riskImpact',
                "dataType":     'number',
                "caption":      lang.RISK_IMPACT,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio || options.data.riskRatio == 0) {
                        container.css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        container.append(options.data.riskImpact ? options.data.riskImpact : '');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'riskRatio',
                "dataType":     'number',
                "caption":      lang.RISK_RATIO,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio || options.data.riskRatio == 0) {
                        container.css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        container.append(options.data.riskRatio || options.data.riskRatio == 0 ? options.data.riskRatio : '');
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'reEvalRequired',
                "dataType":           'boolean',
                "caption":            lang.RE_EVALUATION_REQUIRED,
                "allowEditing":       false,
                "calculateCellValue": function(data) {
                    let cellvalue = (data.reEvalRequired == 'T' || data.reEvalRequired == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":    'center',
                "dataField":    'owner',
                "caption":      lang.OWNER,
                "cellTemplate": (container, options) => {
                    if (options.data.owner) {
                        container.append(`${options.data.owner} `);
                    }
                    if (!self.isScreenViewOnly) {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex}, 'owner')"></i>`)($scope));
                    }
                },
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.owner,
                            "maxLength":      8,
                            "onValueChanged": (e) => {
                                self.validateAndSetLoginIdData(e.value, options.rowIndex, cellElement, 'owner', self);
                            }
                        });
                    if (!self.isScreenReadOnly()) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex}, 'owner')">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "caption":   lang.RECOMMENDED_ACTION,
                "columns":   [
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
                        "dataField":    'caNumber',
                        "caption":      lang.CANUMBER,
                        "allowEditing": false,
                        "width":        130
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'caStatus',
                        "caption":      lang.CA_STATUS,
                        "allowEditing": false,
                    },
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
                                container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drillDownInfoForAssignTo(${options.rowIndex}, 'assignTo')"></i>`)($scope));
                            }
                            if (!self.isScreenViewOnly) {
                                container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex}, 'assignTo')"></i>`)($scope));
                            }
                        },
                        "editCellTemplate": (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":          options.data.assignTo,
                                    "maxLength":      8,
                                    "onValueChanged": (e) => {
                                        self.validateAndSetLoginIdData(e.value, options.rowIndex, cellElement, 'assignTo', self);
                                    }
                                });
                            if (!self.isScreenReadOnly()) {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex}, 'assignTo')">`;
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
                "caption":   lang.REEVALUATION,
                "columns":   [
                    {
                        "alignment":          'center',
                        "dataField":          'reEvalSeverity',
                        "dataType":           'number',
                        "caption":            lang.SEVERITY,
                        "allowEditing":       true,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            columnHeader.addClass("red-color");
                            columnHeader.append(`${lang.SEVERITY} *`);
                        },
                        "lookup": {
                            "dataSource":  this.severityList,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":          'center',
                        "dataField":          'reEvalLikelihood',
                        "dataType":           'number',
                        "caption":            lang.LIKELIHOOD,
                        "allowEditing":       true,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            columnHeader.addClass("red-color");
                            columnHeader.append(`${lang.LIKELIHOOD} *`);
                        },
                        "lookup": {
                            "dataSource":  this.likelihoodList,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalRiskImpact',
                        "caption":      lang.RISK_IMPACT,
                        "allowEditing": true,
                        "cellTemplate": (container, options) => {
                            if (options.data.reEvalRiskRatio || options.data.reEvalRiskRatio == 0) {
                                container.css('background-color', self.getRiskRatioColor(options.data.reEvalRiskRatio));
                                container.append(options.data.reEvalRiskImpact ? options.data.reEvalRiskImpact : '');
                            }
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalRiskRatio',
                        "dataType":     'number',
                        "caption":      lang.RISK_RATIO,
                        "allowEditing": false,
                        "cellTemplate": (container, options) => {
                            if (options.data.reEvalRiskRatio || options.data.reEvalRiskRatio == 0) {
                                container.css('background-color', self.getRiskRatioColor(options.data.reEvalRiskRatio));
                                container.append(options.data.reEvalRiskRatio || options.data.reEvalRiskRatio == 0 ? options.data.reEvalRiskRatio : '');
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
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "caption":      lang.DATE_COMPLETED,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     "date"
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

    getRskTaskCodeList(request) {
        return this.dataService.getDmTaskCodeList(request).then(result => result.data);
    }

    getRskTaskPlanTemplateList(request) {
        return this.dataService.getGTaskPlanTemplates(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveRskTaskPlans(request) {
        return this.dataService.saveRskTaskPlans(request).then(result => result.data);
    }

    getRskTaskPlanList ( request ) {
        return this.dataService.getRskTaskPlanList( request ).then( result => result.data );
    }

    static factory(dataService) {
        return new RskTaskPlanService(dataService);
    }
}

RskTaskPlanService.factory.$inject = [ 'dataService' ];

export default RskTaskPlanService;
