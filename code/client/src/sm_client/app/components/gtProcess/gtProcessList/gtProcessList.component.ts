'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtProcessCommonController } from "../gtProcessCommon.controller";
import { GtProcessListService } from "./gtProcessList.service";
import { GtProcessDomain } from "../gtProcess.domain";
import { GtProcessService } from "../gtProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, gtCalibrationChoice, gtPmChoice, gtPmType, gtProcessChoice } from "src/sm_client/app/components/common/enums-angular";
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AcGtAccess } from 'src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { Subscription } from 'rxjs';
import dxDataGrid from 'devextreme/ui/data_grid';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { GtProcessItemDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessItemDTO.model';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import DataSource from 'devextreme/data/data_source';
import { GtProcessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { map } from 'rxjs/operators';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'gt-process-list',
    templateUrl: './gtProcessList.html',
    standalone: true,
    imports: [CommonModule, FormsModule, QueryBuilderComponent, GridComponent]
})

export class GtProcessListComponent extends GtProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    gtProcessGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gtProcessGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gtTypeList: string[];
    stockroomList: string[];
    gtype: string;
    stockRoom: string;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    gtProcessGridConfig: TipGridConfig<GtProcessItemDTO>;
    gtProcessGridHelper: GridHelper;
    gtProcessDataSource: TipGridDataSource<GtProcessItemDTO>;
    @ViewChild(GridComponent) gtProcessDataGrid: GridComponent;
    gtStockRoomListWithDups: AcGtAccess[];
    stockRoomMap: {[key: string]: number[]};
    gtStockRoomList: AcGtAccess[];
    pivotDataSource: PivotGridDataSource;
    clickTimer: any;
    lastRowCLickedId: number;

    constructor ( public gtProcessListService: GtProcessListService, public gtProcessService: GtProcessService,
        public domain: GtProcessDomain, angularDataService: AngularDataService, navigationService: NavigationService, public tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router) {
        super("gtProcessList", angularDataService, navigationService, tipSharedService, gtProcessService, domain, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gtProcessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GRID_CONTAINER;
        this.gtProcessGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GENERIC_NAME;

        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];

        this.addCol = {};
        this.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.domain.gtData.gtype,
            "stockroom":      this.domain.gtData.stockroom,
            "gtTypeList":     this.gtTypeList,
            "stockroomList":  this.stockroomList,
            "gtTypeLabel":    'GTYPE',
            "stockroomLabel": 'STOCK_ROOM'
        };
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.addCol.scheduledAssetsOnly = {
            "display": true,
            "label":   'SCHEDULED_ASSETS_ONLY',
            "val":     true
        };

        this.queryArg = {
            "queryType":    'GT_PR',
            "accessName":   '',
            "useDefault":   true,
            // "loadFunction": this.loadGTProcessGrid,
            "autoLoad":     (!lodash.isEmpty(this.domain.gtProcessListGridData) ? false : true),
            // "ctx":          this,
            "addCol":       this.addCol
        };

        this.domain.gtMapSource = new DataSource( {
            "store":    this.domain.gtProcessListGridData,
            "paginate": false
        } );

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'GT_PROCESS_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
            // TODO: Fix hlog usage - $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent('PREP_QUERYBUILDER', this.queryArg); // TODO: no declarations for PREP_QUERYBUILDER
        })

        // TODO: Fix hlog usage - $log.info("gtProcessListController userData: ", this.userData);

        this.initialization();

        this.getStockRoomLocation();

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshData();
         });
         if(this.domain.isRecordRefreshing) {
             this.refreshData();
         }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.gtProcessDataGrid = this.gtProcessDataGrid;
        this.gtProcessGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gtProcessGridContainer, this.gtProcessGenericName, this.gtProcessDataGrid.getGridInstance());
        this.gtProcessGridConfig = this.getGridConfig(this);
        if(!isNullOrUndefined(this.domain.currentGtGridResults[this.domain.currentGtRecordIndex])) {
            this.checkRecordLockStatusForRefreshingList(this.domain.currentGtGridResults[this.domain.currentGtRecordIndex].gtsn);
        }
    }

    initialization(): void {
        super.initialize();
        this.updatePwAdminForGt().then(() =>{
            if ( this.domain.gtData && this.domain.gtData.gtPwadmin) {
                this.initialLoad();
            } else {
                this.clearChoices();
            }
        });
    }

    initialLoad(): void {
        // TODO: Fix hlog usage - $log.info("initialLoad");
        this.buildProcessChoices();
        if (this.domain.gtData.gtPwadmin?.allowCalibrationInspection == 'T') {
            this.buildCalStatusChoices();
        } else {
            this.domain.calStatusChoices = [];
        }
        if (this.domain.gtData.gtPwadmin?.allowPreventMaint == 'T') {
            this.buildPmStatusChoices();
            this.buildPmTypeChoices();
        } else {
            this.domain.pmStatusChoices = [];
            this.domain.pmTypeChoices = [];
        }
        // setTimeout(() => {
            this.changeProcessChoice();
        // }, 0);
    }

    getStockRoomLocation (): Subscription {
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList: AcGtAccess[] = [];
        let request: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return this.gtProcessListService.getToolTypeToStockRoom(request).subscribe(data => {
            if (data.message) {
                this.navigate(['error'], { "data": data.message });
            } else {
                this.gtStockRoomListWithDups = data.gtAccess; // list of AcGtAccess records
                this.stockRoomMap = {};
                for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
                    let key: string = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
                    if (!this.stockRoomMap[key]) {
                        this.stockRoomMap[key] = [];
                        gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    } else {
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    }
                }
                for (let i = 0; i < gtStockRoomList.length; i++) {
                    let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
                    gtStockRoomList[i].gtsnGroup = this.stockRoomMap[groupKey];
                }
                this.gtStockRoomList = gtStockRoomList;
                for (let item of this.gtStockRoomList) {
                    if (this.gtTypeList.indexOf(item.gtype) == -1) {
                        this.gtTypeList.push(item.gtype);
                    }
                    if (this.stockroomList.indexOf(item.stockRoom) == -1) {
                        this.stockroomList.push(item.stockRoom);
                    }
                }
            }
        });
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid: dxDataGrid = this.gtProcessDataGrid.getGridInstance();
        let columns: TipGridColumn[] = this.gtProcessListService.getGtProcessListColumns( this.vari[0] );
        let additionalColumns: TipGridColumn[] = GridHelper.getAdditionalGridColumns(this.vari, dataGrid, this.domain.gtProcessListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }
    
    updatePivotDataSource(): void { // TODO: might not need it
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentGtGridResults,
            this.buildAdditionalGridColumns());
    }

    buildProcessChoices(): void {
        let lang: any = this.vari[0];
        this.domain.processChoices = [];
        for (let i = 0; i < gtProcessChoice.length; i++) {
            if (gtProcessChoice[i].key == 'C' && this.domain.gtData.gtPwadmin?.allowCalibrationInspection == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice) {
                    this.domain.processChoice = 'C';
                }
            }
            if (gtProcessChoice[i].key == 'P' && this.domain.gtData.gtPwadmin?.allowPreventMaint == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice) {
                    this.domain.processChoice = 'P';
                }
            }
        }
    }

    buildCalStatusChoices(): void {
        let lang = this.vari[0];
        this.domain.calStatusChoices = [];
        for (let i = 0; i < gtCalibrationChoice.length; i++) {
            let entry: any = {};
            entry.id = gtCalibrationChoice[i].key;
            entry.name = lang[gtCalibrationChoice[i].display];
            this.domain.calStatusChoices.push(entry);
        }
        if (!this.domain.calStatus) {
            this.domain.calStatus = 'W';
        }
    }

    buildPmStatusChoices(): void {
        let lang: any = this.vari[0];
        this.domain.pmStatusChoices = [];
        for (let i = 0; i < gtPmChoice.length; i++) {
            let entry: any = {};
            entry.id = gtPmChoice[i].key;
            entry.name = lang[gtPmChoice[i].display];
            this.domain.pmStatusChoices.push(entry);
        }
        if (!this.domain.pmStatus) {
            this.domain.pmStatus = 'W';
        }
    }

    buildPmTypeChoices(): void {
        let lang: any = this.vari[0];
        this.domain.pmTypeChoices = [];
        for (let i = 0; i < gtPmType.length; i++) {
            let entry: any = {};
            entry.id = gtPmType[i].key;
            entry.name = lang[gtPmType[i].display];
            this.domain.pmTypeChoices.push(entry);
        }
        if (!this.domain.pmTypes) {
            this.domain.pmTypes = [
                'New Article',
                'Weekly',
                'Monthly',
                'Quarterly',
                'Semi-Annual',
                'Annual',
                'Uses',
                'Interval'
            ];
        }
    }

    changeProcessChoice(): void {
        if (this.domain.processChoice == 'C') {
            if (lodash.isEmpty(this.domain.calStatus)) {
                this.domain.calStatus = "W";
            }
        }
        if (this.domain.processChoice == 'P') {
            if (lodash.isEmpty(this.domain.pmStatus)) {
                this.domain.pmStatus = 'W';
            }
            if (lodash.isEmpty(this.domain.pmTypes)) {
                this.domain.pmTypes = [
                    'New Article',
                    'Weekly',
                    'Monthly',
                    'Quarterly',
                    'Semi-Annual',
                    'Annual',
                    'Uses',
                    'Interval'
                ];
            }
        }
    }

    getGridConfig(self): TipGridConfig<GtProcessItemDTO> {
        // TODO: Fix hlog usage - $log.info("getGridConfig");
        let gridConfig: TipGridConfig<GtProcessItemDTO> = GridComponent.getGridDefaultConfig(this.gtProcessGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.gtProcessListService.getGtProcessListColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        // gridConfig.paginate = false;
        gridConfig.paging /* TODO: insted of paginate */ = {
            "enabled": false,
        }
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady( e );
            let dataGrid: dxDataGrid = this.gtProcessDataGrid.getGridInstance();
            let self = this;
            let filter = dataGrid.getCombinedFilter();
            // TODO: Fix hlog usage - $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = this.domain.gtSelectRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( [0] );
                this.domain.gtSelectRow = e.component.getSelectedRowsData()[0];
            }

            this.domain.gtMapSource.filter( filter ? filter : null );
            this.domain.gtMapSource.sort( sortOptions ? sortOptions : null );

            this.domain.currentGtGridResults = this.domain.gtMapSource.store()._array.slice();

            if ( filter || sortOptions ) {
                this.domain.gtMapSource.load()
                    .done( function ( items ) {
                        // TODO: Fix hlog usage - $log.info( 'My filtered datasource', items );
                        self.domain.currentGtGridResults = items;
                        self.domain.currentGtRecordIndex = self.domain.currentGtGridResults.indexOf(self.domain.gtSelectRow);
                    } );
            } else {
                this.domain.currentGtRecordIndex = this.domain.currentGtGridResults.indexOf(this.domain.gtSelectRow);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            this.domain.allSelectedListRows = e.selectedRowsData;
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.listGridSelect(e.data, true);
                } else {
                    this.clickTimer = setTimeout(() => {
                        this.listGridSelect(e.data, false);
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.stateStoring = this.gtProcessGridHelper.initGridStateStoring( this.domain.getGtProcessListGridState() );
        gridConfig.toolbar = this.gtProcessGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    clearGtQuery(): void {
        this.domain.qfQuery = null;
    }

    queryData($event: QueryParamsType): void {
        this.loadGTProcessGrid($event.params, $event.querySource);
    }

    loadGTProcessGrid(params: QueryBuilderQueryType, qsource: QuerySourceType): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        if(!this.domain.processChoices|| this.domain.processChoices.length == 0) {
            params.radioChoice = null;
        } else {
            params.radioChoice = this.domain.processChoice;
        } 
        if (this.domain.processChoice == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice == 'P') {
            params.status = this.domain.pmStatus;
            params.strList = this.domain.pmTypes;
        }
        this.domain.lastQuery = params;
        if (qsource == 'QB' && this.domain.gtData) {
            params.stockRoom = this.domain.gtData.stockroom;
            params.toolType = this.domain.gtData.gtype;
        }
        params.scheduledAssetsOnly = lodash.get(this.addCol.scheduledAssetsOnly, 'val', true);
        if(this.domain.isRecordRefreshing) {
            params.scheduledAssetsOnly = this.domain.previousQueryScheduleAssetOnly;
        }
        this.domain.previousQueryScheduleAssetOnly = params.scheduledAssetsOnly ;
        this.gtProcessListService.queryGtProcessList(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("queryGtProcess", data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessGtList');
            } else {
                this.domain.gtProcessListGridData = data.records;
                for (let item of this.domain.gtProcessListGridData) {
                    item.pmDueDate = frmtDateToDate(item.pmDueDate);
                    item.nextPmDate = frmtDateToDate(item.nextPmDate);
                }
                this.domain.currentProcessChoice = this.domain.processChoice;
                this.domain.gtMapSource = new DataSource( {
                    "store":    this.domain.gtProcessListGridData,
                    "paginate": false
                } );
                if ( lodash.size(this.domain.gtProcessListGridData) > 0 ) {
                    this.domain.gtSelectRow = null;
                    this.domain.currentGtRecordIndex = 0;
                    this.listGridSelect(this.domain.gtProcessListGridData[0], false);
                }
                setTimeout(() => {
                    this.buildAdditionalGridColumns();
                }, 100);
            }
        });
    }

    listGridSelect(rowData: any, navigateToPage: boolean): void {
        // TODO: Fix hlog usage - $log.info('listGridSelect', rowData);
        if (!lodash.isEmpty(rowData)) {
            if (lodash.size(this.domain.currentGtGridResults) > 0) {
                this.domain.currentGtRecordIndex = this.domain.currentGtGridResults.indexOf(rowData);
            }
            this.domain.gtSelectRow = rowData;
            this.changeSelectedRow();

            let request: GtProcessRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "gtsn":         rowData.gtsn,
            };
            this.gtProcessListService.getgtProcessData(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info("getgtProcessData: ", data);
                    if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#warningMessGtList');
                    } else {
                        this.domain.selectedGtProcessData = data;
                        if (!lodash.isEmpty(data.gtCalRecord)) {
                            this.domain.gtCalRecord = data.gtCalRecord;
                            this.domain.gtCalRecord.businessUnit = this.userData.businessUnit;
                        }
                        // this.domain.gtCalRecord = !lodash.isEmpty(data.gtCalRecord) ? data.gtCalRecord : {};
                        // this.domain.gtCalRecord.businessUnit = this.userData.businessUnit;
                        this.domain.setToolCriteria(data.toolCriteria);
                        this.domain.setOperationStatusList(data.operationStatusList);
                        this.domain.gtToolUsageData = lodash.isEmpty(data.gtToolUsage) ? [] : data.gtToolUsage;
                        this.domain.gtCritRequiredTools = lodash.isEmpty(data.requiredTools) ? [] : data.requiredTools;
                        if (navigateToPage && !this.domain.isRecordRefreshing) {
                            this.navigate(['/app/gtprocess/gtprocessident']);
                        }
                        this.domain.isRecordRefreshing = false;
                    }
                });
        }
    }

    changeSelectedRow (): void {
        let dataGrid: dxDataGrid = this.gtProcessDataGrid.getGridInstance();
        dataGrid.selectRows( [ this.domain.gtSelectRow ], false );
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentGtRecordIndex, this.domain.gtSelectRow);
                
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout: boolean = true;
        switch (eventType) {
            case "stateChange":
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("/app/gtprocess")) {
                    this.clearStatusList();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
        }
        return doLogout;
    }

    warningClickOk(): void {
        hideModal('#warningMessGtList');
        // TODO: placeholder function used only in html
    }

    changeGTAssetType(gtData) {
        this.domain.gtData.gtype = gtData.gtype;
        this.domain.gtData.stockroom = gtData.stockroom;
        this.domain.gtProcessListGridData = [];
        this.navigateWithReload('/app/gtprocess/gtprocesslist', {});
    }

    clearChoices() {
        this.domain.processChoices = [];
        this.domain.pmTypeChoices = [];
        this.domain.pmStatusChoices = [];
        this.domain.calStatusChoices = [];
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadGTProcessGrid(this.domain.lastQuery, 'QF');
        }
    }

    checkRecordLockStatusForRefreshingList(lockSn: any): Promise<any> {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther) || this.domain.wasRecordLockbyOther) ? true : false;
        let params : RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "GT"
        };
        return firstValueFrom(this.tipSharedService.angularDataService.recordLockStatus(params).pipe(
            map(response => response.body)
            )).then( result => {
            if (result && result) {
                if (!(result.isLocked && result.lockedBy != this.userData.loginId) && !(result.isLocked && result.lockedBy == this.userData.loginId) && previouslock) {
                    this.refreshSelectedRecord();
                } 
                return result;
            }

            return null;
        });
    }
}
