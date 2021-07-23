// LINT_TAG CD094F9D8D38BC54934F09EF263989D92AD530D88986D2072D4CA634E13EAB38
'use strict';
import $log from 'hlog';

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
        var lang = self.vari[0];
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR_ID,
                "cellTemplate": (container, options) => {
                   let operator = options.data.operator;
                   if(operator === null) {
                    operator = 'Unassgined'
                    container.append(`${operator} `);
                    container.append($compile(`<i class="glyphicon glyphicon-user pull-right show-pointer" ng-click="vm.loadOperatorGrid(${options.rowIndex}, 'operator')"></i>`)($scope));
                   } else
                   {
                        container.append(`${options.data.operator} `);
                        container.append($compile(`<i class="glyphicon glyphicon-user pull-right show-pointer" ng-click="vm.loadOperatorGrid(${options.rowIndex}, 'operator')"></i>`)($scope));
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
                "caption":      lang.WORK_ORDER
            },

            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'clockOn',
                "caption":      lang.CLOCK_ON,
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
                "caption":   lang.STANDARD
            },
            {
                "alignment": 'center',
                "dataField": 'timeSpentPercentage',
                "caption":   lang.PERCENTAGE_CONSUMED,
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
            }
        ];
        return columns;
    }

    getOperatorRecentActivityGridColumns(lang, self, $scope, $compile) {
        var lang = self.vari[0];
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
                "alignment":    'center',
                "dataField":    'clockOn',
                "dataType" :    'Date',
                "caption":      lang.CLOCK_ON
            },

            {
                "alignment":    'center',
                "dataField":    'clockOff',
                "dataType" :    'Date',
                "caption":      lang.CLOCK_OFF,
            },

            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER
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
                "alignment": 'center',
                "dataField": 'timeSpentPercentage',
                "caption":   lang.PERCENTAGE_CONSUMED,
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
            }

        ];
        return columns;
    }

    getOperatorNcActivityGridColumns(lang, self, $scope, $compile) {
        var lang = self.vari[0];
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncNumber',
                "caption":   lang.NONCONFORMANCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'operatorCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'author',
                "caption":      lang.AUTHOR
            },
            {
                "alignment":    'center',
                "dataField":    'responsible',
                "caption":      lang.RESPONSIBLE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER
            }
        ];

        return columns;
    }

    getOperatorSkillsGridColumns(lang, self, $scope, $compile) {
        var lang = self.vari[0];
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
                "alignment":    'center',
                "dataField":    'dateSkillExpires',
                "dataType":     'date',
                "caption":      lang.DATE_SKILL_EXPIRES,
            },
            {
                "alignment":    'center',
                "dataField":    'classScheduledDate',
                "dataType":     'date',
                "caption":      lang.CLASS_SCHEDULED_DATE
            }
        ];
        return columns;
    }

    getWorkAssignmentsGridColumns(lang, self, $scope, $compile) {
        var lang = self.vari[0];
        let thisSvc = this;
        let Operator;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operator',
                "allowEditing": true,
                "caption":   lang.operator,
                "cellTemplate": (container, options) => {
                    if (options.data.operator) {
                        container.append(`${options.data.operator} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-user show-pointer" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                    }
                    // if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
                    if (options.data.isHeader !== "T") {
                        container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillPersonnelFindFormModal(${options.rowIndex})"></i>`)($scope));
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'skillsRequired',
                "caption":      lang.SKILLS_REQUIRED,
            },
            {
                "alignment":    'center',
                "dataField":    'workCenter',
                "caption":      lang.WORK_CENTER
            },
            {
                "alignment":    'center',
                "dataField":    'dateCompletionSchedule',
                "dataType":     'date',
                "caption":      lang.DATE_COMPLETION_SCHEDULED
            },
            {
                "alignment":    'center',
                "dataField":    'sfePriroity',
                "caption":      lang.SFE_PRIORITY
            },
            {
                "alignment":    'center',
                "dataField":    'orderQty',
                "caption":      lang.ORDER_QTY
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESC
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "caption":      lang.STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "caption":      lang.STEP_ORDER_SUB
            },
            {
                "alignment":    'center',
                "dataField":    'prioritySequence',
                "caption":      lang.PRIORITY_SEQUENCE
            }

        ];
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SfeDashboardService(dataService);
    }
}
SfeDashboardService.factory.$inject = [ 'dataService' ];
export default SfeDashboardService;
