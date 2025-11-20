'use strict';

import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { Router } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipSharedService} from "../../sharedTools/tipSharedService.service";
import {
    GenericCodeMaintenanceHeaderButtonRowComponent
} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import {LogEventsDomain} from "./logEvents.domain";
import {LogEventsService} from "./logEvents.service";
import {LogEventsCommonController} from "./logEventsCommon.controller";
import {LogEventSummaryListRequestDTO} from "src/sm_client/app/common/dataservice/dto/logEventSummaryListRequestDTO.model";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {makeModalResizableAndDraggable, showModal} from "../../utils/htmlComponentUtils";
import {EventUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventUpdateRequestDTO.model";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {SnEvent} from "src/sm_client/app/common/dataservice/domain/snEvent.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {GetIntervalControlRequestDTO} from "src/sm_client/app/common/dataservice/dto/getIntervalControlRequestDTO.model";
import {GItemMasterIntControl} from "src/sm_client/app/common/dataservice/domain/gItemMasterIntControl.model";
import {EventAuditAtRevisionRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventAuditAtRevisionRequestDTO.model";
import {LogEventsViewEventComponent} from "./logEventsViewEvent/logEventsViewEvent.components";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'log-events',
    templateUrl: './logEvents.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceTabsComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GridComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    LogEventsViewEventComponent
  ]
})

export class LogEvents extends LogEventsCommonController implements OnInit, OnDestroy, AfterViewInit {

    logEventsService: LogEventsService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: LogEventsDomain;
    navigationService: NavigationService;

    intervalControlListGridContainer: string;
    intervalControlListGridGenericName: string;
    intervalControlListGridData: GItemMasterIntControl[];
    intervalControlListGridResults: GItemMasterIntControl[];
    intervalControlListGridConfig: TipGridConfig<GItemMasterIntControl>;
    intervalControlGridHelper: GridHelper;
    intervalControlGridSetting: any;
    recordViewOnly: boolean;

    eventTypeListGridContainer: string;
    eventTypeListGridGenericName: string;
    eventTypeListGridData: SnEvent[];
    eventTypeListGridResults: SnEvent[];
    eventTypeOkDisabled: boolean;
    eventTypeFirstLoad: boolean;
    eventTypeListGridConfig: TipGridConfig<SnEvent>;
    eventTypeGridHelper: GridHelper;
    eventTypeGridSetting: any;

    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild("eventTypeDataGrid") eventTypeDataGrid: GridComponent;
    @ViewChild("intervalControlDataGrid") intervalControlDataGrid: GridComponent;
    @ViewChild('eventTypeModal', {static: false}) eventTypeModal: ElementRef;
    @ViewChild(LogEventsViewEventComponent) logEventsViewModal: LogEventsViewEventComponent;

