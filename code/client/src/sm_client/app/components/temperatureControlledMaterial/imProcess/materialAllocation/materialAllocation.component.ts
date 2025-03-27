import $log from 'hlog';
import BaseComponentController from '../../../baseComponent.controller';
import { MaterialAllocationService } from './materialAllocation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {
    ExtdActiveWorkOrderResponseDTO,
    ExtdAddMaterialAllocationToGridResponseDTO,
    ExtdGetMaterialAllocationListResponseDTO,
    ExtdMaterialAllocationDTO,
    ExtdMaterialAllocationWorkOrderDTO, ExtImMaterialAllocation,
    MaterialAllocationDomain
} from './materialAllocation.domain';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { ImSetup } from 'src/sm_client/app/common/dataservice/domain/imSetup.model';
import lodash from 'lodash';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TCMAllocationStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model';
import { TCMAllocationStatus } from 'src/sm_client/app/common/dataservice/domain/tcmAllocationStatus.model';
import { ActiveWorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/activeWorkOrderRequestDTO.model';
import { DuplicateInventoryForSingleUseItemNumberResultDTO } from 'src/sm_client/app/common/dataservice/dto/duplicateInventoryForSingleUseItemNumberResultDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AddMaterialAllocationToGridRequestDTO } from 'src/sm_client/app/common/dataservice/dto/addMaterialAllocationToGridRequestDTO.model';
import { ValidateInventoryForSingleUseItemNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateInventoryForSingleUseItemNumberRequestDTO.model';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DeleteMaterialAllocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteMaterialAllocationRequestDTO.model';
import { SaveMaterialAllocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMaterialAllocationRequestDTO.model';
import { MaterialAllocationDTO } from 'src/sm_client/app/common/dataservice/dto/materialAllocationDTO.model';
import { SupervisorAuthenticateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TcmInventoryBaseReqDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model';
import { GSerialAssign } from 'src/sm_client/app/common/dataservice/domain/gSerialAssign.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { ItemMasterDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { InventoryItemNumberFindFormComponent, InventoryItemNumberFindFormEvent } from '../../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { MaterialExpirationWarningMessagesComponent } from '../../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.component';
import { TipTwoPaneFormComponent, TipTwoPaneFormParamType } from '../../../common/tipTwoPaneForm/tipTwoPaneForm.component';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipInfoDrilldownComponent } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TCMAllocationStatusReasonCode } from '../../../../common/dataservice/domain/tcmAllocationStatusReasonCode.model';
import { TcmInventoryWorkOrderDataDTO } from '../../../../common/dataservice/dto/TcmInventoryWorkOrderDataDTO.model';

@Component({
    selector: 'material-allocation',
    templateUrl: './materialAllocation.html'
})
export class MaterialAllocation extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    upperGridContainer: string;
    lowerGridContainer: string;
    upperGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    lowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForMatAllocGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForMatAllocGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    allocationStatusList: TCMAllocationStatus[];
    currentTransactionType: string;
    duplicateInventoryModalWarningMessage: string;
    duplicateInventoryModalGridData: DuplicateInventoryForSingleUseItemNumberResultDTO[];
    workOrderMRUValues: string[];
    materialExpirSupOverrides: any[];
    findFormQueryInventoryActiveStatus: string;
    submitData: any;
    workingQty: number;
    pnList: string[];
    expireWarining: string;
    lowerGridDataByInvItemNumber: ExtdAddMaterialAllocationToGridResponseDTO;
    overrideComments: string;
    drawRedBorder: boolean;
    materialExpirSupOverrideFlag: boolean;
    errorMessageShow: boolean;
    supervisorLoginId: string;
    supervisorPassword: string;
    supervisorAuthenticateSuccess: boolean;
    authenticateWarningMessage: string;
    assigned: any;
    unassigned: any;
    scrapped: any;
    lowerItemMaster: ItemMasterDTO;
    resultsAttachSettings: TipAttachmentSettings;
    messageDialogBoxService: MessageDialogBoxService;
    tcmSetup: ImSetup;
    suppressHostDeAllocation: string;
    reasonCodeList: TCMAllocationStatusReasonCode[];
    selectedReasonCode: string;

    dupliInvMatGridHelper: GridHelper;
    upperGridHelper: GridHelper;
    lowerGridHelper: GridHelper;
    @ViewChild('dupliInvForMatAllocGrid') dupliInvForMatAllocdataGrid: GridComponent;
    @ViewChild('upperListGrid') upperListdataGrid: GridComponent;
    @ViewChild('lowerListGrid') lowerListdataGrid: GridComponent;
    @ViewChild("resultsAttachments") resultsAttachments: TipAttachmentBarComponent;
    @ViewChild("overrideCommentsContainer") overrideCommentsContainer: DxHtmlEditorComponent;
    duplicateInventoryModalGridConfig: TipGridConfig<DuplicateInventoryForSingleUseItemNumberResultDTO>;
    upperGridConfig: TipGridConfig<ExtdMaterialAllocationWorkOrderDTO>;
    lowerGridConfig: TipGridConfig<ExtdMaterialAllocationDTO>;
    tempInventoryGridData: ExtdMaterialAllocationDTO;

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    inventoryItemNumberFindForm = new LazyLoadedChildHelper<InventoryItemNumberFindFormComponent>();
    materialExpirationWarningMessageComponent = new LazyLoadedChildHelper<MaterialExpirationWarningMessagesComponent>();
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipTwoPaneFormComponent) twoPaneFormComponent: TipTwoPaneFormComponent;

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    @ViewChild(InventoryItemNumberFindFormComponent) set inventoryItemNumberInit(e: InventoryItemNumberFindFormComponent) {
        this.inventoryItemNumberFindForm.componentSetter(e);
    }

    @ViewChild(MaterialExpirationWarningMessagesComponent) set materialExpirationWarningMessageComponentInit(e: MaterialExpirationWarningMessagesComponent) {
        this.materialExpirationWarningMessageComponent.componentSetter(e);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(private materialAllocationService: MaterialAllocationService, public domain: MaterialAllocationDomain, public tipSharedService: TipSharedService) {
        super('materialAllocation', tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.currentLowerSelectedRecord = {};
        this.domain.currentUpperSelectedRecord = {};
        this.domain.currentLowerSelectedRecord.snBomLower = {};
        this.submitData = {};
        this.lowerItemMaster = {};
        this.upperGridContainer = 'upperGridContainer';
        this.lowerGridContainer = 'lowerGridContainer';
        this.upperGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MATERIAL_ALLOCATION_UPPER_GRID;
        this.lowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MATERIAL_ALLOCATION_LOWER_GRID;
        this.allocationStatusList = [];
        this.tcmSetup = {};
        this.duplicateInventoryModalWarningMessage = "";
        this.duplicateInventoryForMatAllocGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DUPLICATE_INVENTORY_FOR_MAT_ALLOC_GRID_CONTAINER;
        this.duplicateInventoryForMatAllocGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DUPLICATE_INVENTORY_FOR_MAT_ALLOC_GRID_GENERIC_NAME;
        this.duplicateInventoryModalGridData = [];
        this.domain.totalQtyToAllocate = 0;
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.selectedReasonCode = "";

        $(document).ready(() => {
            $("#supervisorOverride").keyup((event) => {
                let currentlyFocusedId = document.activeElement.id;
                if (event.keyCode == 13) {
                    this.carriageReturnPressed(this.validateSupervisor.bind(this), currentlyFocusedId);
                } else if (event.keyCode == 9) {
                    this.tabPressed(this.validateSupervisor.bind(this), currentlyFocusedId);
                }
            });
        });

        this.setAccess();
        this.getTcmSetup();

        this.tempInventoryGridData = {};
        this.materialExpirSupOverrides = [];
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.dupliInvMatGridHelper = new GridHelper(this.angularDataService, this.duplicateInventoryForMatAllocGridContainer, this.duplicateInventoryForMatAllocGridGenericName,
            this.dupliInvForMatAllocdataGrid.getGridInstance());
        this.upperGridHelper = new GridHelper(this.angularDataService, this.upperGridContainer, this.upperGridGenericName, this.upperListdataGrid.getGridInstance());
        this.lowerGridHelper = new GridHelper(this.angularDataService, this.lowerGridContainer, this.lowerGridGenericName, this.lowerListdataGrid.getGridInstance());

        this.duplicateInventoryModalGridConfig = this.getDuplicateInventoryWarningGridConfig();
        this.upperGridConfig = this.getListUpperGridConfig();
        this.lowerGridConfig = this.getListLowerGridConfig();
        this.init();
    }

    getTcmSetup(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.materialAllocationService.getTcmImSetup(params).subscribe(data => {
            this.tcmSetup = data.imSetup || {};
        });
    }

    initAttachmentBars(): void {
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
    }

    setAccess(): void {
        if (this.userData.menuAccessMap.TCMfrmMaterialAllocation998 && this.userData.menuAccessMap.TCMfrmMaterialAllocation998.accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    init(): void {
        this.cancelAllChanges();
        this.getAllocationStatusList();
        this.initAttachmentBars();
    }

    cancelAllChanges(): void {
        this.submitData = {};
        this.domain.currentUpperSelectedRecord = {};
        this.domain.currentLowerSelectedRecord = {};
        this.domain.currentLowerSelectedRecord.snBomLower = {};
        this.workingQty = null;
        this.domain.currentUpperSelectedRecord.lowerGridData = [];
        this.domain.upperGridData = [];
        this.domain.lowerGridData = [];
        this.domain.unassignedMap = {};
        this.domain.assignedMap = {};
        this.domain.scrappedMap = {};
        this.domain.canSubmit = false;
        this.pnList = [];
        this.submitData.partNumber = "";
        this.duplicateInventoryModalGridData = [];
        this.selectedReasonCode = "";
    }

    cancelButtonDisabled(): boolean {
        return !((this.domain.upperGridData && this.domain.upperGridData.length > 0) || (this.domain.lowerGridData && this.domain.lowerGridData.length > 0));
    }

    assignQtyToAllocateValue(): void {
        if (this.domain.currentLowerSelectedRecord) {
            this.domain.currentLowerSelectedRecord.totalQtyToAllocate = lodash.cloneDeep(this.domain.totalQtyToAllocate);
        }
    }

    setTotalQtyToAllocate(currentUpperRecord, currentLowerData): void {
        if (!currentLowerData) {
            this.domain.totalQtyToAllocate = 0;
            return;
        }
        if (this.tcmSetup.defaultTotalQtyToAllocate === "Z") {
            this.domain.totalQtyToAllocate = 0;
        } else {
            this.domain.totalQtyToAllocate = currentUpperRecord.workingQty *
                ((currentLowerData && currentLowerData.snBomLower) ? currentLowerData.snBomLower.llQuantity : 0);
        }
        this.domain.currentLowerSelectedRecord.totalQtyToAllocate = lodash.cloneDeep(this.domain.totalQtyToAllocate);
    }

    getListUpperGridConfig(): TipGridConfig<ExtdMaterialAllocationWorkOrderDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.upperGridContainer);
        gridConfig.columns = this.materialAllocationService.getUpperGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.keyExpr = [ 'gworkOrdersPk', 'workOrder' ];
        gridConfig.focusedRowEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            if (this.domain.upperGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.domain.currentUpperSelectedRecord;
                if (keys.length == 0 && isObjectNullOrEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentUpperSelectedRecord = e.component.getSelectedRowsData()[0] ? e.component.getSelectedRowsData()[0] : {};
                    if (!isNullOrEmpty(this.domain.currentUpperSelectedRecord)) {
                        this.initWorkingQty();
                    }
                } else {
                    let key = {
                        'gworkOrdersPk': this.domain.currentUpperSelectedRecord.gworkOrdersPk,
                        'workOrder':     this.domain.currentUpperSelectedRecord.workOrder
                    };
                    e.component.selectRows([key], false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentUpperSelectedRecord = e.component.getSelectedRowsData()[0] ? e.component.getSelectedRowsData()[0] : {};
            if (!isNullOrEmpty(this.domain.currentUpperSelectedRecord)) {
                this.initWorkingQty();
            }
            this.domain.currentLowerSelectedRecord = {};
            this.domain.currentLowerSelectedRecord.snBomLower = {};
            this.domain.totalQtyToAllocate = 0;
            if (this.domain.currentUpperSelectedRecord &&
                this.domain.currentUpperSelectedRecord.lowerGridData &&
                this.domain.currentUpperSelectedRecord.lowerGridData.length > 0) {
                this.domain.lowerGridData =  lodash.cloneDeep(this.domain.currentUpperSelectedRecord.lowerGridData);
            } else {
                this.getLowerGridDataList();
            }
        };

        gridConfig.onRowClick = (e) => {
            this.domain.currentUpperSelectedRecord = e.data;
            this.setUpperRecord(e.data);
        };

        gridConfig.stateStoring = this.upperGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.upperGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getListLowerGridConfig(): TipGridConfig<ExtdMaterialAllocationDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerGridContainer);
        gridConfig.columns = this.materialAllocationService.getLowerGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.keyExpr = [ 'imMaterialAllocationPk', 'workOrder', 'inventoryItemNumber' ];

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (this.domain.lowerGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 || this.shouldSelectFirstRowInLowerGrid(this.domain.currentLowerSelectedRecord)) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    let newLowerSelectedRecord = !isNullOrUndefined(this.lowerGridDataByInvItemNumber) ?
                                                  this.lowerGridDataByInvItemNumber.materialAllocation 
                                                : this.domain.currentLowerSelectedRecord;
                    let key = {
                        'imMaterialAllocationPk': newLowerSelectedRecord.imMaterialAllocationPk,
                        'workOrder':              newLowerSelectedRecord.workOrder,
                        'inventoryItemNumber':    newLowerSelectedRecord.inventoryItemNumber
                    }
                    e.component.selectRows([key], false);
                    this.lowerGridDataByInvItemNumber = null;
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentLowerSelectedRecord = isNullOrUndefined(e.component.getSelectedRowsData()[0]) ? {} 
                                                    : e.component.getSelectedRowsData()[0];
            this.domain.currentLowerSelectedRecord.snBomLower = {};
            if (this.domain.currentLowerSelectedRecord && this.domain.currentLowerSelectedRecord.allocationStatus) {
                this.submitData.allocationStatus = this.domain.currentLowerSelectedRecord.allocationStatus;
            }
            this.setTotalQtyToAllocate(this.domain.currentUpperSelectedRecord, this.domain.currentLowerSelectedRecord);

            this.getExpireWarining(this.domain.currentLowerSelectedRecord);
        };

        gridConfig.stateStoring = this.lowerGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.lowerGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    initWorkingQty(): void {
        this.workingQty = this.domain.currentUpperSelectedRecord.workingQty;
    }

    getExpireWarining(record): void {
        if (!record) {
            return;
        }
        this.expireWarining = this.getVariMessage("WARNING_MATERIAL_WILL_EXPIRE_IN_LESS_THAN_HOURS");
        this.expireWarining = this.expireWarining.replace('%1%', record.selfLifeExpirationHours);
    }

    showOkWarningMessage(message): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    getAllocationStatusList(): void {
        let params: TCMAllocationStatusListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        this.materialAllocationService.getAllocationStatusList(params).subscribe(result => {
            if (result.message) {
                this.showOkWarningMessage(result.message);
            } else {
                this.allocationStatusList = [];
                this.suppressHostDeAllocation = "F";
                this.reasonCodeList = [];
                if (result.allocationStatusList) {
                    result.allocationStatusList.forEach(element => {
                        this.allocationStatusList.push(element);
                        if (element.defaultForNewAllocation === 'T') {
                            this.submitData.allocationStatus = element.allocStatus;
                            this.suppressHostDeAllocation = element.suppressHostDeAllocation;
                            this.reasonCodeList = lodash.cloneDeep(element.reasonCodeList);
                        }
                    });
                    this.allocationStatusList.sort((a, b) => (a.allocStatus > b.allocStatus) ? 1 : -1);
                }
            }
        });
    }

    openInventoryItemNumberFindForm(): void {
        this.findFormQueryInventoryActiveStatus = "A";
        this.inventoryItemNumberFindForm.loadComponent().then(component => {
            component.showFindForm(this.findFormQueryInventoryActiveStatus);
        });
    }
    selectInventoryItemNumberFindClickOK(data: InventoryItemNumberFindFormEvent): void {
        if(data && data.length > 0) {
            this.submitData.invItemNumber = data[0].inventoryItemNumber;
            this.getPnListByInventoryNumber(this.submitData.invItemNumber);
        }
    }

    openWorkOrderFindForm(): void {
        this.workOrderFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
    }

    selectWorkOrderFind(row: WorkOrderFindFormEvent) {
        this.submitData.workOrder = row.workOrder;
    }

    clearWorkOrder(): void {
        this.submitData.workOrder = '';
    }

    clearInventoryItemNumber(): void {
        this.submitData.invItemNumber = '';
        this.submitData.partNumber = "";
        this.pnList = [];
    }

    keypressOnWorkOrder(keyEvent: any): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            if (this.submitData.workOrder.workOrder) {
                this.angularDataService.addMRUEntry('workOrderMRU', this.submitData.workOrder.workOrder);
            }
            this.getUpperGridDataList();
        }
    }

    keypressOnInvItemNumber(keyEvent: any): void {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.barCodeHandleMethod();
            setTimeout(() => {
                this.getLowerGridDataListByInvItemNumber();
            }, 0);
        }
    }

    barCodeHandleMethod(): void {
        let barCodeString: string = this.submitData.invItemNumber;
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (keyValuePair['INV']) {
                this.submitData.invItemNumber = keyValuePair['INV'];
            }
        }
    }

    checkWorkOrderExist(workOrder): boolean {
        let flag: boolean = true;
        if (workOrder != null && workOrder != '') {
            this.domain.upperGridData.forEach(element => {
                if (element.workOrder == workOrder) {
                    flag = false;
                }
            });
        }
        return flag;
    }

    getUpperGridDataList(): void {
        if (this.checkWorkOrderExist(this.submitData.workOrder)) {
            let params: ActiveWorkOrderRequestDTO = {
                "workOrder":    this.submitData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.materialAllocationService.getUpperGridDataList(params).subscribe(data => {
                if (data.message || objectIsEmpty(data.workOrder)) {
                    let warningMessage = this.getVariMessage("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
                    this.showOkWarningMessage(warningMessage).then(res => {
                        this.doFocus('workOrderMetarialAllocation');
                    });
                } else {
                    let result: ExtdActiveWorkOrderResponseDTO = data;
                    result.workOrder.orderQty = result.workOrder.orderQty == null ? 0 : result.workOrder.orderQty;
                    if (result.workOrder.isSerialized) {
                        result.workOrder.workingQty = 0;
                    } else {
                        result.workOrder.workingQty = result.workOrder.orderQty;
                    }
                    this.domain.upperGridData.push(result.workOrder);
                    setTimeout(()=>{
                        let dataGrid = this.upperListdataGrid.getGridInstance();
                        let key = {
                            'gworkOrdersPk': result.workOrder.gworkOrdersPk,
                            'workOrder':     result.workOrder.workOrder
                        };
                        dataGrid.selectRows([key], false);
                        dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));
                    }, 300);
                    this.clearWorkOrder();
                    this.doFocus('workOrderMetarialAllocation');
                }
            });
        }
    }

    getLowerGridDataList(): void {
        if (!this.domain.currentUpperSelectedRecord || !this.domain.currentUpperSelectedRecord.workOrder) {
            return;
        }
        let params = {
            "workOrder":    this.domain.currentUpperSelectedRecord.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.materialAllocationService.getLowerGridDataList(params).subscribe(data => {
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                let result: ExtdGetMaterialAllocationListResponseDTO = data;
                this.domain.lowerGridData = result.materialAllocationList ? result.materialAllocationList : [];
                this.domain.currentUpperSelectedRecord.lowerGridData = lodash.cloneDeep(this.domain.lowerGridData);
                if (!isNullOrEmpty(result.materialAllocation)) {
                    let currentUpperRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
                    this.domain.upperGridData[currentUpperRecordIndex].lowerGridData.push(result.materialAllocation);
                }
                this.domain.canSubmit = false;
                this.updateQtys();
            }
        });
    }

    getLowerGridDataListByInvItemNumber(): void {
        if (!this.domain.currentUpperSelectedRecord || !this.domain.currentUpperSelectedRecord.workOrder) {
            this.showOkWarningMessage(this.getVariMessage("PLEASE_SELECT_A_WORK_ORDER_BEFORE_CONTINUING")).then(res => {
                if (res == MESSAGE_DIALOG_BOX.OK) {
                    this.doFocus("workOrderMetarialAllocation")
                }
            });
            return;
        }

        if (!this.submitData.invItemNumber) {
            return;
        }

        let workOrderAllocationParams : TcmInventoryWorkOrderDataDTO = {
            "workOrder": this.domain.currentUpperSelectedRecord.workOrder
        };

        this.materialAllocationService.checkWorkOrderAllocationStatus(workOrderAllocationParams).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.getPnListByInventoryNumber(this.submitData.invItemNumber).then(data =>{
                    if (this.submitData.invItemNumber != null && this.submitData.invItemNumber != '' && this.submitData.partNumber) {
                        let params: ValidateInventoryForSingleUseItemNumberRequestDTO = {
                            "inventoryItemNumber": this.submitData.invItemNumber,
                            "businessUnit":        this.userData.businessUnit,
                            "partNumber":          this.submitData.partNumber
                        };
                        this.materialAllocationService.validateMatAllocForSingleUseItemNumber(params).subscribe(data => {
                            if (data.message) {
                                this.showOkWarningMessage(data.message);
                            } else if (data.duplicateInventoryForSingleUseItemNumberList.length > 0) {
                                this.duplicateInventoryModalGridData = data.duplicateInventoryForSingleUseItemNumberList;
                                let warningMessage = this.getVariMessage("DUPLICATE_SINGLE_USE_INVENTORY_ITEM_NUMBER_FOUND_IN_MATERIAL_ALLOCATION");
                                this.duplicateInventoryModalWarningMessage = warningMessage.replace('%1%', this.submitData.invItemNumber);
                                showModal("duplicateInventoryWarningModalForMatAlloc")
                            } else {
                                let params: AddMaterialAllocationToGridRequestDTO = {
                                    "workOrder":           this.domain.currentUpperSelectedRecord.workOrder,
                                    "inventoryItemNumber": this.submitData.invItemNumber,
                                    "businessUnit":        this.userData.businessUnit,
                                    "partNumber":          this.submitData.partNumber
                                };
                                this.materialAllocationService.getLowerGridDataListByInvItemNumber(params).subscribe(result => {
                                    if (result.message || objectIsEmpty(result.materialAllocation) ) {
                                        let msg = result.message;
                                        if (msg === 'MATERIAL_PROJECT_VALIDATION_FAILED') {
                                            let warningMessage = this.getVariMessage("MATERIAL_PROJECT_VALIDATION_FAILED");
                                            warningMessage = warningMessage.replace('%1%', this.domain.currentUpperSelectedRecord.project);
                                            this.showOkWarningMessage(warningMessage);
                                        } else if (msg == 'PLEASE_ENTER_OUT_STATUS_INVENTORY') {
                                            let warningMessage = this.getVariMessage("PLEASE_ENTER_OUT_STATUS_INVENTORY");
                                            warningMessage = warningMessage.replace('%1%', this.submitData.invItemNumber);
                                            this.showOkWarningMessage(warningMessage).then(() => {
                                                this.doFocus('invItemNumberMaterialAllocation');
                                            });
                                        } else {
                                            let warningMessage = this.getVariMessage(msg) ? this.getVariMessage(msg) : msg;
                                            this.showOkWarningMessage(warningMessage).then( () => {
                                                this.doFocus('invItemNumberMaterialAllocation');
                                                if (msg == "THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT") {
                                                    this.submitData.invItemNumber = "";
                                                }
                                            });
                                        }
                                    } else {
                                        this.lowerGridDataByInvItemNumber = result;
                                        this.addToLowerGrid(this.lowerGridDataByInvItemNumber);
                                    }
                                    this.clearInventoryItemNumber();
                                    this.doFocus('invItemNumberMaterialAllocation');
                                });
                            }
                        });
                    } else {
                        if (this.pnList.length == 0 ) {
                            this.showOkWarningMessage("ENTER_VALID_ACTIVE_INVENTORY_ITEM_NUMBER").then( () =>{
                                this.submitData.invItemNumber = "";
                            });
                        } else if (!this.submitData.partNumber) {
                            this.showOkWarningMessage("ENTER_VALID_PART_NUMBER").then(res =>{
                                setTimeout(() => {
                                    this.doFocus('partNumberFld');
                                }, 300);
                            });
                        }
                    }
                });
            }
        });
    }

    addToLowerGrid(result: ExtdAddMaterialAllocationToGridResponseDTO): void {
        this.materialAllocationService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                result.materialAllocation.snBomLower = result.snBomLower;
                if (!isNullOrEmpty(result.materialAllocation.shelfLifeExpirationDate) && new Date(data.currentDate) > new Date(result.materialAllocation.shelfLifeExpirationDate)) {
                    this.tempInventoryGridData = result.materialAllocation;
                    let warningMessage: string = this.getVariMessage("ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW");
                    if (this.userData.samlUser != true) {
                        this.materialExpirationWarningMessageComponent.loadComponent().then(component => {
                            component.openMaterialExpirationWarningMessages(warningMessage, [ result.materialAllocation ]);
                        });
                    } else {
                        this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, [ result.materialAllocation ]);
                    }
                } else if (!isNullOrEmpty(result.materialAllocation.shelfLifeWipExpirationDate) && new Date(data.currentDate) > new Date(result.materialAllocation.shelfLifeWipExpirationDate)) {
                    this.tempInventoryGridData = result.materialAllocation;
                    let warningMessage: string = this.getVariMessage("ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW");
                    if (this.userData.samlUser != true) {
                        this.materialExpirationWarningMessageComponent.loadComponent().then(component => {
                            component.openMaterialExpirationWarningMessages(warningMessage, [ result.materialAllocation ]);
                        });
                    } else {
                        this.materialExpirationWarningMessageComponent.loadComponent().then(component => {
                            component.openMaterialExpirationWarningMessages(warningMessage, [ result.materialAllocation ]);
                        });
                    }
                } else {
                    this.addMaterialAllocationToLowerGrid(result);
                    this.doFocus('invItemNumberMaterialAllocation');
                }
            }
        });
    }

    openMaterialExpirationWarningMessageForSAMLUser(warningMessage: string, materialAllocation: ExtdMaterialAllocationDTO[]): void {
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('inventoryOverrideTcmMatAllocItemNumbers'));
        let override: boolean = false;
        let overrideComments: string = null;
        let inventoruItemNumberFromOverride: string;
        if (storedOverrideInventoryNumber && storedOverrideInventoryNumber.length > 0) {
            for (let i = 0; i < storedOverrideInventoryNumber.length; i++) {
                if (storedOverrideInventoryNumber[i].inventoryItemNumber == this.tempInventoryGridData.inventoryItemNumber) {
                    override = true;
                    console.log("override:  " + override);
                    overrideComments = storedOverrideInventoryNumber[i].overrideComments;
                    inventoruItemNumberFromOverride = storedOverrideInventoryNumber[i].inventoryItemNumber;
                    this.resultsAttachSettings.attachmentGrp = storedOverrideInventoryNumber[i].attachmentGrp;
                    break;
                }
            }
        }

        if (window.localStorage.getItem('inventoryItemNumberTcmMatAlloc') != null && window.localStorage.getItem('overriddenFor') == this.userData.loginId
            && this.tempInventoryGridData && this.tempInventoryGridData.inventoryItemNumber == inventoruItemNumberFromOverride && overrideComments) {
            TipAttachmentBarComponent.saveAttachmentBars([ this.resultsAttachments ]).then(() => {
                let params = {
                    "modLinkFrom":           "TCM_MAT_ALLOC",
                    "overrideAttachmentGrp": this.resultsAttachSettings.attachmentGrp,
                    "whoApproved":           window.localStorage.getItem("whoApproved") ? window.localStorage.getItem("whoApproved") : this.userData.supervisor,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments,
                    "workOrder":             this.tempInventoryGridData.workOrder,
                    "inventoryItemNumber":   this.tempInventoryGridData.inventoryItemNumber
                };
                this.materialExpirSupOverrides.push(params);
                let item = {
                    "materialAllocation": this.tempInventoryGridData
                };
                this.addMaterialAllocationToLowerGrid(item);
                this.tempInventoryGridData = {};
                this.drawRedBorder = false;
                this.materialExpirSupOverrideFlag = false;
            });
        } else {
            this.clearLocalStorage();
            this.materialExpirationWarningMessageComponent.loadComponent().then(component => {
                component.openMaterialExpirationWarningMessages(warningMessage, materialAllocation);
            });
        }
    }

    addMaterialAllocationToLowerGrid(item: ExtdAddMaterialAllocationToGridResponseDTO): void {
        item.materialAllocation.snBomLower.llQuantity = item.materialAllocation.snBomLower.llQuantity == null ? 0 : item.materialAllocation.snBomLower.llQuantity;
        item.materialAllocation.totalWoQtyRequired = this.domain.currentUpperSelectedRecord.orderQty * item.materialAllocation.snBomLower.llQuantity;
        if (this.domain.currentUpperSelectedRecord.workingQty == null) {
            item.materialAllocation.totalQtyToAllocate = 0;
            item.materialAllocation.transactionQuantity = 0;
        } else {
            item.materialAllocation.totalQtyToAllocate = this.domain.currentUpperSelectedRecord.workingQty * item.materialAllocation.snBomLower.llQuantity;
            item.materialAllocation.transactionQuantity = this.domain.currentUpperSelectedRecord.workingQty * item.materialAllocation.snBomLower.llQuantity;
        }
        if (this.tcmSetup.defaultTotalQtyToAllocate === "Z") {
            this.domain.totalQtyToAllocate = 0;
        } else {
            this.domain.totalQtyToAllocate = lodash.cloneDeep(item.materialAllocation.totalQtyToAllocate);
        }
        item.materialAllocation.isNew = true;
        item.materialAllocation.key = this.domain.allocCount++;
        this.domain.lowerGridData.push(item.materialAllocation);
        this.domain.currentUpperSelectedRecord.lowerGridData.push(item.materialAllocation);
        this.domain.canSubmit = true;
    }

    deleteInventoryList(flag: string): void {
        if (flag === 'byItemNumber' && this.domain.currentLowerSelectedRecord.isNew === true) {
            this.updateLowerGrid();
        } else {
            let params: DeleteMaterialAllocationRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };

            if (flag === 'byWorkOrder') {
                params = {
                    ...params,
                    "workOrder": this.domain.currentUpperSelectedRecord.workOrder,
                };
            } else if (flag === 'byItemNumber') {
                params = {
                    ...params,
                    "imMaterialAllocationPk": this.domain.currentLowerSelectedRecord.imMaterialAllocationPk
                };
            }

            this.materialAllocationService.deleteInventoryList(params).subscribe(result => {
                if (result.message) {
                    this.showOkWarningMessage(result.message);
                } else {
                    if (flag === 'byItemNumber') {
                        this.updateLowerGrid();
                    } else if (flag === 'byWorkOrder') {
                        this.domain.lowerGridData = [];
                        this.domain.currentUpperSelectedRecord.lowerGridData = [];
                        this.updateUpperGrid();
                    }
                }
            });
        }
    }

    updateUpperGrid(): void {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        this.domain.upperGridData.splice(currentRecordIndex, 1);
        if (this.domain.upperGridData.length > 0) {
            if (currentRecordIndex == 0) {
                this.domain.currentUpperSelectedRecord = this.domain.upperGridData[currentRecordIndex];
            } else {
                currentRecordIndex--;
                this.domain.currentUpperSelectedRecord = this.domain.upperGridData[currentRecordIndex];
            }
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        } else {
            this.domain.currentUpperSelectedRecord = {};
        }
    }

    updateLowerGrid(): void {
        let currentRecordIndex: number = this.domain.lowerGridData.indexOf(this.domain.currentLowerSelectedRecord);
        this.domain.lowerGridData.splice(currentRecordIndex, 1);
        this.domain.currentUpperSelectedRecord.lowerGridData.splice(currentRecordIndex, 1);
        if (this.domain.lowerGridData.length > 0) {
            if (currentRecordIndex == 0) {
                this.domain.currentLowerSelectedRecord = this.domain.lowerGridData[currentRecordIndex];
            } else {
                currentRecordIndex--;
                this.domain.currentLowerSelectedRecord = this.domain.lowerGridData[currentRecordIndex];
            }
            this.setLowerRecord(this.domain.lowerGridData[currentRecordIndex]);
        } else {
            this.domain.currentLowerSelectedRecord = {};
            this.domain.currentLowerSelectedRecord.snBomLower = {};
        }
    }

    closeOverConsumptionAuthorizationModal(): void {
        hideModal("#overConsumptionAuthorization");
        this.saveData(true);
    }

    saveData(continueClicked: boolean = false): void {
        if (this.checkAllocationStatus()) {
            let list: ExtdMaterialAllocationDTO[] = [];
            let workOrders: string[] = [];

            this.domain.upperGridData.forEach(element => {
                list.push(element.lowerGridData);
                workOrders.push(element.workOrder);
            });

            let serialNumbers: string[] = this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder];

            let issuedQuantity  = (serialNumbers && serialNumbers.length > 0) ? this.domain.totalQtyToAllocate / serialNumbers.length : this.domain.totalQtyToAllocate;

            list = list.flat();
            this.allocationStatusList.forEach(element => {
                if (element.allocStatus === this.submitData.allocationStatus) {
                    this.currentTransactionType = element.transactionType;
                }
            });
            let newAllocList: ExtImMaterialAllocation[] = [];
            list.forEach(element => {
                if (element.isNew === true) {
                    element.allocationStatus = this.submitData.allocationStatus;
                    element.businessUnit = this.userData.businessUnit;
                    if (this.currentTransactionType == "N") {
                        element.issuedQuantity = -1 * issuedQuantity;
                    } else {
                        element.issuedQuantity = issuedQuantity;
                    }
                    newAllocList.push(element);
                }
            });

            for (let item of newAllocList) {
                if (item.totalQtyToAllocate <= 0) {
                    this.showOkWarningMessage("TOTAL_QTY_TO_ALLOCATE_CANNOT_BE_ZERO");
                    return;
                }
            }


            let params: SaveMaterialAllocationRequestDTO = {
                "materialAllocationList":    newAllocList,
                "partNumber":                this.domain.currentUpperSelectedRecord.partNumber,
                "serialNumbers":             serialNumbers || [],
                "businessUnit":              this.userData.businessUnit,
                "materialExpirSupOverrides": this.materialExpirSupOverrides,
                "continueClicked":           continueClicked,
                "workingQty":                this.workingQty,
                "reasonCode":                this.selectedReasonCode
            };

            this.materialAllocationService.saveData(params).subscribe(result => {
                if (result.message) {
                    let message = result.message;
                    if (message == "SHOW_OVER_CONSUMPTION_AUTHORIZATION") {
                        this.openOverConsumptionAuthorizationModal();
                    } else if (message == "MATERIAL_HAS_NO_INVENTORY_AVAILABLE_OR_NOT_ALLOCATED_TO_A_PROJECT_ASSOCIATED_TO_WO") {
                        let warningMessage = this.getVariMessage("MATERIAL_HAS_NO_INVENTORY_AVAILABLE_OR_NOT_ALLOCATED_TO_A_PROJECT_ASSOCIATED_TO_WO");
                        this.showOkWarningMessage(warningMessage);
                    } else if (message.includes("The Required Quantity for this item is")) {
                        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.YESNO).then(res =>{
                            if (res == MESSAGE_DIALOG_BOX.YES) {
                                this.saveData(true);
                            }
                        })
                    } else {
                        this.showOkWarningMessage(result.message);
                    }
                } else {
                    this.updateDmWhereUsedList();
                    this.init();
                    this.doFocus('workOrderMetarialAllocation');
                    this.domain.canSubmit = false;
                    if (this.userData.samlUser) {
                        this.clearInventoryNumberLocalStorage();
                    }
                    if (this.tcmSetup.autoGenLabel == 'T') {
                        let params: any = {
                            "parentWorkOrderList": workOrders,
                            "screenName":          "materialAllocation",
                            "rStatus":             "A",
                        };
                        this.tipDownloadFileComponent
                            .downloadFileFromServer({method: "PUT", name: 'label/printViewAllocationsLabel', fields: params});
                    }
                }
            });
        } else {
            this.showOkWarningMessage('SELECT_ALLOCATION_STATUS');
        }
    }

    checkAllocationStatus(): boolean {
        return !objectIsEmpty(this.submitData.allocationStatus);
    }

    prevRecord(): void {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    nextRecord(): void {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1 && currentRecordIndex < this.domain.upperGridData.length - 1) {
            currentRecordIndex++;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    firstRecord(): void {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1) {
            currentRecordIndex = 0;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    lastRecord(): void {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1) {
            currentRecordIndex = this.domain.upperGridData.length - 1;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    setUpperRecord(record: ExtdMaterialAllocationWorkOrderDTO): void {
        this.domain.currentUpperSelectedRecord = record;
        this.workingQty = this.domain.currentUpperSelectedRecord.workingQty;
        this.domain.canSubmit = false;
        let dataGrid = this.upperListdataGrid.getGridInstance();
        let key = {
            'gworkOrdersPk': record.gworkOrdersPk,
            'workOrder':     record.workOrder
        };
        dataGrid.selectRows([key], false);
    }

    setLowerRecord(record: MaterialAllocationDTO): void {
        this.domain.currentLowerSelectedRecord = record;
        this.domain.currentLowerSelectedRecord.snBomLower = {};
        let dataGrid = this.lowerListdataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentLowerSelectedRecord], false);
    }

    allowNext(): boolean {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        return !this.domain.metarialAllocationEdited && this.domain.upperGridData.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.upperGridData.length - 1;
    }

    allowPrev(): boolean {
        let currentRecordIndex: number = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        return !this.domain.metarialAllocationEdited && this.domain.upperGridData.length && currentRecordIndex != -1 && currentRecordIndex > 0;
    }

    openDeleteConfirmModal(flag: string): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO).then(res =>{
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteInventoryList(flag);
            }
        })
    }


    readFromBarcode(barCodeString) {
        let inventoryItemNumberInput = document.getElementById('invItemNumberMaterialAllocation');
        if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
            let codeEntries = barCodeString.split(';');
            (inventoryItemNumberInput as HTMLInputElement).value = null;
            let isCarriageReturn = barCodeString.slice(-1) === '\n';
            for (let i = 0; i < codeEntries.length; i++) {
                if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                    codeEntries[i] = codeEntries[i].trim();
                    (inventoryItemNumberInput as HTMLInputElement).value = codeEntries[i].substring(4);
                    if (isCarriageReturn) {
                        this.doFocus('invItemNumberMaterialAllocation');
                    }
                }
            }
        }
    }

    cancelClickedFromWarnModal(): void {
        this.tempInventoryGridData = {};
        this.materialExpirSupOverrideFlag = false;
        this.doFocus('invItemNumberMaterialAllocation');
    }

    openMaterialExpirSupervisorOverrideModal(): void {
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
            window.localStorage.setItem('modLinkFrom', 'TCM_MAT_ALLOC');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', 'false');
            window.localStorage.setItem('moduleName', 'TCM_MAT_ALLOC_OVERRIDE');
            if (this.tempInventoryGridData) {
                window.localStorage.setItem('inventoryItemNumberTcmMatAlloc', this.tempInventoryGridData.inventoryItemNumber);
            }
            window.open("../saml/login", '_blank');
            showModal("#newuserDetectMessage");
        }
    }

    openOverConsumptionAuthorizationModal(): void {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.resultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = true;
        showModal("#overConsumptionAuthorization");
    }

    validateSupervisor(): void {
        if (this.supervisorLoginId && this.supervisorPassword) {
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":  this.supervisorLoginId,
                "password": this.supervisorPassword
            };
            this.materialAllocationService.supervisorAuthenticate(params).subscribe(data => {
                if (data.message == "INVALID_LOGIN_PASS") {
                    this.authenticateWarningMessage = this.getVariMessage("INVALID_LOGINID_PASSWORD");
                    this.errorMessageShow = true;
                } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.authenticateWarningMessage = this.getVariMessage("CONTACT_SYSTEM_ADMIN");
                    this.errorMessageShow = true;
                } else if (data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                    this.authenticateWarningMessage = this.getVariMessage("INVALID_LOGIN_FOR_OVERRIDE");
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
            this.authenticateWarningMessage = this.getVariMessage("INVALID_LOGIN_PASS");
            this.errorMessageShow = true;
            this.doFocus('loginIdInput');
        }
    }

    performOverride(): void {
        TipAttachmentBarComponent.saveAttachmentBars([ this.resultsAttachments ]).then(() => {
            if (this.overrideComments && this.materialExpirSupOverrideFlag === true) {
                let params = {
                    "modLinkFrom":           "TCM_MAT_ALLOC",
                    "overrideAttachmentGrp": this.resultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.supervisorLoginId,
                    "overriddenFor":         this.userData.loginId,
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments,
                    "workOrder":             this.tempInventoryGridData.workOrder,
                    "inventoryItemNumber":   this.tempInventoryGridData.inventoryItemNumber
                };
                this.materialExpirSupOverrides.push(params);
                let item = {
                    "materialAllocation": this.tempInventoryGridData
                };
                this.addMaterialAllocationToLowerGrid(item);
                this.tempInventoryGridData = {};
                this.drawRedBorder = false;
                this.materialExpirSupOverrideFlag = false;
                hideModal("#supervisorOverride");
            } else {
                this.drawRedBorder = true;
                this.showOkWarningMessage('SUPPERVISOR_COMMENT_WARNING');
            }
        });
    }

    cancelOverride(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.resultsAttachments ]);
    }

    loadPn(): void {
        if (this.submitData.invItemNumber) {
            this.getPnListByInventoryNumber(this.submitData.invItemNumber);
        }
    }

    getPnListByInventoryNumber(inventoryNumber: string) {
        let params: TcmInventoryBaseReqDTO = {
            "inventory":    inventoryNumber,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.materialAllocationService.getPnListByInventoryNumber(params)).then(data =>{
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                this.pnList = data.pnList || [];
                if (this.pnList.length == 1) {
                    this.submitData.partNumber = this.pnList[0];
                    this.getPartNumberDetails(this.submitData.partNumber);
                } else if (this.pnList.length == 0) {
                    this.submitData.partNumber = "";
                }
                this.pnList.sort();
            }
        });
    }

    validateWorkingQty(): void {
        if (this.domain.currentUpperSelectedRecord && this.workingQty > this.domain.currentUpperSelectedRecord.orderQty) {
            this.showOkWarningMessage("WORKING_QTY_CANNOT_BE_GREATER_THAN_WO_QTY").then( () => {
                this.doFocus('workingQty');
            })
        } else if (this.workingQty === 0) {
            this.showOkWarningMessage("WORKING_QTY_CANNOT_BE_ZERO").then( () => {
                this.doFocus('workingQty');
            })
        } else if (this.domain.currentUpperSelectedRecord) {
            let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
            this.domain.upperGridData[currentRecordIndex].workingQty = this.workingQty;
            this.domain.currentUpperSelectedRecord.workingQty = this.workingQty;
            this.setTotalQtyToAllocate(this.domain.currentUpperSelectedRecord, this.domain.currentLowerSelectedRecord);
        }
    }

    updateQtys(): void {
        this.domain.currentUpperSelectedRecord.totalWoQtyRequired = 0;
        for (let item of this.domain.lowerGridData) {
            item.snBomLower = item.snBomLower ? item.snBomLower : {};
            item.snBomLower.llQuantity = item.llQuantity == null ? 0 : item.llQuantity;
            item.totalWoQtyRequired = this.domain.currentUpperSelectedRecord.orderQty * item.snBomLower.llQuantity;
        }
        for (let item of this.domain.lowerGridData) {
            if (this.domain.currentUpperSelectedRecord.workingQty) {
                item.totalQtyToAllocate = this.domain.currentUpperSelectedRecord.workingQty * item.snBomLower.llQuantity;
            } else {
                item.totalQtyToAllocate = 0;
            }
        }
    }

    assignSerials(): void {
        if (this.domain.currentUpperSelectedRecord && this.domain.currentUpperSelectedRecord.workOrder && this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] === undefined) {
            let params = {
                "workOrder":    this.domain.currentUpperSelectedRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.materialAllocationService.getGSerialAssignRecords(params).subscribe(data => {
                if (data.message) {
                    this.showOkWarningMessage(data.message);
                } else {
                    let unassigned: GSerialAssign[] = data.gSerialAssignList.filter(item => item.partNumber == this.domain.currentUpperSelectedRecord.partNumber);
                    if (unassigned.length > 0) {
                        this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] = [];
                        this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] = unassigned.map(item => item.serialnum);
                        let scrapped : Map<string, boolean> = new Map();
                        for (let item of unassigned) {
                            scrapped[item.serialnum] = item.isScrapped;
                        }
                        this.domain.scrappedMap[this.domain.currentUpperSelectedRecord.workOrder] = scrapped;
                        this.actuallyDoAssignSerial();
                    } else {
                        this.showOkWarningMessage("WO_IS_NOT_SERIALIZED");
                    }
                }
            });
        } else if (this.domain.currentUpperSelectedRecord && this.domain.currentUpperSelectedRecord.workOrder) {
            this.actuallyDoAssignSerial();
        }
    }

    actuallyDoAssignSerial(): void {
        this.assigned = this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] ? this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] : [];
        this.unassigned = this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] ? this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] : [];
        this.scrapped = this.domain.scrappedMap[this.domain.currentUpperSelectedRecord.workOrder] ? this.domain.scrappedMap[this.domain.currentUpperSelectedRecord.workOrder] : [];
        if (this.unassigned.length == 1 && this.assigned.length == 0) {   //Auto assign if there is only 1 serial #36941
            this.assigned.push(this.unassigned[0]);
            this.unassigned = [];
            this.twoPaneDone();
        } else {
            let scrapStatusBySerial = [];
            for (let key in this.scrapped) {
                if (this.scrapped[key]) {
                    scrapStatusBySerial.push(key);
                }
            }
            let params: TipTwoPaneFormParamType = {
                "title":               this.getVariMessage("ALLOCATED_SN_FROM_WO"),
                "itemOneTitle":        this.getVariMessage("PART_NUMBER"),
                "itemOne":             this.domain.currentUpperSelectedRecord.partNumber,
                "itemTwoTitle":        this.getVariMessage("WORK_ORDER"),
                "itemTwo":             this.domain.currentUpperSelectedRecord.workOrder,
                "leftTitle":           this.getVariMessage("UNASSIGNED"),
                "leftItems":           this.unassigned,
                "rightTitle":          this.getVariMessage("ASSIGNED"),
                "rightItems":          this.assigned,
                "minLeft":             0,
                "minRight":            this.domain.currentUpperSelectedRecord.orderQty,
                "scrapStatusBySerial": scrapStatusBySerial
            };
            this.twoPaneFormComponent.openTwoPaneForm(params);

        }
    }

    twoPaneDone(): void {
        $log.info("twoPaneDone");
        this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] = this.assigned;
        this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] = this.unassigned;
        this.workingQty = this.assigned.length;
        this.domain.currentUpperSelectedRecord.workingQty = this.workingQty;
        this.setTotalQtyToAllocate(this.domain.currentUpperSelectedRecord, this.domain.currentLowerSelectedRecord);
    }

    getDuplicateInventoryWarningGridConfig(): TipGridConfig<DuplicateInventoryForSingleUseItemNumberResultDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.duplicateInventoryForMatAllocGridContainer)  //Load default config from Grid Component
        gridConfig.columns = this.materialAllocationService.getDuplicateInventoryWarningGridConfigColumns(this.vari[0]);

        gridConfig.height = 300;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };

        gridConfig.stateStoring = this.dupliInvMatGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.dupliInvMatGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    duplicateInventoryModalClickOk(): void {
        this.doFocus('invItemNumberMaterialAllocation');
        hideModal("#duplicateInventoryWarningModalForMatAlloc");
    }

    clearInventoryNumberLocalStorage(): void {
        window.localStorage.removeItem('inventoryOverrideTcmMatAllocItemNumbers');
        window.localStorage.removeItem('whoApproved');
    }

    clearLocalStorage(): void {
        window.localStorage.removeItem('inventoryItemNumberTcmMatAlloc');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('whoApproved');
    }

    getPartNumberDetails(partNumber: string): void {
        if (partNumber) {
            let params: ItemMasterRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   partNumber
            };
            this.materialAllocationService.getItemMaster( params )
                .subscribe( result => {
                    this.lowerItemMaster = result.itemMaster;
                });
        }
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

    allocationStatusChanged() {
        this.allocationStatusList.forEach(element => {
            if (element.allocStatus === this.submitData.allocationStatus) {
                this.suppressHostDeAllocation = element.suppressHostDeAllocation;
                this.reasonCodeList = lodash.cloneDeep(element.reasonCodeList);
            }
        });
    }

    checkAllocationPrompt() {
        if (this.suppressHostDeAllocation == 'F') {
            this.saveData();
        } else {
            this.selectedReasonCode = "";
            showModal("#selectReasonCode");
        }
    }

    selectReasonCodeOKClick() {
        if (!this.selectedReasonCode || (this.selectedReasonCode && this.selectedReasonCode.trim().length == 0)) {
            this.showOkWarningMessage("SELECT_REASON_CODE");
        } else {
            hideModal("#selectReasonCode");
            this.saveData();
        }
    }

    selectReasonCodeCancelClick() {
        this.selectedReasonCode = "";
        hideModal("#selectReasonCode");
    }

    saveResultAttachments(attachmentGrp: number): void {
        this.resultsAttachSettings.attachmentGrp = attachmentGrp;
    }

    updateDmWhereUsedList(): void {
        this.resultsAttachments.settings.prevAttachGrp = 0;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.resultsAttachments]);
    }

    shouldSelectFirstRowInLowerGrid(lastSelectedRow: ExtdMaterialAllocationDTO): boolean {
        return isObjectNullOrEmpty(lastSelectedRow) || isNullOrUndefined(lastSelectedRow.imMaterialAllocationPk) || 
        (!isObjectNullOrEmpty(this.domain.currentUpperSelectedRecord) &&
             lastSelectedRow.workOrder !== this.domain.currentUpperSelectedRecord.workOrder) || 
        (!isObjectNullOrEmpty(this.lowerGridDataByInvItemNumber) && 
            isObjectNullOrEmpty(this.lowerGridDataByInvItemNumber.materialAllocation));
    }
}
