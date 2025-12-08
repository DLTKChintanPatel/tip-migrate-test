'use strict';

import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {RevisionHistoryService} from './revisionHistory.service';
import {ImSetupDomain} from '../imSetup.domain';
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import {ImSetupCommonController} from "../imSetupCommon.controller";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import {ImSetup} from "src/sm_client/app/common/dataservice/domain/imSetup.model";

@Component({
    selector: 'imsetup-revision-history',
    templateUrl: './revisionHistory.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class RevisionHistory extends ImSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    revisionHistoryService: RevisionHistoryService;
    domain: ImSetupDomain;
    gridData: any[];
    gridContainer: string;
    gridGenericName: string;
    gridConfig = signal<TipGridConfig<ImSetup> | null>(null);
    gridResults = signal<ImSetup[]>([]);
    gridDataSource: TipGridDataSource<ImSetup>;
    gridHelper: GridHelper;
    dataGrid = viewChild<GridComponent>(GridComponent);

    constructor(revisionHistoryService: RevisionHistoryService, imSetupDomain: ImSetupDomain,
                tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("revisionHistory", imSetupDomain, tipSharedService, router);

        this.revisionHistoryService = revisionHistoryService;
        this.domain = imSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IM_SETUP_REVISION_HISTORY_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.IM_SETUP_REVISION_HISTORY_GENERIC_NAME;
        this.gridResults.set(this.domain.originalGridData);
        this.loadData();

        this.subscribeToEventQueueService(this.domain, "IM_REVISION_HISTORY_RECORD_CHANGED", () => {
            this.changeSelectedRow();
            this.gridResults.set(this.domain.originalGridData);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid() {
        const gridComponent = this.dataGrid();
        if (!gridComponent) return;

        this.domain.dataGrid = gridComponent;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, gridComponent.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
        this.loadGridData();
    }

    loadGridData() {
        if (this.domain.originalGridData.length == 0) {
            this.domain.originalGridData = [];
        }
        this.gridConfig.set(this.getListGridConfig());
        this.cdr.markForCheck();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.revisionHistoryService.getRevisionHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true

        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                })
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
            }
            // this.setRecord(this.domain.currentSelectedRecord);
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToTab('validation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                }
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        const gridComponent = this.dataGrid();
        if (!gridComponent) return;

        let dataGrid = gridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        this.domain.activeSelectedRevision = this.domain.currentSelectedRecord.revision;
        this.cdr.markForCheck();
    }

    loadData() {
        if (!isNullOrEmpty(this.domain.originalGridData) && this.domain.originalGridData.length > 0) {
            return;
        }
        this.getImSetupRevisionHistory();
    }

    getImSetupRevisionHistory() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.revisionHistoryService.getImSetupRevisionList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.originalGridData = data.imSetupList ? data.imSetupList : [];
                this.gridResults.set(this.domain.originalGridData);
                this.domain.gridSettings = {};
                this.getLatestRevisionSn();
                this.setupGrid();
                this.cdr.markForCheck();
            }
        });
    }

    getLatestRevisionSn() {
        let latestRevision = this.domain.originalGridData.reduce(this.getMax, null);
        this.domain.latestRevisionSn = latestRevision && latestRevision.revision ? latestRevision.revision: -1;
    }

    getMax(prev: ImSetup, cur: ImSetup): ImSetup {
        if(!prev && !cur && !prev.revision && !cur.revision) {
            return null;
        } else if(!prev || !prev.revision) {
            return cur;
        } else if(!cur || !cur.revision) {
            return prev;
        } else {
            return prev.revision > cur.revision ? prev : cur;
        }
    }
}
