// LINT_TAG CB7B348FF002339EFCD35DBF3C94C69E3F855B11BA55855E037A9A571D3CB489
'use strict';
import $log from 'hlog';

import Enums from '../../../../common/enums';
import lodash from 'lodash';
import moment from 'moment';
import { makeGanttTask, GanttController, createHeaderFooterField } from '../../../../gantt/gantt.controller';

let childScope = {};

class FmeRiskStatusGanttChartController {
    constructor(dataService, $scope, $timeout, messageDialogBoxService) {
        this.dataService = dataService;
        this.$scope = $scope;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.ganttContainer = "FME_RISK_STATUS_GANTT_CONTAINER";
        this.chartVisible = false;
        this.enums = new Enums();
        this.currentDbDate = null;
        childScope = this;
    }

    getCurrentDbDate() {
        let dbDatePromise = Promise.resolve(this.currentDbDate);
        if (!this.currentDbDate) {
            dbDatePromise = this.dataService.getCurrentDBTime()
                .then(result => result.data)
                .then(data => {
                    if (data.currentDate) {
                        this.currentDbDate = new Date(data.currentDate);
                    }
                    return this.currentDbDate;
                });
        }
        return dbDatePromise;
    }

    getFmeScheduledDate() {
        let dateString = "";
        if (this.fmeRecordWithDetails) {
            let dueDate = this.fmeRecordWithDetails.dueDate ? new Date(this.fmeRecordWithDetails.dueDate) : undefined;
            let fmeExtension = this.fmeRecordWithDetails.fmeExtension ? new Date(this.fmeRecordWithDetails.fmeExtension) : undefined;
            let scheduledDate = lodash.max([ dueDate, fmeExtension ]);
            if (scheduledDate) {
                dateString =  moment(scheduledDate).format('MM/DD/YYYY');
            }
        }
        return dateString;
    }

    initialize(fmeTaskList, childTaskListMap, fmeRecordWithDetails) {
        this.chartVisible = false;
        this.fmeRecordWithDetails = fmeRecordWithDetails ? fmeRecordWithDetails : {};
        this.fmeTaskList = fmeTaskList ? fmeTaskList : [];
        this.childTaskListMap = childTaskListMap ? childTaskListMap : {};
        this.getCurrentDbDate().then(() => {
            this.ganttChartConfig = this.getGanttConfig();
            this.showGanttChartModal();
        });
    }

    getTaskListForGantt(fmeTaskList, childTaskListMap) {
        let parentId = 0;
        let currentId = 1000;
        let ganttTaskList = [];
        fmeTaskList.forEach(task => {
            ganttTaskList.push(makeGanttTask(currentId,
                task.isHeader == "T" ? 0 : parentId,
                this.getTaskTitle(task),
                this.getStartTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getEndTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getPercentage(task, this.getChildTasks(task, childTaskListMap)), ));
            if (task.isHeader == "T") {
                parentId = currentId;
            }
            currentId = currentId + 1;
        });
        return ganttTaskList;
    }

    getTaskTitle(fmeTask) {
        return fmeTask.taskCode + (fmeTask.taskDesc ? ": " + fmeTask.taskDesc : "");
    }

    getChildTasks(fmeTask, childTaskListMap) {
        let childTaskList = childTaskListMap[fmeTask.tpsn];
        return childTaskList ? childTaskList : [];
    }

    getStartTime(fmeTask, childTaskList) {
        let startTime = undefined;
        if (fmeTask.isHeader == "T") {
            startTime = lodash.min(childTaskList.map(childTask => this.getStartTimeForChildTask(childTask)));
        } else {
            startTime = this.getStartTimeForChildTask(fmeTask);
        }
        return startTime;
    }

    getStartTimeForChildTask(fmeTask) {
        return fmeTask.scheduledStartDate ? new Date(fmeTask.scheduledStartDate) : undefined;
    }

    getEndTime(fmeTask, childTaskList) {
        let endTime = undefined;
        if (fmeTask.isHeader == "T") {
            endTime = lodash.max(childTaskList.map(childTask => this.getEndTimeForChildTask(childTask)));
        } else {
            endTime = this.getEndTimeForChildTask(fmeTask);
        }
        return endTime;
    }

    getEndTimeForChildTask(fmeTask) {
        let dueDate = fmeTask.dateActionDue ? new Date(fmeTask.dateActionDue) : undefined;
        let dateExtended = fmeTask.dateExtended ? new Date(fmeTask.dateExtended) : undefined;
        return lodash.max([ dueDate, dateExtended ]);
    }

    getPercentage(fmeTask, childTaskList) {
        let percentage = undefined;
        if (fmeTask.isHeader == "T") {
            percentage = lodash.max(childTaskList.map(childTask => childTask.percentComplete));
        } else {
            percentage = fmeTask.percentComplete;
        }
        return percentage;
    }

    getPartNumberAndDescription () {
        let result = this.fmeRecordWithDetails.fmePn;
        if (this.fmeRecordWithDetails.partDescription) {
            result = result + "    " + this.fmeRecordWithDetails.partDescription;
        }
        return result;
    }

    getHeaderFields() {
        return [
            createHeaderFooterField(this.lang.FME_NUMBER, this.fmeRecordWithDetails.fmenumber),
            createHeaderFooterField(this.lang.PART_NUMBER, this.getPartNumberAndDescription()),
        ];
    }

    getFooterFields() {
        return [
            createHeaderFooterField(this.lang.FME_SCHEDULED_COMPLETION_DATE, this.getFmeScheduledDate()),
        ];
    }

    getGanttConfig() {
        let ganttChartConfig = new GanttController().getGanttDefaultConfig(this.ganttContainer, {
            "showProgressLine":    true,
            "currentProgressDate": this.currentDbDate,
            "exportConfig":        {
                "headerFields": this.getHeaderFields(),
                "footerFields": this.getFooterFields()
            }
        });
        ganttChartConfig.tasks.dataSource = this.getTaskListForGantt(this.fmeTaskList, this.childTaskListMap);
        ganttChartConfig.columns = [
            {
                "dataField": "title",
                "caption":   this.lang.TASK,
                "width":     300,
                "alignment": "center"
            }
        ];
        return ganttChartConfig;
    }

    showGanttChartModal() {
        this.chartVisible = false;
        this.$timeout(() => {
            this.chartVisible = true;
            this.ganttChartConfig = this.getGanttConfig();
            angular.element("#fmeStatusGanttChartModal").modal("show");
        }, 100);
    }

    hideGanttChartModal() {
        this.chartVisible = false;
        angular.element("#fmeStatusGanttChartModal").modal("hide");
    }
}

export function openFmeRiskStatusGanttChartModal(fmeTaskList, childTaskListMap, fmeRecordWithDetails) {
    childScope.initialize(fmeTaskList, childTaskListMap, fmeRecordWithDetails);
}

export default FmeRiskStatusGanttChartController;
