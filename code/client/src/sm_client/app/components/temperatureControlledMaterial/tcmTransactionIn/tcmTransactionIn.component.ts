import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnInit, ViewChild } from "@angular/core";
import BaseComponentController from "../../baseComponent.controller";
import { TcmTransactionInService } from "./tcmTransactionIn.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TcmTransactionInDomain } from "./tcmTransactionIn.domain";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { ImSetup } from 'src/sm_client/app/common/dataservice/domain/imSetup.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TcmInventoryStatusByStatusTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryStatusByStatusTypeRequestDTO.model';
import { TCMInventoryStatus } from 'src/sm_client/app/common/dataservice/domain/tcmInventoryStatus.model';
import { SplitInventoryItemTransactionInRequestDTO } from 'src/sm_client/app/common/dataservice/dto/splitInventoryItemTransactionInRequestDTO.model';
import { TcmInventoryBaseReqDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { FindFormLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLocationCodeRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { GridComponent, getAllSortOptions } from '../../tipBasicComponents/grid/grid.component';
import DataSource from 'devextreme/data/data_source';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { InventoryItemNumberFindFormComponent, InventoryItemNumberFindFormEvent } from '../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { TransactionInAndOutWarningComponent, TransactionInAndOutWarningEvent } from '../../common/transactionInAndOutWarning/transactionInAndOutWarning.component';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import { IMInventoryTransactionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/iMInventoryTransactionRecordDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GetInventoryRecordForTransactionOutResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutResponseDTO.model';
import { SaveTcmTransactionInRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveTcmTransactionInRecordRequestDTO.model';
import { GetInventoryRecordListForTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordListForTransactionRequestDTO.model';
import { StockRoomValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/stockRoomValidationRequestDTO.model';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GetInventoryRecordForTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { SupervisorAuthenticateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { EditorPreparingEvent } from 'devextreme/ui/data_grid';

export interface InventoryRecordForTransactionOutResponse extends GetInventoryRecordForTransactionOutResponseDTO {
    inventoryItemNumber?: string;
    partNumber?: string;
    continue?: boolean;
    isMaterialExpired?: boolean;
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
    templateUrl: './tcmTransactionIn.html'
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
    tempInventoryGridData: InventoryRecordForTransactionOutResponse[];
    materialExpirSupOverrides: MaterialExpirSupOverride[];
    locationCodeDropDownList: string[];
    resultsAttachSettings: TipAttachmentSettings;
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
    drawRedBorder: boolean;
    materialExpirSupOverrideFlag: boolean;
    recordEdited: boolean;
    splitQuantity: number;
    errorMessageShow: boolean;
    supervisorLoginId: string;
    supervisorPassword: string;
    overrideComments: string;
    supervisorAuthenticateSuccess: boolean;
    authenticateWarningMessage: string;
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
    @ViewChild('resultsAttachment') resultsAttachmentBarComponent: TipAttachmentBarComponent;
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

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;


    constructor(private tcmTransactionInService: TcmTransactionInService,
        public domain: TcmTransactionInDomain,
        public tipSharedService: TipSharedService) {
        super('tcmTransactionIn', tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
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
        this.tempInventoryGridData = [];
        this.materialExpirSupOverrides = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;
        this.forcedPartNumber = null;
    }
    
    ngAfterViewInit(): void {
        this.transactionInGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.tcmTransactionInGridComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfig();
        this.splitRecordListGridConfig = this.getSplitRecordListGridConfig();
        this.initAttachmentBars();

        $(document).ready(() => {
            $("#supervisorOverride").keyup((event) => {
                let currentlyFocusedId = document.activeElement.id;
                if (event.keyCode == 13) {
                    this.carriageReturnPressed(() => this.validateSupervisor(), currentlyFocusedId);
                } else if (event.keyCode == 9) {
                    this.tabPressed(() => this.validateSupervisor(), currentlyFocusedId);
                }
            });
        });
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

    validateLocationCode () {
        return new Promise((resolve, reject) => {
            if (this.currentRecord) {
                if (this.tcmSetup && this.tcmSetup.locateCodeValidate === 'O') {
                    resolve(true);
                    return;
                }

                if (isNullOrEmpty(this.currentRecord.locationCode)) {
                    if (this.tcmSetup && this.tcmSetup.locateCodeValidate === 'N') {
                        resolve(true);
                        return;
                    } else if (this.tcmSetup && this.tcmSetup.locateCodeValidate === 'L') {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    $('#locationCodeld').focus();
                                    resolve(false);
                                }, 100);
                            }
                        });
                    } else {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $('#locationCodeld').focus();
                                resolve(false);
                            }, 100);
                        });
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(false);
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

    initAttachmentBars() {
        this.resultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.resultsAttachSettings);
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
                        this.currentRecord.inventoryStatus = row.title;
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
            $log.info( 'onContentReady', e );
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
                            $log.info('My filtered datasource', items);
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
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.currentSelectedRecord = e.selectedRowsData[0];
                this.currentRecordIndex = this.visibleItems.indexOf(e.selectedRowsData[0]);
            } else {
                this.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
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
                                        "materialExpirSupOverrides": this.materialExpirSupOverrides,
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
                                            this.updateDmWhereUsedList();
                                            if (this.tcmSetup.autoGenLabel == 'T') {
                                                if (data.transactionPkList || data.transactionOutSnList) {
                                                    this.printSheet(data.transactionPkList, data.transactionOutSnList, this.currentRecord.transactionType);
                                                }
                                            }
                                            this.resetScreen();
                                            if (this.userData.samlUser === true) {
                                                console.log("Reset localstorage");
                                                window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
                                                window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
                                                window.localStorage.removeItem('whoApproved');
                                            }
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
        if (this.userData.samlUser === true) {
            console.log("Reset localstorage");
            window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
            window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
            window.localStorage.removeItem('whoApproved');
        }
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
                let invalidInventoryList = this.prepareRecordsForWarningModal(data.invalidInventoryList);
                this.transactionInAndOutWarningComponent.loadComponent().then(component => {
                    component.openTransactionInAndOutWarningModal(invalidInventoryList)
                });
            } else {
                this.appendGridData(this.validInventoryListAppend);
            }
        });
    }

    isAlreadyAuthenticatedForSAMLUser() {
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('inventoryOverrideTransactionInItemNumbers'));
        let override = false;
        let overrideComments = null;
        let inventoruItemNumberFromOverride;
        if (storedOverrideInventoryNumber && storedOverrideInventoryNumber.length > 0 && this.tempInventoryGridData && this.tempInventoryGridData.length > 0) {
            for (let i = 0; i < storedOverrideInventoryNumber.length; i++) {
                if (storedOverrideInventoryNumber[i].inventoryItemNumber == this.tempInventoryGridData[0].inventoryItemNumber) {
                    override = true;
                    console.log("override:  " + override);
                    overrideComments = storedOverrideInventoryNumber[i].overrideComments;
                    inventoruItemNumberFromOverride = storedOverrideInventoryNumber[i].inventoryItemNumber;
                    this.resultsAttachSettings.attachmentGrp = storedOverrideInventoryNumber[i].attachmentGrp;
                    break;
                }
            }
        }

        if (override == true && window.localStorage.getItem('overriddenFor') == this.userData.loginId && this.tempInventoryGridData &&
            this.tempInventoryGridData.length > 0 && this.tempInventoryGridData[0].inventoryItemNumber == inventoruItemNumberFromOverride &&
            overrideComments) {
            TipAttachmentBarComponent.saveAttachmentBars([ this.resultsAttachmentBarComponent ]).then(() => {
                let params: MaterialExpirSupOverride = {
                    "modLinkFrom":           "TCM_INVENTORY",
                    "overrideAttachmentGrp": this.resultsAttachSettings.attachmentGrp,
                    "whoApproved":           window.localStorage.getItem("whoApproved") ? window.localStorage.getItem("whoApproved") : this.userData.supervisor,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              overrideComments,
                    "inventoryItemNumber":   this.tempInventoryGridData[0].inventoryItemNumber
                };
                let flag = true;
                for (let i in this.materialExpirSupOverrides) {
                    let item = this.materialExpirSupOverrides[i];
                    if (item.inventoryItemNumber === params.inventoryItemNumber) {
                        this.materialExpirSupOverrides[i] = params;
                        flag = false;
                    }
                }
                if (flag) {
                    this.materialExpirSupOverrides.push(params);
                }
                this.appendGridData(this.tempInventoryGridData);
                this.tempInventoryGridData = [];
                this.drawRedBorder = false;
                this.materialExpirSupOverrideFlag = false;
            });
            return true;
        } else {
            this.clearLocalStorage();
            return false;
        }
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
            this.currentRecord.toolNum = null;
            this.currentRecord.storageType = null;
        }
        this.currentRecord.stockRoomLocation = null;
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

    openMaterialExpirSupervisorOverrideModal() {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.resultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = true;
        if (this.userData.samlUser != true) {
            showModal("#supervisorOverride");
            $("#loginIdInput").trigger("focus");
            if (!isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        } else if (this.userData.samlUser === true) {
            // SAML USER
            window.localStorage.setItem('modLinkFrom', 'TCM_TRANSACTION');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', `${false}`);
            window.localStorage.setItem('moduleName', 'TCM_TRANSACTION_IN_SUPERVISOR_OVERRIDE');
            let inventoryItemNumberList = this.tempInventoryGridData.map(record => record.inventoryItemNumber);
            window.localStorage.setItem('inventoryItemNumbersTransactionIn', JSON.stringify(inventoryItemNumberList));
            window.open("../saml/login", '_blank');
            showModal('#newuserDetectMessage')
        }
    }

    validateSupervisor() {
        if (this.supervisorLoginId && this.supervisorPassword) {
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":  this.supervisorLoginId,
                "password": this.supervisorPassword
            };
            this.tipSharedService.angularDataService.supervisorAuthenticate(params).subscribe(data => {
                if (data.message == "INVALID_LOGIN_PASS") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGINID_PASSWORD;
                    this.errorMessageShow = true;
                } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.authenticateWarningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    this.errorMessageShow = true;
                } else if (data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                    this.errorMessageShow = true;
                } else if (data.message) {
                    this.authenticateWarningMessage = data.message;
                    this.errorMessageShow = true;
                } else {
                    this.errorMessageShow = false;
                    this.supervisorAuthenticateSuccess = true;
                    this.resultsAttachSettings.isViewOnly = false;
                }
            });
        } else {
            this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_PASS;
            this.errorMessageShow = true;
            $("#loginIdInput").trigger("focus");
        }
    }

    performOverride() {
        TipAttachmentBarComponent.saveAttachmentBars([ this.resultsAttachmentBarComponent ]).then(() => {
            if (this.overrideComments && this.materialExpirSupOverrideFlag == true) {
                this.tempInventoryGridData.forEach(record => {
                    let params: MaterialExpirSupOverride = {
                        "modLinkFrom":           "TCM_INVENTORY",
                        "overrideAttachmentGrp": this.resultsAttachSettings.attachmentGrp,
                        "whoApproved":           this.supervisorLoginId,
                        "overriddenFor":         this.userData.loginId,
                        "businessUnit":          this.userData.businessUnit,
                        "comments":              this.overrideComments,
                        "inventoryItemNumber":   record.inventoryItemNumber
                    };
                    let flag = true;
                    for (let item of this.materialExpirSupOverrides) {
                        if (item.inventoryItemNumber === params.inventoryItemNumber) {
                            item = params;
                            flag = false;
                        }
                    }
                    if (flag) {
                        this.materialExpirSupOverrides.push(params);
                    }
                });
                this.appendGridData(this.validInventoryListAppend);
                this.appendGridData(this.tempInventoryGridData);
                this.tempInventoryGridData = [];
                this.drawRedBorder = false;
                this.materialExpirSupOverrideFlag = false;
                hideModal("#supervisorOverride");
            } else {
                this.drawRedBorder = true;
                let warningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelOverride () {
        TipAttachmentBarComponent.cancelAttachmentBars([this.resultsAttachmentBarComponent]);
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
        } else {
            this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            this.gtLocationList.unshift({location: ""});
        }
    }

    clearLocalStorage () {
        window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('whoApproved');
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

    prepareRecordsForWarningModal(invalidInventoryListFromServer: InventoryRecordForTransactionOutResponse[]) {
        let invalidInventoryList = [];
        invalidInventoryListFromServer.forEach((data) => {
            data.inventoryItemNumber = data.inventoryRecord.inventoryItemNumber;
            data.partNumber = data.inventoryRecord.partNumber;
            data.continue = false;
            if (data.message === "THE_REMAINING_COOLER_MINUTE_IS_LESS_THAN_THE_COOLER_LIFE_WARNING_MINUTES_WARN") {
                data.message = this.getVariMessage(data.message);
                data.message = data.message.replace("%1%", '(' + data.remainingCoolerMinutes + ')');
                data.message = data.message.replace("%2%", '(' + data.coolerLifeWarningMinutes + ')');
                invalidInventoryList.push(data);
            } else if (data.message == "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAS_EXPIRED" ||
            data.message == "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAS_EXPIRED") {
                data.message = this.getVariMessage(data.message);
                data.isMaterialExpired = true;
                if (this.userData.samlUser) {
                    this.tempInventoryGridData = [];
                    this.tempInventoryGridData.push(data.inventoryRecord);
                    if (!this.isAlreadyAuthenticatedForSAMLUser()) {
                        invalidInventoryList.push(data);
                    }
                } else {
                    invalidInventoryList.push(data);
                }
            } else {
                data.message = this.getVariMessage(data.message).split('%1%').join(data.errorValue);
                invalidInventoryList.push(data);
            }
        });
        return invalidInventoryList;
    }

    transactionInAndOutWarningModalClickOk(transactionInAndOutWarningResponse: TransactionInAndOutWarningEvent) {
        let allowedRecordList = transactionInAndOutWarningResponse.allowedRecordList;
        let recordsToOverride = transactionInAndOutWarningResponse.recordsToOverride;
        if (lodash.size(allowedRecordList)) {
            this.validInventoryListAppend = this.validInventoryListAppend.concat(allowedRecordList);
        }
        if (lodash.size(recordsToOverride)) {
            this.tempInventoryGridData = recordsToOverride;
            this.openMaterialExpirSupervisorOverrideModal();
        } else {
            this.appendGridData(this.validInventoryListAppend);
        }
    }

    viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    saveResultAttachments(attachmentGrp: number): void {
        this.resultsAttachSettings.attachmentGrp = attachmentGrp;
    }

    updateDmWhereUsedList(): void {
        this.resultsAttachmentBarComponent.settings.prevAttachGrp = 0;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.resultsAttachmentBarComponent]);
    }
}