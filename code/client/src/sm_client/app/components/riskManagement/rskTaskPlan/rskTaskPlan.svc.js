// LINT_TAG 9ECB87DC457478938F3D9E0E2930894817969833D10F13C65EB232A632C56047
'use strict';

class RskTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
        this.severityList = [
            { "value": 'Acceptable', "label": 'Acceptable' },
            { "value": 'Tolerable', "label": 'Tolerable' },
            { "value": 'Undesirable', "label": 'Undesirable' },
            { "value": 'Intolerable', "label": 'Intolerable' }
        ];
        this.likelihoodList = [
            { "value": 'Rare', "label": 'Rare' },
            { "value": 'Improbable', "label": 'Improbable' },
            { "value": 'Possible', "label": 'Possible' },
            { "value": 'Probable', "label": 'Probable' },
            { "value": '', "label": '' }
        ];
        this.potentialAreasOfImpactList = [];
    }

    getTaskPlanGridTemplateUpperColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.TASK_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getRskTaskPlanGridColumns ( lang, self, $scope, $compile ) {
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
                "alignment": 'center',
                "dataField": 'risk',
                "caption":   lang.RISK,
            },
            {
                "alignment": 'center',
                "dataField": 'ptAreasOfImp',
                "caption":   lang.POTENTIAL_AREAS_OF_IMPACT,
                "lookup":    {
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
                    if (options.data.riskRatio) {
                        container.css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        container.append(options.data.riskRatio);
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
                    if (options.data.riskRatio) {
                        container.css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        container.append(options.data.riskRatio);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "caption":   lang.OWNER
            },
            {
                "caption": lang.RECOMMENDED_ACTION,
                "columns": [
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
                                container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                            }
                            if (!self.isScreenReadOnly() && options.data.dateActionDue) {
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
                            if (!self.isScreenReadOnly() && options.data.dateActionDue) {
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
                "caption": lang.REEVALUATION,
                "columns": [
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalSeverity',
                        "dataType":     'number',
                        "caption":      lang.SEVERITY,
                        "allowEditing": true,
                        "lookup":       {
                            "dataSource":  this.severityList,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalLikelihood',
                        "dataType":     'number',
                        "caption":      lang.LIKELIHOOD,
                        "allowEditing": true,
                        "lookup":       {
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
                            if (options.data.riskRatio) {
                                container.css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                                container.append(options.data.riskRatio);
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
                            if (options.data.reEvalRiskRatio) {
                                container.css('background-color', self.getRiskRatioColor(options.data.reEvalRiskRatio));
                                container.append(options.data.reEvalRiskRatio);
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