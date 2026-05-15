
'use strict';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectionStrategy, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TcManageIndentureCommmonController } from '../tcManageIndentureCommmon.controller';
import { TcManageIndentureEventHistoryService } from './tcManageIndentureEventHistory.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SnEvent } from 'src/sm_client/app/common/dataservice/domain/snEvent.model';
import { TraceableIndenturedTreeView } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedTreeView.model';
import { ContentReadyEvent, RowClickEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { SnLogEventDTO } from 'src/sm_client/app/common/dataservice/dto/snLogEventDTO.model';
import { LogEventsViewEventComponent } from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.components';
import { LogEventsLogEvent } from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.component';
import { EventAuditAtRevisionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/eventAuditAtRevisionRequestDTO.model';
import { EventListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model';
import { TraceableConfigurationDomain } from '../../traceableConfiguration.domain';
import { LogEventsDomain } from '../../../logEvents/logEvents.domain';

export type TcEventHistoryDTO = {
    partNumber?: string;
    serialNumber?: string;
    workOrder?: string;
    businessUnit?: string;
}

@Component({
    selector: 'tc-manage-indenture-event-history',
    templateUrl: './tcManageIndentureEventHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LogEventsViewEventComponent,
        LogEventsLogEvent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TcManageIndentureEventHistoryComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    eventTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    eventTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    eventTypeListGridConfig = signal<TipGridConfig<SnEvent> | null>(null);
    eventTypeListGridHelper: GridHelper;
    eventTypeListGridData = signal<SnEvent[]>([]);
    eventTypeOkDisabled = signal<boolean>(true);
    showGrid = signal<boolean>(false);
    refreshDataSource = signal<number>(0);
    selectedRow = signal<TcEventHistoryDTO>({});
    eventTypeListGrid = viewChild.required<GridComponent>(GridComponent);
    logEventsViewModal = viewChild.required<LogEventsViewEventComponent>(LogEventsViewEventComponent);

    constructor(public tcManageIndentureEventHistoryService: TcManageIndentureEventHistoryService, public domain: TraceableConfigurationDomain, tipSharedService: TipSharedService, public logEventsDomain : LogEventsDomain, protected router: Router) {
        super('tcManageIndentureEventHistory', domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.eventTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_EVENT_TYPE_LIST_GRID_CONTAINER;
        this.eventTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_EVENT_TYPE_LIST_GENERIC_NAME;
        this.eventTypeListGridData.set([]);
        this.eventTypeOkDisabled.set(true);

        $('#eventTypeModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });

        this.subscribeToEventQueueService(this.domain, 'tcManageIndentureRowChange', () => {
            this.reloadGrid();
        });

        this.subscribeToEventQueueService(this.logEventsDomain, 'REQUEST_RELOAD_EVENT_HISTORY', (arg) => {
            const savedRecord = arg && arg.payload && arg.payload.partNumber ? arg.payload : null;
            this.logEventsDomain.currentSelectedRecord = (savedRecord ?? this.selectedRow()) as any;
            this.refreshDataSource.update(v => v + 1);
        });

        this.subscribeToEventQueueService(this.domain, 'OPEN_VIEW_EVENT', (arg) => {
            this.openViewLogEvent(arg.payload);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.eventTypeListGridHelper = new GridHelper(this.angularDataService, this.eventTypeListGridContainer, this.eventTypeListGenericName, this.eventTypeListGrid().getGridInstance());
        this.eventTypeListGridConfig.set(this.getEventTypeListGridConfig());
        this.reloadGrid();
    }

    reloadGrid(): void {
        if (this.domain.manageIndenturedSelectedRow.partNumber &&
                this.domain.manageIndenturedSelectedRow.serialNumber &&
                this.domain.manageIndenturedSelectedRow.businessUnit) {
            this.selectedRow.set(this.convertRow(this.domain.manageIndenturedSelectedRow));
            // Set currentSelectedRecord before showGrid so LogEventsLogEvent reads it on init
            this.logEventsDomain.currentSelectedRecord = this.selectedRow() as any;
            this.showGrid.set(true);
            this.logEventsDomain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED, this.selectedRow());
        } else {
            this.selectedRow.set({
                "partNumber":   null,
                "serialNumber": null,
                "workOrder":    null,
                "businessUnit": null
            });
            this.showGrid.set(false);
        }
    }

    convertRow(row: TraceableIndenturedTreeView): TcEventHistoryDTO {
        return {
            "partNumber":   row.partNumber,
            "serialNumber": row.serialNumber,
            "workOrder":    row.workOrder,
            "businessUnit": row.businessUnit
        };
    }

    openViewLogEvent(logEvent: SnLogEventDTO): void {
        let params: EventAuditAtRevisionRequestDTO = {
            "eventType":    logEvent.eventType,
            "revision":     logEvent.eventRevision,
            "businessUnit": logEvent.eventBusinessUnit
        };
        this.tcManageIndentureEventHistoryService.getEventAuditAtRevision(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.eventAudit) {
                // There is no subscribed event in LogEventsViewEventComponent
                // this.domain.dispatchEvent('OPEN_VIEW_LOG_EVENT', {
                //     "logEvent": logEvent,
                //     "event":    data.eventAudit
                // });
                this.logEventsViewModal().openViewLogEvent({
                    "logEvent": logEvent,
                    "event":    data.eventAudit
                }, false);

            }
        });
    }

    addLogEvent(): void {
        let params: EventListRequestDTO = {
            "eventType":    null,
            "description":  null,
            "rStatus":      'A',
            "businessUnit": this.userData.businessUnit
        };
        this.tcManageIndentureEventHistoryService.getEventList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.eventTypeListGridData.set(data.eventList);
                this.eventTypeOkDisabled.set(true);
                this.eventTypeListGrid().getGridInstance().selectRows([], false);
                showModal('#eventTypeModal');
            }
        });
    }

    selectEventType(): void {
        let rows: SnEvent[] = this.eventTypeListGrid().getGridInstance().getSelectedRowKeys();
        if (rows?.length > 0) {
            let arg: any = {
                "event":        rows[0],
                "partNumber":   this.selectedRow().partNumber,
                "serialNumber": this.selectedRow().serialNumber,
                "workOrder":    this.selectedRow().workOrder
            }
            // There is no subscribed event in LogEventsViewEventComponent
            // this.domain.dispatchEvent('OPEN_NEW_LOG_EVENT', arg);
            this.logEventsViewModal().openViewLogEvent(arg, true);
        }
    }

    getEventTypeListGridConfig(): TipGridConfig<SnEvent> {
        let gridConfig: TipGridConfig<SnEvent> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.tcManageIndentureEventHistoryService.getEventTypeListGridColumns(this.lang());
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SnEvent, SnEvent>) => {
            superOnContentReady(e);
            if (lodash.size(this.eventTypeListGridData())) {
                let selectedKeys: SnEvent[] = e.component.getSelectedRowKeys();
                if (lodash.size(selectedKeys) == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SnEvent, SnEvent>) => {
            this.eventTypeOkDisabled.set(e.selectedRowsData.length == 0);
        };
        gridConfig.onRowClick = (e: RowClickEvent<SnEvent, SnEvent>) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows([e.data], false);
            }
        };
        gridConfig.stateStoring = this.eventTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.eventTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}

