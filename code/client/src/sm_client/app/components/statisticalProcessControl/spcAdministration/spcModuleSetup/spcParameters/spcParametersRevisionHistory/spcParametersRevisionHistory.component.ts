'use strict';
import { Router } from '@angular/router';
import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, ChangeDetectorRef, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SpcParametersRevisionHistoryService} from './spcParametersRevisionHistory.service';
import {SpcParametersDomain} from '../spcParameters.domain';
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import {SpcParametersCommonController} from "../spcParametersCommon.controller";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {SpcSetupListRequestDTO} from "src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model";
import {SpcSetupDTO} from "src/sm_client/app/common/dataservice/dto/spcSetupDTO.model";
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'spc-parameters-revision-history',
    templateUrl: './spcParametersRevisionHistory.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class SpcParametersRevisionHistory extends SpcParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    spcParametersRevisionHistoryService: SpcParametersRevisionHistoryService;
    domain: SpcParametersDomain;
    gridContainer: string;
    gridGenericName: string;

    // Signal properties
    gridConfig = signal<TipGridConfig<SpcSetupDTO> | null>(null);
    gridHelper = signal<GridHelper | null>(null);
    gridData = signal<SpcSetupDTO[]>([]);

    gridDataSource: TipGridDataSource<SpcSetupDTO>;
    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(spcParametersRevisionHistoryService: SpcParametersRevisionHistoryService, spcParametersDomain: SpcParametersDomain,
                tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("spcParametersRevisionHistory", spcParametersDomain, tipSharedService, router);

        this.spcParametersRevisionHistoryService = spcParametersRevisionHistoryService;
        this.domain = spcParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPC_PARAMETERS_REVISION_HISTORY_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPC_PARAMETERS_REVISION_HISTORY_GRID_GENERIC_NAME;
        this.loadData();

        this.subscribeToEventQueueService(this.domain, "SPC_PARAMETERS_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.cdr.markForCheck();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid() {
        this.domain.dataGrid = this.dataGrid();
        const helper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        this.gridHelper.set(helper);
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
        this.gridData.set(this.domain.originalGridData);
        this.gridConfig.set(this.getListGridConfig());
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.spcParametersRevisionHistoryService.getGridColumns(this.vari[0]);
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 8
        };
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
            this.setRecord(this.domain.currentSelectedRecord);
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.gridHelper()?.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper()?.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToTab('validation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                }
                this.setRecord(this.domain.currentSelectedRecord);
                this.changeSelectedRow();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                this.domain.dataGrid.getGridInstance().deselectAll();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        let latestSpcSetupSn = this.domain.currentGridResults.reduce(this.getMax, null);
        this.domain.latestSpcSetupSn = latestSpcSetupSn && latestSpcSetupSn.spcsetupSn ? latestSpcSetupSn.spcsetupSn : -1;
    }

    getMax(prev: SpcSetupDTO, cur: SpcSetupDTO): SpcSetupDTO {
        if(!prev && !cur && !prev.spcsetupSn && !cur.spcsetupSn) {
            return null;
        } else if(!prev || !prev.spcsetupSn) {
            return cur;
        } else if(!cur || !cur.spcsetupSn) {
            return prev;
        } else {
            return prev.spcsetupSn > cur.spcsetupSn ? prev : cur;
        }
    }

    loadData() {
        if (isNullOrEmpty(this.domain.originalGridData) || this.domain.originalGridData.length < 1) {
            let params: SpcSetupListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.spcParametersRevisionHistoryService.listSpcSetups(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.spcSetupList != null) {
                        this.domain.originalGridData = data.spcSetupList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.gridData.set(this.domain.originalGridData);
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.setupGrid();
                    this.cdr.markForCheck();
                }
            });
        } else {
            this.gridData.set(this.domain.originalGridData);
            this.setupGrid();
        }
    }
}
