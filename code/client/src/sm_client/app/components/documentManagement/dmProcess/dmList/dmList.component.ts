// LINT_TAG ADD71062C5B77F68CF30421D4495236C7F11EE78D9DCDA92078B76424214DF72
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll, getAllSortOptions } from '../../../grid/grid.controller';
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import angular from 'angular';
import DevExpress from 'devextreme';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmListService } from './dmList.service';
import { DmProcessService } from '../dmProcess.service';
import { StateParams } from '@uirouter/core';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipPivotGridComponent } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { TipPivotGridConfig } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { TipPivotGridHelper } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { copyProperties } from 'src/sm_client/app/utils/objectUtils';

@Component({
    templateUrl: './dmList.html',
    selector: 'dm-list'
})

export class DmList extends  DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit  {
    qyeryButton: boolean;
    loadPivotGrid: boolean;
    stateParams: StateParams;
    passedQuery: any;
    autoload: boolean;
    clickTimer: number = null;
    lastRowCLickedId: number = null;
    goingToStateWithoutSaving: string;
    
    @ViewChild('dmListGrid') dataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    dmListGridContainer: string;
    dmListGenericName: string;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    dmListGridData: DmDocument[];
    dmListGridConfig: TipGridConfig<DmDocument>;
    queryArg: QueryBuilderConfig;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<DmDocument>;
    repaintGrid: boolean;

    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;

    constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, 
        private dmListService: DmListService, public dmProcessService: DmProcessService) {
            super("dmList", domain, tipSharedService, dmProcessService);
    }

    ngOnInit(): void {
        super.onInit();
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME;
        this.qyeryButton = false;
        this.disObsoleteBtn(true);
        this.pivotGridContainer = this.enums.DM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.DM_LIST_PIVOT_GENERIC_NAME;
        this.loadPivotGrid = true;
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.domain.sName = this.tipSharedService.uiRouter.globals.current.name;
        if (this.stateParams.data) {
            this.passedQuery = this.stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.autoload = (this.domain.dmResults.length > 0 || this.passedQuery) ? false : true;

        this.queryArg = {
            "queryType":    'DM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
        };


        this.dmListGridData = this.domain.dmResults;
        this.gridDataSource.refreshMapSource();
        if (!this.vari) {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
            });
        }

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
                $log.info("Broadcast for prep_querybuilder");
                this.domain.dispatchEvent("PREP_QUERYBUILDER", this.queryArg);
        });

        this.subscribeToEventQueueService(this.domain, 'SELECTED_ROW_CHANGED',  () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.dmListGridContainer, this.dmListGenericName, this.dataGrid.getGridInstance());
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.dataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
            );
        this.dmListGridConfig = this.listGetGridConfig();
        this.updatePivotDataSource();
        
        this.gridDataSource.refreshMapSource();
        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("dmsn")) {
            let dmNumber = url.searchParams.get("dmsn");
            if (dmNumber) {
                let conditions = {
                    "relation":   "AND",
                    "conditions": [
                        { "columnValue": 402, "operationValue": "51", "criteriaValue": [ dmNumber ] }
                    ]
                };

                let params = {
                    "queryType":  "DM",
                    "conditions": JSON.stringify(conditions)
                };

                this.loadDmListGrid(params);
            }
        } else if (this.passedQuery) {
            this.loadDmListGrid(this.passedQuery);
            this.passedQuery = null;
        }
    }

    listGetGridConfig(): TipGridConfig<DmDocument> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmListGridContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.dmListService.getListGridColumns(this.vari[0]);
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };

        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 5
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;

        gridConfig.columnAutoWidth = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            $log.info('onContentReady', e);
            superOnContentReady(e);

            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this),
            })
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
            });
            if (this.repaintGrid) { // grid isn't always loading showing all data
                this.repaintGrid = false;
                e.component.repaint();
            }

            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onRowClick = (e) => {
            $log.info(`onRowClick start: ${new Date().getTime() - this.domain.startMs}`);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // standard gridDoubleClick doesn't work, as we need both single & double click.
                // the only difference is whether or not we navigate to the new page
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.listGridSelect(e.key, true, false);
                } else {
                    this.clickTimer = setTimeout( () => {
                        this.listGridSelect(e.key, false, false);
                    }, 350);
                }
                this.domain.obsoleteDis = (e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
                this.lastRowCLickedId = e.rowIndex;
                $log.info(`onRowClick end: ${new Date().getTime() - this.domain.startMs}`);
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        return gridConfig;
    }

    setPivotGridConfig(): void {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.dmListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.dmListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource(): void {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.dmListGridData,
            this.buildAdditionalGridColumns());
    }

    clearGridSelection(): void {
        this.domain.currentDmRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged(): void {
        this.domain.currentDmRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentDmRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentDmRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
        this.listGridSelect(this.domain.selectedListRow, false, true);
    }

    refreshData(): void {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.lastQuery;
            this.loadDmListGrid( params );
        }
    }

    loadDmListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {
            $log.info(`queryDmDocument start: ${new Date().getTime() - this.domain.startMs}`);
            this.dmListService.queryDmDocument(params)
                .subscribe(data => {
                    $log.info(`queryDmDocument received: ${new Date().getTime() - this.domain.startMs}`);
                    $log.info('loadDmListGrid Received: ', data);
                    this.dataGrid.getGridInstance().beginUpdate();
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    if (data.message && data.messageType != "INFO") {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        this.dmListGridData = data.resultList ? copyProperties(data.resultList, this.dmListGridData) : [];
                        this.domain.gridSettings = {};
                        this.updatePivotDataSource();
                        this.clearGridSelection();
                        this.gridDataSource.refreshMapSource();
                        this.domain.dmResults = this.dmListGridData;
                        this.repaintGrid = true;
                        if (data.resultList && data.resultList.length == 1) {
                            //this.listGridSelect(data.resultList[0]);
                        }
                        setTimeout(() => {
                            this.loadPivotGrid = true;
                            this.setPivotGridConfig();
                        }, 100);
                    }
                    this.dataGrid.getGridInstance().endUpdate();
                    $log.info('RESULTS: ', data);
                });
        }
    }

    changeSelectedRow(): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentDmRecordIndex, this.domain.selectedListRow);
        this.listGridSelect(this.domain.selectedListRow, false, true);
        this.domain.obsoleteDis = (this.domain.selectedListRow.dmStatus == 'OBS' ? true : false || this.domain.selectedListRow.dmStatus == 'VD' ? true : false);
    }
    
    queryDm($event: QueryParamsType): void {
        this.loadDmListGrid($event.params, $event.querySource);
    }
    
    clearDmQuery(): void {
        this.domain.qfQuery = null;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM - unless no dmsn then bypass because its either creating or just naving tabs
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        let warningMessage = this.getVariMessage(this.vari[0].WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        return false
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess")) {
                    this.unlockDocument(false);
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
