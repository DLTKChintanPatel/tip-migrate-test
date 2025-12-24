import * as lodash from 'lodash';
import { AfterViewInit, Component, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController from "../../baseComponent.controller";
import { TcmTransactionInService } from "./tcmTransactionIn.service";
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TcmTransactionInDomain } from "./tcmTransactionIn.domain";
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { ImSetup } from 'src/sm_client/app/common/dataservice/domain/imSetup.model';
import { TcmInventoryStatusByStatusTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryStatusByStatusTypeRequestDTO.model';
import { TCMInventoryStatus } from 'src/sm_client/app/common/dataservice/domain/tcmInventoryStatus.model';
import { SplitInventoryItemTransactionInRequestDTO } from 'src/sm_client/app/common/dataservice/dto/splitInventoryItemTransactionInRequestDTO.model';
import { TcmInventoryBaseReqDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { FindFormLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLocationCodeRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { GridComponent, getAllSortOptions } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import DataSource from 'devextreme/data/data_source';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { InventoryItemNumberFindFormComponent, InventoryItemNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TransactionInAndOutWarningComponent } from 'src/sm_client/app/components/common/transactionInAndOutWarning/transactionInAndOutWarning.component';
import { IMInventoryTransactionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/iMInventoryTransactionRecordDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GetInventoryRecordForTransactionOutResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutResponseDTO.model';
import { SaveTcmTransactionInRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveTcmTransactionInRecordRequestDTO.model';
import { GetInventoryRecordListForTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordListForTransactionRequestDTO.model';
import { StockRoomValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/stockRoomValidationRequestDTO.model';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GetInventoryRecordForTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { EditorPreparingEvent } from 'devextreme/ui/data_grid';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

export interface InventoryRecordForTransactionOutResponse extends GetInventoryRecordForTransactionOutResponseDTO {
    inventoryItemNumber?: string;
    partNumber?: string;
    continue?: boolean;
    transactionIn?: boolean;
    id?: number;
    parentWorkOrder?: string;
}

interface IMInventoryTransactionRecord extends IMInventoryTransactionRecordDTO {
    transactionIn?: boolean;
}

type CurrentRecordType = {
    inventoryItemNumber: string;
    inventoryStatus:     string;
    toolNum:             string;
    workOrder:           string;
    storageType:         string;
    partNumber:          string;
    stockRoomLocation:   string;
    locationCode:        string;
    transactionType:     string;
    inventoryOutStatus:  string;
    allocationStatus:    string;
}

@Component({
    selector: 'tcm-transaction-in',
    templateUrl: './tcmTransactionIn.html',
    standalone: true,
    imports: [
        CommonModule,
        WorkOrderFindFormComponent,
        FormsModule,
        GridComponent,
        TipDownloadFileComponent,
        WorkOrderFindFormComponent,
        InventoryItemNumberFindFormComponent,
        AssetNumberFindFormComponent,
        TransactionInAndOutWarningComponent,
        TipAttributeDirectivesModule
    ],
})
export class TcmTransactionInComponent extends BaseComponentController implements OnInit, AfterViewInit {
    visibleItems: IMInventoryTransactionRecord[];
    tcmSetup: ImSetup;
    workOrderMRUValues: string[];
    storageLocMRUValues: string[];
    nextId: number;
    transactionGridData: IMInventoryTransactionRecord[];
    gridListContainer: string;
    gridListGenericName: string;
    screenReadOnly: boolean;
    currentRecord: CurrentRecordType;
    locationCodeDropDownList: string[];
    inventoryStatusList: string[];
    inventoryOutStatusListData: TCMInventoryStatus[];
    inventoryOutStatusList: string[];
    currentSelectedRecord: IMInventoryTransactionRecord;
    pnList: string[];
    firstLoad: boolean;
    sortOptions: any;
    filter: any;
    gridListConfig: TipGridConfig<IMInventoryTransactionRecord>;
    validInventoryListAppend: IMInventoryTransactionRecord[];
    recordEdited: boolean;
    splitQuantity: number;
    gtLocationList: GtLocationResponseDTO[];
    currentRecordIndex: number;
    transactionInGridHelper: GridHelper;
    newRemainingContainerQty: number;
    gridListTotal: number;
    splitRecordListGenerated: boolean;
    splitRecordListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    splitRecordListGridConfig: TipGridConfig<IMInventoryTransactionRecord>;
    splitRecordListData: IMInventoryTransactionRecord[];
    invListAfterSplit: IMInventoryTransactionRecord[];

    @ViewChild(GridComponent) tcmTransactionInGridComponent: GridComponent;
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    forcedPartNumber: string;
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    inventoryItemNumberFindForm = new LazyLoadedChildHelper<InventoryItemNumberFindFormComponent>();
    @ViewChild(InventoryItemNumberFindFormComponent) set inventoryItemNumberInit(e: InventoryItemNumberFindFormComponent) {
        this.inventoryItemNumberFindForm.componentSetter(e);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    transactionInAndOutWarningComponent = new LazyLoadedChildHelper<TransactionInAndOutWarningComponent>();
    @ViewChild(TransactionInAndOutWarningComponent) set transactionInAndOutWarningComponentInit(e: TransactionInAndOutWarningComponent) {
        this.transactionInAndOutWarningComponent.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    constructor(private tcmTransactionInService: TcmTransactionInService,
        public domain: TcmTransactionInDomain,
        public tipSharedService: TipSharedService, router: Router) {
        super('tcmTransactionIn', tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.visibleItems = [];
        this.tcmSetup = {};
        if (!this.vari) {
            this.initLanguage();
        }
        this.workOrderMRUValues = this.tipSharedService.angularDataService.getMRUList("workOrderMRU");
        this.storageLocMRUValues = this.tipSharedService.angularDataService.getMRUList("storageLocMRU");
        this.nextId = 1;
        this.transactionGridData = [];
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TCM_TRANSACTION_IN_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TCM_TRANSACTION_IN_GRID_GENERIC_NAME;
        this.splitRecordListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TCM_SPLIT_RECORD_LIST_GRID_CONTAINER;
        this.screenReadOnly = this.getUserAccessTypeValue('TCMfrmTransactionIn998') == 'V';
        this.getInventoryStatusByStatusType();
        this.getInventoryOutStatusByStatusType();
        this.resetScreen();
        this.loadGtLocationList();
        this.getTcmSetup();
        this.getLocationCodesDropDownList();
        this.currentRecord.locationCode = "";
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;
        this.forcedPartNumber = null;
    }
    
    ngAfterViewInit(): void {
        this.transactionInGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.tcmTransactionInGridComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfig();
        this.splitRecordListGridConfig = this.getSplitRecordListGridConfig();
    }

    getLocationCodesDropDownList () {
        let params: FindFormLocationCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "IM",
        };
        this.tipSharedService.angularDataService.getLocationList(params).subscribe(data => {
            if ( data.locationCodesList && data.locationCodesList.length > 0 ) {
                this.locationCodeDropDownList = data.locationCodesList.map(locationCode => locationCode.locateCode);
                this.locationCodeDropDownList.unshift("");
            }
        });
    }

    validateLocationCode(): Promise<boolean> {
        return new Promise((resolve) => {
            if (!isNullOrEmpty(this.currentRecord?.locationCode) || this.inventoryOutStatusDisabled()) {
                resolve(true);
            } else if (this.tcmSetup?.locateCodeValidate === 'L') {
                let message = this.getVariMessage('INVALID_LOCATION_CODE_WARN');
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        resolve(true);
                    } else {
                        setTimeout(() => {
                            $('#locationCodeld').focus();
                            resolve(false);
                        }, 100);
                    }
                });
            } else if (this.tcmSetup?.locateCodeValidate === 'V') {
                let message = this.getVariMessage('INVALID_LOCATION_CODE');
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        $('#locationCodeld').focus();
                        resolve(false);
                    }, 100);
                });
            } else {
                resolve(true);
            }
        });
    }

    getTcmSetup() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.tcmTransactionInService.getTcmImSetup(params).subscribe(data => {
            this.tcmSetup = data.imSetup || {};
        });
    }

    getUserAccessTypeValue(key: string) {
        return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
    }

    getInventoryStatusByStatusType() {
        let params: TcmInventoryStatusByStatusTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.IN
        };
        this.tipSharedService.angularDataService.getInventoryStatusByStatusType(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, null);
            } else {
                this.inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    if (row.defaultForNew === 'T') {
                        this.currentRecord.inventoryStatus = row.title;
                    }
                    return row.title;
                }).sort() : [];
            }
        });
    }

    getInventoryOutStatusByStatusType() {
        let params: TcmInventoryStatusByStatusTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.OUT
        };
        this.tipSharedService.angularDataService.getInventoryStatusByStatusType(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, null);
            } else {
                this.inventoryOutStatusListData = data.inventoryStatusList ? data.inventoryStatusList.sort() : [];
                this.inventoryOutStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    if (row.defaultForNew === 'T' && this.currentRecord) {
                        this.currentRecord.inventoryOutStatus = row.title;
                    }
                    return row.title;
                }).sort() : [];
            }
        });
    }

    //@Grid Methods
    setFocus(id: string) {
        setTimeout(() => {
            $('#' + id).focus();
        }, 300);
    }

    resetScreen() {
        this.transactionGridData = [];
        if (!this.currentRecord) {
            this.currentRecord = {} as CurrentRecordType;
            this.currentRecord.transactionType = 'Inventory';
        }
        this.currentRecord = {
            ...this.currentRecord,
            "inventoryItemNumber": '',
            "inventoryStatus":     '',
            "toolNum":             '',
            "workOrder":           '',
            //"allocationStatus":    '',
            "storageType":         '',
            "partNumber":          '',
            "stockRoomLocation":   '',
            "locationCode":        '',
        };
        this.setFocusToMainField();
        this.currentSelectedRecord = {};
        this.pnList = [];
    }

    activate() {
        this.firstLoad = true;
        if (!this.transactionGridData) {
            this.transactionGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.transactionGridData.slice(),
            "paginate": false
        });
        this.visibleItems = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
        this.gridListConfig = this.getListGridConfig();
    }

    updateGridRow() {
        let dataGrid = this.tcmTransactionInGridComponent.getGridInstance();
        dataGrid.selectRows([this.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.currentRecordIndex == -1) {
            if (this.visibleItems.length > 0) {
                this.currentRecordIndex = 0;
                this.currentSelectedRecord = this.visibleItems[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        let dataGrid = this.tcmTransactionInGridComponent.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.tcmTransactionInService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 550;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenReadOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            if (this.transactionGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    if (!lodash.isEqual(this.domain.gridSettings, {})) {
                        this.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(this.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && (this.currentSelectedRecord == null || lodash.isEqual(this.currentSelectedRecord, {}))) {
                        this.currentSelectedRecord = this.visibleItems[0];
                    }
                    this.currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
                    if (this.currentRecordIndex >= 0) {
                        this.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.domain.mapSource.filter(this.filter ? this.filter : null);
                    this.domain.mapSource.sort(this.sortOptions ? this.sortOptions : null);

                    this.visibleItems = this.domain.mapSource.store()._array.slice();

                    if (this.filter || this.sortOptions) {
                        this.domain.mapSource.load().done((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.visibleItems = items;
                            this.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        this.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.currentSelectedRecord = e.selectedRowsData[0];
                this.currentRecordIndex = this.visibleItems.indexOf(e.selectedRowsData[0]);
            } else {
                this.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedRecord = e.data;
                this.currentRecordIndex = this.visibleItems.indexOf(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (e.column && e.column.dataField == 'transactionIn' && this.currentRecord.transactionType != 'Inventory') {
                e.cancel = true;
            }
        };
        gridConfig.stateStoring = this.transactionInGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.transactionInGridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    warningOverdueFreezerOrCoolerCalibrations() {
        if (this.currentRecord && isNullOrEmpty(this.currentRecord.toolNum)) {
            return new Promise((resolve, reject) => {
                resolve(true);
            });
        }

        let params = {
            "toolNum":      this.currentRecord.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tcmTransactionInService.tcmWarningOverdueFreezerOrCoolerCalibrations(params)).then(data => {
            if (data.message === "THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE") {
                let warningMessage = this.vari[0].THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE;
                return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return true;
                    } else {
                        this.setFocus('assetNumberFld');
                        return false;
                    }
                });
            } else if (data.message) {
                return this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        return false;
                    }
                });
            } else if (data.valid === true) {
                return true;
            }
        });
    }

    submitTransactions(validateAssetNumber = true) {
        if (this.currentRecord.toolNum) {
            this.tipSharedService.angularDataService.addMRUEntry('storageLocMRU', this.currentRecord.toolNum);
        }
        if (!this.validateTransactionStatus()) {
            return;
        }
        this.validateLocationCode().then(cont => {
            if (cont) {
                if (this.currentRecord.inventoryStatus) {
                    this.warningOverdueFreezerOrCoolerCalibrations().then(res => {
                        if (res === true) {
                            this.validateStockRoomLocation().then(res => {
                                if (res === true) {
                                    let params: SaveTcmTransactionInRecordRequestDTO = {
                                        "inventoryList":             this.transactionGridData,
                                        "inventoryStatus":           this.currentRecord.inventoryStatus,
                                        "allocationStatus":          this.currentRecord.allocationStatus,
                                        "toolNum":                   this.currentRecord.toolNum,
                                        "businessUnit":              this.userData.businessUnit,
                                        "transactionType":           this.currentRecord.transactionType,
                                        "storageType":               this.currentRecord.storageType,
                                        "loginId":                   this.userData.loginId,
                                        "validateAssetNumber":       validateAssetNumber,
                                        "stockRoomLocation":         this.currentRecord.stockRoomLocation,
                                        "transactionOutDTO":         this.prepareTransactionOutDTO()
                                    };
                                    this.tcmTransactionInService.saveTcmTransactionInRecord(params).subscribe(data => {
                                        if (data.message) {
                                            if (data.message == "ASSET_NUMBER_WARN") {
                                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                        this.submitTransactions(false);
                                                    } else {
                                                        setTimeout(() => {
                                                            $('#assetNumberFld').focus();
                                                        }, 100);
                                                    }
                                                });
                                                return;
                                            } else if (data.message == "ASSET_NUMBER_INVALID" || data.message == "TOOL_NUM_REQUIRED" || data.message == "ASSET_NUMBER_INVALID_AND_NOT_EMPTY") {
                                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                    setTimeout(() => {
                                                        $('#assetNumberFld').focus();
                                                    }, 100);
                                                });
                                                return;
                                            } else {
                                                this.showWarningMessage(data.message, null);
                                            }
                                        } else {
                                            if (this.tcmSetup.autoGenLabel == 'T') {
                                                if (data.transactionPkList || data.transactionOutSnList) {
                                                    this.printSheet(data.transactionPkList, data.transactionOutSnList, this.currentRecord.transactionType);
                                                }
                                            }
                                            this.resetScreen();
                                        }
                                    });
                                }
                            });
                        }
                    });
                }
            }
        });
    }

    validateTransactionStatus() {
        if (this.allowInStatus() && isNullOrEmptyZeroAsNotNull(this.currentRecord.inventoryStatus)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ENTER_INVENTORY_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.allowOutStatus() && isNullOrEmptyZeroAsNotNull(this.currentRecord.inventoryOutStatus)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_AN_INVENTORY_OUT_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateStockRoomLocation() {
        if (this.currentRecord && this.currentRecord.toolNum) {
            return new Promise((resolve) => {
                resolve(true);
            });
        }
        let params: StockRoomValidationRequestDTO = {
            "toolNum":           this.currentRecord.toolNum,
            "businessUnit":      this.userData.businessUnit,
            'stockRoomLocation': this.currentRecord.stockRoomLocation
        };
        return firstValueFrom(this.tcmTransactionInService.validateStockRoomLocation(params)).then(data => {
                if (data.message === "PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION" || data.message === "LOCATION_RELATION_INVALID") {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("(%1%)", this.currentRecord.toolNum);
                    return  this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.doFocus('#stockRoomLocation')
                        return false;
                    });
                } else if (data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.vari[0][data.message];
                    return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            this.doFocus('#stockRoomLocation');
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    cancelTransactions() {
        this.resetScreen();
    }

    keydown(event, fieldName: string) {
        if (this.currentRecord[fieldName]) {
            if (event.keyCode == 13 || event.keyCode == 9) {
                if (this.currentRecord.transactionType == 'Inventory' && fieldName == 'inventoryItemNumber') {
                    this.barCodeHandleMethod();
                    setTimeout(() => {
                        this.reloadForInventoryItemNumber();
                    }, 0);
                } else if (this.currentRecord.transactionType == 'WorkOrder' && fieldName == 'workOrder') {
                    if (this.currentRecord.workOrder) {
                        this.tipSharedService.angularDataService.addMRUEntry('workOrderMRU', this.currentRecord.workOrder);
                    }
                    this.reloadForWorkOrder();
                }
            }
        }
    }

    barCodeHandleMethod() {
        let barCodeString = this.currentRecord.inventoryItemNumber;
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (keyValuePair['INV']) {
                this.currentRecord.inventoryItemNumber = keyValuePair['INV'];
            }
        }
    }

    canSubmit() {
        return this.screenReadOnly == false && this.transactionGridData && this.transactionGridData.length &&
            this.currentRecord.inventoryStatus ;
    }

    openInventoryItemNumberFindForm() {
        let findFormQueryInventoryActiveStatus = "A";
        this.inventoryItemNumberFindForm.loadComponent().then(component => {
            component.showFindForm(findFormQueryInventoryActiveStatus, true);
        });
    }

    selectInventoryItemNumberFind(data: InventoryItemNumberFindFormEvent): void {
        if(!lodash.isEmpty(data)) {
            this.setParamsAndFetchTransactionList(data);
        }
    }

    clearInventoryItemNumber() {
        this.currentRecord.inventoryItemNumber = '';
        this.currentRecord.partNumber = '';
    }

    showWarningMessage(msg: string, errorValue: string) {
        if (errorValue) {
            msg = this.getVariMessage(msg).split('%1%').join(errorValue);
        }
        return this.tipSharedService
                   .messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setFocusToMainField() {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.setFocus('tcm-itemnumber');
        } else {
            this.setFocus('tcm-workorder');
        }
    }

    reloadForInventoryItemNumber() {
        this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber).then(data =>{
            if (this.currentRecord.partNumber) {
                let inventoryRecord: GetInventoryRecordForTransactionOutRequestDTO = {
                    "inventoryItemNumber": this.currentRecord.inventoryItemNumber,
                    "businessUnit":        this.userData.businessUnit,
                    "transactionType":     this.currentRecord.transactionType,
                    "partNumber":          this.currentRecord.partNumber
                };
                this.setParamsAndFetchTransactionList([ inventoryRecord ]);
            } else if (this.pnList.length == 0 ) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_ACTIVE_INVENTORY_ITEM_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () =>{
                    this.currentRecord.inventoryItemNumber = "";
                });
            } else  {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_PART_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () =>{
                    this.setFocus('partNumberFld');
                });
            }
        });
    }

    reloadForWorkOrder() {
        let workOrder: GetInventoryRecordForTransactionOutRequestDTO = {
            "workOrder":       this.currentRecord.workOrder,
            "businessUnit":    this.userData.businessUnit,
            "transactionType": this.currentRecord.transactionType
        };
        this.setParamsAndFetchTransactionList([ workOrder ]);
    }

    fetchTransactionList(params: GetInventoryRecordListForTransactionRequestDTO) {
        this.validInventoryListAppend = [];
        return this.tcmTransactionInService.getInventoryRecordForTransactionIn(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, null).then(() => {
                    this.setFocusToMainField();
                });
                return;
            }
            this.validInventoryListAppend = lodash.cloneDeep(data.validInventoryList);
            if (lodash.size(data.invalidInventoryList)) {
                this.transactionInAndOutWarningComponent.loadComponent().then(component => {
                    component.openTransactionInAndOutWarningModal(data.invalidInventoryList)
                });
            } else {
                this.appendGridData(this.validInventoryListAppend);
            }
        });
    }

    appendGridData(data: InventoryRecordForTransactionOutResponse[]) {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.currentRecord.inventoryItemNumber = '';
            this.currentRecord.partNumber = "";
            this.pnList = [];
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = this.transactionGridData.findIndex(transaction => transaction.inventoryItemNumber == row.inventoryItemNumber && transaction.partNumber == row.partNumber);
                if (findIndex == -1) {
                    row.transactionIn = true;
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-itemnumber');
        } else if (this.currentRecord.transactionType == 'WorkOrder') {
            this.currentRecord.workOrder = '';
            let clonedTransactionGridData = lodash.cloneDeep(this.transactionGridData);
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = clonedTransactionGridData.findIndex(transaction =>
                    transaction.inventoryItemNumber == row.inventoryItemNumber &&
                    transaction.parentWorkOrder == row.parentWorkOrder &&
                    transaction.partNumber == row.partNumber);
                if (findIndex == -1) {
                    row.transactionIn = true;
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-workorder');
        }
        this.activate();
    }

    deleteRecord() {
        this.transactionGridData = this.transactionGridData.filter(row => row != this.currentSelectedRecord);
        this.currentSelectedRecord = {};
    }

    inventoryOutStatusDisabled () {
        let disabledInventoryOutStatus = (lodash.get(this.currentRecord, "transactionType", "") != "Inventory")
                    || !this.allowOutStatus();
        if (disabledInventoryOutStatus) {
            this.currentRecord.inventoryOutStatus = "";
        }
        return disabledInventoryOutStatus;
    }

    transactionInChecked () {
        return this.currentSelectedRecord && this.currentSelectedRecord.transactionIn;
    }

    allowOutStatus() {
        return this.transactionGridData && this.transactionGridData.length && this.transactionGridData.some((transData)=>{
            return (transData.transactionIn == false);
        });
    }

    allowInStatus() {
        return this.transactionGridData && this.transactionGridData.length && this.transactionGridData.some((transData)=>{
            return (transData.transactionIn == true);
        });
    }

    valueChanged(event, fieldName: string) {
        if (fieldName == 'transactionType') {
            if (this.currentRecord.transactionType == 'Inventory') {
                this.currentRecord.workOrder = '';
                let dataGrid = this.tcmTransactionInGridComponent.getGridInstance();
                dataGrid.columnOption('workOrder', 'visible', false);
                dataGrid.columnOption('parentWorkOrder', 'visible', false);
                dataGrid.columnOption('allocationStatus', 'visible', false);
                this.setFocus('tcm-itemnumber');
            } else {
                this.currentRecord.inventoryItemNumber = '';
                let dataGrid = this.tcmTransactionInGridComponent.getGridInstance();
                dataGrid.columnOption('workOrder', 'visible', true);
                dataGrid.columnOption('parentWorkOrder', 'visible', true);
                dataGrid.columnOption('allocationStatus', 'visible', true);
                this.setFocus('tcm-workorder');
            }
        }
    }

    openWorkOrderFindForm() {
        this.workOrderFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, false, 'parent');
            })
    }

    selectWorkOrderFindClickOK(data: WorkOrderFindFormEvent) {
        let list: GetInventoryRecordForTransactionOutRequestDTO = lodash.cloneDeep(data);
        this.setParamsAndFetchTransactionList([list]);
    }

    clearWorkOrder() {
        this.currentRecord.workOrder = '';
    }

    prevRecord() {
        if (this.visibleItems && this.visibleItems.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.visibleItems && this.visibleItems.length > 1 && this.currentRecordIndex < this.visibleItems.length - 1) {
            this.currentRecordIndex++;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.visibleItems && this.visibleItems.length > 1) {
            this.currentRecordIndex = 0;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.visibleItems && this.visibleItems.length > 1) {
            this.currentRecordIndex = this.visibleItems.length - 1;
            this.setRecord(this.visibleItems[this.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentSelectedRecord = record;
        this.currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        this.updateGridRow();
    }

    canDelete() {
        return !this.objectIsEmpty(this.currentSelectedRecord);
    }

    allowNext() {
        return !this.recordEdited && this.visibleItems.length && this.currentRecordIndex != -1 && this.currentRecordIndex != this.visibleItems.length - 1;
    }

    allowPrev() {
        return !this.recordEdited && this.visibleItems.length && this.currentRecordIndex != -1 && this.currentRecordIndex;
    }

    splitItem() {
        this.splitQuantity = 0;
        this.gridListTotal = 0;
        this.newRemainingContainerQty = this.currentSelectedRecord.remainingContainerQty;
        this.splitRecordListGenerated = false;
        this.splitRecordListData = [];
        showModal('#splitModal');
    }

    isSplitGenerateDisabled(): boolean {
        return this.splitQuantity <= 0 || this.splitRecordListGenerated;
    }

    generateSplitInventory(): void {
        if (this.splitQuantity > 0) {
            let params: SplitInventoryItemTransactionInRequestDTO = {
                "inventory":    this.currentSelectedRecord,
                "splitNumber":  this.splitQuantity,
                "businessUnit": this.userData.businessUnit
            };
            this.tcmTransactionInService.splitInventoryItemTransactionIn(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, null);
                } else {
                    this.invListAfterSplit = data.inventoryList;
                    this.splitRecordListData = this.invListAfterSplit.filter(inv => inv.container != this.currentSelectedRecord.container);
                    this.splitRecordListGenerated = true;
                }
            });
        }
    }

    canSplit(): boolean {
        return this.screenReadOnly == false && this.currentRecord.transactionType == 'Inventory' && !this.objectIsEmpty(this.currentSelectedRecord) 
            && this.transactionGridData.length > 0;
    }

    getSplitRecordListGridConfig(): TipGridConfig<IMInventoryTransactionRecord> {
        let gridConfig: TipGridConfig<IMInventoryTransactionRecord> = GridComponent.getGridDefaultConfig(this.splitRecordListGridContainer);
        gridConfig.columns = this.tcmTransactionInService.getSplitRecordListGridColumns(this.vari[0]);
        gridConfig.height = "40vh";
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        },
        gridConfig.onEditorPreparing = (e: EditorPreparingEvent<IMInventoryTransactionRecord, IMInventoryTransactionRecord>) => {
            if (e.parentType == 'dataRow' && e.dataField == 'initialContainerQty') {
                e.editorOptions.onValueChanged = (args) => {
                    let newValue: number = args.value ? this.convertToProperDecimalValueForQty(args.value) : 0;
                    if (!this.isValidInitialContainerQuantity(newValue)) {
                        e.cancel = true;
                    } else {
                        this.updateSplitModalCalculation(args.previousValue, newValue);
                        e.row.data.initialContainerQty = newValue;
                    }
                };
            }
        };
        return gridConfig;
    }

    convertToProperDecimalValueForQty(value: number): number {
        return this.convertToProperDecimalValue(value, 4);
    }

    isValidInitialContainerQuantity(value: number): boolean {
        let warningMessage: string;
        let min = 0;
        let max = 10000000000;
        if ( value <= min ) {
            warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MIN").replace('%1%', min.toString());
        } else if ( value >= max ) {
            warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MAX").replace('%1%', max.toString());
        }
        if (warningMessage) {
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    updateSplitModalCalculation(previousValue: number, newValue: number): void {
        this.gridListTotal = this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.gridListTotal) + 
            this.convertToProperDecimalValueForQty(newValue) - this.convertToProperDecimalValueForQty(previousValue));
        this.newRemainingContainerQty = this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.currentSelectedRecord.remainingContainerQty) - 
            this.convertToProperDecimalValueForQty(this.gridListTotal));
    }

    isSplitModalOkEnabled(): boolean {
        return this.newRemainingContainerQty > 0 && lodash.size(this.splitRecordListData) && 
            this.splitRecordListData.every(row => row.initialContainerQty && row.initialContainerQty > 0);
    }

    splitModalClickOk(): void {
        this.invListAfterSplit.forEach(inv => inv.remainingContainerQty = inv.initialContainerQty);
        let parentInventory: IMInventoryTransactionRecord = this.invListAfterSplit.find(inv => inv.container == this.currentSelectedRecord.container);
        if (parentInventory) {
            parentInventory.remainingContainerQty = this.newRemainingContainerQty;
        }
        this.invListAfterSplit.forEach(inv => inv.tcmTransaction.remainingContainerQty = inv.remainingContainerQty);
        this.deleteRecord();
        this.appendGridData(this.invListAfterSplit);
    }

    printSheet(transactionPkList: number[], transactionSnListOut: number[], transactionType: string) {
        let transactionIdList = transactionPkList ? transactionPkList.map(id => id.toString()) : null;
        let transactionOutSnList = transactionSnListOut ? transactionSnListOut.map(sn => sn.toString()) : null;
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "transactionIdList":    transactionIdList,
            "transactionOutSnList": transactionOutSnList,
            "rStatus":              null,
            "transactionType":      transactionType
        };
        return this.tipDownloadFileComponent
                   .downloadFileFromServer({method: 'PUT', name: 'label/printMaterialLabel', fields: params});
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":     this.tcmSetup.gtype,
            "stockRoom": this.tcmSetup.stockRoom,
            "readOnly":  false
        };
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm(false, gtData);
        });
    }

    setAssetNumberRelatedFields(row: GtMaster) {
        if (!lodash.isEmpty(row)) {
            this.currentRecord.toolNum = row.toolNum;
            this.currentRecord.storageType = row.storageType;
        } else {
            this.currentRecord.toolNum = '';
            this.currentRecord.storageType = '';
        }
        this.currentRecord.stockRoomLocation = '';
        this.filterStockRoomLocationDropDownList(row);
    }

    assetNumberFindFormClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows && rows.selectedRows.length > 0) {
            let row = rows.selectedRows[0] as GtMaster;
            this.setAssetNumberRelatedFields(row);
        }
    }

    readFromBarcode(barCodeString: string) {
        let inventoryItemNumberInput = document.getElementById('tcm-itemnumber');
        if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
            var codeEntries = barCodeString.split(';');
            (inventoryItemNumberInput as HTMLInputElement).value = null;
            var isCarriageReturn = barCodeString.slice(-1) === '\n';
            var i = 0;
            for (i = 0; i < codeEntries.length; i++) {
                if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                    codeEntries[i] = codeEntries[i].trim();
                    (inventoryItemNumberInput as HTMLInputElement).value = codeEntries[i].substring(4);
                    if (isCarriageReturn) {
                        this.setFocus('tcm-itemnumber');
                    }
                }
            }
        }
    }

    loadPn() {
        if (this.currentRecord.inventoryItemNumber) {
            this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber);
        }
    }

    getPnListByInventoryNumber(inventoryNumber: string) {
        let params: TcmInventoryBaseReqDTO = {
            "inventory":    inventoryNumber,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tcmTransactionInService.getPnListByInventoryNumber(params)).then(data =>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.pnList = data.pnList || [];
                if (this.pnList.length == 1) {
                    this.currentRecord.partNumber = this.pnList[0];
                } else if (this.pnList.length == 0) {
                    this.currentRecord.partNumber = "";
                }
                this.pnList.sort();
            }
        });
    }

    findStorageLocationOnBlur() {
        this.currentRecord.stockRoomLocation = null;
        if (this.currentRecord && this.currentRecord.toolNum) {
            let params: FindFormAssetNumberRequestDTO = {
                "toolNum":      this.currentRecord.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findAssetNumberList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, null);
                    return;
                }
                let valid = (data.gtMasterList && data.gtMasterList.length > 0);
                if (valid) {
                    this.setAssetNumberRelatedFields(data.gtMasterList[0]);
                } else {
                    this.setAssetNumberRelatedFields(null);
                }
            });
        } else {
            this.gtLocationList = [];
        }
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params: GtLocationRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "rstatus":       "A",
            };
            this.tipSharedService.angularDataService.listStockRoomLocation(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService
                            .messageDialogBoxService
                            .show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({location: ""});
                        this.gtLocationList = lodash.cloneDeep(data.gtLocationList);
                    }
                });
        }
    }

    filterStockRoomLocationDropDownList(gtMaster: GtMaster) {
        if (gtMaster && gtMaster.useAssetStockLocRel === "T") {
            let params: GtAssetToStockRoomDTO = {
                "businessUnit": gtMaster.businessUnit,
                "toolNum":      gtMaster.toolNum
            };
            this.tcmTransactionInService.getAssetToStockRoomLocationRelList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message, null);
                    } else {
                        let stockRoomLocationRelationList = data.assetToStockRoomLocationList.map(row =>
                            row.location + "#" + row.gtype + "#" + row.stockRoom);
                        this.gtLocationList = this.domain.gtLocationList.filter(row =>
                            stockRoomLocationRelationList.includes(row.location + "#" + row.gtype + "#" + row.stockRoom));
                        if (this.gtLocationList.length === 1) {
                            this.currentRecord.stockRoomLocation = this.gtLocationList[0].location;
                        }
                        this.gtLocationList.unshift({location: ""});
                    }
                });
        } else if (gtMaster) {
            this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            this.gtLocationList.unshift({location: ""});
        } else {
            this.gtLocationList = [];
        }
    }

    prepareTransactionOutDTO() {
        let selectedInventoryOutStatus =  this.inventoryOutStatusListData.filter((data)=> data.title == this.currentRecord.inventoryOutStatus)[0];
        let transactionOutRecords = this.transactionGridData.filter(row => !row.transactionIn);
        if (transactionOutRecords && transactionOutRecords.length > 0) {
            return {
                "containerTransacCB": selectedInventoryOutStatus != null ? selectedInventoryOutStatus.dfltOpnCntnrTransVal : null,
                "inventoryList":      this.transactionGridData.filter(row => !row.transactionIn),
                "inventoryStatus":    this.currentRecord.inventoryOutStatus,
                "locationCode":       this.currentRecord.locationCode,
                "businessUnit":       this.userData.businessUnit,
                "loginId":            this.userData.loginId
            };
        } else {
            return null;
        }
    }

    setParamsAndFetchTransactionList(recordsToFetchInventoryList: GetInventoryRecordForTransactionOutRequestDTO[]) {
        let params: GetInventoryRecordListForTransactionRequestDTO = {
            "recordsToFetchInventoryList": recordsToFetchInventoryList,
            "transactionType":             this.currentRecord.transactionType,
            "businessUnit":                this.userData.businessUnit
        };
        this.fetchTransactionList(params);
    }

    transactionInAndOutWarningModalClickOk(allowedRecordList: InventoryRecordForTransactionOutResponse[]): void {
        if (allowedRecordList?.length) {
            this.validInventoryListAppend = this.validInventoryListAppend.concat(allowedRecordList);
        }
        this.appendGridData(this.validInventoryListAppend);
    }
}// Missing CommonModule export
