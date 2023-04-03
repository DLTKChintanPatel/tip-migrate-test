import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { SFEDashboardOperatorRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEDashboardOperatorRequestDTO.model';
import { SFEDashboardRecentActivityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEDashboardRecentActivityRequestDTO.model';
import { SFEDashboardSaveOperatorRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEDashboardSaveOperatorRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class SfeDashboardService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getOperatorStatus(params: SFEDashboardOperatorRequestDTO){
        return this.angularDataService.getOperatorStatus(params)
            .pipe(map(response => response.body));
    }

    getOperatorRecentActivity(params: SFEDashboardRecentActivityRequestDTO){
        return this.angularDataService.getOperatorRecentActivity(params)
            .pipe(map(response => response.body));
    }

    reorderDashboardRecentActivityRows(params: SFEDashboardRecentActivityRequestDTO){
        return this.angularDataService.getOperatorRecentActivity(params)
            .pipe(map(response => response.body));
    }

    getOperatorNcActivity(params: SFEDashboardRecentActivityRequestDTO) {
        return this.angularDataService.getOperatorNcActivity(params)
            .pipe(map(response => response.body));
    }

    getOperatorSkills(params: SFEDashboardRecentActivityRequestDTO) {
        return this.angularDataService.getOperatorSkills(params)
            .pipe(map(response => response.body));
    }

    getWorkAssignments(params: SFEDashboardOperatorRequestDTO) {
        return this.angularDataService.getWorkAssignments(params)
            .pipe(map(response => response.body));
    }

    saveSfeOperator(request: SFEDashboardSaveOperatorRequestDTO) {
        return this.angularDataService.saveSfeOperator(request)
            .pipe(map(response => response.body));
    }

    getOperatorStatusGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ID,
                // "cellTemplate": (container, options) => {//TODO
                //     let operator = options.data.operator;
                //     if (operator === null) {
                //         operator = 'Unassgined';
                //         container.append(`${operator} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-user pull-right show-pointer"></i>`)($scope));
                //     } else {
                //         container.append(`${options.data.operator} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-user pull-right show-pointer"></i>`)($scope));
                //     }
                // }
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
                // "cellTemplate": (container, options) => { //TODO
                //     container.append(options.data.workOrder);
                //     if (options.data.workOrder) {
                //         $('<i/>')
                //             .addClass('glyphicon glyphicon-info-sign pull-right')
                //             .attr('style', 'cursor: pointer')
                //             .click(() => {
                //                 let params = {
                //                     "QEValue":  options.data.workOrder,
                //                     "QEChoice": "WO"
                //                 };
                //                 let navigateToState = 'app.shopfloorexecution.sfelist';
                //                 params.menuAccessMap = 'SFEfrmSfeProcess822';
                //                 thisSvc.navigateToScreen(self, self.userData.businessUnit, navigateToState, params);
                //             })
                //             .appendTo(container);
                //     }
                // }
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
                "cellTemplate": function ( container, options ) { //TODO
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

    getOperatorRecentActivityGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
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
                "dataType":  'date',
                "caption":   lang.CLOCK_ON
            },

            {
                "alignment": 'center',
                "dataField": 'clockOff',
                "dataType":  'date',
                "caption":   lang.CLOCK_OFF,
            },

            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                // "cellTemplate": (container, options) => { //TODO
                //     container.append(options.data.workOrder);
                //     if (options.data.workOrder) {
                //         $('<i/>')
                //             .addClass('glyphicon glyphicon-info-sign pull-right')
                //             .attr('style', 'cursor: pointer')
                //             .click(() => {
                //                 let params = {
                //                     "QEValue":  options.data.workOrder,
                //                     "QEChoice": "WO"
                //                 };
                //                 let navigateToState = 'app.shopfloorexecution.sfelist';
                //                 params.menuAccessMap = 'SFEfrmSfeProcess822';
                //                 thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                //             })
                //             .appendTo(container);
                //     }
                // }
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
                "cellTemplate": function ( container, options ) { //TODO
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

    getOperatorNcActivityGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'ncNumber',
                "caption":      lang.NONCONFORMANCE_NUMBER,
                // "cellTemplate": (container, options) => {
                //     container.append(options.data.ncNumber);
                //     if (options.data.ncNumber) {
                //         $('<i/>')
                //             .addClass('glyphicon glyphicon-info-sign pull-right')
                //             .attr('style', 'cursor: pointer')
                //             .click(() => {
                //                 let params = {
                //                     "queryType":           "NC",
                //                     "isEnabledDoneButton": true,
                //                     "stateToReturn":       'app.dashboard'
                //                 };

                //                 let cond = {
                //                     "relation":   "AND",
                //                     "conditions": [
                //                         {
                //                             "columnValue":    115,
                //                             "operationValue": "3",
                //                             "criteriaValue":  [ options.data.ncNumber ]
                //                         }
                //                     ]
                //                 };
                //                 params.conditions = JSON.stringify(cond);
                //                 let navigateToState = 'app.nonconformance.nclist';
                //                 params.menuAccessMap = 'NCfrmNcProcess65';
                //                 thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                //             })
                //             .appendTo(container);
                //     }
                // }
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

    getOperatorSkillsGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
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

    getWorkAssignmentsGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ASSIGNED,
                // "cellTemplate": (container, options) => {
                //     if (options.data.operator) {
                //         container.append(`${options.data.operator} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-erase pull-right" ng-click="vm.clearOperatorInWorkAssignmentGrid(${options.data.workOrderOperationStepsPk})"></i>`)($scope));
                //     }
                //     // if (!self.isScreenReadOnly() && options.data.isHeader !== "T") {
                //     if (options.data.isHeader !== "T") {
                //         container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillPersonnelFindFormModal(${options.data.workOrderOperationStepsPk})"></i>`)($scope));
                //     }
                // },
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                // "cellTemplate": (container, options) => {
                //     container.append(options.data.workOrder);
                //     if (options.data.workOrder) {
                //         $('<i/>')
                //             .addClass('glyphicon glyphicon-info-sign pull-right')
                //             .attr('style', 'cursor: pointer')
                //             .click(() => {
                //                 let params = {
                //                     "QEValue":  options.data.workOrder,
                //                     "QEChoice": "WO"
                //                 };
                //                 let navigateToState = 'app.shopfloorexecution.sfelist';
                //                 params.menuAccessMap = 'SFEfrmSfeProcess822';
                //                 thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                //             })
                //             .appendTo(container);
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'skillsRequired',
                "caption":   lang.SKILLS_REQUIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompletionSchedule',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETION_SCHEDULED
            },
            {
                "alignment": 'center',
                "dataField": 'sfePriority',
                "caption":   lang.SFE_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.STEP_ORDER_SUB
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang.PRIORITY_SEQUENCE
            }

        ];
        return columns;
    }
}