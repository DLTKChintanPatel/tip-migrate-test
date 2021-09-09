// LINT_TAG 1474A1F82FCA754223AD45E16F95884F8D3F1E48308C4B089F195976A8BFDF2C
'use strict';
import $log from 'hlog';

import Enums from '../../../../common/enums';
import lodash, { isNil } from 'lodash';
import moment from 'moment';
import { makeGanttTask, GanttController, createHeaderFooterField, makeGanttTaskDependency, makeStripLine } from '../../../../gantt/gantt.controller';

let childScope = {};

class CmRiskStatusGanttChartController {
    constructor(dataService, $scope, $timeout, messageDialogBoxService) {
        this.dataService = dataService;
        this.$scope = $scope;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.ganttContainer = "APQ_RISK_STATUS_GANTT_CONTAINER";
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

    getApqScheduledDate() {
        let dateString = "";
        if (this.cmRecordWithDetails) {
            let dueDate = this.cmRecordWithDetails.dueDate ? new Date(this.cmRecordWithDetails.dueDate) : undefined;
            let cmExtension = this.cmRecordWithDetails.cmExtension ? new Date(this.cmRecordWithDetails.cmExtension) : undefined;
            let scheduledDate = lodash.max([ dueDate, cmExtension ]);
            if (scheduledDate) {
                dateString =  moment(scheduledDate).format('MM/DD/YYYY');
            }
        }
        return dateString;
    }

    initialize(cmTaskList, childTaskListMap, cmRecordWithDetails) {
        this.chartVisible = false;
        this.cmRecordWithDetails = cmRecordWithDetails ? cmRecordWithDetails : {};
        this.cmTaskList = cmTaskList ? cmTaskList : [];
        this.childTaskListMap = childTaskListMap ? childTaskListMap : {};
        this.getCurrentDbDate().then(() => {
            this.ganttChartConfig = this.getGanttConfig();
            this.showGanttChartModal();
        });
    }

    getTaskListForGantt(cmTaskList, childTaskListMap) {
        let parentId = 0;
        let currentId = 1000;
        let ganttTaskList = [];
        cmTaskList.forEach(task => {
            let taskToBeAdded = makeGanttTask(currentId,
                task && task.isHeader == "T" ? 0 : parentId,
                this.getTaskTitle(task),
                this.getStartTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getEndTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getPercentage(task, this.getChildTasks(task, childTaskListMap)),
                this.getColor(task.scheduleStatus, task && task.isHeader ? task.isHeader : null),
                task.dateActionDue, );
            if (taskToBeAdded) {
                ganttTaskList.push(taskToBeAdded);
                if (task && task.isHeader == "T") {
                    parentId = currentId;
                }
                currentId = currentId + 1;
            }
        });
        return ganttTaskList;
    }

    getDependencyListForGantt(cmTaskList, childTaskListMap, ganttTaskList) {
        let currentId = 0;
        let dependencyList = [];
        cmTaskList.forEach(task => {
            let parentTask = ganttTaskList.find(x => x.title === this.getTaskTitle(task));
            if (parentTask && parentTask.id > -1) {
                let childTaskList = childTaskListMap[task.tpsn];
                if (childTaskList) {
                    childTaskList.forEach(task => {
                        let childTask = ganttTaskList.find(x => x.title === this.getTaskTitle(task) && x.parentId === parentTask.id);
                        if (childTask) {
                            dependencyList.push(makeGanttTaskDependency(childTask.id ? childTask.id : currentId, parentTask.id, null, '0'));
                            currentId += 1;
                        }
                    });
                } else {
                    dependencyList.push(makeGanttTaskDependency(currentId, parentTask.id, null, '0'));
                    currentId += 1;
                }
            }
        });
        return dependencyList;
    }

    getStripLines(ganttTaskList) {
        let stripLines = [];
        ganttTaskList.forEach((task) => {
            if (task.parentId == 0) {
                stripLines.push(makeStripLine(task.title, task.start, task.end, "progress-line"));
            }
        });
        return stripLines;
    }

    getTaskTitle(cmTask) {
        return cmTask.taskCode + (cmTask.taskDesc ? ": " + cmTask.taskDesc : "");
    }

    getChildTasks(cmTask, childTaskListMap) {
        let childTaskList = childTaskListMap[cmTask.tpsn];
        return childTaskList ? childTaskList : [];
    }

    getStartTime(cmTask, childTaskList) {
        let startTime = undefined;
        if (cmTask && cmTask.isHeader == "T") {
            startTime = lodash.min(childTaskList.map(childTask => this.getStartTimeForChildTask(childTask)));
        } else {
            startTime = this.getStartTimeForChildTask(cmTask);
        }
        return startTime;
    }

    getStartTimeForChildTask(cmTask) {
        return cmTask.scheduledStartDate ? new Date(cmTask.scheduledStartDate) : undefined;
    }

    getEndTime(cmTask, childTaskList) {
        let endTime = undefined;
        if (cmTask && cmTask.isHeader == "T") {
            endTime = lodash.max(childTaskList.map(childTask => this.getEndTimeForChildTask(childTask)));
        } else {
            endTime = this.getEndTimeForChildTask(cmTask);
        }
        return endTime;
    }

    getEndTimeForChildTask(cmTask) {
        let dueDate = cmTask.dateActionDue ? new Date(cmTask.dateActionDue) : undefined;
        let dateExtended = cmTask.dateExtended ? new Date(cmTask.dateExtended) : undefined;
        return lodash.max([ dueDate, dateExtended ]);
    }

    getPercentage(cmTask, childTaskList) {
        let percentage = undefined;
        if (cmTask && cmTask.isHeader == "T") {
            percentage = lodash.min(childTaskList.map(childTask => childTask.percentComplete));
        } else {
            percentage = cmTask.percentComplete;
        }
        return percentage;
    }

    getPartNumberAndDescription () {
        let result = this.cmRecordWithDetails.cmPn;
        if (this.cmRecordWithDetails.partDescription) {
            result = result + "    " + this.cmRecordWithDetails.partDescription;
        }
        return result;
    }

    getHeaderFields() {
        return [
            createHeaderFooterField(this.lang.APQ_NUMBER, this.cmRecordWithDetails.cmnumber),
            createHeaderFooterField(this.lang.PART_NUMBER, this.getPartNumberAndDescription()),
        ];
    }

    getFooterFields() {
        return [
            createHeaderFooterField(this.lang.APQ_SCHEDULED_COMPLETION_DATE, this.getApqScheduledDate()),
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
        ganttChartConfig.allowSelection = false;
        let ganttTaskList = this.getTaskListForGantt(this.cmTaskList, this.childTaskListMap);
        let parentIdxList = [];
        let taskIdx = 0;
        ganttTaskList.forEach(task => {
            if (task.parentId === 0) {
                parentIdxList.push(taskIdx);
            }
            taskIdx++;
        });
        ganttChartConfig.tasks.dataSource = ganttTaskList;
        ganttChartConfig.dependencies.dataSource = this.getDependencyListForGantt(this.cmTaskList, this.childTaskListMap, ganttTaskList);
        ganttChartConfig.columns = [
            {
                "dataField": "title",
                "caption":   this.lang.TASK,
                "width":     300,
                "alignment": "center"
            }
        ];

        let self = this;

        ganttChartConfig.onContentReady = e =>{
            let taskElementList = document.getElementsByClassName('dx-gantt-task');
            parentIdxList.forEach(idx => {
                if (taskElementList[idx]) {
                    taskElementList[idx].className.replace(' dx-gantt-parent', '');
                    taskElementList[idx].className += ' dx-gantt-parent';
                }
            });
        };

        return ganttChartConfig;
    }

    showGanttChartModal() {
        this.chartVisible = false;
        this.$timeout(() => {
            this.chartVisible = true;
            this.ganttChartConfig = this.getGanttConfig();
            angular.element("#cmStatusGanttChartModal").modal("show");
        }, 100);
    }

    hideGanttChartModal() {
        this.chartVisible = false;
        angular.element("#cmStatusGanttChartModal").modal("hide");
    }

    getColor(scheduleStatus, isHeader) {
        switch (scheduleStatus) {
            case 'Pending':
                return '#ffff00';
            case 'Late':
                return '#ff3333';
            case null:
            case "":
            default:
                return isHeader === "T" ? '#66ff66' : '#3693F8';
        }
    }
}

export function openApqRiskStatusGanttChartModal(cmTaskList, childTaskListMap, cmRecordWithDetails) {
    childScope.initialize(cmTaskList, childTaskListMap, cmRecordWithDetails);
}

export default CmRiskStatusGanttChartController;
