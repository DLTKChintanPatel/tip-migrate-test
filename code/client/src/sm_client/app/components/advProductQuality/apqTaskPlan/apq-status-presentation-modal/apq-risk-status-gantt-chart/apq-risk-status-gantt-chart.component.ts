import { ChangeDetectorRef, Component, NgZone, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';import * as lodash from 'lodash';
import moment from 'moment';
import { ApqTaskPlan } from 'src/sm_client/app/common/dataservice/domain/apqTaskPlan.model';
import { LabelValuePairDTO } from 'src/sm_client/app/common/dataservice/dto/labelValuePairDTO.model';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import { TipGanttComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-gantt/tip-gantt.component';
import { TipGanttConfig, TipGanttStripLines, TipGanttTask } from 'src/sm_client/app/components/tipBasicComponents/tip-gantt/tip-gantt.types';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ApqProcessHeaderInfo } from '../../../advProductQuality.domain';

export interface ApqGanttTask extends TipGanttTask {
    schedule?: string,
    scheduleStatus?: string,
    dateCompleted?: string,
    dateExtended?: string,
    daysRequired?: number,
    dateActionDue?: string,
    dontAddSpike?: boolean
}

@Component({
    selector: 'apq-risk-status-gantt-chart',
    templateUrl: './apq-risk-status-gantt-chart.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipGanttComponent,
        TipDateFieldModule
    ]
})
export class ApqRiskStatusGanttChartComponent {
    ganttContainer: string;
    chartVisible: boolean;
    enums = new Enums();
    currentDbDate: Date;
    parentIdxList: number[];

    lang = input<any>();

    @ViewChild(TipGanttComponent) ganttComponent: TipGanttComponent;
    apqRecordWithDetails: ApqProcessHeaderInfo;
    apqTaskList: ApqTaskPlan[];
    childTaskListMap: Map<number, ApqTaskPlan[]>;
    ganttChartConfig: TipGanttConfig;
    startDateOfRange: Date;
    completionDateOfRange: Date;
    TIP_GANTT_THEME: { RED_AND_BLUE: string; BLACK_AND_BLUE: string; };
    constructor(private tipSharedService: TipSharedService, private ngZone: NgZone, private cdr: ChangeDetectorRef) {
        this.ganttContainer = "APQ_RISK_STATUS_GANTT_CONTAINER";
        this.chartVisible = false;
        this.currentDbDate = null;
        this.parentIdxList = [];
        // this.watcher = null;
        // this.$onInit = () => this.watchTasks();
        // this.$onDestroy = () => {
        //     if (this.watcher) {
        //         this.watcher();
        //     }
        // };

         this.TIP_GANTT_THEME = {
            "RED_AND_BLUE":   "tip-red-blue",
            'BLACK_AND_BLUE': "tip-black-blue"
          };
    }

    // watchTasks() {
    //     this.watcher = this.$scope.$watch((scope) => {
    //         return angular.element('.dx-gantt-task').length + '#' + angular.element('.dx-gantt-parent').length;
    //     }, () => {
    //         this.addSpikeToHeaderTaskPlans();
    //     });
    // }

    addSpikeToHeaderTaskPlans() {
        let ganttInstance = this.ganttComponent.getGanttInstance();
        let visibleTasksId = [];
        if (ganttInstance) {
            visibleTasksId = ganttInstance.getVisibleTaskKeys();
        }
        let taskElementList = $('#' + this.ganttContainer + ' .dx-gantt-task');
        for (let idx = 0; idx < visibleTasksId.length; idx++) {
            let matchedParentId = this.parentIdxList.find(parentId => parentId == visibleTasksId[idx]);
            if (matchedParentId) {
                $(taskElementList[idx]).addClass('dx-gantt-parent');
            }
        }
    }

