'use strict';

import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {CodeMaintenanceGridInfo} from "../../genericCodeMaintenance/genericCodeMaintenance.types";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {ItemMasterDomain} from "../itemMaster.domain";
import {ItemMasterListService} from "./itemMasterList.service";
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent, gridDoubleClick} from "../../../tipBasicComponents/grid/grid.component";
import $log from "hlog";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import {TipPivotGridHelper} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import {TipPivotGridConfig} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import {TipPivotGridComponent} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    PartNumberFindFormComponent
} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {
    CountryCodeFindFormComponent
} from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component";
import {
    PartFamilyFindFormComponent
} from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import {
    PartGroupFindFormComponent
} from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {
    RouteCodeFindFormComponent
} from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import {
    SaveItemMasterMassUpdateRequestDTO
} from "../../../../common/dataservice/dto/saveItemMasterMassUpdateRequestDTO.model";
import {dateToFrmtDate} from "../../../../utils/dateUtils";
import {showModal} from "../../../../utils/htmlComponentUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {getBUObjectRequestDTO} from "../../../../common/dataservice/dto/getBUObjectRequestDTO.model";
import {BusinessUnitDTO} from "../../../../common/dataservice/dto/businessUnitDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "../../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {listNullOrEmpty} from "../../../../utils/listUtils";
import lodash from 'lodash';

