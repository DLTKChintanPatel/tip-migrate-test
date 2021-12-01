// LINT_TAG 93536727F3C578EAF04C17DE9867E4AF8D2763EAB518697CFB914F15743C0FFF
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';

let reportService = null;
let APPEND_SPACE = " ";

export function getGanttInstance ( containerName ) {
    return $( '#' + containerName ).dxGantt( 'instance' );
}

export function getGanttTasks(containerName) {
    let ganttInstance = getGanttInstance(containerName);
    let taskList = [];
    if (ganttInstance) {
        taskList = ganttInstance._tasks;
    }
    return taskList;
}

export function getRequestParamsForExport(taskList, headerFields, footerFields) {
    let clonedTaskList = lodash.cloneDeep(taskList);
    clonedTaskList = clonedTaskList.map(task => {
        return {
            "id":         task.id,
            "parentId":   task.parentId,
            "start":      task.start ? moment(task.start).format('MM/DD/YYYY HH:mm:ss') : undefined,
            "end":        task.end ? moment(task.end).format('MM/DD/YYYY HH:mm:ss') : undefined,
            "task":       task.title,
            "percentage": task.progress / 100.0,
            "color":      task.color //This color is being used to populate color in the gantt chart report.
        };
    });
    return  {
        "ganttChartTaskData": clonedTaskList,
        headerFields,
        footerFields
    };
}

export function createHeaderFooterField(fieldLabel, fieldValue) {
    return { fieldLabel, fieldValue };
}

export function exportGanttToPdf (containerName, exportConfig = {
    "headerFields": [],
    "footerFields": [],
    "tasks":        null
}, dataService) {
    let tasks = exportConfig.tasks;
    if (!tasks) {
        tasks = getGanttTasks(containerName);
    }
    if (reportService == null) {
        reportService = dataService;
    }
    if (reportService != null) {
        $log.info(tasks, exportConfig);
        let taskListWithUniqueTaskTitle = appendSpaceToMakeUniqueTaskTitle(tasks);
        let params = getRequestParamsForExport(taskListWithUniqueTaskTitle, exportConfig.headerFields, exportConfig.footerFields);
        reportService.exportGanttChart(params).then(result => {
            let contentDispositionHeader = result.headers('Content-Disposition');
            let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            let file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
        });
    } else {
        $log.info("Report cannot be exported. No data service found.");
    }
}

export class GanttController {
    constructor (dataService) {
        this.name = 'gantt';
        this.ganttDefaultConfig = null;
        if (dataService) {
            reportService = dataService;
        }
    }

    getGanttDefaultConfig (ganttContainer, { showProgressLine, currentProgressDate, exportConfig } = {
        "showProgressLine":    false,
        "currentProgressDate": undefined,
        "exportConfig":        {
            "headerFields":            [],
            "footerFields":            [],
            "exportGanttToPdfOnClick": null
        }
    }) {
        let toolbarItems = [
            "zoomIn",
            "zoomOut"
        ];
        if (exportConfig) {
            toolbarItems.push(...[
                "separator",
                {
                    "widget":  "dxButton",
                    "options": {
                        "text":        "Export to PDF",
                        "icon":        "export",
                        "stylingMode": "text",
                        "onClick":     function () {
                            if (exportConfig.exportGanttToPdfOnClick) {
                                exportConfig.exportGanttToPdfOnClick();
                            } else {
                                exportGanttToPdf(ganttContainer, exportConfig);
                            }
                        }
                    }
                }
            ]);
        }
        this.ganttDefaultConfig = {
            "tasks": {
                "dataSource": []
            },
            "dependencies": {
                "dataSource": []
            },
            "resources": {
                "dataSource": []
            },
            "resourceAssignments": {
                "dataSource": []
            },
            "editing": {
                "enabled": false
            },
            "taskTitlePosition": 'none', // 'inside' | 'outside'| 'none'
            "showRowLines":      false,
            "height":            500,
            "toolbar":           {
                "items": toolbarItems
            },
            "columns": [],
        };
        if (showProgressLine) {
            this.ganttDefaultConfig.stripLines = [ {
                "title":    "Progress Line",
                "start":    currentProgressDate,
                "cssClass": "progress-line"
            } ];
        }
        return this.ganttDefaultConfig;
    }
}

/**
 *
 * @param {*} id unique id of task
 * @param {*} parentId id of parent task
 * @param {*} title title of the task
 * @param {*} startTime start time of the task
 * @param {*} endTime end time of the task
 * @param {*} progress range 0 to 100, current progress of the task
 * @param {*} color intended color of the bar
 * @param {*} milestoneTime time value specified for a milestone task(Diamond on the chart)
 * @param {*} schedule value for schedule column
 * @param {*} scheduleStatus schedule status of the task
 * @param {*} dateCompleted completed date of the task
 * @param {*} dateExtended extended date of the task
 * @param {*} daysRequired days required of the task
 */
export function makeGanttTask(id, parentId, title, startTime, endTime, progress, color, milestoneTime, schedule,
    scheduleStatus, dateCompleted, dateExtended, daysRequired) {
    if (!startTime && !endTime) {
        return {
            id,
            parentId,
            title,
            'start':         undefined,
            'end':           undefined,
            progress,
            'color':         undefined,
            schedule,
            scheduleStatus,
            dateExtended,
            'dateActionDue': milestoneTime,
            daysRequired
        };
    } else if (startTime && (!endTime || new Date(startTime) < new Date(endTime))) {
        return {
            id,
            parentId,
            title,
            'start':         new Date(startTime),
            'end':           endTime ? new Date(endTime) : undefined,
            progress,
            'color':         color,
            schedule,
            scheduleStatus,
            dateExtended,
            'dateActionDue': milestoneTime,
            daysRequired
        };
    } else if (milestoneTime || (startTime && endTime && moment(startTime).isSame(endTime))) {
        return {
            id,
            parentId,
            title,
            'start':         milestoneTime ? new Date(milestoneTime) : new Date(startTime),
            'end':           milestoneTime ? new Date(milestoneTime) : new Date(endTime),
            'color':         dateCompleted ? '#000000' : '#3693F8',
            schedule,
            scheduleStatus,
            dateExtended,
            'dateActionDue': milestoneTime,
            daysRequired
        };
    }
}

export function makeGanttTaskDependency(id, predecessorId, successorId, type) {
    return { id, predecessorId, successorId, type };
}

export function makeGanttResource(id, resourceName) {
    return {
        id,
        'text': resourceName
    };
}

export function makeGanttResourceAssignment(id, taskId, resourceId) {
    return { id, taskId, resourceId };
}

export function makeExportConfig(header, footer, legend) {
    return { header, footer, legend };
}

export function makeStripLine(tile, start, end, cssClass) {
    return { tile, start, end, cssClass };
}

export function appendSpaceToMakeUniqueTaskTitle(taskList) {
    let taskListWithUniqueTaskTitle = taskList ? angular.copy(taskList) : [];
    let taskMap = new Map();
    taskListWithUniqueTaskTitle.forEach(taskPlan => {
        if (taskMap.has(taskPlan.title)) {
            let updatedTitle = taskMap.get(taskPlan.title) + APPEND_SPACE;
            taskMap.set(taskPlan.title, updatedTitle);
            taskPlan.title = updatedTitle;
        } else {
            taskMap.set(taskPlan.title, taskPlan.title);
        }
    });
    return taskListWithUniqueTaskTitle;
}

export default GanttController;
