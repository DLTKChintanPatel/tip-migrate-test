'use strict';

import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersHistoryService} from './globalProductParametersHistory.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {GSetupDTO} from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import * as lodash from 'lodash';
import { Router } from '@angular/router';

@Component({
    selector: 'GPP-revision-history',
    templateUrl: './globalProductParametersHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class GlobalProductParametersHistoryComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    globalProductParametersHistoryService: GlobalProductParametersHistoryService;
    domain: GlobalProductParametersDomain;

    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<GSetupDTO>;
    gridDataSource: TipGridDataSource<GSetupDTO>;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(globalProductParametersHistoryService: GlobalProductParametersHistoryService, globalProductParametersDomain: GlobalProductParametersDomain,
                tipSharedService: TipSharedService, router: Router) {
        super("globalProductParametersHistory", globalProductParametersDomain, tipSharedService, router);

        this.globalProductParametersHistoryService = globalProductParametersHistoryService;
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.GLOBAL_PRODUCT_PARAMETERS_REVISION_HISTORY_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GLOBAL_PRODUCT_PARAMETERS_REVISION_HISTORY_GRID_GENERIC_NAME;
        if (!this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }

        this.subscribeToEventQueueService(this.domain, "HISTORY_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.getHistoryGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid() : void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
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

    loadGridData() : void {
        if (this.domain.originalGridData.length == 0) {
            this.domain.originalGridData = [];
        }
        this.gridConfig = this.getListGridConfig();
    }

    getListGridConfig() : TipGridConfig<GSetupDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.globalProductParametersHistoryService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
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
            this.domain.currentGridResults = lodash.cloneDeep(this.domain.originalGridData);
            this.domain.currentRecordIndex = this.domain.currentGridResults.findIndex((data)=>
                data.gsetupSn == this.domain.currentSelectedRecord.gsetupSn);
            this.setRecord(this.domain.currentSelectedRecord);
            e.component.endUpdate();
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.setCurrentSelected(e.data);
                this.domain.currentRecordIndex = this.domain.currentGridResults.findIndex((record)=>record.gsetupSn == e.data.gsetupSn);
                this.changeSelectedRow();
                console.log(this.domain);
            }
        };

        return gridConfig;
    }

    changeSelectedRow() : void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getHistoryGridData() : void {
        this.globalProductParametersHistoryService.getGSetupHist().subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getGSetupHist results: ", data);
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data.gSetupHist) {
                    this.domain.originalGridData = data.gSetupHist;
                    this.getLatestRevisionSn();
                } else {
                    this.domain.originalGridData = [];
                }
                this.domain.currentSelectedRecordOriginal = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });
    }

    getLatestRevisionSn() {
        let latestGsetup = this.domain.originalGridData.reduce(this.getMax, null);
        this.domain.latestGsetupSn = latestGsetup && latestGsetup.gsetupSn ? latestGsetup.gsetupSn : -1;
    }

    getMax(prev: GSetupDTO, cur: GSetupDTO): GSetupDTO {
        if(!prev && !cur && !prev.gsetupSn && !cur.gsetupSn) {
            return null;
        } else if(!prev || !prev.gsetupSn) {
            return cur;
        } else if(!cur || !cur.gsetupSn) {
            return prev;
        } else {
            return prev.gsetupSn > cur.gsetupSn ? prev : cur;
        }
    }
}
