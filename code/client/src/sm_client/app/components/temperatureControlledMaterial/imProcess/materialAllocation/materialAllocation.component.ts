// LINT_TAG 34EB9F33C9D46CD3A64E344EC6ED07DBB5D57A65BF7600AE34CF250964D8462A
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openInventoryItemNumberFindForm } from '../../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';
import { openMaterialExpirationWarningMessages } from './../../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.controller';
import { openTwoPaneForm } from '../../../common/twoPaneForm/twoPaneForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';
import { downloadFileFromServer } from "../../../common/downloadFile/downloadFile.controller";
import BaseComponentController from '../../../baseComponent.controller';
import { MaterialAllocationService } from './materialAllocation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExtdActiveWorkOrderResponseDTO, ExtdGetMaterialAllocationListResponseDTO, MaterialAllocationDomain } from './materialAllocation.domain';
import { AfterViewInit, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { MessageDialogBoxAngularService } from '../../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { ImSetup } from 'src/sm_client/app/common/dataservice/domain/imSetup.model';
import lodash from 'lodash';
import angular from 'angular';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TCMAllocationStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model';
import { TCMAllocationStatus } from 'src/sm_client/app/common/dataservice/domain/tcmAllocationStatus.model';
import { ActiveWorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/activeWorkOrderRequestDTO.model';
import { DuplicateInventoryForSingleUseItemNumberResultDTO } from 'src/sm_client/app/common/dataservice/dto/duplicateInventoryForSingleUseItemNumberResultDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AddMaterialAllocationToGridRequestDTO } from 'src/sm_client/app/common/dataservice/dto/addMaterialAllocationToGridRequestDTO.model';
import { ValidateInventoryForSingleUseItemNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateInventoryForSingleUseItemNumberRequestDTO.model';
import { AddMaterialAllocationToGridResponseDTO } from 'src/sm_client/app/common/dataservice/dto/addMaterialAllocationToGridResponseDTO.model';

export class MaterialAllocation extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    upperGridContainer: string;
    lowerGridContainer: string;
    upperGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    lowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForMatAllocGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    duplicateInventoryForMatAllocGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    allocationStatusList: TCMAllocationStatus[];

    duplicateInventoryModalWarningMessage: string;
    duplicateInventoryModalGridData: DuplicateInventoryForSingleUseItemNumberResultDTO[];
    workOrderMRUValues: any;
    tempInventoryGridData: any;
    materialExpirSupOverrides: any[];
    findFormQueryInventoryActiveStatus: string;
    submitData: any;
    workingQty: any;
    pnList: any[];
    expireWarining: string;
    lowerGridDataListByInvItemNumber: AddMaterialAllocationToGridResponseDTO;
    overrideComments: any;
    drawRedBorder: boolean;
    materialExpirSupOverrideFlag: boolean;
    errorMessageShow: boolean;
    supervisorLoginId: any;
    supervisorPassword: string;
    supervisorAuthenticateSuccess: boolean;
    authenticateWarningMessage: any;
    assigned: any;
    unassigned: any;
    scrapped: any;
    lowerItemMaster: any;
    resultsAttachSettings: any;
    messageDialogBoxService: MessageDialogBoxAngularService;
    tcmSetup: ImSetup;

    @ViewChild('dupliInvForMatAllocGrid') dupliInvForMatAllocdataGrid: GridComponent;
    dupliInvMatGridHelper: GridHelper;
    @ViewChild('upperListGrid') upperListdataGrid: GridComponent;
    upperGridHelper: GridHelper;
    @ViewChild('lowerListGrid') lowerListdataGrid: GridComponent;
    lowerGridHelper: GridHelper;
    @ViewChild("resultsAttachments") resultsAttachments: TipAttachmentBarComponent;
    @ViewChild("overrideCommentsContainer") overrideCommentsContainer: DxHtmlEditorComponent;

    constructor(private materialAllocationService: MaterialAllocationService, private domain: MaterialAllocationDomain, public tipSharedService: TipSharedService) {
        super('materialAllocation', tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        super.onInit();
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
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");

        $(document).ready(() => {
            $("#supervisorOverride").keyup((event) => {
                let currentlyFocusedId = document.activeElement.id;
                if (event.keyCode == 13) {
                    this.carriageReturnPressed(self, currentlyFocusedId);
                } else if (event.keyCode == 9) {
                    this.tabPressed(self, currentlyFocusedId);
                }
            });
        });

        this.setAccess();
        this.getTcmSetup();
        
        this.tempInventoryGridData = {};
        this.materialExpirSupOverrides = [];
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.dupliInvMatGridHelper = new GridHelper(this.dataService, this.duplicateInventoryForMatAllocGridContainer, this.duplicateInventoryForMatAllocGridGenericName, 
            this.dupliInvForMatAllocdataGrid.getGridInstance());
        this.upperGridHelper = new GridHelper(this.dataService, this.upperGridContainer, this.upperGridGenericName, this.upperListdataGrid.getGridInstance());
        this.lowerGridHelper = new GridHelper(this.dataService, this.lowerGridContainer, this.lowerGridGenericName, this.lowerListdataGrid.getGridInstance());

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
            "isNotLegacy":         true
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
        this.workingQty = null;
        this.domain.currentUpperSelectedRecord.lowerGridData = [];
        this.domain.currentLowerSelectedRecord = {};
        this.domain.upperGridData = [];
        this.domain.lowerGridData = [];
        this.domain.unassignedMap = {};
        this.domain.assignedMap = {};
        this.domain.scrappedMap = {};
        this.domain.canSubmit = false;
        this.pnList = [];
        this.submitData.partNumber = "";
        this.duplicateInventoryModalGridData = [];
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

    getListUpperGridConfig(): TipGridConfig<any> {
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
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    e.component.option(0); //! why?
                    this.domain.currentUpperSelectedRecord = e.component.getSelectedRowsData()[0]; //! check it from console
                    if (this.domain.currentUpperSelectedRecord) {
                        this.initWorkingQty();
                    }
                } else {
                    e.component.selectRows(this.domain.currentUpperSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentUpperSelectedRecord = e.component.getSelectedRowsData()[0];
            if (this.domain.currentUpperSelectedRecord) {
                this.initWorkingQty();
            }
            this.domain.currentLowerSelectedRecord = null;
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

    getListLowerGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerGridContainer);
        gridConfig.columns = this.materialAllocationService.getLowerGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (this.domain.lowerGridData.length > 0) {
                let lastSelectedRow = this.domain.currentLowerSelectedRecord;
                if ((lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentLowerSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.domain.currentLowerSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentLowerSelectedRecord = e.component.getSelectedRowsData()[0];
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
        this.expireWarining = this.vari[0].WARNING_MATERIAL_WILL_EXPIRE_IN_LESS_THAN_HOURS;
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
                if (result.allocationStatusList) {
                    result.allocationStatusList.forEach(element => {
                        this.allocationStatusList.push(element);
                        if (element.defaultForNewAllocation === 'T') {
                            this.submitData.allocationStatus = element.allocStatus;
                        }
                    });
                    this.allocationStatusList.sort((a, b) => (a.allocStatus > b.allocStatus) ? 1 : -1);
                }
            }
        });
    }

    //! TODO find Form
    openInventoryItemNumberFindForm() {
        this.findFormQueryInventoryActiveStatus = "A";
        openInventoryItemNumberFindForm(this);
    }
    selectInventoryItemNumberFind(data) {
        this.submitData.invItemNumber = data.inventoryItemNumber;
        this.getPnListByInventoryNumber(this.submitData.invItemNumber);
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(row) {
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
                this.dataService.addMRUEntry('workOrderMRU', this.submitData.workOrder.workOrder);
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
                if (data.message || this.objectIsEmpty(data.workOrder)) {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER;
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
                if (!this.isNullOrEmpty(result.materialAllocation)) {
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
            this.showOkWarningMessage(this.vari[0].PLEASE_SELECT_A_WORK_ORDER_BEFORE_CONTINUING).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.doFocus("workOrderMetarialAllocation")
                }
            });
            return;
        }

        if (!this.submitData.invItemNumber) {
            return;
        }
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
                        let warningMessage = this.vari[0].DUPLICATE_SINGLE_USE_INVENTORY_ITEM_NUMBER_FOUND_IN_MATERIAL_ALLOCATION;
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
                            if (result.message || this.objectIsEmpty(result.materialAllocation) ) {
                                let msg = result.message;
                                if (msg === 'MATERIAL_PROJECT_VALIDATION_FAILED') {
                                    let warningMessage = this.vari[0].MATERIAL_PROJECT_VALIDATION_FAILED;
                                    warningMessage = warningMessage.replace('%1%', this.domain.currentUpperSelectedRecord.project);
                                    this.showOkWarningMessage(warningMessage);
                                } else if (msg == 'PLEASE_ENTER_OUT_STATUS_INVENTORY') {
                                    let warningMessage = this.vari[0].PLEASE_ENTER_OUT_STATUS_INVENTORY;
                                    warningMessage = warningMessage.replace('%1%', this.submitData.invItemNumber);
                                    this.showOkWarningMessage(warningMessage).then(() => {
                                        this.doFocus('invItemNumberMaterialAllocation');
                                    });
                                } else {
                                    let warningMessage = this.vari[0][msg] ? this.vari[0][msg] : msg;
                                    this.showOkWarningMessage(warningMessage).then( () => {
                                        this.doFocus('invItemNumberMaterialAllocation');
                                        if (msg == "THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT") {
                                            this.submitData.invItemNumber = "";
                                        }
                                    });
                                }
                            } else {
                                this.lowerGridDataListByInvItemNumber = result;
                                this.addToLowerGrid(this.lowerGridDataListByInvItemNumber);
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

    addToLowerGrid(result: AddMaterialAllocationToGridResponseDTO) {
        this.materialAllocationService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                result.materialAllocation.snBomLower = result.snBomLower;
                if (!this.isNullOrEmpty(result.materialAllocation.shelfLifeExpirationDate) && new Date(data.currentDate) > new Date(result.materialAllocation.shelfLifeExpirationDate)) {
                    this.tempInventoryGridData = result.materialAllocation;
                    let warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_DAYS_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                    if (this.userData.samlUser != true) {
                        setTimeout(() => {
                            openMaterialExpirationWarningMessages(this, warningMessage, [ result.materialAllocation ]);
                        }, 0);
                    } else {
                        this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, [ result.materialAllocation ]);
                    }
                } else if (!this.isNullOrEmpty(result.materialAllocation.shelfLifeWipExpirationDate) && new Date(data.currentDate) > new Date(result.materialAllocation.shelfLifeWipExpirationDate)) {
                    this.tempInventoryGridData = result.materialAllocation;
                    let warningMessage = this.vari[0].ONE_OR_MORE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_WIP_EXPIRATION_DATE_HAVE_EXPIRED_AS_LISTED_BELOW;
                    if (this.userData.samlUser != true) {
                        setTimeout(() => {
                            openMaterialExpirationWarningMessages(this, warningMessage, [ result.materialAllocation ]);
                        }, 0);
                    } else {
                        this.openMaterialExpirationWarningMessageForSAMLUser(warningMessage, [ result.materialAllocation ]);
                    }
                } else {
                    this.addMaterialAllocationToLowerGrid(result);
                    this.doFocus('invItemNumberMaterialAllocation');
                }
            }
        });
    }

    openMaterialExpirationWarningMessageForSAMLUser(warningMessage, materialAllocation) {
        let storedOverrideInventoryNumber = JSON.parse(window.localStorage.getItem('inventoryOverrideTcmMatAllocItemNumbers'));
        let override = false;
        let overrideComments = null;
        let inventoruItemNumberFromOverride;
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
            saveAttachmentBars([ this.resultsAttachSettings ]).then(() => {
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
            setTimeout(() => {
                openMaterialExpirationWarningMessages(this, warningMessage, materialAllocation);
            }, 0);
        }
    }

    addMaterialAllocationToLowerGrid(item) {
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

    deleteInventoryList(flag) {
        if (flag === 'byItemNumber' && this.domain.currentLowerSelectedRecord.isNew === true) {
            this.updateLowerGrid();
        } else {
            let params = {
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

            this.materialAllocationService.deleteInventoryList(params).then(result => {
                if (result.message) {
                    this.showOkWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    updateUpperGrid() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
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
            this.domain.currentUpperSelectedRecord = null;
        }
    }

    updateLowerGrid() {
        let currentRecordIndex = this.domain.lowerGridData.indexOf(this.domain.currentLowerSelectedRecord);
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
            this.domain.currentLowerSelectedRecord = null;
        }
    }

    closeOverConsumptionAuthorizationModal() {
        angular.element('#overConsumptionAuthorization').modal('hide');
        this.saveData(true);
    }

    saveData(continueClicked) {
        if (this.checkAllocationStatus()) {
            let list = [];
            let workOrders = [];

            this.domain.upperGridData.forEach(element => {
                list.push(element.lowerGridData);
                workOrders.push(element.workOrder);
            });

            list = list.flat();
            let newAllocList = [];
            list.forEach(element => {
                if (element.isNew === true) {
                    element.allocationStatus = this.submitData.allocationStatus;
                    element.businessUnit = this.userData.businessUnit;
                    newAllocList.push(element);
                }
            });

            let fullTotalQtyToAllocate = 0;

            for (let item of newAllocList) {
                if (item.totalQtyToAllocate <= 0) {
                    this.messageDialogBoxService.show(this.getVariMessage('TOTAL_QTY_TO_ALLOCATE_CANNOT_BE_ZERO'), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                } else {
                    fullTotalQtyToAllocate += item.totalQtyToAllocate;
                }
            }

            let serialNumbers = this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder];

            let params = {
                "materialAllocationList":    newAllocList,
                "partNumber":                this.domain.currentUpperSelectedRecord.partNumber,
                "serialNumbers":             serialNumbers || [],
                "businessUnit":              this.userData.businessUnit,
                "materialExpirSupOverrides": this.materialExpirSupOverrides,
                "continueClicked":           continueClicked,
                "workingQty":                this.workingQty,
            };

            this.materialAllocationService.saveData(params).then(result => {
                if (result.message) {
                    let message = result.message;
                    if (message == "SHOW_OVER_CONSUMPTION_AUTHORIZATION") {
                        this.openOverConsumptionAuthorizationModal();
                    } else if (message == "MATERIAL_HAS_NO_INVENTORY_AVAILABLE_OR_NOT_ALLOCATED_TO_A_PROJECT_ASSOCIATED_TO_WO") {
                        let warningMessage = this.vari[0].MATERIAL_HAS_NO_INVENTORY_AVAILABLE_OR_NOT_ALLOCATED_TO_A_PROJECT_ASSOCIATED_TO_WO;
                        this.showOkWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (message.includes("The Required Quantity for this item is")) {
                        this.showOkWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveData(true);
                            }
                        });
                    } else {
                        this.showOkWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.init();
                    this.doFocus('workOrderMetarialAllocation');
                    this.domain.canSubmit = false;
                    if (this.userData.samlUser) {
                        this.clearInventoryNumberLocalStorage();
                    }
                    if (this.tcmSetup.autoGenLabel == 'T') {
                        let params = {
                            "parentWorkOrderList": workOrders,
                            "screenName":          "materialAllocation",
                            "rStatus":             "A",
                        };
                        return downloadFileFromServer('PUT', 'label/printViewAllocationsLabel', params);
                    }
                }
            });
        } else {
            let warningMessage = this.vari[0].SELECT_ALLOCATION_STATUS;
            this.showOkWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    checkAllocationStatus() {
        return !this.objectIsEmpty(this.submitData.allocationStatus);
    }

    prevRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    nextRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1 && currentRecordIndex < this.domain.upperGridData.length - 1) {
            currentRecordIndex++;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    firstRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1) {
            currentRecordIndex = 0;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    lastRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1) {
            currentRecordIndex = this.domain.upperGridData.length - 1;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    setUpperRecord(record) {
        this.domain.currentUpperSelectedRecord = record;
        this.workingQty = this.domain.currentUpperSelectedRecord.workingQty;
        this.domain.canSubmit = false;
        let dataGrid = getGridInstance(this.upperGridContainer);
        let key = {
            'gworkOrdersPk': record.gworkOrdersPk,
            'workOrder':     record.workOrder
        };
        dataGrid.selectRows(key, false);
        dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));
    }

    setLowerRecord(record) {
        this.domain.currentLowerSelectedRecord = record;
        let dataGrid = getGridInstance(this.lowerGridContainer);
        dataGrid.selectRows(this.domain.currentLowerSelectedRecord);
    }

    allowNext() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        return !this.domain.metarialAllocationEdited && this.domain.upperGridData.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.upperGridData.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        return !this.domain.metarialAllocationEdited && this.domain.upperGridData.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    openDeleteConfirmModal(flag) {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.showOkWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteInventoryList(flag);
            }
        });
    }

    // Print label
    // printMultipleLabel() {
    //     if (this.domain.currentSelectedRecordList && this.domain.currentSelectedRecordList.length) {
    //         this.recursivePrintLabel();
    //     }
    // }

    // recursivePrintLabel(currentSelectedRecordList, index = 0) {
    //     if (index == currentSelectedRecordList.length) return;
    //     this.printLabel(currentSelectedRecordList[index]).then(() => {
    //         this.recursivePrintLabel(currentSelectedRecordList, index + 1);
    //     });
    // }

    setFocus(id) {
        setTimeout(()=>{
            $('#' + id).focus();
        }, 300);
    }

    readFromBarcode(barCodeString) {
        let inventoryItemNumberInput = document.getElementById('invItemNumberMaterialAllocation');
        if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
            var codeEntries = barCodeString.split(';');
            inventoryItemNumberInput.value = null;
            var isCarriageReturn = barCodeString.slice(-1) === '\n';
            var i = 0;
            for (i = 0; i < codeEntries.length; i++) {
                if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                    codeEntries[i] = codeEntries[i].trim();
                    inventoryItemNumberInput.value = codeEntries[i].substring(4);
                    if (isCarriageReturn) {
                        this.setFocus('invItemNumberMaterialAllocation');
                    }
                }
            }
        }
    }

    cancelClickedFromWarnModal() {
        this.tempInventoryGridData = {};
        this.materialExpirSupOverrideFlag = false;
        this.doFocus('invItemNumberMaterialAllocation');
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
            angular.element("#supervisorOverride").modal("show");
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        } else if (this.userData.samlUser === true) {
            // SAML USER
            window.localStorage.setItem('modLinkFrom', 'TCM_MAT_ALLOC');
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', false);
            window.localStorage.setItem('moduleName', 'TCM_MAT_ALLOC_OVERRIDE');
            if (this.tempInventoryGridData) {
                window.localStorage.setItem('inventoryItemNumberTcmMatAlloc', this.tempInventoryGridData.inventoryItemNumber);
            }
            window.open("../saml/login", '_blank');
            $('#newuserDetectMessage').modal('show');
        }
    }
    isNullOrEmptyString(supervisorLoginId: any) {
        throw new Error('Method not implemented.');
    }

    openOverConsumptionAuthorizationModal() {
        this.errorMessageShow = false;
        this.supervisorLoginId = this.userData.supervisor;
        this.supervisorPassword = "";
        this.overrideComments = "";
        this.supervisorAuthenticateSuccess = false;
        this.resultsAttachSettings.attachmentGrp = 0;
        this.drawRedBorder = false;
        this.materialExpirSupOverrideFlag = true;
        angular.element("#overConsumptionAuthorization").modal("show");
    }

    validateSupervisor() {
        if (this.supervisorLoginId && this.supervisorPassword) {
            let params = {
                "loginId":  this.supervisorLoginId,
                "password": this.supervisorPassword
            };
            this.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message == "INVALID_LOGIN_PASS") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGINID_PASSWORD;
                    this.errorMessageShow = true;
                } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.authenticateWarningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    this.errorMessageShow = true;
                } else if (data.data.message == "USER_NOT_AUTH_TO_SKILL_LEVEL_OVERRIDE") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                    this.errorMessageShow = true;
                } else if (data.data.message) {
                    this.authenticateWarningMessage = data.data.message;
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
        saveAttachmentBars([ this.resultsAttachSettings ]).then(() => {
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
                angular.element("#supervisorOverride").modal("hide");
            } else {
                this.drawRedBorder = true;
                let warningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
                this.showOkWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelOverride () {
        cancelAttachmentBars([ this.resultsAttachSettings ]);
    }

    loadPn() {
        if (this.submitData.invItemNumber) {
            this.getPnListByInventoryNumber(this.submitData.invItemNumber);
        }
    }

    getPnListByInventoryNumber(inventoryNumber) {
        let params = {
            "inventory":    inventoryNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.materialAllocationService.getPnListByInventoryNumber(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    validateWorkingQty () {
        if (this.domain.currentUpperSelectedRecord && this.workingQty > this.domain.currentUpperSelectedRecord.orderQty) {
            this.messageDialogBoxService.show(this.vari[0].WORKING_QTY_CANNOT_BE_GREATER_THAN_WO_QTY, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#workingQty').focus();
            });
        } else if (this.workingQty === 0) {
            this.messageDialogBoxService.show(this.vari[0].WORKING_QTY_CANNOT_BE_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#workingQty').focus();
            });
        } else if (this.domain.currentUpperSelectedRecord) {
            let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
            this.domain.upperGridData[currentRecordIndex].workingQty = this.workingQty;
            this.domain.currentUpperSelectedRecord.workingQty = this.workingQty;
            this.setTotalQtyToAllocate(this.domain.currentUpperSelectedRecord, this.domain.currentLowerSelectedRecord);
        }
    }

    updateQtys () {
        this.domain.currentUpperSelectedRecord.totalWoQtyRequired = 0;
        for (let item of this.domain.lowerGridData) {
            item.snBomLower = item.snBomLower ? snBomLower : {};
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

    assignSerials() {
        if (this.domain.currentUpperSelectedRecord && this.domain.currentUpperSelectedRecord.workOrder && this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] === undefined) {
            let params = {
                "workOrder":    this.domain.currentUpperSelectedRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getGSerialAssignRecords(params).then(result => result.data).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //                this.assigned = data.gSerialAssignList;
                    let unassigned = data.gSerialAssignList.filter(item => item.partNumber == this.domain.currentUpperSelectedRecord.partNumber);
                    if (unassigned.length > 0) {
                        this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] = [];
                        this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] = unassigned.map(item => item.serialnum);
                        let scrapped = {};
                        for (let item of unassigned) {
                            scrapped[item.serialnum] = item.isScrapped;
                        }
                        this.domain.scrappedMap[this.domain.currentUpperSelectedRecord.workOrder] = scrapped;
                        this.actuallyDoAssignSerial();
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('WO_IS_NOT_SERIALIZED'), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        } else if (this.domain.currentUpperSelectedRecord && this.domain.currentUpperSelectedRecord.workOrder) {
            this.actuallyDoAssignSerial();
        }
    }

    actuallyDoAssignSerial () {
        this.assigned = this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] ? this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] : [];
        this.unassigned = this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] ? this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] : [];
        this.scrapped = this.domain.scrappedMap[this.domain.currentUpperSelectedRecord.workOrder] ? this.domain.scrappedMap[this.domain.currentUpperSelectedRecord.workOrder] : [];
        if (this.unassigned.length == 1 && this.assigned.length == 0) {   //Auto assign if there is only 1 serial #36941
            this.assigned.push(this.unassigned[0]);
            this.unassigned = [];
            this.twoPaneDone(true);
        } else {
            let lrparams = {
                "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.vari[0].PART_NUMBER,
                "itemOne":             this.domain.currentUpperSelectedRecord.partNumber,
                "itemTwoTitle":        this.vari[0].WORK_ORDER,
                "itemTwo":             this.domain.currentUpperSelectedRecord.workOrder,
                "leftTitle":           this.vari[0].UNASSIGNED,
                "leftItems":           this.unassigned,
                "rightTitle":          this.vari[0].ASSIGNED,
                "rightItems":          this.assigned,
                "minLeft":             0,
                "minRight":            this.domain.currentUpperSelectedRecord.orderQty,
                "scrapStatusBySerial": this.scrapped
            };
            openTwoPaneForm(this, lrparams);
            angular.element("#twoPaneForm").modal("show");
        }
    }

    twoPaneDone(autoAssign) {
        $log.info("twoPaneDone");
        this.domain.assignedMap[this.domain.currentUpperSelectedRecord.workOrder] = this.assigned;
        this.domain.unassignedMap[this.domain.currentUpperSelectedRecord.workOrder] = this.unassigned;
        this.workingQty = this.assigned.length;
        this.domain.currentUpperSelectedRecord.workingQty = this.workingQty;
        this.setTotalQtyToAllocate(this.domain.currentUpperSelectedRecord, this.domain.currentLowerSelectedRecord);
    }

    getDuplicateInventoryWarningGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();  //Load default config from Grid Component
        gridConfig.columns = this.materialAllocationService.getDuplicateInventoryWarningGridConfigColumns(this.vari[0]);

        gridConfig.height = 300;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.duplicateInventoryForMatAllocGridContainer,
            this.duplicateInventoryForMatAllocGridGenericName);

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.duplicateInventoryForMatAllocGridContainer,
                this.duplicateInventoryForMatAllocGridGenericName, this.gridConfigList, this.vari[0]);
        };

        return gridConfig;
    }

    duplicateInventoryModalClickOk() {
        this.doFocus('invItemNumberMaterialAllocation');
        angular.element("#duplicateInventoryWarningModalForMatAlloc").modal("hide");
    }

    clearInventoryNumberLocalStorage() {
        window.localStorage.removeItem('inventoryOverrideTcmMatAllocItemNumbers');
        window.localStorage.removeItem('whoApproved');
    }

    clearLocalStorage () {
        window.localStorage.removeItem('inventoryItemNumberTcmMatAlloc');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('whoApproved');
    }

    getPartNumberDetails(partNumber) {
        if (partNumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   partNumber
            };
            this.materialAllocationService.getItemMaster( params )
                .then( result => {
                    this.lowerItemMaster = result.itemMaster;
                });
        }
    }
}
export default MaterialAllocationController;
