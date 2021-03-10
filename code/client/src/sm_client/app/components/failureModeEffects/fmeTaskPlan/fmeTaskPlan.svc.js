// LINT_TAG C229372149D30FA803D3984A361ED0B0464F9981B95264C6B111AF7788C18EAB
'use strict';

class FmeTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeTaskCodeGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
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

    getFmeTaskPlanGridColumns ( lang, self, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'taskCode',
                "caption":      lang.TASK_CODE,
                "allowEditing": true,
                "cellTemplate": (container, options) => {
                    if (options.data.taskCode) {
                        container.append(`${options.data.taskCode} `);
                    }
                    if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDmTaskCodeFindForm(${options.rowIndex})"></i>`)($scope));
                    }
                },
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.taskCode,
                            "onValueChanged": (e) => {
                                self.validateAndSetTaskCode(e.value, options.rowIndex, cellElement, self);
                            }
                        });
                    if (!self.isScreenReadOnly()) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDmTaskCodeFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang.TASK_CODE_DESC,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isHeader',
                "caption":            lang.HEADER,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isHeader == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'percentComplete',
                "caption":       lang.PERCENT_COMPLETE,
                "allowEditing":  true,
                "dataType":      "number",
                "editorOptions": {
                    "min": 0,
                    "max": 100
                }
            },
            {
                "alignment":        'center',
                "dataField":        'taskSequence',
                "caption":          lang.TASK_SEQUENCE,
                "allowEditing":     true,
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.taskSequence,
                            "onValueChanged": (e) => {
                                if (self.validateTaskSequence(e.value, options.rowIndex, cellElement, self)) {
                                    options.setValue(e.value);
                                }
                            }
                        });
                }
            },
            {
                "alignment":    'center',
                "dataField":    'riskAssessmentLevel',
                "caption":      lang.RISK_ASSESSMENT_LEVEL,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.riskAssessmentLevel) {
                        container.append(`${options.data.riskAssessmentLevel} `);
                    }
                    if (!self.isScreenReadOnly()) {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openRiskAssessmentModal(${options.rowIndex})"></i>`)($scope));
                    }
                },
                "editCellTemplate": (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.riskAssessmentLevel,
                            "onValueChanged": (e) => {
                                options.setValue(e.value);
                            }
                        });
                    if (!self.isScreenReadOnly()) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openRiskAssessmentModal(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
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
                    if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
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
                                options.setValue(e.value);
                            }
                        });
                    if (!self.isScreenReadOnly()) {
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
                "dataField": 'scheduledStartDate',
                "caption":   lang.SCHEDULED_START_DATE,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'daysRequired',
                "caption":   lang.DAYS_REQUIRED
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
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang.NEXT_ESC_DATE,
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
                "dataField":    'extendedBy',
                "caption":      lang.EXTENDED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isTaskPlanTextRevised',
                "caption":            lang.IS_TEXT_REVISED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isTaskPlanTextRevised == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    getFmeTaskCodeList(request) {
        return this.dataService.getDmTaskCodeList(request).then(result => result.data);
    }

    getFmeTaskPlanTemplateList(request) {
        return this.dataService.getGTaskPlanTemplates(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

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