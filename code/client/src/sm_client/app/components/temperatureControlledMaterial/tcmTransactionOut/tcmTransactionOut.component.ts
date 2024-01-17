'use strict';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import BaseComponentController from "../../baseComponent.controller";
import { TcmTransactionOutDomain } from "./tcmTransactionOut.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TcmTransactionOutService } from "./tcmTransactionOut.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TCMInventoryStatus } from 'src/sm_client/app/common/dataservice/domain/tcmInventoryStatus.model';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { TcmInventoryBaseReqDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent, WorkOrderFindFormListEvent } from '../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { InventoryItemNumberFindFormComponent } from '../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { MaterialExpirationWarningMessagesComponent } from '../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { ImSetup } from 'src/sm_client/app/common/dataservice/domain/imSetup.model';
import { IMInventoryTransactionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/iMInventoryTransactionRecordDTO.model';
import { TcmFilteredWorkOrderBomDTO } from 'src/sm_client/app/common/dataservice/dto/tcmFilteredWorkOrderBomDTO.model';
import { AvailableMaterialRecordDTO } from 'src/sm_client/app/common/dataservice/dto/availableMaterialRecordDTO.model';
import { TcmFilteredWorkOrderBomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmFilteredWorkOrderBomRequestDTO.model';
import { TCMInventoryFindFormQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model';
import { FindFormLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLocationCodeRequestDTO.model';
import { TCMAllocationStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model';
import { TcmInventoryStatusByStatusTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryStatusByStatusTypeRequestDTO.model';
import { GetInventoryRecordForTransactionOutResponseDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutResponseDTO.model';
import { GetInventoryRecordForTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { SupervisorAuthenticateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import { GRID_CONTAINERS_GENERIC_NAMES, INVENTORY_STATUS_TYPES } from '../../common/enums-angular';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { GetInventoryRecordListForTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordListForTransactionRequestDTO.model';
import { Subscription } from 'rxjs';
import { TransactionInAndOutWarningComponent, TransactionInAndOutWarningEvent } from '../../common/transactionInAndOutWarning/transactionInAndOutWarning.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { InventoryRecordForTransactionOutResponse } from '../tcmTransactionIn/tcmTransactionIn.component';

interface IMInventoryTransactionExtendedDTO extends IMInventoryTransactionRecordDTO {
    id?: number;
}
@Component({
    selector: 'tcm-transaction-out',
    templateUrl: './tcmTransactionOut.html'
})
export class TcmTransactionOutComponent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    hideWorkOrderRefresh: boolean;
    islocateMaterialDisabled: boolean = true;
    showInventoryItemNumber: boolean = false;
    visibleItems: IMInventoryTransactionExtendedDTO[];
    tcmSetup: ImSetup;
    workOrderMRUValues: string[];
    nextId: number;
    screenReadOnly: boolean;
    transactionGridData: IMInventoryTransactionExtendedDTO[];
    tcmTransactionOutGridContainer: string;
    tcmTransactionOutGridConfig: TipGridConfig<IMInventoryTransactionExtendedDTO>;
    tempInventoryGridData: IMInventoryTransactionExtendedDTO[];
    materialExpirSupOverrides: MaterialExpirSupOverride[];
    tcmFilteredWorkOrderBomGridContainer: string;
    tcmFilteredWorkOrderBomGridConfig: TipGridConfig<TcmFilteredWorkOrderBomDTO>;
    currentSelectedTcmBomRecord: TcmFilteredWorkOrderBomDTO;
    tcmFilteredWorkOrderBomList: TcmFilteredWorkOrderBomDTO[];
    availableMaterialGridContainer: string;
    availableMaterialGridConfig: TipGridConfig<AvailableMaterialRecordDTO>;
    currentSelectedAvailableMaterialRecord: AvailableMaterialRecordDTO;
    availableMaterialList: AvailableMaterialRecordDTO[];
    availableMaterialAvailableQty: number;
    currentRecord: any;
    resultsAttachSettings: TipAttachmentSettings;
    allocationStatusList: string[];
    inventoryStatusListData: TCMInventoryStatus[];
    inventoryStatusList: string[]; 
    locationCodesList: GLocationCodes[];
    pnList: string[];
    currentSelectedRecord: {};
    currentSelectedListRecord: IMInventoryTransactionExtendedDTO;
    currentListRecordIndex: number;
    disabled: { First: boolean; Prev: boolean; Next: boolean; Last: boolean; Delete: boolean; };
    openContainerTransaction: boolean;
    selectedInventoryStatus: TCMInventoryStatus;
    recordEdited: boolean;
    materialExpirSupOverrideFlag: boolean;
    errorMessageShow: boolean;
    supervisorLoginId: string;
    supervisorPassword: string;
    overrideComments: string;
    supervisorAuthenticateSuccess: boolean;
    drawRedBorder: boolean;
    authenticateWarningMessage: string;
    allAttachmentBarComponent: TipAttachmentBarComponent[];

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    locationCodeEdited: boolean;
    validInventoryListAppend: IMInventoryTransactionRecordDTO[];
    locationCodeDropDownList: string[];
    tcmTransactionOutGridGenericName: string;
    tcmTransactionOutGridHelper: GridHelper;
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(e);
    }

    inventoryItemNumberFindForm = new LazyLoadedChildHelper<InventoryItemNumberFindFormComponent>();
    @ViewChild(InventoryItemNumberFindFormComponent) set inventoryItemNumberInit(e: InventoryItemNumberFindFormComponent) {
        this.inventoryItemNumberFindForm.componentSetter(e);
    }
    materialExpirationWarningMessageComponent = new LazyLoadedChildHelper<MaterialExpirationWarningMessagesComponent>();
    @ViewChild(MaterialExpirationWarningMessagesComponent) set materialExpirationWarningMessageComponentInit(e: MaterialExpirationWarningMessagesComponent) {
        this.materialExpirationWarningMessageComponent.componentSetter(e);
    }
    @ViewChild(GridComponent) availableMaterialGridComponent: GridComponent;
    @ViewChild(GridComponent) tcmTransactionOutGridComponent: GridComponent;
    @ViewChild(GridComponent) tcmFilteredWorkOrderBomGridComponent: GridComponent;
    @ViewChild('resultsAttachment') resultsAttachmentComponent: TipAttachmentBarComponent;

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    transactionInAndOutWarningModal= new LazyLoadedChildHelper<TransactionInAndOutWarningComponent>();
    @ViewChild(TransactionInAndOutWarningComponent) set transactioInAndOutWarningInit(element: TransactionInAndOutWarningComponent) {
        this.transactionInAndOutWarningModal.componentSetter(element);
    }

    constructor(private tcmTransactionOutService: TcmTransactionOutService, 
        public domain: TcmTransactionOutDomain, 
        public tipSharedService: TipSharedService) {
        super('tcmTransactionOut', tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.angularDataService = this.tipSharedService.angularDataService;
        this.uiRouter = this.tipSharedService.uiRouter;
        this.hideWorkOrderRefresh = true;
        this.islocateMaterialDisabled = true;
        this.showInventoryItemNumber = false;
        this.visibleItems = [];
        this.tcmSetup = {};
        if (!this.vari) {
            this.initLanguage();
        }
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.nextId = 1;
        this.screenReadOnly = this.getUserAccessTypeValue('TCMfrmTransactionOut998') == 'V';
        this.transactionGridData = [];
        this.tcmTransactionOutGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TCM_TRANSACTION_OUT_GRID_CONTAINER;
        this.tcmTransactionOutGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TCM_TRANSACTION_OUT_GRID_GENERIC_NAME;
        this.tempInventoryGridData = [];
        this.materialExpirSupOverrides = [];
        this.tcmFilteredWorkOrderBomGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TCM_FILTERED_WORK_ORDER_BOM_GRID_CONTAINER;
        this.currentSelectedTcmBomRecord = {};
        this.tcmFilteredWorkOrderBomList = [];
        this.availableMaterialGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AVAILABLE_MATERIAL_GRID_CONTAINER;
        this.currentSelectedAvailableMaterialRecord = {};
        this.availableMaterialList = [];
        this.availableMaterialAvailableQty = 0;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;
    }

    ngOnInit(): void {
        super.onInit();
        this.getInventoryStatusByStatusType();
        this.getAllocationStatusList();
        this.resetScreen();
        this.getTcmSetup();
        this.getLocationCodesDropDownList();
        this.locationCodeEdited = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.tcmTransactionOutGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.tcmTransactionOutGridContainer, this.tcmTransactionOutGridGenericName, 
            this.tcmTransactionOutGridComponent.getGridInstance());
        this.tcmTransactionOutGridConfig = this.getListGridConfig();
        this.tcmFilteredWorkOrderBomGridConfig = this.getTcmFilteredWorkOrderBomGridConfig();
        this.availableMaterialGridConfig = this.getAvailableMaterialGridConfig();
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

    getTcmSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.tcmTransactionOutService.getTcmImSetup(params).subscribe(data => {
            this.tcmSetup = data.imSetup || {};
        });
    }

    showLocateMaterialModal() {
        let workOrderPromise: any = new Promise<any>(() => {});
        if (this.objectIsEmpty(this.currentRecord)) {
            workOrderPromise = Promise.resolve({ "message": 'INVALID_WO' });
        } else {
            workOrderPromise = firstValueFrom(this.tcmTransactionOutService.getWorkOrder({
                "workOrder":    this.currentRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            }));
        }

        return workOrderPromise.then(data => {
            if (data.message) {
                return this.showWarningMessage('INVALID_WO', null);
            } else {
                let params: TCMInventoryFindFormQueryRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                return this.tipSharedService.angularDataService.findInventoryItemNumberList(params).subscribe(data => {
                    console.log(data);
                    if (data.message) {
                        this.showWarningMessage(data.message, null);
                    } else {
                        if (data.inventoryList && data.inventoryList.length > 0) {
                            this.getTcmFilteredWorkOrderBomList();
                            showModal("#tcmFilteredWorkOrderBomModal");
                        } else {
                            this.islocateMaterialDisabled = true;
                            this.currentRecord.workOrder = null;
                            this.showWarningMessage('NO_DATA_PROVIDED_FOR_REQUEST', null);
                        }
                    }
                });
            }
        });
    }

    hideLocateMaterialModal() {
        this.currentRecord.workOrder = null;
        this.islocateMaterialDisabled = true;
        this.showInventoryItemNumber = false;
        hideModal('#tcmFilteredWorkOrderBomModal');
    }

    showAvailableMaterialModal() {
        this.availableMaterialList = [];
        this.getAvailableMaterialList();
        showModal("#availableMaterialModal");
    }

    hideAvailableMaterialModal() {
        hideModal("#availableMaterialModal");
    }

    getTcmFilteredWorkOrderBomList() {
        let params: TcmFilteredWorkOrderBomRequestDTO = {
            "workOrder":    this.currentRecord.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.tcmTransactionOutService.getTcmFilteredWorkOrderBomList(params).subscribe(data => {
            console.log(data);
            if (data.message) {
                this.showWarningMessage(data.message, null);
            } else {
                if (data.tcmFilteredWorkOrderBomList) {
                    if (data.tcmFilteredWorkOrderBomList.length > 0) {
                        this.currentSelectedTcmBomRecord = {};
                    } else {
                        this.currentSelectedTcmBomRecord = data.tcmFilteredWorkOrderBomList[0];
                    }
                    this.tcmFilteredWorkOrderBomList = lodash.cloneDeep(data.tcmFilteredWorkOrderBomList);
                } else {
                    this.tcmFilteredWorkOrderBomList = [];
                }
            }
        });
    }

    getAvailableMaterialList() {
        let params: TcmFilteredWorkOrderBomRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "projectId":     this.currentSelectedTcmBomRecord.projectId === 0 ? null : this.currentSelectedTcmBomRecord.projectId,
            'taskId':        this.currentSelectedTcmBomRecord.taskId === 0 ? null : this.currentSelectedTcmBomRecord.taskId,
            'wareHouse':     this.currentSelectedTcmBomRecord.wareHouse,
            'planningGroup': this.currentSelectedTcmBomRecord.planningGroup
        };
        this.tcmTransactionOutService.getAvailableMaterialList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, null);
            } else {
                if (data.availableMaterialList) {
                    if (data.availableMaterialList.length > 0) {
                        this.currentSelectedAvailableMaterialRecord = data.availableMaterialList[0];
                    } else {
                        this.currentSelectedAvailableMaterialRecord = {};
                    }
                    this.availableMaterialAvailableQty = data.availableMaterialList.reduce((total, elem) => total + Number(elem.transactionQty), 0);
                    this.availableMaterialList = lodash.cloneDeep(data.availableMaterialList);
                } else {
                    this.availableMaterialAvailableQty = 0;
                    this.availableMaterialList = [];
                }
            }
        });
    }

    getTcmFilteredWorkOrderBomGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcmFilteredWorkOrderBomGridContainer);
        gridConfig.columns = this.tcmTransactionOutService.getTcmFilteredWorkOrderBomGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true

        };
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let grid = e.component
            this.tcmFilteredWorkOrderBomList = grid.getDataSource().items();
            if (!this.tcmFilteredWorkOrderBomList) {
                this.tcmFilteredWorkOrderBomList = [];
            }
            if (this.objectIsEmpty(this.currentSelectedTcmBomRecord)) {
                grid.selectRowsByIndexes([0]);
                this.currentSelectedTcmBomRecord = this.tcmFilteredWorkOrderBomList[0];
                if (!this.currentSelectedTcmBomRecord) {
                    this.currentSelectedTcmBomRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedTcmBomRecord ], false);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            let currentSelectedTcmBomIndex = this.tcmFilteredWorkOrderBomList.indexOf(e.selectedRowsData[0]);
            this.currentSelectedTcmBomRecord = this.tcmFilteredWorkOrderBomList[currentSelectedTcmBomIndex];
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.showAvailableMaterialModal();
                } else {
                    let currentSelectedTcmBomIndex = this.tcmFilteredWorkOrderBomList.indexOf(e.data);
                    this.currentSelectedTcmBomRecord = this.tcmFilteredWorkOrderBomList[currentSelectedTcmBomIndex];
                }
            }
        };

        return gridConfig;
    }

    getAvailableMaterialGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.availableMaterialGridContainer);
        gridConfig.columns = this.tcmTransactionOutService.getAvailableMaterialGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let grid = e.component;
            if (this.objectIsEmpty(this.currentSelectedAvailableMaterialRecord)) {
                grid.selectRowsByIndexes([0]);
                this.currentSelectedAvailableMaterialRecord = this.availableMaterialList[0];
                if (!this.currentSelectedAvailableMaterialRecord) {
                    this.currentSelectedAvailableMaterialRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedAvailableMaterialRecord ], false);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            let currentSelectedAvailableMaterialIndex = this.availableMaterialList.indexOf(e.selectedRowsData[0]);
            this.currentSelectedAvailableMaterialRecord = this.availableMaterialList[currentSelectedAvailableMaterialIndex];
        };

        return gridConfig;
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
            "viewingDoc":          false,
        };

        this.setupAttachBars(this.resultsAttachSettings);
        this.allAttachmentBarComponent = [this.resultsAttachmentComponent];
    }

    getUserAccessTypeValue(key: string) {
        return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
    }

    getAllocationStatusList() {
        let params: TCMAllocationStatusListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        this.tcmTransactionOutService.getAllocationStatusList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, null);
            } else {
                this.allocationStatusList = data.allocationStatusRecords ? data.allocationStatusRecords.map(row => {
                    return row.allocStatus;
                }).sort() : [];
            }
        });
    }

    getInventoryStatusByStatusType() {
        let params: TcmInventoryStatusByStatusTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   INVENTORY_STATUS_TYPES.OUT
        };
        this.tipSharedService.angularDataService.getInventoryStatusByStatusType(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, null);
            } else {
                this.inventoryStatusListData = data.inventoryStatusList ? data.inventoryStatusList.sort() : [];
                this.inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    if (row.defaultForNew === 'T') {
                        this.currentRecord.inventoryStatus = row.title;
                        this.openContainerTransaction =  row.dfltOpnCntnrTransVal == "T" ? true : false;
                    }
                    return row.title;
                }).sort() : [];
            }
        });
    }

    isValidationRequired () {
        return this.tcmSetup && this.tcmSetup.locateCodeValidate === 'V';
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
                        this.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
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
                        this.messageDialogBoxService.show(this.getVariMessage('INVALID_LOCATION_CODE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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

    setFocus(id: string) {
        setTimeout(()=>{
            $('#' + id).focus();
        }, 300);
    }

    resetScreen() {
        this.transactionGridData = [];

        if (!this.currentRecord) {
            this.currentRecord = {};
            this.currentRecord.transactionType = 'Inventory';
        }
        this.currentRecord = {
            ...this.currentRecord,
            "inventoryItemNumber": '',
            "inventoryStatus":     '',
            "locationCode":        '',
            "workOrder":           '',
            "partNumber":          ''
        };
        this.setFocusToMainField();
        this.currentSelectedRecord = {};
        this.pnList = [];
    }

    updateFocusedRow(row) {
        if (this.visibleItems.length > 0) {
            this.currentSelectedListRecord = row;
            this.currentListRecordIndex = this.visibleItems.indexOf(row);
            let dataGrid = this.tcmTransactionOutGridComponent.getGridInstance();
            dataGrid.selectRows(row, false);
            let index = this.currentListRecordIndex;
            //Calculate Button State
            this.disabled = {
                "First":  index == 0,
                "Prev":   index == 0,
                "Next":   index == (this.visibleItems.length - 1),
                "Last":   index == (this.visibleItems.length - 1),
                "Delete": false,
            };
        } else {
            this.disabled = {
                "First":  true,
                "Prev":   true,
                "Next":   true,
                "Last":   true,
                "Delete": true,
            };
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tcmTransactionOutGridContainer);
        gridConfig.columns = this.tcmTransactionOutService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 550;

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedRecord = e.data;
            }
        };

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            let grid = e.component;
            let visibleItems = grid.getDataSource().items();
            this.visibleItems = visibleItems;
            if (!this.visibleItems) {
                this.visibleItems = [];
            }
            if (this.objectIsEmpty(this.currentSelectedRecord)) {
                grid.selectRowsByIndexes([0]);
                this.currentSelectedRecord = this.visibleItems[0];
                if (!this.currentSelectedRecord) {
                    this.currentSelectedRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedRecord ], false);
            }
        };
        gridConfig.stateStoring = this.tcmTransactionOutGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tcmTransactionOutGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    //@API Calls

    submitTransactions() {
        this.validateLocationCode().then(cont => {
            if (cont) {
                if (this.currentRecord.inventoryStatus) {
                    let params: GetInventoryRecordForTransactionOutResponseDTO = {
                        "containerTransacCB":        this.openContainerTransaction ? 'T' : 'F',
                        "inventoryList":             this.transactionGridData,
                        "inventoryStatus":           this.currentRecord.inventoryStatus,
                        "allocationStatus":          this.currentRecord.allocationStatus,
                        "locationCode":              this.currentRecord.locationCode,
                        "businessUnit":              this.userData.businessUnit,
                        "materialExpirSupOverrides": this.materialExpirSupOverrides,
                        "loginId":                   this.userData.loginId,
                        "transactionType":           this.currentRecord.transactionType,
                    };
                    this.tcmTransactionOutService.saveTcmTransactionOutRecord(params).subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message, null);
                        } else {
                            this.updateDmWhereUsedList();
                            if (data.transactionSnList && this.tcmSetup.autoGenLabel == 'T') {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('REPRINT_OUT_TIME_MATERIAL_LABEL_WITH_THE_UPDATED_LOCATION_CODE'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if(response == MESSAGE_DIALOG_BOX.YES) {
                                        this.printSheetList(data.transactionSnList);
                                    } else {
                                        return;
                                    }
                                });
                            }
                            this.resetScreen();
                            if (this.userData.samlUser === true) {
                                console.log("Reset localstorage");
                                window.localStorage.removeItem('inventoryOverrideTransactionOutItemNumbers');
                                window.localStorage.removeItem('whoApproved');
                            }
                        }
                    });
                }
            }
        });
    }

    cancelTransactions() {
        this.resetScreen();
        if (this.userData.samlUser === true) {
            console.log("Reset localstorage");
            window.localStorage.removeItem('inventoryOverrideTransactionOutItemNumbers');
            window.localStorage.removeItem('whoApproved');
        }
    }

    keydown(event, fieldName: string) {
        if (fieldName == 'workOrder') {
            if (this.currentRecord.workOrder == null || this.currentRecord.workOrder.length == 0) {
                this.islocateMaterialDisabled = true;
                this.showInventoryItemNumber = false;
            } else {
                this.islocateMaterialDisabled = false;
                this.showInventoryItemNumber = true;
            }
        }
        if (this.currentRecord[fieldName]) {
            if (event.keyCode == 13 || event.keyCode == 9) {
                if (this.currentRecord.transactionType == 'Inventory' && fieldName == 'inventoryItemNumber') {
                    this.barCodeHandleMethod();
                    setTimeout(() => {
                        this.reloadForInventoryItemNumber();
                    }, 0);
                } else if (this.currentRecord.transactionType == 'WorkOrder' && fieldName == 'workOrder') {
                    if (this.currentRecord.workOrder) {
                        this.angularDataService.addMRUEntry('workOrderMRU', this.currentRecord.workOrder);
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
        return this.transactionGridData && this.screenReadOnly == false  && this.transactionGridData.length &&
            this.currentRecord.inventoryStatus;
    }

    openInventoryItemNumberFindForm() {
        let findFormQueryInventoryActiveStatus = "A";
        this.inventoryItemNumberFindForm.loadComponent().then(component => {
            component.showFindForm(findFormQueryInventoryActiveStatus, true);
        });
    }

    selectInventoryItemNumberFindClickOK(rows) {
        if (rows != null && rows.length > 0) {
            this.setParamsAndFetchTransactionList(rows);
        }
    }

    clearInventoryItemNumber() {
        this.currentRecord.inventoryItemNumber = '';
    }

    showWarningMessage(msg: string, errorValue: string) {
        if (errorValue) {
            msg = this.getVariMessage(msg).split('%1%').join(errorValue);
        }
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                let params: GetInventoryRecordForTransactionOutRequestDTO = {
                    "inventoryItemNumber": this.currentRecord.inventoryItemNumber,
                    "businessUnit":        this.userData.businessUnit,
                    "transactionType":     this.currentRecord.transactionType,
                    "partNumber":          this.currentRecord.partNumber
                };
                this.setParamsAndFetchTransactionList([params]);
            } else if (this.pnList.length == 0 ) {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_ACTIVE_INVENTORY_ITEM_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () =>{
                    this.currentRecord.inventoryItemNumber = "";
                });
            } else  {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_PART_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then( () =>{
                    this.setFocus('partNumberFld');
                });
            }
        });
    }

    reloadForWorkOrder() {
        let params = {
            "workOrder":       this.currentRecord.workOrder,
            "businessUnit":    this.userData.businessUnit,
            "transactionType": this.currentRecord.transactionType
        };
        this.setParamsAndFetchTransactionList([ params ]);
    }

    fetchTransactionList(params: GetInventoryRecordListForTransactionRequestDTO): Subscription {
        this.validInventoryListAppend = [];
        return this.tcmTransactionOutService.getInventoryRecordForTransactionOut(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.setFocusToMainField();
                    });
                    return;
                }
                this.validInventoryListAppend = lodash.cloneDeep(data.validInventoryList);
                if (lodash.size(data.invalidInventoryList)) {
                    let invalidInventoryList = this.prepareRecordsForWarningModal(data.invalidInventoryList);
                    this.transactionInAndOutWarningModal.loadComponent().then(component => {
                        component.openTransactionInAndOutWarningModal(invalidInventoryList);
                    });
                } else {
                    this.appendGridData(this.validInventoryListAppend);
                }
            });
    }

    appendGridData(data: IMInventoryTransactionExtendedDTO[]) {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.currentRecord.inventoryItemNumber = '';
            this.currentRecord.partNumber = "";
            this.pnList = [];
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = this.transactionGridData.findIndex(transaction => transaction.inventoryItemNumber == row.inventoryItemNumber && transaction.partNumber == row.partNumber);
                if (findIndex == -1) {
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
                    transaction.inventoryItemNumber == row.inventoryItemNumber
                    && transaction.parentWorkOrder == row.parentWorkOrder &&
                    transaction.partNumber == row.partNumber);
                if (findIndex == -1) {
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-workorder');
        }
    }

    deleteRecord() {
        this.transactionGridData = this.transactionGridData.filter(row => row != this.currentSelectedRecord);
        this.currentSelectedRecord = {};
    }

    inventoryStatusChanged() {
        this.selectedInventoryStatus =  this.inventoryStatusListData.filter((data)=> data.title == this.currentRecord.inventoryStatus)[0];
        this.openContainerTransaction =  this.selectedInventoryStatus.dfltOpnCntnrTransVal == "T" ? true : false;
    }

    valueChanged(fieldName: string) {
        if (fieldName == 'transactionType') {
            if (this.currentRecord.transactionType == 'Inventory') {
                this.currentRecord.workOrder = '';
                this.hideWorkOrderRefresh = true;
                this.islocateMaterialDisabled = true;
                let dataGrid = this.tcmTransactionOutGridComponent.getGridInstance();
                dataGrid.columnOption('workOrder', 'visible', false);
                dataGrid.columnOption('parentWorkOrder', 'visible', false);
                dataGrid.columnOption('allocationStatus', 'visible', false);
                this.setFocus('tcm-itemnumber');
            } else {
                this.currentRecord.inventoryItemNumber = '';
                this.hideWorkOrderRefresh = false;
                let dataGrid = this.tcmTransactionOutGridComponent.getGridInstance();
                dataGrid.columnOption('workOrder', 'visible', true);
                dataGrid.columnOption('parentWorkOrder', 'visible', true);
                dataGrid.columnOption('allocationStatus', 'visible', true);
                this.setFocus('tcm-workorder');
            }
        }
    }

    openWorkOrderFindForm() {
        this.workOrderFindForm.loadComponent().then(component => {
            component.showFindForm(true);
        });
    }

    selectWorkOrderFindClickOK(row: WorkOrderFindFormListEvent) {
        this.setParamsAndFetchTransactionList(row as GetInventoryRecordForTransactionOutRequestDTO[]);
    }

    clearWorkOrder() {
        this.currentRecord.workOrder = '';
    }

    prevRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    nextRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1 && currentRecordIndex < this.visibleItems.length - 1) {
            currentRecordIndex++;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    firstRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1) {
            currentRecordIndex = 0;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    lastRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1) {
            currentRecordIndex = this.visibleItems.length - 1;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    setRecord(record: IMInventoryTransactionExtendedDTO) {
        this.currentSelectedRecord = record;
    }

    canDelete() {
        return !this.objectIsEmpty(this.currentSelectedRecord);
    }

    allowNext() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        return !this.recordEdited && this.visibleItems.length && currentRecordIndex != -1 && currentRecordIndex != this.visibleItems.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        return !this.recordEdited && this.visibleItems.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    printSheetList(transactionSnList: number[]) {
        let params = {
            "transactionSnList": transactionSnList,
            "businessUnit":      this.userData.businessUnit
        };
        return this.tipDownloadFileComponent
                   .downloadFileFromServer({method: 'PUT', name: 'label/printBondingMaterialLabel', fields: params});
    }

    readFromBarcode(barCodeString: string) {
        let inventoryItemNumberInput = document.getElementById('tcm-itemnumber');
        if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
            let codeEntries = barCodeString.split(';');
            (inventoryItemNumberInput as HTMLInputElement).value = null;
            let isCarriageReturn = barCodeString.slice(-1) === '\n';
            let i = 0;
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
            console.log("Open SSO Login");
            window.localStorage.setItem('modLinkFrom', 'TCM_TRANSACTION');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', 'false');
            window.localStorage.setItem('moduleName', 'TCM_TRANSACTION_OUT_SUPERVISOR_OVERRIDE');
            let inventoryItemNumberList = this.tempInventoryGridData.map(record => record.inventoryItemNumber);
            window.localStorage.setItem('inventoryItemNumbersTransactionOut', JSON.stringify(inventoryItemNumberList));
            window.open("../saml/login", '_blank');
            showModal('#newuserDetectMessage');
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
        TipAttachmentBarComponent.saveAttachmentBars(this.allAttachmentBarComponent).then(() => {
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
        TipAttachmentBarComponent.cancelAttachmentBars(this.allAttachmentBarComponent);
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
        return firstValueFrom(this.tcmTransactionOutService.getPnListByInventoryNumber(params)).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    locationCodeChanged(): void {
        this.locationCodeEdited = true;
        this.valueChanged('locationCode');
    }

    setParamsAndFetchTransactionList(recordsToFetchInventoryList: GetInventoryRecordForTransactionOutRequestDTO[]): void {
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
            if (data.message === "THE_REMAINING_MECHANICAL_LIFE_MINUTES_IS_LESS_THAN_THE_MECHANICAL_LIFE_WARNING_MINUTES_WARN") {
                data.message = this.getVariMessage(data.message);
                data.message = data.message.replace("%1%", '(' + data.remainingRoomMinutes + ')');
                data.message = data.message.replace("%2%", '(' + data.roomLifeWarningMinutes + ')');
                invalidInventoryList.push(data);
            } else if (data.message == "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAS_EXPIRED" ||
            data.message == "THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_HAS_EXPIRED_OR_IS_NEAR_EXPIRATION") {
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

    isAlreadyAuthenticatedForSAMLUser() {
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('inventoryOverrideTransactionOutItemNumbers'));
        let override = false;
        let overrideComments = null;
        let inventoruItemNumberFromOverride;

        if (storedOverrideInventoryNumber && storedOverrideInventoryNumber.length > 0 && this.tempInventoryGridData &&
            this.tempInventoryGridData.length > 0) {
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
            TipAttachmentBarComponent.saveAttachmentBars(this.allAttachmentBarComponent).then(() => {
                let params = {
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

    clearLocalStorage () {
        window.localStorage.removeItem('inventoryItemNumbersTransactionOut');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('whoApproved');
    }

    transactionInAndOutWarningModalClickOk(transactionInAndOutWarningEvent: TransactionInAndOutWarningEvent): void {
        hideModal('#transactionInAndOutWarningId');
        if(!lodash.isEmpty(transactionInAndOutWarningEvent)) {
            if (lodash.size(transactionInAndOutWarningEvent.allowedRecordList)) {
                this.validInventoryListAppend = this.validInventoryListAppend.concat(transactionInAndOutWarningEvent.allowedRecordList);
            }
            if (lodash.size(transactionInAndOutWarningEvent.recordsToOverride)) {
                this.tempInventoryGridData = transactionInAndOutWarningEvent.recordsToOverride;
                this.openMaterialExpirSupervisorOverrideModal();
            } else {
                this.appendGridData(this.validInventoryListAppend);
            }
        }
    }

    saveResultAttachments(attachmentGrp: number): void {
        this.resultsAttachSettings.attachmentGrp = attachmentGrp;
    }

    updateDmWhereUsedList(): void {
        this.resultsAttachmentComponent.settings.prevAttachGrp = 0;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.resultsAttachmentComponent]);
    }
}
