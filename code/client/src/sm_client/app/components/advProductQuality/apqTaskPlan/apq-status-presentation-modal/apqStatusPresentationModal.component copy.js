// LINT_TAG 93433D6B9000FF93BAD3F2D4BD1B46A81E2FD15C1AC693B8D1FFAE9306983993
'use strict';
import $log from 'hlog';

import GridController, { getGridInstance } from '../../../grid/grid.controller';
import { gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import Enums from '../../../common/enums';
import lodash from 'lodash';
import { openApqRiskStatusGanttChartModal } from "./apqRiskStatusGanttChart/apqRiskStatusGanttChart.controller";

let childScope = {};

class ApqStatusPresentationController {
    constructor(dataService, $scope, $timeout, messageDialogBoxService) {
        this.dataService = dataService;
        this.$scope = $scope;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.apqStatusPresentationContainer = "APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER";
        this.gridVisible = false;
        this.enums = new Enums();
        childScope = this;
    }

    initialize(taskList, apqRecordWithDetails) {
        this.apqRecordWithDetails = apqRecordWithDetails ? apqRecordWithDetails : {};
        this.taskList = taskList ? taskList : [];
        this.includeDetails = false;
        this.headerTaskList = this.taskList.filter(row =>  row.isHeader == "T" || row.header == true);
        this.apqStatusPresentationGridConfig = this.getPresentationGridConfig();
        this.taskListForGantt = [];
        this.childTaskListMap = [];
        this.showPresentationModal();
    }

    getPresentationGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getPresentationGridColumns();
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.height = 320;

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            e.component.selectAll();
        };

        return gridConfig;
    }

    getPresentationGridColumns() {
        return [
            {
                "caption":   this.lang.HEADER_TASK,
                "dataField": "taskCode",
                "alignment": "center"
            },
            {
                "caption":   this.lang.DESCRIPTION,
                "dataField": "taskDesc",
                "alignment": "center"
            }
        ];
    }

    getSelectedHeaderTasks() {
        let taskList = gridGetSelectedRowsDataAll(this.apqStatusPresentationContainer);
        return taskList ? taskList : [];
    }

    getChildTasksOfHeader(headerTask) {
        let childTasks = [];
        let matchTask = row => row.tpsn == headerTask.tpsn && row.businessUnit == headerTask.businessUnit;
        let headerTaskIndex = lodash.findIndex(this.taskList, matchTask);
        if (headerTaskIndex >= 0) {
            let nextHeaderIndex = lodash.findIndex(this.taskList, task => task.isHeader == "T", headerTaskIndex + 1);
            if (nextHeaderIndex == -1) {
                nextHeaderIndex = this.taskList.length;
            }
            childTasks = lodash.slice(this.taskList, headerTaskIndex + 1, nextHeaderIndex);
        }
        return childTasks;
    }

    getTasksWithoutPriorHeaderTask() {
        let firstHeaderTaskIndex = lodash.findIndex(this.taskList, task => task.isHeader == "T");
        firstHeaderTaskIndex = firstHeaderTaskIndex < 0 ? this.taskList.length : firstHeaderTaskIndex;
        let tasksWithoutPriorHeaderTask = lodash.slice(this.taskList, 0, firstHeaderTaskIndex);
        return tasksWithoutPriorHeaderTask ? tasksWithoutPriorHeaderTask : [];
    }

    presentationModalOkButtonClicked() {
        let selectedHeaderTaskList = this.getSelectedHeaderTasks();
        this.taskListForGantt = [];
        this.childTaskListMap = {};
        if (this.includeDetails) {
            this.taskListForGantt = this.getTasksWithoutPriorHeaderTask();
        }
        if (selectedHeaderTaskList.length || this.taskListForGantt.length) {
            selectedHeaderTaskList.forEach(headerTask => {
                this.taskListForGantt.push(headerTask);
                let childTaskList = this.getChildTasksOfHeader(headerTask);
                this.childTaskListMap[headerTask.tpsn] = childTaskList;
                if (this.includeDetails) {
                    this.taskListForGantt.push(...childTaskList);
                }
            });
            this.showGanttChart();
        } else {
            let message = "PLEASE_SELECT_AT_LEAST_ONE_HEADER_BEFORE_CONTINUING";
            message = this.lang[message] ? this.lang[message] : message;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    showGanttChart() {
        this.hidePresentationModal();
        openApqRiskStatusGanttChartModal(this.taskListForGantt, this.childTaskListMap, this.apqRecordWithDetails);
    }

    showPresentationModal() {
        let self = this;
        this.gridVisible = false;
        this.$timeout(() => {
            self.gridVisible = true;
            angular.element("#apqStatusPresentationModal").modal("show");
        }, 10);
    }

    hidePresentationModal() {
        this.gridVisible = false;
        angular.element("#apqStatusPresentationModal").modal("hide");
    }
}

export function openApqStatusPresentationModal(taskList, apqRecordWithDetails) {
    childScope.initialize(taskList, apqRecordWithDetails);
}

export default ApqStatusPresentationController;