@Component({
    selector: 'item-master-list',
    templateUrl: './itemMasterList.html'
})
export class ItemMasterList extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    itemMasterListService: ItemMasterListService;
    messageDialogBoxService: MessageDialogBoxService;
    domain: ItemMasterDomain;

    countryCode: string;
    clearCountryCode: string;
    clearRouteCode: string;
    routeNumber: number;
    routeCode: string;
    partGroup: string;
    clearPartGroup: string;
    serialPattern: string;
    partFamily: string;
    clearPartFamily: string;
    cotsItem: string;

    gridInfo: CodeMaintenanceGridInfo<GetItemMasterQueryResponseObject> = {};
    gridContainer: string;
    gridGenericName: string;
    pivotContainer: string;
    pivotGenericName: string;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<GetItemMasterQueryResponseObject>;
    gridDataSource: TipGridDataSource<GetItemMasterQueryResponseObject>;

    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;

    clickTimer: any;
    lastRowCLickedId: number;
    cotsItemArray: string[] = ["", "T", "F"];

    @ViewChild('massUpdateModal', {static: false}) massUpdateModal: ElementRef;
    @ViewChild('routeNumberModal', {static: false}) routeNumberModal: ElementRef;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    countryCodeFindForm = new LazyLoadedChildHelper<CountryCodeFindFormComponent>();

    @ViewChild(CountryCodeFindFormComponent) set countryCodeFindFormInit(e: CountryCodeFindFormComponent) {
        this.countryCodeFindForm.componentSetter(e);
    }

    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();

    @ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(e);
    }

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();

    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(e);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();

    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(e);
    }

    constructor(itemMasterListService: ItemMasterListService,
                itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super("itemMasterList", itemMasterDomain, tipSharedService);

        this.itemMasterListService = itemMasterListService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = itemMasterDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_LIST_GENERIC_NAME;
        this.pivotContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_PIVOT_CONTAINER;
        this.pivotGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_PIVOT_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
        this.pivotGridHelper = new TipPivotGridHelper(this.angularDataService, this.pivotContainer, this.pivotGenericName, this.pivotGridComponent.getPivotInstance());
        this.pivotGridConfig = this.getPivotGridConfig();
    }

    getPivotGridConfig() : TipPivotGridConfig {
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        return pivotGridConfig
    }

    setupGrid(): void {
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

    loadGridData(): void {
        if (this.domain.originalGridData && this.domain.originalGridData.length == 0) {
            this.domain.originalGridData = [];
        }
        this.gridConfig = this.getListGridConfig();
    }


    loadListData() : void {
        if (this.domain.newQueryExecuted) {
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
            if (this.domain.accessType != 'E') {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
            }
        } else {
            if (this.domain.accessType != 'E') {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
            }
        }
    }

    getListGridConfig() : TipGridConfig<GetItemMasterQueryResponseObject>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.itemMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };
        gridConfig.grouping = {
            "autoExpandAll": true
            //"expandMode": "rowClick"
        };
        
        gridConfig.groupPanel = {
            "visible": true
        };
        gridConfig.selection = {"mode": 'multiple'};
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;

        
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            //if (this.domain.originalGridData.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                })
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
            //}
            //this.setRecord(this.domain.currentSelectedRecord);
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        }
        ;
        

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            }
        };

        /*
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        */

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                $log.info('onRowClick', e);
                // standard gridDoubleClick doesn't work, as we need both single & double click.
                // the only difference is whether or not we navigate to the new page
                let self = this;
                if ((self.clickTimer && self.lastRowCLickedId === e.rowIndex)) {
                    $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(self.clickTimer);
                    self.clickTimer = null;
                    self.lastRowCLickedId = e.rowIndex;
                    //self.getDataAndGo(e.data);
                    this.navigateToDetailPage();
                } else {
                    self.lastRowCLickedId = e.rowIndex;
                    $log.info("lastRowCLickedId: ", self.lastRowCLickedId);
                    self.clickTimer = setTimeout(function () {
                        //single click
                        $log.info("single");
                        if (e.data) {
                            //self.domain.setSelectedListRow(e.data);
                            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                            self.domain.currentSelectedRecord = e.data;
                            //self.caRowData.isCaViewOnly = true;
                            /*
                            let defer = self.getCA(self.caRowData, true);
                            defer.then(data => {
                                if (!data?.message || data.messageType === 'INFO') {
                                    self.updateDomainData(data);
                                }

                                self.caRowData.isCaViewOnly = false;
                                self.setCaTypeAllowEdit();
                            });
                            */
                            self.changeSelectedRow();
                        }
                    }, 400);
                }
                self.lastRowCLickedId = e.rowIndex;
            }
        };
        

        gridConfig.onRowDblClick = (e) => {
            $log.info('onRowDblClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.navigateToDetailPage();
            }
        }

        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        this.updateHeaderInfo(this.domain.currentSelectedRecord);
        this.storeCurrentBuDataInDomain(this.domain.currentSelectedRecord);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    navigateToDetailPage() : void {
        this.navToTab('app.itemmaster.itemmasterpartnumber');
    }

    loadParentBuObject(record: BusinessUnitDTO): void {
        if (!record.parentBu || record.parentBu == record.businessUnit || record.parentBu == "") {
            this.domain.parentBuObject = record;
            return;
        }
        let params: getBUObjectRequestDTO = {
            "businessUnit": record.parentBu
        };
        this.itemMasterListService.getBUObject(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.parentBuObject = data;
            }
        });
    }

    storeCurrentBuDataInDomain(record): void {
        if (record && record.businessUnit) {
            let params: getBUObjectRequestDTO = {
                "businessUnit": record.businessUnit
            };
            this.itemMasterListService.getBUObject(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.buObject = data;
                    this.loadParentBuObject(data);
                }
            });
        }
    }

    //Mass Update Code
    massUpdateButtonClicked(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'A') {
            let dataGrid = this.domain.dataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 1) {
                this.initializeMassUpdatePrompt();
                showModal(this.massUpdateModal.nativeElement);
            } else {
                this.warningMessage = this.vari[0].SELECT_MORE_THAN_ONE_RECORDS;
                this.showWarningMessage(this.warningMessage);
            }
        }
    }

    initializeMassUpdatePrompt(): void {
        this.partFamily = "";
        this.serialPattern = "";
        this.partGroup = "";
        this.routeCode = "";
        this.routeNumber = null;
        this.countryCode = "";
        this.cotsItem = "";
        this.clearPartFamily = "F";
        this.clearRouteCode = "F";
        this.clearPartGroup = "F";
        this.clearCountryCode = "F";
    }

    massUpdateClickOk() {
        if (this.routeCode && (this.routeNumber == null || !(this.routeNumber > 0))) {
            showModal(this.routeNumberModal.nativeElement);
        } else {
            this.performMassUpdate();
        }
    }

    routeNumberClickOk() : void {
        if (this.routeNumber > 0) {
            showModal(this.massUpdateModal.nativeElement);
        } else {
            this.messageDialogBoxService.show(this.vari[0].ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                showModal(this.routeNumberModal.nativeElement);
            });
        }
    }

    convertToDataToSaveForMassUpdate(itemMaster) {
        for (let index in itemMaster) {
            itemMaster[index].dateModified = dateToFrmtDate(itemMaster[index].dateModified);
        }
        return itemMaster;
    }

    performMassUpdate() : void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();

        if (keys && keys.length > 0) {
            keys = this.convertToDataToSaveForMassUpdate(keys);
            let params: SaveItemMasterMassUpdateRequestDTO = {
                "partFamily": this.partFamily,
                "serialPattern": this.serialPattern,
                "partGroup": this.partGroup,
                "routeCode": this.routeCode,
                "routeNumber": this.routeNumber,
                "countryCode": this.countryCode,
                "cotsItem": this.cotsItem,
                "clearPartFamily": this.clearPartFamily,
                "clearRouteCode": this.clearRouteCode,
                "clearPartGroup": this.clearPartGroup,
                "clearCountryCode": this.clearCountryCode,
                "itemMasterList": keys

            };
            this.itemMasterListService.massUpdateItemMaster(params).subscribe(data => {
                if (data.message) {
                    if (data.message.includes("_")) {
                        this.warningMessage = this.vari[0][data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    this.showWarningMessage(this.warningMessage);
                } else {
                    if (data.itemMasterList && data.itemMasterList.length > 0) {
                        for (let i = 0; i < data.itemMasterList.length; i++) {
                            this.domain.currentGridResults[dataGrid.getRowIndexByKey(keys[i])] = data.itemMasterList[i] as unknown as GetItemMasterQueryResponseObject;
                            this.updatePivotDataSource();
                        }
                        this.domain.originalGridData = lodash.cloneDeep(this.domain.currentGridResults);
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                }
            });
        }
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.itemMasterListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.currentGridResults, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() : void {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentGridResults,
            this.buildAdditionalGridColumns());
    }

    //Find Forms
    openPartFind() : void {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == "T" || this.clearPartFamily == "F") {
            this.partNumberFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partNumberFindFormGridClickOK(rowData) : void {
        if (rowData && rowData[0].partNumber) {
            this.partFamily = rowData[0].partNumber;
            this.serialPattern = rowData[0].patternNumber;
        }
    }

    openPartFamilyFind() : void {
        $('#partFamilyQuery').attr('style', 'z-index: 1070');
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == "T" || this.clearPartFamily == "F") {
            this.partFamilyFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partFamilyFindFormGridClickOK(rowData) : void {
        if (rowData && rowData[0].partNumber) {
            this.partFamily = rowData[0].partNumber;
            this.serialPattern = rowData[0].patternNumber;
        }
    }

    openPartGroupForm() : void {
        if (this.clearPartGroup == "F") {
            this.partGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partGroupFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].partGroup) {
            this.partGroup = selectedRow[0].partGroup;
        }
    }

    openRouteFindForm() : void {
        if (this.clearRouteCode == "F") {
            this.routeCodeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    routeCodeFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].routeCode && selectedRow[0].routeNumber) {
            this.routeCode = selectedRow[0].routeCode;
            this.routeNumber = selectedRow[0].routeNumber;
        }
    }

    openCountryCodeFind() : void {
        if (this.clearCountryCode == "F") {
            this.countryCodeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    countryCodeFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].countryCode) {
            this.countryCode = selectedRow[0].countryCode;
        }
    }
}
