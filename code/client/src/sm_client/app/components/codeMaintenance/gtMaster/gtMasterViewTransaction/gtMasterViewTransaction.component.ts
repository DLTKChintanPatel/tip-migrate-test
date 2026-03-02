'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { GtMasterViewTransactionService } from "./gtMasterViewTransaction.service";
import { GtMasterGridViewService } from "../gtMasterGridview/gtMasterGridview.service";
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GtTransRecordDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransRecordDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Component({
    selector: 'gt-master-view-transaction',
    templateUrl: './gtMasterViewTransaction.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})

export class GtMasterViewTransactionComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    viewTransactionListGridData: GtTransRecordDTO[];
    gridListConfig: TipGridConfig<GtTransRecordDTO>;
    gtMasterViewTransactionGridHelper: GridHelper;
    currentRecordIndex: number;
    currentSelectedRecord: GtTransRecordDTO;

    gtMasterViewTransactionGridComponent = viewChild.required<GridComponent>(GridComponent);

    constructor(private gtMasterViewTransactionService: GtMasterViewTransactionService,
        private gtMasterGridViewService: GtMasterGridViewService,
        public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain,
        router: Router) {
        super("gtMasterViewTransaction", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_ASSET_TRANS_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_ASSET_TRANS_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateViewTransaction();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateViewTransaction();
        });
        this.updateViewTransaction();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gtMasterViewTransactionGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.gridListGenericName, this.gtMasterViewTransactionGridComponent().getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
    }

    updateViewTransaction () {
        if (this.domain.currentSelectedRecord()) {
            // Load asset transactions for the selected tool number on-demand
            const toolNum = this.domain.currentSelectedRecord().toolNum;

            const params: any = {
                businessUnit: this.userData.businessUnit,
                queryType: 'GT_ASSET_TRANS',
                conditions: '{}',  // Empty conditions - filtering done via loadOptions
                type: this.domain.currentSelectedRecord().gtype,
                skippable: this.domain.currentSelectedRecord().stockRoom,
                // Pass toolNum in loadOptions - backend will add WHERE clause for GT_MASTER.TOOL_NUM
                loadOptions: { toolNum: toolNum }
            };

            this.gtMasterGridViewService.queryGtAssetTrans(params).subscribe(data => {
                // RACE CONDITION FIX: Check if response is still for the currently selected tool
                const currentToolNum = this.domain.currentSelectedRecord()?.toolNum;
                if (toolNum !== currentToolNum) {
                    return; // Discard stale response
                }

                if (data && data.records) {
                    this.viewTransactionListGridData = data.records;
                } else {
                    this.viewTransactionListGridData = [];
                }
                setTimeout(() => {
                    if (this.gtMasterViewTransactionGridComponent()) {
                        this.gtMasterViewTransactionGridComponent().getGridInstance().refresh();
                    }
                }, 0);
            }, error => {
                // RACE CONDITION FIX: Check if error is still for the currently selected tool
                const currentToolNum = this.domain.currentSelectedRecord()?.toolNum;
                if (toolNum !== currentToolNum) {
                    return; // Discard stale error
                }

                this.viewTransactionListGridData = [];
                setTimeout(() => {
                    if (this.gtMasterViewTransactionGridComponent()) {
                        this.gtMasterViewTransactionGridComponent().getGridInstance().refresh();
                    }
                }, 0);
            });
        } else {
            this.viewTransactionListGridData = [];
            setTimeout(() => {
                if (this.gtMasterViewTransactionGridComponent()) {
                    this.gtMasterViewTransactionGridComponent().getGridInstance().refresh();
                }
            }, 0);
        }
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.gtMasterViewTransactionService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            // Check if viewTransactionListGridData exists and has items
            if (this.viewTransactionListGridData && this.viewTransactionListGridData.length > 0) {
                if (keys.length == 0 && this.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentRecordIndex = 0;
                    this.currentSelectedRecord = this.viewTransactionListGridData[0];
                } else {
                    e.component.selectRowsByIndexes([this.viewTransactionListGridData.indexOf(this.currentSelectedRecord)]);
                    this.currentRecordIndex = this.viewTransactionListGridData.indexOf(this.currentSelectedRecord);
                    this.currentSelectedRecord = this.viewTransactionListGridData[this.viewTransactionListGridData.indexOf(this.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.currentRecordIndex = this.viewTransactionListGridData.indexOf(e.selectedRowsData[0]);
            this.currentSelectedRecord = this.viewTransactionListGridData[this.viewTransactionListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.currentSelectedRecord = e.data;
                    this.currentRecordIndex = this.viewTransactionListGridData.indexOf(e.data);
                }
            }
        };

        gridConfig.stateStoring = this.gtMasterViewTransactionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gtMasterViewTransactionGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
    
}// Missing CommonModule export
