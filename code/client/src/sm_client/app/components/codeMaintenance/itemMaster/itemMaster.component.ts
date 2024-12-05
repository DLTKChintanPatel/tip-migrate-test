'use strict';
import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';

import {UIRouter} from '@uirouter/angular';
import {ItemMasterDomain} from './itemMaster.domain';
import {GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from '../../common/enums-angular';
import {ItemMasterCommonController} from "./itemMasterCommon.controller";
import {ItemMasterService} from './itemMaster.service';
import {GetTcBomRecordsRequestDTO} from "../../../common/dataservice/dto/getTcBomRecordsRequestDTO.model";
import {
    CreateOrUpdateItemMasterHoldRequestDTO
} from "../../../common/dataservice/dto/createOrUpdateItemMasterHoldRequestDTO.model";
import {
    dateToFrmtDate,
    dateToFrmtDateDetailed,
    dateToFrmtDateDetailedWithoutAmPm,
    frmtDateToDate
} from "../../../utils/dateUtils";
import $log from "hlog";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {SaveItemMasterRequestDTO} from "../../../common/dataservice/dto/saveItemMasterRequestDTO.model";
import lodash from "lodash";
import {showModal} from "../../../utils/htmlComponentUtils";
import {UpdateTcBomRecordsRequestDTO} from "../../../common/dataservice/dto/updateTcBomRecordsRequestDTO.model";
import {GridComponent} from "../../tipBasicComponents/grid/grid.component";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {MemoRequestDTO} from "../../../common/dataservice/dto/memoRequestDTO.model";
import {TipGridConfig} from "../../tipBasicComponents/grid/grid.types";
import {isNullOrEmpty, isObjectNullOrEmpty} from "../../../utils/objectUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../utils/dxUtils/dxHtmlUtils";
import {GridHelper} from "../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../tipBasicComponents/grid/gridDataSource.util";
import {StateInfoService} from "../../../common/stateInfoService/stateInfoService.service";
import {
    GPlanningApprovalTypeListRequestDTO
} from "../../../common/dataservice/dto/gPlanningApprovalTypeListRequestDTO.model";
import {SnLowerLevelByPnDTO} from "../../../common/dataservice/dto/snLowerLevelByPnDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {TipInfoDrilldownComponent} from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {map} from "rxjs/operators";
import { AuditTrailCustomDataParams, TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { ImCustomData } from 'src/sm_client/app/common/dataservice/domain/imCustomData.model';
import { Subscription } from 'rxjs';


@Component({
    selector: 'item-master',
    templateUrl: './itemMaster.html'
})
export class ItemMaster extends ItemMasterCommonController implements OnInit, OnDestroy {
    itemMasterService: ItemMasterService;
    domain: ItemMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    updateTcBomGridContainer: string;
    updateTcBomGridGenericName: string;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<SnLowerLevelByPnDTO>
    updateTcBomGridConfig: TipGridConfig<SnLowerLevelByPnDTO>;
    isDataModified: boolean;
    disableItemControlFields: boolean;
    currentHoldRecord: any;
    itemHoldControlAttachSettings: TipAttachmentSettings;
    reasonForHoldCurrentRecord: string;

    dateModified: string;
    dateHeld: string;
    dateReleased: string;

    stateInfoService: StateInfoService;
    isSubscribed: boolean = false;

    @ViewChild('updTcBomModal', {static: false}) updTcBomModal: ElementRef;
    @ViewChild('itemMasterControlHoldModal', {static: false}) itemMasterControlHoldModal: ElementRef;
    @ViewChild(GridComponent) tcBomDataGrid: GridComponent;
    @ViewChild("itemHoldAttachment") itemHoldAttachment: TipAttachmentBarComponent;
    @ViewChild("itemHoldHtmlEditor") itemHoldHtmlEditorComponent: DxHtmlEditorComponent;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(e: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(e);
    }
    private navigationSubscription: Subscription | null = null;
    private isNavigating: boolean = false;
    
    constructor(itemMasterService: ItemMasterService, itemMasterDomain: ItemMasterDomain,
                public tipSharedService: TipSharedService) {
        super("ItemMaster", itemMasterDomain, tipSharedService);

        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.itemMasterService = itemMasterService;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.allAttachmentBarComponents = [];
        this.disableItemControlFields = true;
        this.isDataModified = false;
        this.currentHoldRecord = {};
        this.updateTcBomGridContainer = GRID_CONTAINERS_GENERIC_NAMES.UPDATE_TC_BOM_GRID_CONTAINER;
        this.updateTcBomGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.UPDATE_TC_BOM_GRID_GENERIC_NAME;

        if (this.stateInfoService.getCurrentState().includes('uiconfig')) {
            this.validateUnAuthorizedAccess("MDfrmItemMaster953", "NOT_AUTHORIZED");
        }
        // set default manufacturingPlanRequired
        if (!this.domain.headerData.manufacturingPlanRequired) {
            this.domain.headerData.manufacturingPlanRequired = 'F';
        }
        this.getPlanningApprovalTypes();
        this.getSnSetUp();

        this.subscribeToEventQueueService(this.domain, "OPEN_HOLD_MODAL", (data: any) => {
            this.openItemMasterRecordHoldModal(data.payload.gItemMasterHold, data.payload.isScreenReadOnly);
        });
        this.setupNavigationSubscription();
    }

    ngOnDestroy(): void {
        super.onDestroy();
        this.cleanupNavigationSubscription();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.setEditorConfig();
        this.setupGrid();
    }

    setupNavigationSubscription() {
        if (this.navigationSubscription) {
            return; // Subscription already exists
        }

        this.navigationSubscription = this.itemMasterService.navigate$.pipe().subscribe(navAction => { 
                console.log('Navigation started:', navAction);
                 this.setupNavigation(navAction);
                console.log('Navigation finished:', navAction);
        });
    }

    cleanupNavigationSubscription() {
        if (this.navigationSubscription) {
            this.navigationSubscription.unsubscribe();
            this.navigationSubscription = null;
          }
    }
    setupGrid(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.updateTcBomGridContainer, this.updateTcBomGridGenericName, this.tcBomDataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getUpdateTcBomLowerList.bind(this.domain),
            this.domain.getUpdateTcBomListGridDataResult.bind(this.domain),
            this.domain.getCurrentSelectedUpdateTcBomRecord.bind(this.domain),
            this.domain.getCurrentSelectedUpdateTcBomRecordIndex.bind(this.domain),
            this.domain.setUpdateTcBomListGridDataResult.bind(this.domain),
            this.domain.setCurrentSelectedUpdateTcBomRecord.bind(this.domain),
            this.domain.setCurrentSelectedUpdateTcBomRecordIndex.bind(this.domain),
        );
        this.updateTcBomGridConfig = this.getUpdateTcBomGridConfig();
    }

    getPlanningApprovalTypes(): void {
        // set option values for Planning Approval Type
        if (!this.domain.headerData.planningApprovalTypeList) {
            let params: GPlanningApprovalTypeListRequestDTO = {
                "active": true,
                "businessUnit": this.userData.businessUnit
            };
            this.itemMasterService.getPlanningApprovalTypes(params)
                .subscribe(data => {
                    if (data.message === null) {
                        if (data.approvalList.length > 0) {
                            let approvalTypes: string[] = data.approvalList.map(obj => obj.planningApprovalType);
                            this.domain.headerData.planningApprovalTypeList = approvalTypes.sort();
                        }
                    }
                });
        }
    }

    reactivateSelectedRecord(): void {
        let warningMessage: string = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PART_NUMBER);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord(): void {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(false);
                }
            });
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.gitemMasterPk > 0) {
            this.domain.currentSelectedRecord.dateModified = dateToFrmtDate(this.domain.currentSelectedRecord.dateModified);
            let params: SaveItemMasterRequestDTO = {
                "gItemMaster": this.domain.currentSelectedRecord,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "isCreating": false,
                "isUpdating": false,
                "isActivate": isReactivating ? isReactivating : false,
                "loadOptions": this.domain.loadOptions
            };
            params.gItemMaster.dateModified = dateToFrmtDate(params.gItemMaster.dateModified);
            this.itemMasterService.activateDeactivateItemMasterRecord(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.dispatchEvent('RELOAD_ITEM_MASTER_LIST');
                }
            });
        }
    }

    // Navigation
    prevRecord(): void {
        $log.info('prevRecord');
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord(): void {
        $log.info('nextRecord');
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord(): void {
        $log.info('firstRecord');
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord(): void {
        $log.info('lastRecord');
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev(): boolean {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext(): boolean {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

    checkSaveDataFlag(): boolean {
        return this.domain.saveDataDisable;
    }

    isSaveCancelDisabled() : boolean {
        return isObjectNullOrEmpty(this.domain.headerData) || this.checkSaveDataFlag();
    }

    createNewRecord(): void {
        this.domain.recordCreationInProcess = true;
        this.navToTab('app.itemmaster.itemmasterpartnumber', true);
    }

    showHoldButton() : boolean {
        return (!this.domain.recordCreationInProcess && !isObjectNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.partIsOnHold == 'F');
    }

    showReleaseButton() : boolean {
        return (!this.domain.recordCreationInProcess && !isObjectNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.partIsOnHold == 'T');
    }

    cancelEdit(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([this.itemHoldAttachment, ...this.domain.allAttachmentBarComponents]).then(() => {
            this.domain.modifiedItemMasterRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.domain.headerDisable = false;
            this.domain.isTraceByRecordChanged = false;
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    saveRecord(): void {
        if (this.domain.headerData.manufacturingPlanRequired == 'T' && !this.domain.headerData.planningApprovalType) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_A_PLANNING_APPROVAL_TYPE_TO_BE_USED_AS_THE_DEFAULT_FOR_THE_MANUFACTURING_PLAN;
            this.showWarningMessage(this.warningMessage).then(() => {
                this.setFocusOnPlanningApprovalType();
            });
        } else {
            this.domain.dispatchEvent('UPDATE_DOMAIN_OBJ');
            this.saveDataToDb();
        }
    }

    setFocusOnPlanningApprovalType(): void {
        this.cancelEdit();
        setTimeout(() => {
            $("#im-planning-approval-type").focus();
        }, 300);
    }

    saveDataToDb(): void {
        $log.info("saveDataToDb");
        if (!this.validatePnScreenFields(this.domain.modifiedItemMasterRecord) && !this.validateSnScreenFields(this.domain.modifiedItemMasterRecord) && this.intervalControlValidation()) {
            TipAttachmentBarComponent.saveAttachmentBars([this.itemHoldAttachment, ...this.domain.allAttachmentBarComponents]).then(() => {
                this.domain.modifiedItemMasterRecord.manufacturingPlanRequired = this.domain.headerData.manufacturingPlanRequired === 'T' ? 'T' : 'F';
                this.domain.modifiedItemMasterRecord.planningApprovalType = this.domain.headerData.planningApprovalType;
                this.domain.modifiedItemMasterRecord.traceByInventoryItemNumber = this.domain.modifiedItemMasterRecord.traceByInventoryItemNumber == 'T' ? 'T' : 'F';
                let gItemMaster = lodash.cloneDeep(this.domain.modifiedItemMasterRecord);
                gItemMaster.dateModified = dateToFrmtDate(gItemMaster.dateModified);
                if (!(gItemMaster.gitemMasterPk != 0 && gItemMaster.gitemMasterPk > 0)) {
                    gItemMaster.partNumber = gItemMaster.partNumber?.trim();
                }
                let params: SaveItemMasterRequestDTO = {
                    "gItemMaster": gItemMaster,
                    "isCreating": (!(gItemMaster.gitemMasterPk != 0 && gItemMaster.gitemMasterPk > 0)),
                    "isUpdating": gItemMaster.gitemMasterPk > 0,
                    "isActivate": false,
                };
                this.itemMasterService.createOrUpdateItemMaster(params).subscribe(data => {
                    $log.info("createOrUpdateItemMaster result: ", data);
                    if (data.message) {
                        if (data.message == "ITEM_MASTER_RECORD_NOT_FOUND") {
                            this.showWarningMessage(this.vari[0][data.message]);
                        } else if (data.message == "BUSINESS_UNIT_BLANK") {
                            this.showWarningMessage(this.vari[0][data.message]);
                        } else if (data.message.includes("SN_MATCH_PATTERN")) {
                            this.showWarningMessage(this.vari[0][data.message]).then(() => {
                                this.domain.dispatchEvent('ERROR_ON_SAVE', data.message);
                            });
                        } else if (data.message.includes("ENTER_START_SN")) {
                            this.showWarningMessage(this.vari[0][data.message]).then(() => {
                                this.domain.dispatchEvent('ERROR_ON_SAVE', data.message);
                            });
                        } else if (data.message.includes("ENTER_SN_FORMAT")) {
                            this.showWarningMessage(this.vari[0][data.message]).then(() => {
                                this.domain.dispatchEvent('ERROR_ON_SAVE', data.message);
                            });
                        } else if (data.message.includes("ENTER_VALID_WO_DASH_NUMBER")) {
                            this.showWarningMessage(this.vari[0][data.message]).then(() => {
                                this.domain.dispatchEvent('ERROR_ON_SAVE', data.message);
                                setTimeout(() =>this.doFocus("dashNumSuff"), 0);
                            });
                        } else if (data.message.includes("A_DUPLICATE_PART_NUMBER_RECORD_ALREADY_EXISTS")) {
                            let key = data.message.substr(0, 45);
                            let variable = data.message.substr(-1);
                            let message = this.vari[0][key];
                            if (variable == 'A') {
                                message = message.replace('%1%', 'Active');
                            } else if (variable == 'I') {
                                message = message.replace("%1%", "Inactive");
                            }
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.showWarningMessage(data.message)
                        }
                    } else {
                        data.gItemMaster.dateModified = data.gItemMaster.dateModified ? frmtDateToDate(data.gItemMaster.dateModified) : null;
                        if (params.isUpdating) {
                            let index = this.domain.originalGridData.findIndex(record => record.gitemMasterPk == this.domain.currentSelectedRecord.gitemMasterPk);
                            if (index != -1) {
                                this.domain.originalGridData.splice(index, 1, <GetItemMasterQueryResponseObject>data.gItemMaster);
                            }
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.gItemMaster as GetItemMasterQueryResponseObject;
                            if (this.traceByRecordChanged() && this.domain.snSetupObj && this.domain.snSetupObj.updateBomFromItemMaster == "T") {
                                this.domain.isTraceByRecordChanged = false;
                                this.showUpdTcBomModal();
                            } else {
                                this.domain.isTraceByRecordChanged = false;
                            }
                        } else {
                            this.domain.originalGridData.push(<GetItemMasterQueryResponseObject>data.gItemMaster);
                            this.domain.currentGridResults.push(<GetItemMasterQueryResponseObject>data.gItemMaster);
                            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        }
                        this.domain.dispatchEvent('SAVE_INTERVAL_CONTROL', data.gItemMaster.revision);
                        this.domain.dispatchEvent('SAVE_RELATED_SEGMENTS', data.gItemMaster.revision);
                        this.domain.dispatchEvent('SAVE_CUSTOM_ELEMENT_DATA', data.gItemMaster);
                        this.setRecord(data.gItemMaster);
                        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
                    }
                    this.domain.dispatchEvent('UPDATE_DOMAIN_OBJ');
                });
            });
        }
    }

    traceByRecordChanged(): boolean {
        return this.domain.isTraceByRecordChanged && (
            this.domain.modifiedItemMasterRecord.traceBySerialNumber != this.domain.currentSelectedRecord.traceBySerialNumber
            || this.domain.modifiedItemMasterRecord.traceByLotCode != this.domain.currentSelectedRecord.traceByLotCode
            || this.domain.modifiedItemMasterRecord.traceByDateCode != this.domain.currentSelectedRecord.traceByDateCode
            || this.domain.modifiedItemMasterRecord.traceByReceiverNumber != this.domain.currentSelectedRecord.traceByReceiverNumber
            || this.domain.modifiedItemMasterRecord.traceByHeatCode != this.domain.currentSelectedRecord.traceByHeatCode
            || this.domain.modifiedItemMasterRecord.traceByTraceCode != this.domain.currentSelectedRecord.traceByTraceCode
            || this.domain.modifiedItemMasterRecord.traceByUid != this.domain.currentSelectedRecord.traceByUid
            || this.domain.modifiedItemMasterRecord.traceByWorkOrder != this.domain.currentSelectedRecord.traceByWorkOrder
            || this.domain.modifiedItemMasterRecord.traceByShelfLife != this.domain.currentSelectedRecord.traceByShelfLife
            || this.domain.modifiedItemMasterRecord.traceByInventoryItemNumber != this.domain.currentSelectedRecord.traceByInventoryItemNumber
        );
    }

    showUpdTcBomModal(): void {
        this.domain.clearUpdateTcBomModalProperties();
        this.getAssociatedTcBomList();
    }

    getAssociatedTcBomList() {
        const params: GetTcBomRecordsRequestDTO = {
            "partNumber": this.domain.currentSelectedRecord.partNumber,
            "businessUnit": this.userData.businessUnit
        };

        return this.itemMasterService.getLowerLevelListByPartNumber(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data.snLowerLevelList && data.snLowerLevelList.length > 0) {
                    this.domain.updateTcBomLowerList = data.snLowerLevelList;
                } else {
                    this.domain.updateTcBomLowerList = [];
                }
                this.tcBomDataGrid.getGridInstance().refresh();
                if (this.domain.updateTcBomLowerList.length > 0) {
                    showModal("#updTcBomModal");
                }
            }
        });
    }

    updateSelectedTcBomRecords() {
        if (this.domain.currentSelectedUpdateTcBomRecordList.length > 0) {
            let upperLevelPkList = [];
            let lowerLevelPkList = [];

            for (let i = 0; i < this.domain.currentSelectedUpdateTcBomRecordList.length; ++i) {
                if (!upperLevelPkList.includes(this.domain.currentSelectedUpdateTcBomRecordList[i].snUpperLevelpk)) {
                    upperLevelPkList.push(this.domain.currentSelectedUpdateTcBomRecordList[i].snUpperLevelpk);
                }
                if (!lowerLevelPkList.includes(this.domain.currentSelectedUpdateTcBomRecordList[i].snLowerLevelpk)) {
                    lowerLevelPkList.push(this.domain.currentSelectedUpdateTcBomRecordList[i].snLowerLevelpk);
                }
            }

            let updateSeletedListRow = lodash.cloneDeep(this.domain.currentSelectedRecord);

            if (updateSeletedListRow.dateModified) {
                updateSeletedListRow.dateModified = dateToFrmtDateDetailedWithoutAmPm(updateSeletedListRow.dateModified);
            }

            const params: UpdateTcBomRecordsRequestDTO = {
                "itemMaster": updateSeletedListRow,
                "upperLevelPkList": upperLevelPkList,
                "lowerLevelPkList": lowerLevelPkList,
                "businessUnit": this.userData.businessUnit
            };

            return this.itemMasterService.updateTcBomRecordsForItemMasterTcReqChange(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    // success
                }
            });
        }
    }

    getUpdateTcBomGridConfig(): TipGridConfig<SnLowerLevelByPnDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.updateTcBomGridContainer);
        gridConfig.columns = this.itemMasterService.getUpdateTcBomListGridColumns(this.vari[0]);
        gridConfig.height = 400;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superContentReady(e);
            if (this.domain.updateTcBomLowerList && this.domain.updateTcBomLowerList.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedBomRecord.bind(this),
                })
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedBomRecord.bind(this),
                });
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.currentSelectedUpdateTcBomRecordList = e.selectedRowsData;
            if (this.domain.currentSelectedUpdateTcBomRecordList.length == 1) {
                this.domain.currentSelectedUpdateTcBomRecord = e.selectedRowsData[0];
                this.domain.currentSelectedUpdateTcBomRecordIndex = this.domain.updateTcBomListGridDataResult.indexOf(e.selectedRowsData[0]);
            } else {
                this.domain.currentSelectedUpdateTcBomRecord = {};
                this.domain.currentSelectedUpdateTcBomRecordIndex = -1;
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedUpdateTcBomRecord = e.data;
                this.domain.currentSelectedUpdateTcBomRecordIndex = this.domain.updateTcBomListGridDataResult.indexOf(e.data);
            }
        };

        return gridConfig;
    }

    allowFirstAndPrev(): boolean {
        return !(this.domain.currentSelectedUpdateTcBomRecordList.length < 2 &&
            this.domain.updateTcBomListGridDataResult.length > 0 &&
            this.domain.currentSelectedUpdateTcBomRecordIndex > 0);
    }

    allowLastAndNext(): boolean {
        return !(this.domain.currentSelectedUpdateTcBomRecordList.length < 2 &&
            this.domain.updateTcBomListGridDataResult.length > 0 &&
            this.domain.currentSelectedUpdateTcBomRecordIndex < this.domain.updateTcBomListGridDataResult.length - 1);
    }

    moveToFirstRecord(): void {
        this.domain.currentSelectedUpdateTcBomRecordIndex = 0;
        this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    }

    moveToPrevRecord(): void {
        this.domain.currentSelectedUpdateTcBomRecordIndex--;
        this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    }

    moveToNextRecord(): void {
        this.domain.currentSelectedUpdateTcBomRecordIndex++;
        this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    }

    moveTolastRecord(): void {
        this.domain.currentSelectedUpdateTcBomRecordIndex = this.domain.updateTcBomListGridDataResult.length - 1;
        this.changeSelectedBomRecord(this.domain.currentSelectedUpdateTcBomRecordIndex);
    }

    changeSelectedBomRecord(idx): void {
        this.domain.currentSelectedUpdateTcBomRecord = this.domain.updateTcBomListGridDataResult[idx];
        let dataGrid = this.tcBomDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedUpdateTcBomRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentSelectedUpdateTcBomRecordIndex, this.domain.currentSelectedUpdateTcBomRecord);
    }

    validatePnScreenFields(record): boolean {
        let error = false;
        if (!record || !record.partNumber) {
            this.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_CANNOT_BE_EMPTY"), this.enums.MESSAGE_DIALOG_BOX.OK);
            error = true;
        } else if (record.routeCodeSn && !(record.routeNumber > 0)) {
            this.messageDialogBoxService.show(this.getVariMessage("ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => this.doFocus("routeNumber"), 0);
            });
            error = true;
        } else if(record.temperatureControlledItem == "T" &&   this.checkValidatioinIfTempControlledItemTrue(record)) {
            error = true;
        } else if (!record.partFamily && record.serialNumberUniqueness == "F") {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_PART_FAMILY"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.dispatchEvent('ERROR_ON_SAVE', "ENTER_PART_FAMILY");
            });
            error = true;
        } else if (this.userData.businessUnitObj.activateSnSpecialChars == "T" && record.allowSnSpecialChars == "F" && record.autoGenSnWorkOrder != 'T') {
            let specialCharArray = this.userData.businessUnitObj.specialCharacters.split(',');
            for (let i = 0; i < specialCharArray.length && !error; i++) {
                if (this.checkSpecialCharsInSerialNumber("startingSerialNumber", specialCharArray[i], record)) {
                    error = true;
                    this.messageDialogBoxService.show(this.getVariMessage("SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_START_SN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.domain.dispatchEvent('ERROR_ON_SAVE', "SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_START_SN");
                    });
                } else if (this.checkSpecialCharsInSerialNumber("lastSerialNumberUsed", specialCharArray[i], record)) {
                    error = true;
                    this.messageDialogBoxService.show(this.getVariMessage("SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_LAST_SN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.domain.dispatchEvent('ERROR_ON_SAVE', "SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_LAST_SN");
                    });
                } else if (this.checkSpecialCharsInSerialNumber("endingSerialNumber", specialCharArray[i], record)) {
                    error = true;
                    this.messageDialogBoxService.show(this.getVariMessage("SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_END_SN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.domain.dispatchEvent('ERROR_ON_SAVE', "SN_CONTAINS_PROHIBITED_SPECIAL_CHARACTERS_END_SN");
                    });
                }
            }
            if (!error && record.autoGenSerialNumber && record.autoGenSerialNumber != "O" && !record.patternNumber) {
                error = true;
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_SERIAL_NUMBER_PATTERN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.domain.dispatchEvent('ERROR_ON_SAVE', "ENTER_SERIAL_NUMBER_PATTERN");
                });
            } else if (!error && record.autoGenSerialNumber && record.autoGenSerialNumber == "S" && !record.startingSerialNumber) {
                error = true;
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_STARTING_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.domain.dispatchEvent('ERROR_ON_SAVE', "ENTER_VALID_STARTING_SERIAL_NUMBER");
                });
            }
        } else if (record.autoGenSerialNumber && record.autoGenSerialNumber != "O" && !record.patternNumber && record.autoGenSnWorkOrder != 'T') {
            error = true;
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_SERIAL_NUMBER_PATTERN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.dispatchEvent('ERROR_ON_SAVE', "ENTER_SERIAL_NUMBER_PATTERN");
            });
        } else if (record.autoGenSerialNumber && record.autoGenSerialNumber != "O" && !record.startingSerialNumber &&
            record.serialNumberUniqueness != "F" && record.autoGenSnWorkOrder != 'T') {
            error = true;
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.dispatchEvent('ERROR_ON_SAVE', "ENTER_VALID_SERIAL_NUMBER");
            });
        }

        return error;
    }

    checkSpecialCharsInSerialNumber(serialNumberProperty, specialChar, record): boolean {
        return (record[serialNumberProperty] && record[serialNumberProperty].includes(specialChar));
    }

    //Hold Release code
    dataChanged(): void {
        this.isDataModified = true;
    }

    itemHoldAttachmentSaveEvent(attachmentGrp): void {
        this.currentHoldRecord.attachGrpReason = attachmentGrp;
        this.currentHoldRecord.isAttachmentRevised = "T";
        this.dataChanged();
    }

    memoTextChanged(): void {
        this.currentHoldRecord.memoText = this.reasonForHoldCurrentRecord;
        this.currentHoldRecord.isTextRevised = "T";
        this.dataChanged();
    }

    holdPart(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partIsOnHold == "F") {
            let itemMasterHold = {
                "gItemMasterHoldPk": 0,
                "holdsn": 0,
                "partNumber": this.domain.currentSelectedRecord.partNumber,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "revision": 1,
                "holdWoClose": "F",
                "holdSnAssign": "F",
                "holdCompleteConfig": "F",
                "holdDeviceApproval": "F",
                "holdConfigLower": "F",
                "holdInternalSn": "F",
                "holdScanStock": "F",
                "holdTestInspect": "F",
                "holdCompleteInspect": "F",
                "holdRiInspect": "F",
                "reasonForHoldMtsn": 0,
                "attachGrpReason": 0,
                "holdCompleteSfeOperation": "F",
                "holdBeginInspect": "F",
                "holdBeginRiInspect": "F",
                "holdBeginSfeOperation": "F",
                //nonDB fields
                "isTextRevised": "F",
                "isAttachmentRevised": "F",
                "memoText": ""
            };
            this.currentHoldRecord = {};
            this.currentHoldRecord = lodash.cloneDeep(itemMasterHold);
            this.disableItemControlFields = false;
            if (this.userData.consolidatedSecurityGroup.allowPartHoldRelease == "F") {
                this.disableItemControlFields = true;
            }
            this.domain.disableItemControlFields = this.disableItemControlFields;
            this.isDataModified = true;
            showModal(this.itemMasterControlHoldModal.nativeElement);
            this.loadMemoText(this.currentHoldRecord);
            this.formatDates(this.currentHoldRecord);
            this.itemHoldControlAttachSettings.attachmentGrp = this.currentHoldRecord.attachGrpReason;
            this.itemHoldControlAttachSettings.isViewOnly = false;
        }
    }

    drilldownRevisedBy(): void {
        this.showInfoDrilldownFrom(this.currentHoldRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownHeldBy(): void {
        this.showInfoDrilldownFrom(this.currentHoldRecord.whoHeld, this.vari[0].HELD_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownReleasedBy(): void {
        this.showInfoDrilldownFrom(this.currentHoldRecord.whoReleased, this.vari[0].RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData, caption, type): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.currentHoldRecord.businessUnit,
                "drilldownType": type
            };
            this.infoDrillDown.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            });
        }
    }

    openItemMasterRecordHoldModal(data, isScreenReadOnly) : void {
        if (data) {
            this.currentHoldRecord = {};
            showModal(this.itemMasterControlHoldModal.nativeElement);
            this.currentHoldRecord = lodash.cloneDeep(data);
            this.currentHoldRecord.isTextRevised = "F";
            this.currentHoldRecord.isAttachmentRevised = "F";
            this.itemHoldControlAttachSettings.attachmentGrp = this.currentHoldRecord.attachGrpReason;
            this.disableItemControlFields = true;
            this.itemHoldControlAttachSettings.isViewOnly = true;

            if (data.highestRecord == "T" && data.activeHold == "T" && !isScreenReadOnly) {
                this.disableItemControlFields = false;
                this.itemHoldControlAttachSettings.isViewOnly = false;
            }
            this.domain.disableItemControlFields = this.disableItemControlFields;
            this.isDataModified = false;

            this.loadMemoText(this.currentHoldRecord);
            this.formatDates(this.currentHoldRecord);
        }
    }

    holdOrReleasePartSaveData(): void {
        if (this.currentHoldRecord && this.currentHoldRecord.gItemMasterHoldPk > 0) {
            this.saveItemControlData(this.currentHoldRecord, "");
        } else if (this.currentHoldRecord && this.currentHoldRecord.gItemMasterHoldPk == 0) {
            this.saveItemControlData(this.currentHoldRecord, "HOLD");
        }
    }

    saveItemControlData(currentHoldRecord, operationType): void {
        if (this.isDataModified || operationType == "RELEASE") {
            let params: CreateOrUpdateItemMasterHoldRequestDTO = {
                "isCreating": (!(currentHoldRecord && currentHoldRecord.gItemMasterHoldPk != 0 && currentHoldRecord.gItemMasterHoldPk > 0)),
                "isUpdating": (currentHoldRecord && currentHoldRecord.gItemMasterHoldPk > 0),
                "gItemMasterHold": currentHoldRecord,
                "gItemMaster": this.domain.currentSelectedRecord,
                "operationType": operationType
            };
            params.gItemMaster.dateModified = dateToFrmtDate(params.gItemMaster.dateModified);
            this.tipSharedService.angularDataService.saveOrUpdateItemMasterHold(params).pipe(map(response => response.body)
            ).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.updateDmWhereUsedList();
                    //update itemmaster
                    if ((operationType == "HOLD" || operationType == "RELEASE") && data.gItemMaster) {
                        let gItemMaster : GetItemMasterQueryResponseObject = data.gItemMaster as unknown as GetItemMasterQueryResponseObject;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = gItemMaster;
                        this.domain.currentSelectedRecord = gItemMaster;
                        let index = this.domain.originalGridData.findIndex(record => record.gitemMasterPk == this.domain.currentSelectedRecord.gitemMasterPk);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, gItemMaster);
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = gItemMaster;
                    }
                    this.domain.dispatchEvent('LOAD_ITEM_MASTER_HOLD_DATA');
                }
            });
        }
    }

    formatDates(record): void {
        this.dateModified = dateToFrmtDateDetailed(record.dateModified);
        this.dateHeld = dateToFrmtDateDetailed(record.dateHeld);
        this.dateReleased = dateToFrmtDateDetailed(record.dateReleased);
    }

    loadMemoText(cuurentRecord): void {
        if (cuurentRecord) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType": "G",
                "rStatus": "A",
                "mtsn": cuurentRecord.reasonForHoldMtsn,
                "businessUnit": cuurentRecord.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.itemMasterService.getMemoText(memoRequestDto)
                    .subscribe(data => {
                        this.reasonForHoldCurrentRecord = data.memoHtml;
                    });
            } else {
                this.reasonForHoldCurrentRecord = "";
            }
        } else {
            this.reasonForHoldCurrentRecord = "";
        }
    }

    initAttachmentBars(): void {
        this.itemHoldControlAttachSettings = {
            "isViewOnly": false,
            "moduleType": "G",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };

        this.setupAttachBars(this.itemHoldControlAttachSettings);
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.memoTextChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.itemHoldHtmlEditorComponent, editorConfig);
    }

    validateSnScreenFields(record): boolean {
        let error = false;
        if (record.allowDupLlForAQty == "T" && (isNullOrEmpty(record.allowDupLlForQty) || record.allowDupLlForQty < 1)) {
            error = true;
            let message = this.getVariMessage("MAXIMUM_NUMBER_ALLOWED_PER_SERIAL_NUMBER_NEEDS_TO_BE_GREATER_THAN_ZERO");
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => this.doFocus("maxAllowedSn"), 0);
            });
        }
        if (record.autoGenSnWorkOrder == 'T' && isNullOrEmpty(record.woSnSuffPattern)) {
            error = true;
            let message = this.getVariMessage("ENTER_VALID_WO_DASH_NUMBER");
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => this.doFocus("dashNumSuff"), 0);
            });
        }
        return error;
    }

    intervalControlValidation(): boolean {
        this.domain.intervalControlDataFail = null;
        for (let item of this.domain.intervalControlListGridData) {
            if (isNullOrEmpty(item.interval)) {
                this.domain.intervalControlDataFail = {
                    "column": "interval",
                    "record": lodash.cloneDeep(item)
                };
                break;
            } else if ((item.lifeLimited == 'T') && isNullOrEmpty(item.lifeLimit)) {
                this.domain.intervalControlDataFail = {
                    "column": "lifeLimit",
                    "record": lodash.cloneDeep(item)
                };
                break;
            } else {

            }
        }
        if (this.domain.intervalControlDataFail) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_FILL_IN_ALL_REQUIRED_FIELDS"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    let dataGrid = this.domain.intervalControlDataGrid.getGridInstance();
                    let index = dataGrid.getRowIndexByKey(this.domain.intervalControlDataFail.record);
                    dataGrid.focus(dataGrid.getCellElement(index, this.domain.intervalControlDataFail.column));
                    dataGrid.editCell(index, this.domain.intervalControlDataFail.column);
                }, 100);
            });
            return false;
        } else {
            return true;
        }
    }

    updateDmWhereUsedList(): void {
        this.itemHoldAttachment.settings.prevAttachGrp = this.itemHoldAttachment.settings.attachmentGrp;
        this.itemHoldAttachment.settings.attachmentGrp = this.currentHoldRecord.attachGrpReason;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.itemHoldAttachment]);
    }

    checkValidatioinIfTempControlledItemTrue(record): boolean {
        let error = false;
        let roomLifeMinutes = parseInt(record.roomLifeMinutes);
        let handlingLifeMinutes = parseInt(record.handlingLifeMinutes);

        if((Number.isNaN(roomLifeMinutes) || roomLifeMinutes < 0 )) {
            error = true;
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_MECHANICAL_LIFE_MINUTES_GREATER_THAN_ZERO"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("roomLifeMinutes");
             });
        }  else if(Number.isNaN(handlingLifeMinutes) || handlingLifeMinutes < 0 ) {
            error = true;
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_HANDLING_LIFE_MINUTES_GREATER_THAN_ZERO"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("handlingLifeMinutes");
             });
        } else if( handlingLifeMinutes > roomLifeMinutes) {
            error = true;
            let warningMessage = this.getVariMessage("HANDLING_LIFE_VALUE_CANNOT_BE_GREATER_THAN_MECHANICAL_LIFE_VALUE");
            warningMessage = warningMessage.replace("%1%", handlingLifeMinutes.toString());
            warningMessage = warningMessage.replace("%2%", roomLifeMinutes.toString());
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("handlingLifeMinutes");
             });
        }
       return error;
    }

    showAuditTrails(): void {
        let customDataParams: AuditTrailCustomDataParams = {
            moduleFk: this.uiConfig.acItemMasterUiConfigPk,
            moduleRev: this.uiConfig.uiConfigRev,
            moduleSn: this.domain.currentSelectedRecord.gitemMasterPk,
            filterConditions: (elementData: ImCustomData, selectedAuditRecord: any) => {
                return true;
            }
        }
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail("IM", this.domain.currentSelectedRecord.partNumber,
                this.domain.currentSelectedRecord.businessUnit, customDataParams);
        });
    }

    isHidden(){
        if(this.tipSharedService.stateInfoService.getCurrentState() == 'app.itemmaster.itemmasterlist' || this.tipSharedService.stateInfoService.getCurrentState() == 'app.itemmaster.itemmasterquery'){
            return true;
        }else{
            return false;
        }
    }

    async goToFirstRecord(event: MouseEvent) {
        if (!this.isNavigating) {
          this.isNavigating = true;
          await this.itemMasterService.navigate({ action : 'first'}, event);
          this.isNavigating = false;
        }
    }
    
      async goToPreviousRecord(event: MouseEvent) {
        if (!this.isNavigating) {
            this.isNavigating = true;
            await this.itemMasterService.navigate({ action : 'previous'}, event);
            this.isNavigating = false;
        }
      }
    
     async goToNextRecord(event: MouseEvent) {
        if (!this.isNavigating) {
            this.isNavigating = true;
            await this.itemMasterService.navigate({ action : 'next'}, event);
            this.isNavigating = false;
        }
      }
    
      async goToLastRecord(event: MouseEvent) {
        if (!this.isNavigating) {
            this.isNavigating = true;
            await this.itemMasterService.navigate({ action: 'last'}, event);
            this.isNavigating = false;
        }
      }

      async setupNavigation(navAction) {
        if (this.isSubscribed) {
            console.log('Navigation in progress, skipping');
            return;
        }

        this.isSubscribed = true;
        console.log('setupNavigation started', navAction);
        try {
            const pageSize = this.domain.pageSize;
            switch (navAction.action) {
                case 'first':
                    this.domain.currentRecordIndex = 0;
                    break;

                case 'previous':
                    if (this.domain.currentRecordIndex !== 0) {
                        this.domain.currentRecordIndex = this.domain.currentRecordIndex - 1;
                    }
                    break;

                case 'next':
                    if (this.domain.currentRecordIndex !== (pageSize - 1)) {
                        this.domain.currentRecordIndex = this.domain.currentRecordIndex + 1;
                    }
                    break;

                case 'last':
                    this.domain.currentRecordIndex = pageSize - 1;
                    break;

            }

            await this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes('itemmasterlist')) {
                this.domain.dispatchEvent("RECORD_CHANGED_OR_SAVED_OR_CANCELED");
            }
        } finally {
            this.isSubscribed = false;
            console.log('setupNavigation finished', navAction);
        }
    }

}
