import * as lodash from 'lodash';
import { ChangeDetectorRef, Component, NgZone, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ApqRiskStatusGanttChartComponent } from './apq-risk-status-gantt-chart/apq-risk-status-gantt-chart.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ApqTaskPlan } from 'src/sm_client/app/common/dataservice/domain/apqTaskPlan.model';
import { ApqProcessHeaderInfo } from '../../advProductQuality.domain';
import { Enums, GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'apq-status-presentation-modal',
    templateUrl: './apq-status-presentation-modal.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridComponent,
        ApqRiskStatusGanttChartComponent
    ]
})
export class ApqStatusPresentationModalComponent {
    lang = input<any>();

    enums = new Enums();
    apqStatusPresentationContainer: string;
    gridVisible: boolean;
    apqRecordWithDetails: ApqProcessHeaderInfo;
    taskList: ApqTaskPlan[];
    includeDetails: boolean;
    headerTaskList: ApqTaskPlan[];
    apqStatusPresentationGridConfig: TipGridConfig<ApqTaskPlan>;
    taskListForGantt: ApqTaskPlan[];
    childTaskListMap: Map<number, ApqTaskPlan[]>;

    @ViewChild(GridComponent) apqStatusPresentationGrid: GridComponent;
    @ViewChild(ApqRiskStatusGanttChartComponent) apqRiskStatusGanttChartModal: ApqRiskStatusGanttChartComponent;

    constructor(private tipSharedService: TipSharedService, private ngZone: NgZone, private cdr: ChangeDetectorRef) {
        this.apqStatusPresentationContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER;
        this.gridVisible = false;
    }

    initialize(taskList: ApqTaskPlan[], apqRecordWithDetails: ApqProcessHeaderInfo) {
        // Bug 2698119: on the first Chart click this component is lazy-loaded and its
        // loadComponent().then(...) continuation resolves OUTSIDE the Angular zone, so
        // setting gridVisible = true here never triggers change detection and the
        // @if (gridVisible) <tip-grid> is never rendered (blank modal until OK is
        // clicked). On later clicks the component is already loaded and resolves in-zone.
        // Re-enter the zone and run change detection so the grid renders on first open.
        this.ngZone.run(() => {
            this.apqRecordWithDetails = apqRecordWithDetails ? apqRecordWithDetails : {};
            this.taskList = taskList ? taskList : [];
            this.includeDetails = false;
            this.headerTaskList = this.taskList.filter(row => row.isHeader == "T" || (row as any).header == true);
            this.apqStatusPresentationGridConfig = this.getPresentationGridConfig();
            this.taskListForGantt = [];
            this.childTaskListMap = new Map<number, ApqTaskPlan[]>();
            this.showPresentationModal();
            // Force the @if (gridVisible) block to render <tip-grid> now so it is
            // visible on first open and the ViewChild resolves before selectAll().
            this.cdr.detectChanges();
            if(this.apqStatusPresentationGrid) {
                this.apqStatusPresentationGrid.getGridInstance().selectAll();
            }
        });
    }

    getPresentationGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqStatusPresentationContainer);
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

    getPresentationGridColumns(): TipGridColumn[] {
        return [
            {
                "caption": this.lang()?.HEADER_TASK,
                "dataField": "taskCode",
                "alignment": "center"
            },
            {
                "caption": this.lang()?.DESCRIPTION,
                "dataField": "taskDesc",
                "alignment": "center"
            }
        ];
    }

    getSelectedHeaderTasks() {
        let taskList: ApqTaskPlan[] = this.apqStatusPresentationGrid.getGridInstance().getSelectedRowsData();
        return taskList ? taskList : [];
    }

    getChildTasksOfHeader(headerTask: ApqTaskPlan) {
        let childTasks: ApqTaskPlan[] = [];
        let matchTask = (row: ApqTaskPlan) => row.tpsn == headerTask.tpsn && row.businessUnit == headerTask.businessUnit;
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
        this.childTaskListMap = new Map<number, ApqTaskPlan[]>();
        if (this.includeDetails) {
            this.taskListForGantt = this.getTasksWithoutPriorHeaderTask();
        }
        if (selectedHeaderTaskList.length || this.taskListForGantt.length) {
            selectedHeaderTaskList.forEach(headerTask => {
                this.taskListForGantt.push(headerTask);
                let childTaskList = this.getChildTasksOfHeader(headerTask);
                this.childTaskListMap.set(headerTask.tpsn, childTaskList);
                if (this.includeDetails) {
                    this.taskListForGantt.push(...childTaskList);
                }
            });
            this.showGanttChart();
        } else {
            let message = "PLEASE_SELECT_AT_LEAST_ONE_HEADER_BEFORE_CONTINUING";
            message = this.lang()?.[message] ? this.lang()?.[message] : message;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    showGanttChart() {
        this.hidePresentationModal();
        this.apqRiskStatusGanttChartModal.openApqRiskStatusGanttChartModal(this.taskListForGantt, this.childTaskListMap, this.apqRecordWithDetails);
    }

    showPresentationModal() {
        this.gridVisible = true;
        showModal("#apqStatusPresentationModal");
    }

    hidePresentationModal() {
        this.gridVisible = false;
        hideModal("#apqStatusPresentationModal");
    }

    openApqStatusPresentationModal(taskList: ApqTaskPlan[], apqRecordWithDetails: ApqProcessHeaderInfo) {
        this.initialize(taskList, apqRecordWithDetails);
    }
}
