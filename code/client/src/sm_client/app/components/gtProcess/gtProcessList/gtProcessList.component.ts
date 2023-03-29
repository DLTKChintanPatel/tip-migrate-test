// LINT_TAG C64DAFD216DCEC47A8C2E92EB91732C6BAE4494C24E503281668A24E4ADB60B3
'use strict';

import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { GtProcessCommonController } from "../gtProcessCommon.controller";
import { GtProcessListService } from "./gtProcessList.service";
import { GtProcessDomain } from "../gtProcess.domain";
import { GtProcessService } from "../gtProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, gtCalibrationChoice, gtPmChoice, gtPmType, gtProcessChoice } from "../../common/enums-angular";
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { AcGtAccess } from 'c:/TipGit/iframe/src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { Subscription } from 'rxjs';
import dxDataGrid from 'devextreme/ui/data_grid';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { GtProcessItemDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessItemDTO.model';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';

@Component({
    selector: 'gt-process-list',
    templateUrl: './gtProcessList.html',
})

export class GtProcessListComponent extends GtProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    gtProcessGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gtProcessGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gtTypeList: string[];
    stockroomList: string[];
    gtype: any; /* TODO: type check during testing */
    stockRoom: any; /* TODO: type check during testing */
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
        public domain: GtProcessDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService) {
        super("gtProcessList", tipSharedService.dataService, tipSharedService.uiRouter, tipSharedService, gtProcessService, domain, notificationService);
    }

    ngOnInit(): void {
        super.onInit();
        this.gtProcessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GRID_CONTAINER;
        this.gtProcessGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GENERIC_NAME;

        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];

        this.getStockRoomLocation();

        this.gtype = this.userData.gtData.gtype;
        this.stockRoom = this.userData.gtData.stockRoom;

        this.addCol = {};
        this.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.gtype,
            "stockroom":      this.stockRoom,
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

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'GT_PROCESS_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
            $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent('PREP_QUERYBUILDER', this.queryArg); // TODO: no declarations for PREP_QUERYBUILDER
        })


        $log.info("gtProcessListController userData: ", this.userData);

        this.init();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.gtProcessDataGrid = this.gtProcessDataGrid;
        this.gtProcessGridHelper = new GridHelper(this.tipSharedService.dataService, this.gtProcessGridContainer, this.gtProcessGenericName, this.gtProcessDataGrid.getGridInstance());
        this.gtProcessDataSource = new TipGridDataSource(
            this.domain.getGtProcessListGridData.bind(this.domain),
            this.domain.getCurrentGtGridResults.bind(this.domain),
            this.domain.getGtSelectRow.bind(this.domain),
            this.domain.getCurrentGtIndex.bind(this.domain),
            this.domain.setCurrentGtGridResults.bind(this.domain),
            this.domain.setGtSelectRow.bind(this.domain),
            this.domain.setCurrentGtIndex.bind(this.domain)
        );
        this.gtProcessGridConfig = this.getGridConfig(this);
    }

    init(): void {
        super.initialize();
        if ( this.userData.gtData && this.userData.gtData.gtPwadmin) {
            this.initialLoad();
        }
    }

    initialLoad(): void {
        $log.info("initialLoad");
        this.buildProcessChoices();
        if (this.userData.gtData.gtPwadmin.allowCalibrationInspection == 'T') {
            this.buildCalStatusChoices();
        }
        if (this.userData.gtData.gtPwadmin.allowPreventMaint == 'T') {
            this.buildPmStatusChoices();
            this.buildPmTypeChoices();
        }
        setTimeout(() => {
            this.changeProcessChoice();
        }, 0);
    }

    getStockRoomLocation (): Subscription {
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList: AcGtAccess[] = [];
        let request: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return this.gtProcessListService.getToolTypeToStockRoom(request).subscribe(data => {
            if (data.message) {
                this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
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
            if (gtProcessChoice[i].key == 'C' && this.userData.gtData.gtPwadmin.allowCalibrationInspection == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice) {
                    this.domain.processChoice = 'C';
                }
            }
            if (gtProcessChoice[i].key == 'P' && this.userData.gtData.gtPwadmin.allowPreventMaint == 'T') {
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
            // fix columns
            // let grid = getGridInstance( this.gtProcessGridContainer );
            // grid.beginUpdate();
            // grid.columnOption( "pmType", "visible", false);
            // grid.columnOption( "commRefNum", "visible", false);
            // grid.columnOption( "pmDueDate", "visible", false);
            // grid.columnOption( "nextPmDate", "visible", false);
            // grid.columnOption( "crCalDueDate", "visible", true);
            // grid.columnOption( "nextCalDate", "visible", true);
            // grid.columnOption( "crSiteCode", "visible", true);
            // grid.columnOption( "calAdjReq", "visible", true);
            // grid.columnOption( "toolFamily", "visible", false);
            // grid.columnOption( "gtPmSn", "visible", false);
            // grid.columnOption( "modelNum", "visible", true);
            // grid.columnOption( "owningDepartment", "visible", true);
            // grid.endUpdate();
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
            // fix columns
            // let grid = getGridInstance( this.gtProcessGridContainer );
            // grid.beginUpdate();
            // grid.columnOption( "pmType", "visible", true);
            // grid.columnOption( "commRefNum", "visible", true);
            // grid.columnOption( "pmDueDate", "visible", true);
            // grid.columnOption( "nextPmDate", "visible", true);
            // grid.columnOption( "crCalDueDate", "visible", false);
            // grid.columnOption( "nextCalDate", "visible", false);
            // grid.columnOption( "crSiteCode", "visible", false);
            // grid.columnOption( "calAdjReq", "visible", false);
            // grid.columnOption( "toolFamily", "visible", true);
            // grid.columnOption( "gtPmSn", "visible", true);
            // grid.columnOption( "modelNum", "visible", false);
            // grid.columnOption( "owningDepartment", "visible", false);
            // grid.endUpdate();
        }
    }

    getGridConfig(self): TipGridConfig<GtProcessItemDTO> {
        $log.info("getGridConfig");
        let gridConfig: TipGridConfig<GtProcessItemDTO> = GridComponent.getGridDefaultConfig(this.gtProcessGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.gtProcessListService.getGtProcessListColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        /* gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        }; */
        gridConfig.selection = {
            "mode": 'multiple'
        };
        // gridConfig.paginate = false;
        gridConfig.paging /* TODO: insted of paginate */ = {
            "enabled": false,
        }
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady( e );
            this.gtProcessDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.gtProcessDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.gtProcessDataSource.storeState(e.component, this.domain.setGtProcessListGridState.bind(this.domain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.domain.allSelectedListRows = e.selectedRowsData;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    // console.log('double');
                    this.listGridSelect(e.data, true);
                    //self.scope.$emit("DM_Record_Selected", e.data, true);
                } else {
                    this.clickTimer = setTimeout(() => {
                        // console.log('single');
                        this.listGridSelect(e.data, false);
                        //self.scope.$emit("DM_Record_Selected", e.data, false);
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
            // if ( e.key ) {
            //     self.domain.gtSelectRow = e.key;
            //     //self.navigateToTab();
            //     //this.$scope.$parent.vm.userSelectedGtRow();
            // }
            // self.listGridSelect(e.data, true);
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
        params.radioChoice = this.domain.processChoice;
        if (this.domain.processChoice == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice == 'P') {
            params.status = this.domain.pmStatus;
            params.strList = this.domain.pmTypes;
        }
        this.domain.lastQuery = params;
        if (qsource == 'QB' && this.userData && this.userData.gtData) {
            params.stockRoom = this.userData.gtData.stockRoom;
            params.toolType = this.userData.gtData.gtype;
        }
        params.scheduledAssetsOnly = lodash.get(this.addCol.scheduledAssetsOnly, 'val', true);
        this.gtProcessListService.queryGtProcessList(params).subscribe( data => {
            $log.info("queryGtProcess", data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessGtList');
            } else {
                this.domain.gtProcessListGridData = data.records;
                for (let item of this.domain.gtProcessListGridData) {
                    // item.startDate = frmtDateToDate(item.startDate);
                    item.pmDueDate = frmtDateToDate(item.pmDueDate);
                    item.nextPmDate = frmtDateToDate(item.nextPmDate);
                    // item.crCalDueDate = frmtDateToDate(item.crCalDueDate);
                    // item.nextCalDate  = frmtDateToDate(item.nextCalDate);
                    // item.completeDate = frmtDateToDate(item.completeDate);
                }
                this.domain.currentProcessChoice = this.domain.processChoice;
                /* this.domain.gtMapSource = new DevExpress.data.DataSource( {
                    "store":    this.domain.gtProcessListGridData,
                    "paginate": false
                } ); */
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
        $log.info('listGridSelect', rowData);
        if (!lodash.isEmpty(rowData)) {
            if (lodash.size(this.domain.currentGtGridResults) > 0) {
                this.domain.currentGtRecordIndex = this.domain.currentGtGridResults.indexOf(rowData);
            }
            this.domain.gtSelectRow = rowData;
            // this.domain.gtSelectRow = this.domain.currentGtGridResults[this.domain.currentGtRecordIndex];
            // self.domain.setSelectedListRow(rowData);
            this.changeSelectedRow();
            // self.domain.setNcType({});

            let request = {
                "businessUnit": this.userData.businessUnit,
                "gtsn":         rowData.gtsn,
                "gtype":        rowData.gtype,
                "status":       this.domain.calStatus,
                "stockRoom":    rowData.stockRoom
            };
            this.gtProcessListService.getgtProcessData(request)
                .subscribe(data => {
                    $log.info("getgtProcessData: ", data);
                    if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#warningMessGtList');
                    } else {
                        this.domain.selectedGtProcessData = data;
                        this.domain.gtCalRecord = data.gtCalRecord;

                        //this.domain.toolCriteria = data.toolCriteria;
                        this.domain.setToolCriteria(data.toolCriteria);
                        this.domain.setOperationStatusList(data.operationStatusList);
                        this.domain.gtToolUsageData = lodash.isEmpty(data.gtToolUsage) ? [] : data.gtToolUsage;
                        this.domain.gtCritRequiredTools = lodash.isEmpty(data.requiredTools) ? [] : data.requiredTools;
                        // super.setHeaderInfo(data.ncRecord, this.parentScope);
                        if (navigateToPage) {
                            //this.navigateToIdentification();
                            this.navigateToState('app.gtprocess.gtprocessident');
                        }
                    }
                });
        }
    }

    changeSelectedRow (): void {
        let dataGrid: dxDataGrid = this.gtProcessDataGrid.getGridInstance();
        dataGrid.selectRows( [ this.domain.gtSelectRow ], false );
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        let doLogout: boolean = true;
        switch (eventType) {
            case "stateChange":
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("app.gtprocess")) {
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
        // TOOD: placeholder function used only in html
    }
}
