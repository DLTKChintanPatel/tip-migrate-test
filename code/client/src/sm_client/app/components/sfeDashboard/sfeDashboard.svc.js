// LINT_TAG C9D1078E620E90077D2B55C189DA7BD07820274CA0702B9E9F4B20B44CC8B34A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class SfeDashboardService  {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getOperatorStatus(params) {
        return this.dataService.getOperatorStatus(params).then(result => result.data);
    }

    getOperatorRecentActivity(params) {
        return this.dataService.getOperatorRecentActivity(params).then(result => result.data);
    }

    reorderDashboardRecentActivityRows(params) {
        return this.dataService.getOperatorRecentActivity(params).then(result => result.data);
    }

    getOperatorNcActivity(params) {
        return this.dataService.getOperatorNcActivity(params).then(result => result.data);
    }

    getOperatorSkills(params) {
        return this.dataService.getOperatorSkills(params).then(result => result.data);
    }

    getWorkAssignments(params) {
        return this.dataService.getWorkAssignments(params).then(result => result.data);
    }

    saveSfeOperator(request) {
        return this.dataService.saveSfeOperator(request).then(result => result.data);
    }

    getOperatorStatusGridColumns(lang, self, $scope, $compile) {
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ID,
                "cellTemplate": (container, options) => {
                    let operator = options.data.operator;
                    if (operator === null) {
                        operator = 'Unassgined';
                        container.append(`${operator} `);
                        container.append($compile(`<i class="glyphicon glyphicon-user pull-right show-pointer"></i>`)($scope));
                    } else {
                        container.append(`${options.data.operator} `);
                        container.append($compile(`<i class="glyphicon glyphicon-user pull-right show-pointer"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'operatorName',
                "caption":   lang.OPERATOR_NAME
            },

            {
                "alignment": 'center',
                "dataField": 'operatorCode',
                "caption":   lang.OPERATION_CODE
            },

            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.workOrder);
                    if (options.data.workOrder) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .click(() => {
                                let params = {
                                    "QEValue":  options.data.workOrder,
                                    "QEChoice": "WO"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params.menuAccessMap = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, self.userData.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },

            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'clockOn',
                "caption":   lang.CLOCK_ON,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },

            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'standard',
                "caption":   lang.STANDARD_IN_MINUTES
            },
            {
                "alignment":    'center',
                "dataField":    'timeSpentPercentage',
                "caption":      lang.PERCENTAGE_CONSUMED,
                "cellTemplate": function ( container, options ) {
                    container[0].innerText = options.data.timeSpentPercentage;
                    if (options.data.timeSpentPercentage > '100') {
                        container.addClass('tip-red-background');
                        container[0].innerText = options.data.timeSpentPercentage + "%";
                    } else if (options.data.timeSpentPercentage >= '90' && options.data.timeSpentPercentage < 100)  {
                        container.addClass('tip-yellow-background');
                        container[0].innerText = options.data.timeSpentPercentage + "%";
                    } else if (options.data.timeSpentPercentage < 90 ) {
                        container.addClass('tip-green-background');
                        container[0].innerText = options.data.timeSpentPercentage + "%";
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'clockOff',
                "dataType":  'datetime',
                "caption":   lang.CLOCK_OFF,
            },
        ];
        return columns;
    }

    getOperatorRecentActivityGridColumns(lang, self, $scope, $compile) {
        let thisSvc = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'operatorCode',
                "caption":   lang.OPERATION_CODE
            },

            {
                "alignment": 'center',
                "dataField": 'clockOn',
                "dataType":  'Date',
                "caption":   lang.CLOCK_ON
            },

            {
                "alignment": 'center',
                "dataField": 'clockOff',
                "dataType":  'Date',
                "caption":   lang.CLOCK_OFF,
            },

            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.workOrder);
                    if (options.data.workOrder) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .click(() => {
                                let params = {
                                    "QEValue":  options.data.workOrder,
                                    "QEChoice": "WO"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params.menuAccessMap = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'standard',
                "caption":   lang.STANDARD
            },
            {
                "alignment":    'center',
                "dataField":    'timeSpentPercentage',
                "caption":      lang.PERCENTAGE_CONSUMED,
                "cellTemplate": function ( container, options ) {
                    container[0].innerText = options.data.timeSpentPercentage;
                    if (options.data.timeSpentPercentage > '100') {
                        container.addClass('tip-red-background');
                        container[0].innerText = options.data.timeSpentPercentage + "%";
                    } else if (options.data.timeSpentPercentage >= '90' && options.data.timeSpentPercentage < 100)  {
                        container.addClass('tip-yellow-background');
                        container[0].innerText = options.data.timeSpentPercentage + "%";
                    } else if (options.data.timeSpentPercentage < 90 ) {
                        container.addClass('tip-green-background');
                        container[0].innerText = options.data.timeSpentPercentage + "%";
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },

        ];
        return columns;
    }

    getOperatorNcActivityGridColumns(lang, self, $scope, $compile) {
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ncNumber',
                "caption":      lang.NONCONFORMANCE_NUMBER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncNumber);
                    if (options.data.ncNumber) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .click(() => {
                                let params = {
                                    "queryType":           "NC",
                                    "isEnabledDoneButton": true,
                                    "stateToReturn":       'app.dashboard'
                                };

                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    115,
                                            "operationValue": "3",
                                            "criteriaValue":  [ options.data.ncNumber ]
                                        }
                                    ]
                                };
                                params.conditions = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params.menuAccessMap = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'operatorCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'responsible',
                "caption":   lang.RESPONSIBLE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.NC_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanAssignTo',
                "caption":   lang.TASK_PLAN_ASSIGNED_TO
            },
            {
                "alignment":          'center',
                "dataField":          'taskPlan',
                "dataType":           'boolean',
                "caption":            lang.TASK_PLAN,
                "calculateCellValue": (data) => {
                    return (data.taskCode != null && data.taskCode != '' && data.taskCode != undefined);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            }
        ];

        return columns;
    }

    getOperatorSkillsGridColumns(lang, self, $scope, $compile) {
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skill',
                "caption":   lang.SKILL
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_OBTAINED
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_EXPIRES,
            },
            {
                "alignment": 'center',
                "dataField": 'classScheduledDate',
                "dataType":  'date',
                "caption":   lang.CLASS_SCHEDULED_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "dataType":  'datetime',
                "caption":   lang.DATE_SKILL_EXTENDED
            }
        ];
        return columns;
    }

    getWorkAssignmentsGridColumns(lang, self, $scope, $compile) {
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'operator',
                "allowEditing": true,
                "caption":      lang.OPERATOR_ASSIGNED,
                "cellTemplate": (container, options) => {
                    if (options.data.operator) {
                        container.append(`${options.data.operator} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-user show-pointer" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                    }
                    // if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
                    if (options.data.isHeader !== "T") {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillPersonnelFindFormModal(${options.data.workOrderOperationStepsPk})"></i>`)($scope));
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "allowEditing": false,
                "caption":      lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": false,
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.workOrder);
                    if (options.data.workOrder) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .click(() => {
                                let params = {
                                    "QEValue":  options.data.workOrder,
                                    "QEChoice": "WO"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params.menuAccessMap = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'skillsRequired',
                "allowEditing": false,
                "caption":      lang.SKILLS_REQUIRED,
            },
            {
                "alignment":    'center',
                "dataField":    'workCenter',
                "allowEditing": false,
                "caption":      lang.WORK_CENTER
            },
            {
                "alignment":    'center',
                "dataField":    'dateCompletionSchedule',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang.DATE_COMPLETION_SCHEDULED
            },
            {
                "alignment":    'center',
                "dataField":    'sfePriority',
                "allowEditing": false,
                "caption":      lang.SFE_PRIORITY
            },
            {
                "alignment":    'center',
                "dataField":    'orderQty',
                "allowEditing": false,
                "caption":      lang.ORDER_QTY
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "allowEditing": false,
                "caption":      lang.STEP_ORDER_DESC
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "allowEditing": false,
                "caption":      lang.STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "allowEditing": false,
                "caption":      lang.STEP_ORDER_SUB
            },
            {
                "alignment":    'center',
                "dataField":    'prioritySequence',
                "allowEditing": false,
                "caption":      lang.PRIORITY_SEQUENCE
            }

        ];
        return columns;
    }

    navigateToScreen(self, businessUnit, navigateToState, params) {
        let menuAccessMap = lodash.get(self.userData, 'menuAccessMap');
        let menuItem = lodash.get(params, 'menuAccessMap');
        let haveAccessPermission = this.checkNavigatePermissionToState(self, menuAccessMap, menuItem);
        if (businessUnit === self.userData.businessUnit && haveAccessPermission) {
            self.$state.go(navigateToState, { "data": { "params": params } } );
        } else if (businessUnit === self.userData.businessUnit && !haveAccessPermission) {
            self.warningMessage = self.vari[0].NO_ACCESS;
            angular.element('#warningMess').modal('show');
            return;
        }
    }

    checkNavigatePermissionToState(self, menuAccessMap, menuItem) {
        return (!self.isNullOrEmpty(menuAccessMap) && !self.isNullOrEmpty(menuItem)
            && menuAccessMap[menuItem] && menuAccessMap[menuItem].accessType !== 'N');
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SfeDashboardService(dataService);
    }
}
SfeDashboardService.factory.$inject = [ 'dataService' ];
export default SfeDashboardService;
