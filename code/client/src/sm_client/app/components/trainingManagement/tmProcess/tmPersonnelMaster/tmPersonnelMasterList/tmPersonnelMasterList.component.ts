// LINT_TAG 5122343D708422B20A2F8334287B7421EDEA00A5413B018F81E104891900B336
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TmPersonnelMasterCommonController } from '../tmPersonnelMasterCommon.controller';
import { TmPersonnelMasterDomain } from '../tmPersonnelMaster.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmPersonnelMasterListService } from './tmPersonnelMasterList.svc';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderConfig, QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { TmPersonnelMasterService } from '../tmPersonnelMaster.svc';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    selector: 'tm-personnel-master-list',
    templateUrl: './tmPersonnelMasterList.html',
    standalone: true,
    imports: [
        TipPivotGridComponent,
        QueryBuilderComponent
    ],
    
})
export class TmPersonnelMasterListComponent extends TmPersonnelMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    tmPersonnelMasterListService: TmPersonnelMasterListService;
    queryArg: QueryBuilderConfig;
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<TmPersonnelDTO>;
    gridListHelper: GridHelper;
    gridListDataSource: TipGridDataSource<TmPersonnelDTO>;
    tmPersonnelMasterListGridData: TmPersonnelDTO[];
    pivotGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    loadPivotGrid: boolean;

    constructor(tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, tmPersonnelMasterListService: TmPersonnelMasterListService, tipSharedService: TipSharedService) {
        super('tmPersonnelMasterList', tmPersonnelMasterDomain, tmPersonnelMasterService, tipSharedService);
        this.domain = tmPersonnelMasterDomain;
        this.tmPersonnelMasterListService = tmPersonnelMasterListService;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_PIVOT_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_GRID_GENERIC_NAME;
        this.loadPivotGrid = true;
        this.queryArg = {
            "queryType":    'TM_PM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
            "addCol":       this.domain.addCol
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.updateGridRow();
        });
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.gridListHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.loadData();
    }

    loadData() {
        this.gridListConfig = this.getListGridConfigs();
        this.pivotGridConfig = this.getPivotGridConfig();
        this.tmPersonnelMasterListGridData = [];
        if (this.domain.originalGridData) {
            this.tmPersonnelMasterListGridData = this.domain.originalGridData;
            this.queryArg.autoLoad = false;
            setTimeout(() => {
                this.updateDataSource();
            }, 100);
        } else if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        } else {
            this.refreshList();
        }
    }

    updateGridRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false).then(() => {
            setTimeout(()=> {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.tmPersonnelMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            if (this.gridListDataSource) {
                this.gridListDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true, changeRecordSelection: this.updateGridRow.bind(this)
                });
                this.gridListDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.updateGridRow.bind(this)
                });
            }
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            // TODO: Fix hlog usage - $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            } else {
                this.gridListDataSource.clearGridSelection(e.component);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.gridListHelper.initGridStateStoring(this.domain.gridSettings);
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push({
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    this.getVariMessage('REFRESH'),
                "icon":    "refresh",
                "onClick": () => {
                    this.refreshList();
                },
            }
        });
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        return gridConfig;
    }

    queryFomQueryBuilder($event: QueryParamsType) {
        this.queryData($event.params, $event.querySource);
    }

    queryData(params: QueryRequestDTO, qsource?: string): void {
        // TODO: Fix hlog usage - $log.info('queryData');
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        params.rStatus =  this.domain.addCol.showLine.val == true ? "A" : "I";
        this.domain.lastQuery = params;
        // TODO: Fix hlog usage - $log.info(`listPersonnelMaster start: ${new Date().getTime() - this.domain.startMs}`);
        this.tmPersonnelMasterListService.listPersonnelMaster(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info(`listPersonnelMaster received: ${new Date().getTime() - this.domain.startMs}`);
            // TODO: Fix hlog usage - $log.info('listPersonnelMaster: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.pivotGridConfig = {};
                this.loadPivotGrid = false;
                if (lodash.size(data.tmPersonnelDTO)) {
                    this.domain.originalGridData = data.tmPersonnelDTO;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                    this.domain.originalGridData.forEach(record => this.convertDate(record));
                } else {
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.domain.originalGridData = [];
                }
                this.tmPersonnelMasterListGridData = this.domain.originalGridData;
                this.domain.currentGridResults = this.domain.originalGridData;
                setTimeout(() => {
                    this.loadPivotGrid = true;
                    this.updateDataSource();
                }, 100);
            }
        });
    }

    clearQuery(): void {
        this.domain.qfQuery = {};
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        }
    }

    getPivotGridConfig() {
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        return pivotGridConfig;
    }

    updateDataSource() {
        this.gridListDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
       );
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.tmPersonnelMasterListGridData,
            this.buildAdditionalGridColumns());
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.tmPersonnelMasterListService.getListGridColumns(this.vari[0]);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.originalGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}
