// LINT_TAG 20B01B13C839C38DCAB4B571EEA51CBB0927D431E1BF593A50E061813F833DE3
'use strict';

class ApqTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqTaskCodeGridColumns(lang) {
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
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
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

    getApqTaskPlanGridColumns ( lang, self, $scope, $compile ) {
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
                    if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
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
                    if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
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
                    if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openRiskAssessmentModal(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append($compile(template)($scope));
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'riskAssessmentReq',
                "caption":            lang.RISK_ASSESMENT_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.riskAssessmentReq == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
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
                    if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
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
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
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
            {
                "alignment":    "center",
                "dataField":    'scheduleStatus',
                "caption":      lang.SCHEDULE_STATUS,
                "allowEditing": self.domain.apqData.apqType.scheduleAutomation == "M",
                "cellTemplate": function ( container, options ) {
                    container[0].innerText = options.data.scheduleStatus;
                    if (self.isNullOrEmpty(options.data.dateCompleted)) {
                        if (options.data.scheduleStatus == 'Pending') {
                            container.addClass('tip-yellow-background');
                        } else if (options.data.scheduleStatus == 'Late') {
                            container.addClass('tip-red-background');
                        }
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'approvalRequired',
                "caption":            lang.APPROVAL_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvalRequired == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'approvedBy',
                "dataType":     'string',
                "caption":      lang.APPROVED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.approvedBy) {
                        container.append(`${options.data.approvedBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drillDownInfo(${options.rowIndex}, 'approvedBy')"></i>`)($scope));
                    }
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateApproved',
                "caption":      lang.DATE_APPROVED,
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    getApqTaskCodeList(request) {
        return this.dataService.getDmTaskCodeList(request).then(result => result.data);
    }

    getApqTaskPlanTemplateList(request) {
        return this.dataService.getGTaskPlanTemplates(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveApqTaskPlans(request) {
        return this.dataService.saveApqTaskPlans(request).then(result => result.data);
    }

    getApqTaskPlanList ( request ) {
        return this.dataService.getApqTaskPlanList( request ).then( result => result.data );
    }

    getApqTypeTaskPlanTempRelList(request) {
        return this.dataService.getApqTypeTaskPlanTempRelList(request).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqTaskPlanService(dataService);
    }
}

ApqTaskPlanService.factory.$inject = [ 'dataService' ];

export default ApqTaskPlanService;