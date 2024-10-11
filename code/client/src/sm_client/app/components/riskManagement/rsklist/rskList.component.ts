import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../common/enums-angular";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { TipPivotGridHelper } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import { TipPivotGridComponent } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { TipPivotGridConfig } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import {  RiskManagementDomain } from "../riskManagement.domian";
import { RiskManagementService } from "../riskManagement.svc";
import { RiskManagementCommonController } from "../riskManagementCommon.controller";
import $log from 'hlog';
import { RskListService } from "./rskList.svc";
import { RskListResultDTO } from "src/sm_client/app/common/dataservice/dto/rskListResultDTO.model";


export interface RskProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
@Component({
    templateUrl: './rskList.html',
    selector: 'rsk-list'
})
export class RskListComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    autoload: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    rskListGridContainer: string;
    rskListGenericName: string;
    rskListGridConfig: TipGridConfig<RskListResultDTO>;
    rskListGridHelper: GridHelper;
    firstLoad: boolean;
    @ViewChild('rskListGrid') rskListGrid: GridComponent;
    rskMapSource: DataSource;
    filter: any;
    sortOptions: any;
    lastRowCLickedId: number;
    clickTimer: any;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    rskListGridData: any;
    passedQuery: any;
    constructor( public domain: RiskManagementDomain, public tipSharedService: TipSharedService, public rskListService: RskListService,
        public notificationService: NotificationService, public riskManagementService: RiskManagementService) {
        super('rskList', domain, tipSharedService, notificationService, riskManagementService);
        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        this.addCol = {
            "showDetail": {
                    "display": true,
                    "label":   'SHOW_DETAIL',
                    "val":     this.domain.showDetail
                }
            };
        this.queryArg = {
            "queryType":    'RSK',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
            "addCol":       this.addCol
        };
        this.firstLoad = true;
        this.rskMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RISK_MANAGEMENT_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RISK_MANAGEMENT_PIVOT_GENERIC_NAME;
        this.rskListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_MANAGEMENT_LIST_GRID_CONTAINER;
        this.rskListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_MANAGEMENT_LIST_GRID_GENERIC_NAME;
        
    }

    ngOnInit(): void {
        super.onInit();
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.changeSelectedRow(false);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
            this.domain.isRecordRefreshing = false;
        }
    }

    ngOnDestroy(): void {

    }
    
    ngAfterViewInit(): void {
        this.rskListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.rskListGridContainer, this.rskListGenericName, this.rskListGrid.getGridInstance());
        if (this.vari) {
            this.rskListGridConfig = this.getListGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.rskListGridConfig = this.getListGridConfig(this.vari);
            });
        }
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        if (this.passedQuery) {
            this.loadRskList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.createMapSource();
            setTimeout(() => {
                this.buildAdditionalGridColumns(this);
            }, 0);
        } else {
            this.domain.allowNavigatingtoIdentification = true;
            this.refreshData();
        }
    }

    queryData(queryParams: QueryParamsType) {
        this.loadRskList(queryParams.params);
    }

    getListGridConfig( vari ): TipGridConfig<RskListResultDTO> {
        let self: RskListComponent = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.rskListGridContainer, true);
        gridConfig.columns = this.rskListService.getListGridColumns(vari[0], this);
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = e.component;
            if (self.domain.originalRskGridData.length > 0) {
                let selectedKeys = e.component.getSelectedRowKeys();
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (selectedKeys.length == 0 && self.domain.selectedRskListRow == null) {
                        self.domain.selectedRskListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentRskRecordIndex = self.domain.currentGridResults.findIndex(row => {
                        return (
                            row.rsksn == self.domain.selectedRskListRow.rsksn &&
                            row.businessUnit == self.domain.selectedRskListRow.businessUnit
                        );
                    });
                    if (self.domain.currentRskRecordIndex >= 0) {
                        self.setCurrentRecord(self.domain.selectedRskListRow);
                    }
                } else if (selectedKeys.length == 0) {
                    if (self.domain.selectedRskListRow) {
                        self.domain.currentRskRecordIndex = self.domain.currentGridResults.findIndex(row => {
                            return (
                                row.rsksn == self.domain.selectedRskListRow.rsksn &&
                                row.businessUnit == self.domain.selectedRskListRow.businessUnit
                            );
                        });
                    }
                    self.domain.currentRskRecordIndex = self.domain.currentRskRecordIndex >= 0 ? self.domain.currentRskRecordIndex : 0;
                    self.domain.selectedRskListRow = self.domain.currentGridResults[self.domain.currentRskRecordIndex];
                    self.setCurrentRecord(self.domain.selectedRskListRow);
                }

                if (this.domain.originalRskGridData && this.domain.originalRskGridData.length > 0) {
                    let newFilter = dataGrid.getCombinedFilter();
                    let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                    if (JSON.stringify(newFilter) !== JSON.stringify(this.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(this.sortOptions)) {
                        this.sortOptions = newSortOptions;
                        this.filter = newFilter;
                        if (this.rskMapSource) {
                            this.rskMapSource.filter(this.filter ? this.filter : null);
                            this.rskMapSource.sort(this.sortOptions ? this.sortOptions : null);
                            this.domain.currentGridResults = this.rskMapSource.store() ? (this.rskMapSource.store() as any)._array.slice() : [];
                            if (newFilter || newSortOptions) {
                                this.rskMapSource.load()
                                    .then((items) => {
                                        $log.info('My filtered datasource', items);
                                        this.domain.currentGridResults = items;
                                        if (this.domain.selectedRskListRow) {
                                            this.domain.currentRskRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedRskListRow);
                                            self.changeSelectedRow(false);
                                        }
                                    });
                            }
                        }
                    }
                }  
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.allSelectedRskListRows = e.selectedRowsData;
                self.domain.selectedRskListRow = e.selectedRowsData[0];
                self.domain.currentRskRecordIndex = self.domain.currentGridResults.findIndex(row => row.rsksn == e.selectedRowsData[0].rsksn && row.businessUnit == e.selectedRowsData[0].businessUnit);
                if(this.domain.headerInfo != null && self.domain.selectedRskListRow.rsksn != this.domain.headerInfo.rsksn) {
                    self.setCurrentRecord(this.domain.currentGridResults[self.domain.currentRskRecordIndex]);
                }
            
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // Double Click
                if (( this.clickTimer && this.lastRowCLickedId === e.rowIndex )) {
                    $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.getDataAndGo(e.data);
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                    $log.info("lastRowCLickedId: ", this.lastRowCLickedId);
                    this.clickTimer = setTimeout( () => {
                        //single click
                        $log.info("single");
                        if (e.data) {
                            this.setCurrentRecord(e.data);
                            if (this.userData.restrictSupplier) {
                                this.getDefaultContacts(e.data);
                            }
                        }
                    }, 400);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.stateStoring = this.rskListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.rskListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
       
        return gridConfig;
    }

    clearGridSelection(): void {
        this.domain.currentRskRecordIndex = -1;
        this.domain.selectedRskListRow = null;
        let dataGrid = this.rskListGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    clearSortAndFilter(): void {
        let dataGrid = this.rskListGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.clearSorting();
            dataGrid.clearFilter();
        }
    }

    getDataAndGo(source): void {
        this.getRskData( source ).subscribe( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data.message ) {
                this.showWarningMessage(data.message);
            } else if ( data ) {
                this.domain.currentRskRecordIndex = this.domain.currentGridResults.indexOf( source );
                this.domain.selectedRskListRow = this.domain.currentGridResults[this.domain.currentRskRecordIndex];
                this.setRskDataInScreen(data);
                if(this.domain.allowNavigatingtoIdentification){
                    this.navigateToIdentification();
                    this.domain.allowNavigatingtoIdentification = false;
                }
            }
        } );
    }

    loadRskList (params: RskProcessQueryParams): void {
        this.domain.currentRskRecordIndex = 0;
        this.domain.query = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.rskListService.queryRskList( params )
            .subscribe( data => {
                $log.info( 'loadRskList Received: ', data );
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.showWarningMessage(data.message);
                } else {
                    $log.info( "loadRskList.messageType: " + data.messageType );
                    this.rskListGridData = data.rskResultDTOList ? data.rskResultDTOList : [];
                    this.buildAdditionalGridColumns(this);
                    this.firstLoad = true;
                    this.domain.originalRskGridData = this.rskListGridData;
                    this.createMapSource();
                    this.domain.currentGridResults = this.rskListGridData;
                    this.domain.currentRskRecordIndex = 0;
                    this.domain.selectedRskListRow = this.rskListGridData[0];
                    this.domain.setHeaderInfo(this.domain.selectedRskListRow);
                    this.updateColumns(params.showLine, this.vari);
                    if (this.rskListGridData && this.rskListGridData.length == 1 && params.previewQuery != true) {
                        this.getDataAndGo(this.domain.selectedRskListRow);
                    }
                }
            } );
    }

    createMapSource(): void {
        this.rskMapSource = new DataSource( {
            "store":    this.domain.originalRskGridData,
            "paginate": false,
            "pageSize": 8
        } );
    }

    updateColumns(showDetailed: boolean, vari: any): void {
        this.domain.showDetailed = showDetailed;
        let dataGrid = this.rskListGrid.getGridInstance();
        let detailedColumns = this.rskListService.getDetailedPartListGridColumns(vari[0], this);
        if (this.rskListGridConfig && this.rskListGridConfig.columns) {
            for (let column of this.rskListGridConfig.columns) {
                for (let detailedColumn of detailedColumns) {
                    if (column['dataField'] == detailedColumn['dataField']) {
                        dataGrid.columnOption(column['dataField'], 'visible', this.domain.showDetailed);
                        break;
                    }
                }
            }
        }    
    }

    refreshData (): void {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadRskList( params );
        }
    }

    changeSelectedRow (preserve: boolean): void {
        let dataGrid = this.rskListGrid.getGridInstance();
        if (dataGrid) {
            if (this.domain.allSelectedRskListRows && this.domain.allSelectedRskListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedRskListRows, preserve);
            } else {
                dataGrid.selectRows([this.domain.selectedRskListRow], preserve);
            }
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRskRecordIndex, this.domain.selectedRskListRow);
        }
    }

    buildAdditionalGridColumns(self): void {
        let dataGrid = this.rskListGrid.getGridInstance();;
        let addon = [];
        if (self.rskListGridData && self.rskListGridData[0] && self.rskListGridData[0].additionalFields) {
            addon = self.rskListGridData[0].additionalFields;
        }

        let columns = self.rskListService.getListGridColumns(this.vari[0], this);
        let state = dataGrid.state();

        dataGrid.beginUpdate();

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display = self.getVariMessage(addon[i].displayName);
            let type = "string";
            if (addon[i].name.includes("DATE")) {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            columns.push(column);
        }

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        dataGrid.endUpdate();
    }

    getRiskRatioColor(row: any, rpn: number): string {
        if (row && row.riskPriorityExtrThres && row.riskPriorityHighThres
                && row.riskPriorityMedThres
                && row.riskPriorityExtrColor && row.riskPriorityHighColor
                && row.riskPriorityMedColor && row.riskPriorityLowColor) {
            if (rpn >= row.riskPriorityExtrThres) {
                return row.riskPriorityExtrColor;
            } else if (rpn >= row.riskPriorityHighThres && rpn < row.riskPriorityExtrThres) {
                return row.riskPriorityHighColor;
            } else if (rpn >= row.riskPriorityMedThres && rpn < row.riskPriorityHighThres) {
                return row.riskPriorityMedColor;
            } else if (rpn < row.riskPriorityMedThres) {
                return row.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }
}