    constructor(logEventsService: LogEventsService, logEventsDoamin: LogEventsDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("logEvents", logEventsDoamin, tipSharedService, router);
        this.logEventsService = logEventsService;
        this.domain = logEventsDoamin;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.allAttachmentBarSettings = [];
        this.intervalControlListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.HEADER_INTERVAL_CONTROL_LIST_GRID_CONTAINER;
        this.intervalControlListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.HEADER_INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME;
        this.intervalControlListGridData = [];
        this.intervalControlListGridResults = [];
        this.eventTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EVENT_TYPE_LIST_GRID_CONTAINER;
        this.eventTypeListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.EVENT_TYPE_LIST_GRID_GENERIC_NAME;
        this.eventTypeListGridData = [];
        this.eventTypeListGridResults = [];
        this.eventTypeFirstLoad = true;
        this.eventTypeOkDisabled = true;

        this.subscribeToEventQueueService(this.domain,"UPDATE_HEADER", () => {
            this.updateHeader();
        });
        this.subscribeToEventQueueService(this.domain,"OPEN_VIEW_EVENT", (value) => {
            this.openViewLogEvent(value.payload);
        });
        this.subscribeToEventQueueService(this.domain,"REQUEST_RELOAD_EVENT_HISTORY", () => {
            this.loadLogEventSummaries();
        });
        this.subscribeToEventQueueService(this.domain,"UPDATE_INTERVAL_CONTROL_GRID", () => {
            this.prepareIntervalControlGrid();
        });
        makeModalResizableAndDraggable("#eventTypeModal");
        $('#eventTypeModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setupGrid();
    }

    setupGrid() : void {
        this.eventTypeGridHelper = new GridHelper(this.angularDataService, this.eventTypeListGridContainer, this.eventTypeListGridGenericName, this.eventTypeDataGrid.getGridInstance());
        this.getGridConfigs();
    }

    getGridConfigs() : void {
        this.eventTypeListGridConfig = this.getEventTypeListGridConfig();
    }

    loadLogEventSummaries() : void {
        let snLogEventSummaryPk = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.snLogEventSummaryPk : null;
        let params : LogEventSummaryListRequestDTO = {
            "partNumber": this.domain.userData.partNumber,
            "serialNumber": this.domain.userData.serialNumber,
            "workOrder": this.domain.userData.workOrder,
            "eventType": this.domain.userData.eventType,
            "segment": this.domain.userData.segment,
            "segmentResult": this.domain.userData.segmentResult,
            "rStatus": this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.logEventsService.getLogEventSummaryList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.originalGridData = data.summaryList;
                this.domain.currentSelectedRecord = this.domain.originalGridData ? this.domain.originalGridData.find(record => record.snLogEventSummaryPk == snLogEventSummaryPk) : null;
                this.domain.currentRecordIndex = this.domain.currentGridResults ? this.domain.currentGridResults.findIndex(record => record.snLogEventSummaryPk == snLogEventSummaryPk) : null;
                this.updateHeader();
                this.prepareIntervalControlGrid();
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
            }
        });
    }

    prepareIntervalControlGrid() : void {
        this.intervalControlGridHelper = new GridHelper(this.angularDataService, this.intervalControlListGridContainer, this.intervalControlListGridGenericName, this.intervalControlDataGrid.getGridInstance());
        this.intervalControlListGridConfig = this.getIntervalControlListGridConfig();
    }

    triggerSave() : void {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    saveData(record) : void {
        let params : EventUpdateRequestDTO = {
            "isNew": this.domain.newRecord,
            "event": record,
            "businessUnit": this.userData.businessUnit
        };

        this.logEventsService.saveUpdateEvent(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "DUPLICATE") {
                        this.showWarningMessage(data.message).then(() => {
                            setTimeout(() => {
                                this.doFocus("logEvents");
                            }, 100);
                        });
                    } else {
                        this.showWarningMessage(data.message);
                    }
                } else {
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(data.event);
                        this.domain.currentGridResults.push(data.event);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index >= 0) {
                            this.domain.originalGridData[index] = data.event;
                        }
                        if (this.domain.currentRecordIndex >= 0) {
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.event;
                        }
                    }
                    this.domain.currentSelectedRecord = data.event;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                }
            });
    }

    cancelData() : void {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
        }
    }

    createNewSegment() : void {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
    }

    triggerDelete() : void {
        this.showWarningMessage('DELETE_RECORD_CONFIRM').then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(false);
            }
        });
    }

    deleteSegment(reactivate = false) {
        let params : EventUpdateRequestDTO = {
            "isNew": false,
            "event": this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.event.RStatus = reactivate ? "A" : "I";

        this.logEventsService.saveUpdateEvent(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index >= 0) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentRecordIndex >= 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex > 0) {
                            this.domain.currentRecordIndex--;
                        }
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        this.domain.saveCancel();
                        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                    } else {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    reactivateSegment() : void {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].LOG_EVENTS);
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(true);
            }
        });
    }

    addLogEvent() : void {
        let params : EventListRequestDTO = {
            "eventType": null,
            "description": null,
            "rStatus": 'A',
            "businessUnit": this.userData.businessUnit
        };
        this.logEventsService.getEventList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.eventTypeListGridData = data.eventList;
                this.eventTypeOkDisabled = true;
                this.eventTypeFirstLoad = true;
                this.eventTypeDataGrid.getGridInstance().selectRows([], false);
                showModal(this.eventTypeModal.nativeElement);
            }
        });
    }

    selectEventType() : void {
        let rows = this.eventTypeDataGrid.getGridInstance().getSelectedRowKeys();
        if (rows && rows.length > 0) {
            this.logEventsViewModal.openViewLogEvent({"event": rows[0]}, true);
        }
    }

    prevRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() : void {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) : void {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        this.updateHeader();
    }

    updateHeader() : void {
        this.loadIntervalControl();
    }

    getIntervalControlListGridConfig() : TipGridConfig<GItemMasterIntControl> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.intervalControlListGridContainer);
        gridConfig.columns = this.logEventsService.getIntervalControlListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 200;
        if (gridConfig.columnChooser) {
            gridConfig.columnChooser.enabled = false;
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                if (this.intervalControlListGridData && this.intervalControlListGridData.length > 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
            e.component.endUpdate();
        };
        gridConfig.stateStoring = this.intervalControlGridHelper.initGridStateStoring(this.getIntervalControlGridSetting());
        gridConfig.toolbar = this.intervalControlGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getIntervalControlGridSetting() {
        return this.intervalControlGridSetting;
    }

    getEventTypeGridSetting() {
        return this.eventTypeGridSetting;
    }

    getEventTypeListGridConfig() : TipGridConfig<SnEvent>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.eventTypeListGridContainer);
        gridConfig.columns = this.logEventsService.getEventTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.eventTypeListGridData.length > 0) {
                if (this.eventTypeFirstLoad) {
                    this.eventTypeFirstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0) {
                        e.component.selectRowsByIndexes([0]);
                    }
                }

            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.eventTypeOkDisabled = e.selectedRowsData.length == 0;
        };
        gridConfig.stateStoring = this.eventTypeGridHelper.initGridStateStoring(this.getEventTypeGridSetting());
        gridConfig.toolbar = this.eventTypeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadIntervalControl() : void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partNumber && this.domain.currentSelectedRecord.businessUnit) {
            let params : GetIntervalControlRequestDTO = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "partNumber": this.domain.currentSelectedRecord.partNumber
            };
            this.logEventsService.getIntervalControl(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    // data.intervalControlList.forEach(intervalControl => {
                    //     intervalControl.lifeLimited = intervalControl.lifeLimited == 'T';
                    // });
                    this.intervalControlListGridData.splice(0, this.intervalControlListGridData.length, ...data.intervalControlList);
                }
            });
        } else {
            this.intervalControlListGridData.splice(0, this.intervalControlListGridData.length);
        }
    }

    allowAddLogEvent() : boolean {
        return !this.domain.viewOnly;
    }

    allowPrev()  : boolean {
        return (this.domain.currentGridResults && this.domain.currentRecordIndex > 0);
    }

    allowNext() : boolean {
        return (this.domain.currentGridResults && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1));
    }

    openViewLogEvent(logEvent) : void {
        let params : EventAuditAtRevisionRequestDTO = {
            "eventType": logEvent.eventType,
            "revision": logEvent.eventRevision,
            "businessUnit": logEvent.eventBusinessUnit
        };
        this.logEventsService.getEventAuditAtRevision(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.eventAudit) {
                this.logEventsViewModal.openViewLogEvent({
                    "logEvent": logEvent,
                    "event": data.eventAudit
                }, false);
            }
        });
    }
}

