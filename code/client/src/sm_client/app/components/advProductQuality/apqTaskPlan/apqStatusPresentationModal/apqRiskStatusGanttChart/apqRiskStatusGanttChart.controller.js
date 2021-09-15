// LINT_TAG 1294B6DC251DEF25DDC8203DE336560EB8A641BD005F152A39C93465F3CC4CD8
'use strict';
import $log from 'hlog';

import Enums from '../../../../common/enums';
import lodash, { isNil } from 'lodash';
import moment from 'moment';
import { makeGanttTask, GanttController, createHeaderFooterField, makeGanttTaskDependency, makeStripLine } from '../../../../gantt/gantt.controller';

let childScope = {};

class ApqRiskStatusGanttChartController {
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
        if (this.apqRecordWithDetails) {
            let dueDate = this.apqRecordWithDetails.dueDate ? new Date(this.apqRecordWithDetails.dueDate) : undefined;
            let apqExtension = this.apqRecordWithDetails.apqExtension ? new Date(this.apqRecordWithDetails.apqExtension) : undefined;
            let scheduledDate = lodash.max([ dueDate, apqExtension ]);
            if (scheduledDate) {
                dateString =  moment(scheduledDate).format('MM/DD/YYYY');
            }
        }
        return dateString;
    }

    initialize(apqTaskList, childTaskListMap, apqRecordWithDetails) {
        this.chartVisible = false;
        this.apqRecordWithDetails = apqRecordWithDetails ? apqRecordWithDetails : {};
        this.apqTaskList = apqTaskList ? apqTaskList : [];
        this.childTaskListMap = childTaskListMap ? childTaskListMap : {};
        this.getCurrentDbDate().then(() => {
            this.ganttChartConfig = this.getGanttConfig();
            this.showGanttChartModal();
        });
    }

    getTaskListForGantt(apqTaskList, childTaskListMap) {
        let parentId = 0;
        let currentId = 1000;
        let ganttTaskList = [];
        apqTaskList.forEach(task => {
            let taskToBeAdded = makeGanttTask(currentId,
                task && task.isHeader == "T" ? 0 : parentId,
                this.getTaskTitle(task),
                this.getStartTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getEndTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getPercentage(task, this.getChildTasks(task, childTaskListMap)),
                this.getColor(task.scheduleStatus, task && task.isHeader ? task.isHeader : null),
                task.dateActionDue,
                this.getScheduleValue(task),
                task.scheduleStatus,
                task.dateCompleted);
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

    getScheduleValue(apqTask) {
        return apqTask.dateActionDue ? moment(apqTask.dateActionDue).format('MM/DD/YYYY hh:mm:ss') : apqTask.daysRequired ? 'Days ' + apqTask.daysRequired : null;
    }

    getDependencyListForGantt(apqTaskList, childTaskListMap, ganttTaskList) {
        let currentId = 0;
        let dependencyList = [];
        apqTaskList.forEach(task => {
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

    getTaskTitle(apqTask) {
        return apqTask.taskCode + (apqTask.taskDesc ? ": " + apqTask.taskDesc : "");
    }

    getChildTasks(apqTask, childTaskListMap) {
        let childTaskList = childTaskListMap[apqTask.tpsn];
        return childTaskList ? childTaskList : [];
    }

    getStartTime(apqTask, childTaskList) {
        let startTime = undefined;
        if (apqTask && apqTask.isHeader == "T") {
            startTime = lodash.min(childTaskList.map(childTask => this.getStartTimeForChildTask(childTask)));
        } else {
            startTime = this.getStartTimeForChildTask(apqTask);
        }
        return startTime;
    }

    getStartTimeForChildTask(apqTask) {
        return apqTask.scheduledStartDate ? new Date(apqTask.scheduledStartDate) : undefined;
    }

    getEndTime(apqTask, childTaskList) {
        let endTime = undefined;
        if (apqTask && apqTask.isHeader == "T") {
            endTime = lodash.max(childTaskList.map(childTask => this.getEndTimeForChildTask(childTask)));
        } else {
            endTime = this.getEndTimeForChildTask(apqTask);
        }
        return endTime;
    }

    getEndTimeForChildTask(apqTask) {
        let dueDate = apqTask.dateActionDue ? new Date(apqTask.dateActionDue) : undefined;
        let dateExtended = apqTask.dateExtended ? new Date(apqTask.dateExtended) : undefined;
        return lodash.max([ dueDate, dateExtended ]);
    }

    getPercentage(apqTask, childTaskList) {
        let percentage = undefined;
        if (apqTask && apqTask.isHeader == "T") {
            percentage = lodash.min(childTaskList.map(childTask => childTask.percentComplete));
        } else {
            percentage = apqTask.percentComplete;
        }
        return percentage;
    }

    getPartNumberAndDescription () {
        let result = this.apqRecordWithDetails.apqPn;
        if (this.apqRecordWithDetails.partDescription) {
            result = result + "    " + this.apqRecordWithDetails.partDescription;
        }
        return result;
    }

    getHeaderFields() {
        return [
            createHeaderFooterField(this.lang.APQ_NUMBER, this.apqRecordWithDetails.apqnumber),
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
        ganttChartConfig.onContextMenuPreparing = (e) => {
            e.cancel = true;
        };
        let ganttTaskList = this.getTaskListForGantt(this.apqTaskList, this.childTaskListMap);
        let parentIdxList = [];
        let taskIdx = 0;
        ganttTaskList.forEach(task => {
            if (task.parentId === 0) {
                parentIdxList.push(taskIdx);
            }
            taskIdx++;
        });
        ganttChartConfig.tasks.dataSource = ganttTaskList;
        ganttChartConfig.dependencies.dataSource = this.getDependencyListForGantt(this.apqTaskList, this.childTaskListMap, ganttTaskList);
        ganttChartConfig.columns = [
            {
                "dataField": "title",
                "caption":   this.lang.TASK,
                "width":     180,
                "alignment": "center"
            },
            {
                "dataField":    "schedule",
                "caption":      this.lang.SCHEDULE,
                "width":        120,
                "alignment":    "center",
                "cellTemplate": (container, options) => {
                    container[0].innerText = options.data.schedule;
                    if (options.data.scheduleStatus == "Late") {
                        container.css('background-color', '#ff3333');
                    }
                }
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
            angular.element("#apqStatusGanttChartModal").modal("show");
        }, 100);
    }

    hideGanttChartModal() {
        this.chartVisible = false;
        angular.element("#apqStatusGanttChartModal").modal("hide");
    }

    getColor(scheduleStatus) {
        switch (scheduleStatus) {
            case 'Pending':
                return '#ffff00';
            case 'Late':
                return '#ff3333';
            case null:
            case "":
            default:
                return '#3693F8';
        }
    }
}

export function openApqRiskStatusGanttChartModal(apqTaskList, childTaskListMap, apqRecordWithDetails) {
    childScope.initialize(apqTaskList, childTaskListMap, apqRecordWithDetails);
}

export default ApqRiskStatusGanttChartController;
