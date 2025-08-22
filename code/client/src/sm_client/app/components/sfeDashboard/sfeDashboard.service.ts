import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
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
				"id":	'sfeDashboardGrid1',
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ID,
                "cellTemplate": "operatorIdViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid2',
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
                "cellTemplate": "operatorStatusWorkOrderViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid3',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
				"id":	'sfeDashboardGrid4',
                "alignment": 'center',
                "dataField": 'clockOn',
                "caption":   lang.CLOCK_ON,
            },
            {
				"id":	'sfeDashboardGrid5',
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
				"id":	'sfeDashboardGrid6',
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.DURATION
            },
            {
				"id":	'sfeDashboardGrid7',
                "alignment": 'center',
                "dataField": 'standard',
                "caption":   lang.STANDARD_IN_MINUTES
            },
            {
				"id":	'sfeDashboardGrid8',
                "alignment":    'center',
                "dataField":    'timeSpentPercentage',
                "caption":      lang.PERCENTAGE_CONSUMED,
                "cellTemplate": "operatorStatusPercentageConsumedViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid9',
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
				"id":	'sfeDashboardGrid10',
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
				"id":	'sfeDashboardGrid11',
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR_NAME
            },
            {
				"id":	'sfeDashboardGrid12',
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
                "cellTemplate": "recentActivityWorkOrderViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid13',
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.DURATION
            },
            {
				"id":	'sfeDashboardGrid14',
                "alignment": 'center',
                "dataField": 'standard',
                "caption":   lang.STANDARD
            },
            {
				"id":	'sfeDashboardGrid15',
                "alignment":    'center',
                "dataField":    'timeSpentPercentage',
                "caption":      lang.PERCENTAGE_CONSUMED,
                "cellTemplate": "recentActivityPercentageConsumedViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid16',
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
				"id":	'sfeDashboardGrid17',
                "alignment":    'center',
                "dataField":    'ncNumber',
                "caption":      lang.NONCONFORMANCE_NUMBER,
                "cellTemplate": "ncNumberViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid18',
                "alignment": 'center',
                "dataField": 'operatorCode',
                "caption":   lang.OPERATION_CODE
            },
            {
				"id":	'sfeDashboardGrid19',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
				"id":	'sfeDashboardGrid20',
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang.AUTHOR
            },
            {
				"id":	'sfeDashboardGrid21',
                "alignment": 'center',
                "dataField": 'responsible',
                "caption":   lang.RESPONSIBLE
            },
            {
				"id":	'sfeDashboardGrid22',
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
				"id":	'sfeDashboardGrid23',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
				"id":	'sfeDashboardGrid24',
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.NC_STATUS
            },
            {
				"id":	'sfeDashboardGrid25',
                "alignment": 'center',
                "dataField": 'taskPlanAssignTo',
                "caption":   lang.TASK_PLAN_ASSIGNED_TO
            },
            {
				"id":	'sfeDashboardGrid26',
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
				"id":	'sfeDashboardGrid27',
                "alignment": 'center',
                "dataField": 'skill',
                "caption":   lang.SKILL
            },
            {
				"id":	'sfeDashboardGrid28',
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_OBTAINED
            },
            {
				"id":	'sfeDashboardGrid29',
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_EXPIRES,
            },
            {
				"id":	'sfeDashboardGrid30',
                "alignment": 'center',
                "dataField": 'classScheduledDate',
                "dataType":  'date',
                "caption":   lang.CLASS_SCHEDULED_DATE
            },
            {
				"id":	'sfeDashboardGrid31',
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
				"id":	'sfeDashboardGrid32',
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ASSIGNED,
                "cellTemplate": "operatorAssignedViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid33',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
				"id":	'sfeDashboardGrid34',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
				"id":	'sfeDashboardGrid35',
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": "workAssignmentsWorkOrderViewTemplate"
            },
            {
				"id":	'sfeDashboardGrid36',
                "alignment": 'center',
                "dataField": 'skillsRequired',
                "caption":   lang.SKILLS_REQUIRED,
            },
            {
				"id":	'sfeDashboardGrid37',
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
				"id":	'sfeDashboardGrid38',
                "alignment": 'center',
                "dataField": 'dateCompletionSchedule',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETION_SCHEDULED
            },
            {
				"id":	'sfeDashboardGrid39',
                "alignment": 'center',
                "dataField": 'sfePriority',
                "caption":   lang.SFE_PRIORITY
            },
            {
				"id":	'sfeDashboardGrid40',
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QTY
            },
            {
				"id":	'sfeDashboardGrid41',
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
				"id":	'sfeDashboardGrid42',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
				"id":	'sfeDashboardGrid43',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.STEP_ORDER_SUB
            },
            {
				"id":	'sfeDashboardGrid44',
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang.PRIORITY_SEQUENCE
            }

        ];
        return columns;
    }
}