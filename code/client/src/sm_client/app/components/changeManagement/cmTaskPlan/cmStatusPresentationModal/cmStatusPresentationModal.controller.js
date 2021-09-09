// LINT_TAG 4D52E9B6B1286DBD494A7CF23BEF821B83868274D2F7ACA7CEE833899F1695EC
'use strict';
import $log from 'hlog';

import GridController, { getGridInstance } from '../../../grid/grid.controller';
import { gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import Enums from '../../../common/enums';
import lodash from 'lodash';
import { openApqRiskStatusGanttChartModal } from "./cmRiskStatusGanttChart/cmRiskStatusGanttChart.controller";

let childScope = {};

class ApqStatusPresentationController {
    constructor(dataService, $scope, $timeout, messageDialogBoxService) {
        this.dataService = dataService;
        this.$scope = $scope;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.cmStatusPresentationContainer = "APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER";
        this.gridVisible = false;
        this.enums = new Enums();
        childScope = this;
    }

    initialize(taskList, cmRecordWithDetails) {
        this.cmRecordWithDetails = cmRecordWithDetails ? cmRecordWithDetails : {};
        this.taskList = taskList ? taskList : [];
        this.includeDetails = false;
        this.headerTaskList = this.taskList.filter(row =>  row.isHeader == "T" || row.header == true);
        this.cmStatusPresentationGridConfig = this.getPresentationGridConfig();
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
        let taskList = gridGetSelectedRowsDataAll(this.cmStatusPresentationContainer);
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

    presentationModalOkButtonClicked() {
        let selectedHeaderTaskList = this.getSelectedHeaderTasks();
        this.taskListForGantt = [];
        this.childTaskListMap = {};
        if (selectedHeaderTaskList.length) {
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
        openApqRiskStatusGanttChartModal(this.taskListForGantt, this.childTaskListMap, this.cmRecordWithDetails);
    }

    showPresentationModal() {
        let self = this;
        this.gridVisible = false;
        this.$timeout(() => {
            self.gridVisible = true;
            angular.element("#cmStatusPresentationModal").modal("show");
        }, 10);
    }

    hidePresentationModal() {
        this.gridVisible = false;
        angular.element("#cmStatusPresentationModal").modal("hide");
    }
}

export function openCmStatusPresentationModal(taskList, cmRecordWithDetails) {
    childScope.initialize(taskList, cmRecordWithDetails);
}

export default ApqStatusPresentationController;