    getCurrentDbDate() {
        let dbDatePromise = Promise.resolve(this.currentDbDate);
        if (!this.currentDbDate) {
            dbDatePromise = firstValueFrom(this.tipSharedService.angularDataService.getCurrentDBTime())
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

    initialize(apqTaskList: ApqTaskPlan[], childTaskListMap: Map<number, ApqTaskPlan[]>, apqRecordWithDetails: ApqProcessHeaderInfo) {
        this.chartVisible = false;
        this.apqRecordWithDetails = apqRecordWithDetails ? apqRecordWithDetails : {};
        this.apqTaskList = apqTaskList ? apqTaskList : [];
        this.childTaskListMap = childTaskListMap ? childTaskListMap : new Map();
        this.getCurrentDbDate().then(() => {
            // Bug 2698119: on the first open the DB-time HTTP call resolves and this
            // continuation runs OUTSIDE the Angular zone (legacy hybrid app behaviour),
            // so chartVisible = true never triggers change detection. <tip-gantt> is
            // therefore never created and the modal body is never laid out (container
            // stays 0x0), leaving a blank chart. On later opens the date is cached so
            // the promise resolves synchronously inside the zone and it works. Force the
            // work back into the Angular zone and run change detection so the view
            // renders and the modal lays out before we refresh the gantt.
            this.ngZone.run(() => {
                this.ganttChartConfig = this.getGanttConfig();
                this.showGanttChartModal();
                // Force the @if (chartVisible) block to render <tip-gantt> now so the
                // ViewChild resolves and the modal body has real dimensions.
                this.cdr.detectChanges();
                this.refreshGanttWhenReady();
            });
        });
    }

    /**
     * Bug 2698119: on the first open (clear cache / fresh login) the DxGantt renders
     * blank. By the time this.showGanttChartModal() flips chartVisible to true, Angular
     * has not yet created <tip-gantt>, so the @ViewChild is undefined and the gantt's
     * container has no dimensions. A single synchronous/0ms refresh fires before the
     * component exists and the modal is laid out, so DxGantt measures a zero-sized
     * container and stays blank until a subsequent open. Poll briefly until both the
     * ViewChild is resolved and the container has real dimensions, then refresh once.
     */
    refreshGanttWhenReady(attempt: number = 0) {
        const MAX_ATTEMPTS = 40;
        const RETRY_DELAY_MS = 50;
        const container = document.getElementById(this.ganttContainer);
        const isContainerSized = !!container && container.offsetWidth > 0 && container.offsetHeight > 0;
        if (this.ganttComponent && isContainerSized) {
            this.ganttComponent.getGanttInstance().refresh();
        } else if (attempt < MAX_ATTEMPTS) {
            setTimeout(() => this.refreshGanttWhenReady(attempt + 1), RETRY_DELAY_MS);
        }
    }

    getTaskListForGantt(apqTaskList: ApqTaskPlan[], childTaskListMap: Map<number, ApqTaskPlan[]>) {
        let parentId = 0;
        let currentId = 1000;
        let ganttTaskList: ApqGanttTask[] = [];
        apqTaskList.forEach(task => {
            let taskToBeAdded: ApqGanttTask = TipGanttComponent.makeGanttTask(currentId,
                task && task.isHeader == "T" ? 0 : parentId,
                this.getTaskTitle(task),
                this.getStartTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getEndTime(task, this.getChildTasks(task, childTaskListMap)),
                this.getPercentage(task, this.getChildTasks(task, childTaskListMap)),
                this.getColor(task.scheduleStatus),
                task.dateActionDue,
                Boolean(task.dateCompleted));

            if (taskToBeAdded) {
                taskToBeAdded.schedule = this.getScheduleValue(task),
                taskToBeAdded.scheduleStatus = task.scheduleStatus;
                taskToBeAdded.dateCompleted = task.dateCompleted;
                taskToBeAdded.dateExtended = task.dateExtended;
                taskToBeAdded.daysRequired = task.daysRequired;
                taskToBeAdded.dateActionDue = task.dateActionDue;
                if (task && task.isHeader == "F" && taskToBeAdded.parentId === 0) {
                    taskToBeAdded.dontAddSpike = true;
                }
                ganttTaskList.push(taskToBeAdded);
                if (task && task.isHeader == "T") {
                    parentId = currentId;
                }
                currentId = currentId + 1;
            }
        });
        return ganttTaskList;
    }

    getScheduleValue(apqTask: ApqTaskPlan) {
        return apqTask.dateActionDue ? moment(apqTask.dateActionDue).format('MM/DD/YYYY HH:mm:ss') : apqTask.daysRequired ? 'Days ' + apqTask.daysRequired : null;
    }

    getDependencyListForGantt(apqTaskList: ApqTaskPlan[], childTaskListMap: Map<number, ApqTaskPlan[]>, ganttTaskList: ApqGanttTask[]) {
        let currentId = 0;
        let dependencyList = [];
        apqTaskList.forEach(task => {
            let parentTask = ganttTaskList.find(x => x.title === this.getTaskTitle(task));
            if (parentTask && parentTask.id > -1) {
                let childTaskList = childTaskListMap.get(task.tpsn);
                if (childTaskList) {
                    childTaskList.forEach(task => {
                        let childTask = ganttTaskList.find(x => x.title === this.getTaskTitle(task) && x.parentId === parentTask.id);
                        if (childTask) {
                            dependencyList.push(TipGanttComponent.makeGanttTaskDependency(childTask.id ? childTask.id : currentId, parentTask.id, null, '0'));
                            currentId += 1;
                        }
                    });
                } else {
                    dependencyList.push(TipGanttComponent.makeGanttTaskDependency(currentId, parentTask.id, null, '0'));
                    currentId += 1;
                }
            }
        });
        return dependencyList;
    }

    getStripLines(ganttTaskList: ApqGanttTask[]) {
        let stripLines: TipGanttStripLines = [];
        ganttTaskList.forEach((task) => {
            if (task.parentId == 0) {
                stripLines.push({
                    title: task.title,
                    start: task.start,
                    end: task.end,
                    cssClass: "progress-line"
                });
            }
        });
        return stripLines;
    }

    getTaskTitle(apqTask) {
        return apqTask.taskCode + (apqTask.taskDesc ? ": " + apqTask.taskDesc : "");
    }

    getChildTasks(apqTask: ApqTaskPlan, childTaskListMap: Map<number, ApqTaskPlan[]>) {
        let childTaskList = childTaskListMap.get(apqTask.tpsn);
        return childTaskList ? childTaskList : [];
    }

    getStartTime(apqTask: ApqTaskPlan, childTaskList: ApqTaskPlan[]) {
        let startTime = undefined;
        if (apqTask.isHeader == "T") {
            startTime = lodash.min(childTaskList.map(childTask => this.getStartTimeForChildTask(childTask)));
        } else {
            startTime = this.getStartTimeForChildTask(apqTask);
        }
        return startTime;
    }

    getStartTimeForChildTask(apqTask: ApqTaskPlan) {
        return apqTask.scheduledStartDate ? new Date(apqTask.scheduledStartDate) : undefined;
    }

    getEndTime(apqTask: ApqTaskPlan, childTaskList: ApqTaskPlan[]) {
        let endTime = undefined;
        if (apqTask.isHeader == "T") {
            endTime = lodash.max(childTaskList.map(childTask => this.getEndTimeForChildTask(childTask)));
        } else {
            endTime = this.getEndTimeForChildTask(apqTask);
        }
        return endTime;
    }

    getEndTimeForChildTask(apqTask: ApqTaskPlan) {
        let dueDate = apqTask.dateActionDue ? new Date(apqTask.dateActionDue) : undefined;
        let dateExtended = apqTask.dateExtended ? new Date(apqTask.dateExtended) : undefined;
        return lodash.max([ dueDate, dateExtended ]);
    }

    getPercentage(apqTask: ApqTaskPlan, childTaskList: ApqTaskPlan[]) {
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

    getHeaderFields(): LabelValuePairDTO[] {
        return [
            {fieldLabel: this.lang()?.APQ_NUMBER, fieldValue: this.apqRecordWithDetails.apqnumber},
            {fieldLabel: this.lang()?.PART_NUMBER, fieldValue: this.getPartNumberAndDescription()}
    ];
    }

    getFooterFields(): LabelValuePairDTO[] {
        return [
            {fieldLabel: this.lang()?.APQ_SCHEDULED_COMPLETION_DATE, fieldValue: this.getApqScheduledDate()}
    ];
    }

    getGanttConfig() {
        let ganttChartConfig = TipGanttComponent.getGanttDefaultConfig(
            () => this.ganttComponent,
            this.tipSharedService.angularDataService,
            {
                "showProgressLine":    true,
                "currentProgressDate": this.currentDbDate,
                "exportConfig":        {
                    "headerFields":            this.getHeaderFields(),
                    "footerFields":            this.getFooterFields(),
                    "exportGanttToPdfOnClick": () => this.openExportToPdfModal()
                }
            });
        ganttChartConfig.onContextMenuPreparing = (e) => {
            e.cancel = true;
        };

        let ganttTaskList = this.getTaskListForGantt(this.apqTaskList, this.childTaskListMap);
        this.parentIdxList = [];
        ganttTaskList.forEach(task => {
            if (task.parentId === 0 && !task.dontAddSpike) {
                this.parentIdxList.push(task.id);
            }
        });
        ganttChartConfig.tasks.dataSource = ganttTaskList;
        ganttChartConfig.dependencies.dataSource = this.getDependencyListForGantt(this.apqTaskList, this.childTaskListMap, ganttTaskList);
        ganttChartConfig.columns = [
            {
                "dataField": "title",
                "caption":   this.lang()?.TASK,
                "width":     180,
                "alignment": "center"
            },
            {
                "dataField":    "schedule",
                "caption":      this.lang()?.SCHEDULE,
                "width":        120,
                "alignment":    "center",
                "cellTemplate": (cellElement, options) => {
                    const container = $(cellElement)
                    container[0].innerText = options.data.schedule;
                    if (options.data.scheduleStatus == "Late") {
                        container.css('background-color', '#ff3333');
                    }
                }
            }
        ];

        ganttChartConfig.onContentReady = e =>{
            // TODO: Fix hlog usage - $log.info("onContentReady: ", e);
            this.addSpikeToHeaderTaskPlans();
        };

        return ganttChartConfig;
    }

    showGanttChartModal() {
        this.chartVisible = true;
        showModal("#apqStatusGanttChartModal");
    }

    hideGanttChartModal() {
        this.chartVisible = false;
        hideModal("#apqStatusGanttChartModal");
    }

    getColor(scheduleStatus: string) {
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

    openExportToPdfModal() {
        let taskList = this.ganttComponent.getGanttTasks();
        this.startDateOfRange = lodash.min(taskList.map(task => task.start));
        this.completionDateOfRange = lodash.max(taskList.map(task => task.end));
        showModal("#exportToPdfModal");
    }

    exportToPdfModalClickedOk() {
        if (this.validateDateRange(this.startDateOfRange, this.completionDateOfRange) < 0) {
            this.tipSharedService.messageDialogBoxService.show(this.lang()?.STARTDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_COMPLETIONDATE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let filteredTaskPlans = this.filterTaskPlanRowsBasedOnDateRange();
            TipGanttComponent.exportGanttToPdf(this.ganttComponent, {
                "headerFields": this.getHeaderFields(),
                "footerFields": this.getFooterFields(),
                "tasks":        filteredTaskPlans
            }, this.tipSharedService.angularDataService);
            this.hideExportToPdfModal();
        }
    }

    hideExportToPdfModal() {
        hideModal("#exportToPdfModal");
    }

    filterTaskPlanRowsBasedOnDateRange() {
        this.startDateOfRange = this.startDateOfRange ? moment(this.startDateOfRange).startOf('day').toDate() : null;
        this.completionDateOfRange = this.completionDateOfRange ? moment(this.completionDateOfRange).endOf('day').toDate() : null;
        let taskList: any = lodash.get(this, 'ganttChartConfig.tasks.dataSource', []);
        taskList = lodash.cloneDeep(taskList);
        let filteredTaskPlans = [];
        for (let i = 0; i < taskList.length; i++) {
            let previousTaskRow = (i == 0) ? null : taskList[i - 1];
            let currentTaskRow = taskList[i];
            let nextTaskRow = (i == taskList.length - 1) ? null : taskList[i + 1];

            if (this.isTaskInDateRange(currentTaskRow)) {
                if (currentTaskRow.dateActionDue) {
                    filteredTaskPlans.push(currentTaskRow);
                } else if (currentTaskRow.daysRequired > 0 && (!previousTaskRow || (this.isTaskInDateRange(previousTaskRow) && previousTaskRow.dateActionDue))) {
                    filteredTaskPlans.push(currentTaskRow);
                } else if (this.isNotScheduledTask(currentTaskRow) && (!nextTaskRow || (this.isTaskInDateRange(nextTaskRow) && nextTaskRow.dateActionDue))) {
                    filteredTaskPlans.push(currentTaskRow);
                }
            }
        }
        return filteredTaskPlans;
    }

    isTaskInDateRange(taskPlan: ApqGanttTask) {
        let isTaskStartInDateRange = true;
        let isTaskEndInDateRange = true;
        if (this.startDateOfRange && taskPlan.start) {
            isTaskStartInDateRange = !moment(this.startDateOfRange).isAfter(taskPlan.start);
        }
        if (this.completionDateOfRange && taskPlan.end) {
            isTaskEndInDateRange = !moment(this.completionDateOfRange).isBefore(taskPlan.end);
        }
        return (isTaskStartInDateRange && isTaskEndInDateRange);
    }

    isNotScheduledTask(taskPlan: ApqGanttTask) {
        return !(taskPlan.daysRequired || taskPlan.dateActionDue || taskPlan.dateExtended);
    }

    validateDateRange(dateFrom: Date, dateTo: Date) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    openApqRiskStatusGanttChartModal(apqTaskList: ApqTaskPlan[], childTaskListMap: Map<number, ApqTaskPlan[]>, apqRecordWithDetails: ApqProcessHeaderInfo) {
        this.initialize(apqTaskList, childTaskListMap, apqRecordWithDetails);
    }
}
