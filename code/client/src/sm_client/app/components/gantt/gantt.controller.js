// LINT_TAG 4A84EA725BF474817F920BF6094E8E9EE994D8C8D079FC3EFB4C2063E7362C69
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';

let reportService = null;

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
            "start":      task.start ? moment(task.start).format('MM/DD/YYYY hh:mm:ss') : undefined,
            "end":        task.end ? moment(task.end).format('MM/DD/YYYY hh:mm:ss') : undefined,
            "task":       task.title,
            "percentage": task.progress / 100.0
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
    "footerFields": []
}, dataService) {
    let tasks = getGanttTasks(containerName);
    if (reportService == null) {
        reportService = dataService;
    }
    if (reportService != null) {
        $log.info(tasks, exportConfig);
        let params = getRequestParamsForExport(tasks, exportConfig.headerFields, exportConfig.footerFields);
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
            "headerFields": [],
            "footerFields": []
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
                            exportGanttToPdf(ganttContainer, exportConfig);
                        }
                    }
                },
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
 */
export function makeGanttTask(id, parentId, title, startTime, endTime, progress) {
    return {
        id,
        parentId,
        title,
        'start': startTime ? new Date(startTime) : undefined,
        'end':   endTime ? new Date(endTime) : undefined,
        progress
    };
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

export default GanttController;
