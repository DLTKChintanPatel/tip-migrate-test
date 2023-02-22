import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "./shopFloorExecution.domain";
import { ShopFloorExecutionService } from "./shopFloorExecution.service";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import $log from 'hlog';
import { ShopFloorWorkOrderItem, ShopFloorWorkOrderStep } from "./shopFloorExecution.types";
import { isNullOrEmpty } from "../../utils/objectUtils";
import lodash from "lodash";
import { Observable } from "rxjs";
import { AttachmentResponseDTO } from "../../common/dataservice/dto/attachmentResponseDTO.model";
import { AttachmentRequestDTO } from "../../common/dataservice/dto/attachmentRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../common/dataservice/dto/memoResponseDTO.model";
import { WorkOrderOperationRequestDTO } from "../../common/dataservice/dto/workOrderOperationRequestDTO.model";
import { ShopFloorExecutionComponent } from "./shopFloorExecution.component";
import { WorkOrderOperationsListResponseDTO } from "../../common/dataservice/dto/workOrderOperationsListResponseDTO.model";
import { WorkOrderOperationStepModifiedResponseDTO } from "../../common/dataservice/dto/workOrderOperationStepModifiedResponseDTO.model";
import { ITEM_MASTER_HOLD, MESSAGE_DIALOG_BOX } from "../common/enums-angular";
import { ActionItem } from "../../common/dataservice/domain/actionItem.model";

export const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
export class ShopFloorExecutionCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    disableTraceabilityAndShopData: boolean;

    constructor(public name: string, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, 
        public shopFloorExecutionService: ShopFloorExecutionService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
            this.angularDataService = tipSharedService.angularDataService;
    }

    showWarningMessageOk(message: string): void {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }   

    disableSubMenu(keepShopDataEnabled = false): void {
        $log.info("disableSubMenu");
        this.enableCompletion(false);
        this.enableShopData(keepShopDataEnabled && this.domain.canInitiateOp && this.domain.woIsActive);
        this.enableClockOn(false);
    }

    enableCompletion(isEnabled: boolean): void {
        this.domain.completionDisabled = !isEnabled;
    }

    enableShopData(isEnabled: boolean): void {
        this.domain.shopDataDisabled = !isEnabled;
    }

    enableClockOn(isEnabled: boolean): void {
        this.domain.clockOnDisable = !isEnabled;
    }

    subMenuDisableAll(): void {
        $log.info("subMenuDisableAll");
        this.disableSubMenu();
        this.enableViewTime();
        this.enableSerialNumbers(false);

        this.domain.fullScreenDisable = true; // unused variable outside of this and the html, what was the purpose / intent?
    }

    enableViewTime(): void {
        this.domain.viewTimeDisabled = false;
    }

    enableSerialNumbers(isEnabled: boolean): void {
        this.domain.serialNumbersDisabled = !isEnabled;
    }

    viewTimeEnable(): void {
        this.enableViewTime();

        this.domain.headerWorkOrder = '';
        this.domain.headerOrderQuantity = 0;
        this.domain.headerPartNumber = '';
    }

    setSelectedWorkOrderData(rowData: ShopFloorWorkOrderItem, showItemHoldWarning: boolean, rowIndex: number, fromNotification: boolean): Promise<void> {
        if (rowData == null || rowData == undefined) {
            return;
        }
        this.domain.current.recordIndex = rowIndex;
        this.domain.selectedWorkOrderData = rowData;
        this.domain.selectedWoHasLessSerialThanOrderQty = false;
        rowData.selectedWoHasLessSerialThanOrderQty = false;
        this.dataService.setSelectedWorkOrderData(rowData);
        this.domain.currentOperationInfo = {};
        this.setHeaderInfo(rowData);
        this.domain.stepsToColor = [];
        if (!this.domain.prevWo || (this.domain.prevWo && this.domain.prevWo != this.domain.selectedWorkOrderData.workOrder)) {
            this.domain.stepsToDisable = [];
            this.domain.stepsToColorGroups = [];
        }

        this.domain.sfeViewOnly = this.hasViewOnlyAccess();
        this.domain.parentScope.disableTraceabilityAndShopData = (rowData && rowData.planApprovalStatus != null && rowData.planApprovalStatus != 'APPROVED' && isNullOrEmpty(rowData.holdStepOrder) && isNullOrEmpty(rowData.holdStepOrderSub)) ||
                (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != null && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrder) && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrderSub)) ||
                (rowData && rowData.launchExternalType && rowData.launchExternalType == "P") ||
                (this.domain.selectedWorkOrderData && (this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) || this.woIsViewOnly()));
        this.domain.disableWOButtons = (this.hasViewOnlyAccess() || this.disableTraceabilityAndShopData);
        if (rowData) {
            let promise1 = this.doCheckItemMasterControl(showItemHoldWarning);
            let promise2 = this.loadWoOperationsList(this.domain.selectedWorkOrderData, fromNotification);
            let timeLapseWarningPromise = this.checkForTimeLapseWarning();

            // rjw: we need the record changed broadcast to fire after Operations are loaded,
            // otherwise the SFE Nonconformance list cannot load and be configured correctly.
            promise1.then(function () {
                promise2.then(function () {
                    timeLapseWarningPromise.then(function() {
                        let promise3 = self.verifyOrCorrectActivePage(self);
                        promise3.then(function () {
                            $log.info("SFE WOrkOrder changed & Operations loaded");
                            self.scope.$broadcast('SFE_RECORD_CHANGED');
                            deferred.resolve();
                        });
                    });
                });
            });
            self.doesWorkOrderHaveBatch(rowData).then(res => {
                if (res) {
                    self.domain.messageDialogBoxService.show(self.getVariMessage("THE_SELECTED_WORK_ORDER_HAS_ONE_OR_MORE_GROUP_ASSOCIATED_THAT_HAVE_NOT_BEEN_COMPLETED"), self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            self.domain.selectedWoRows = [ rowData ];
                            self.scope.$emit('LAUNCH_GROUP_MANAGEMENT');
                        } else {
                            self.dontViewGroupRecords(rowData);
                        }
                    });
                }
            });
        } else {
            self.domain.disableWOButtons = true;
            self.disableTraceabilityAndShopData = true;
            deferred.resolve();
        }
        return deferred.promise;
    }

    //Set the header information
    setHeaderInfo(rowData: ShopFloorWorkOrderItem): void {
        $log.info("setHeaderInfo enter");
        let scope = this.domain.parentScope;
        if (rowData) {
            scope.woNumber = rowData.workOrder;
            scope.woStatus = rowData.workOrderStatus;
            scope.partNumber = rowData.partNumber;
            scope.partNumberDesc = rowData.partDesc;
            scope.partRevision = rowData.partRevision;
            scope.orderQty = rowData.orderQty;
            this.domain.orderQty = scope.orderQty;
            scope.routeRevision = rowData.routeRev;
            scope.dateInSystem = rowData.adddate;
            scope.dateReleased = rowData.jobdate;
            scope.dateCompletionScheduled = rowData.schCompleteDate;
            this.domain.headerWorkOrder = rowData.workOrder;
            this.domain.headerOrderQuantity = rowData.orderQty;
            this.domain.headerPartNumber = rowData.partNumber;
            scope.planNumber = rowData.planNumber;
            scope.planRevision = rowData.planRevision;
            scope.routeNumber = rowData.routeNumber;
            scope.routeCode = rowData.templateRouterCodeUsed;
            if (scope.sfePwadmin.allowViewWorkOrderNotes == "T") {
                scope.loadMemoText(rowData, scope);
            }
            scope.workOrderAttachSettings.attachmentGrp = rowData.attachmentGrp;
            scope.partIsOnHold = (rowData.partIsOnHold == "T");
            this.domain.woIsActive = (rowData.rstatus == "A");
            scope.mrpRevision = rowData.mrpRouteRev;
            scope.alternate = rowData.alternate;
            scope.populateSfHeaderTextAndImage(rowData);
        } else {
            //no selected work order, need to clear header info
            scope.initializeSfeHeaderInfo();
        }
    }

    hasViewOnlyAccess(): boolean {
        this.domain.allowGroupManagementOperation = false;
        const menuAccessKey = lodash.get(this, 'sfeEntryStateParams.fromState', '') == 'app.testinspect.testinspectcreate' ? 'SNfrmSnTestInsp5' : 'SFEfrmSfeProcess822';
        if (this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.menuAccessMap.SFEfrmSfeProcess822.accessType === 'E') {
            this.domain.allowGroupManagementOperation = true;
            if (this.domain.selectedWorkOrderData && (this.checkWorkOrderNotOpen(this.domain.selectedWorkOrderData) || this.woIsViewOnly())) {
                return true;
            } else {
                return false;
            }
        } else if (this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.menuAccessMap.SFEfrmSfeProcess822.accessType === 'V') {
            return true;
        } else {
            return !this.validateUnAuthorizedAccess(menuAccessKey);
        }
    }

    woIsViewOnly(): boolean {
        return this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.planApprovalStatus != 'APPROVED' 
            && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrder) && isNullOrEmpty(this.domain.selectedWorkOrderData.holdStepOrderSub) 
            && this.domain.selectedWorkOrderData.manufacturingPlanRequired == "T";
    }

    populateSfHeaderTextAndImage(rowData: ShopFloorWorkOrderItem): void {
        let scope = this.domain.parentScope;
        if (rowData.shopFloorHeaderEnable === 'T') {
            scope.sfHeaderAttachImage = TRANSPARENT_IMAGE;
            if (rowData.shopFloorHeaderAttachGrp) {
                let params = this.prepareReqParamsForAttachmentFile(0, 0, rowData.shopFloorHeaderAttachGrp, "G", "A");
                this.getAttachmentFile(params).then(res => {
                    scope.sfHeaderAttachImage = res.attachment;
                });
            }
            if (rowData.shopFloorHeaderMtsn) {
                this.getMemoTextByMtsnAndModuleType(rowData.shopFloorHeaderMtsn, 'G').then(res => {
                    scope.sfHeaderText = res.memoHtml;
                });
            }
        } else {
            scope.sfHeaderAttachImage = TRANSPARENT_IMAGE;
            scope.sfHeaderText = '';
        }
    }


    prepareReqParamsForAttachmentFile(atSn, atRev, attachGrp, moduleType, rStatus): AttachmentRequestDTO {
        let params: AttachmentRequestDTO = {
            "atSn":          atSn,
            "atRev":         atRev,
            "attachmentGrp": attachGrp,
            "moduleType":    moduleType,
            "rStatus":       rStatus,
            "businessUnit":  this.userData.businessUnit
        };
        return params;
    }

    getAttachmentFile(params: AttachmentRequestDTO): Promise<AttachmentResponseDTO> {
        return firstValueFrom(this.shopFloorExecutionService.getAttachment(params)).then(data => {
            if (data.message && data.message !== "Success: ") {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            return data ? data : null;
        });
    }

    getMemoTextByMtsnAndModuleType(mtsn: number, moduleType: string): Promise<MemoResponseDTO> {
        mtsn = mtsn ? mtsn : 0;
        if (mtsn == 0) {
            return Promise.resolve({});
        } else {
            let params: MemoRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   moduleType,
                "rStatus":      'A',
                "mtsn":         mtsn
            };
            return firstValueFrom(this.shopFloorExecutionService.getMemoText(params)).then(data => {
                return data ? data : null;
            });
        }
    }

    // Perform check to see if user is allowed to continue processing
    //  The enum will need to change and be passed in from caller, there are 2 that apply
    //  to SFE - BEGINSFEOPERATION & COMPLETESFEOPERATION
    doCheckItemMasterControl(showItemHoldWarning: boolean): Promise<boolean> {
        $log.info("doCheckItemMasterControl");
        let self = this.domain.parentScope;
        this.domain.canInitiateOp = true;
        self.canCompleteOp = true;
        let promise = this.domain.itemMasterControlFindFormComponent.loadComponent().then(element => {
            return element.showFindForm(self.partNumber, self.partHoldChecks, showItemHoldWarning);
        });

        return promise.then((result) => {
            let showedWarning = false;
            if (!result || result.length == 0) {
                self.partIsOnHold = false;
            } else {
                for (let i = 0; i < result.length; i++) {
                    if (result[i] == ITEM_MASTER_HOLD.BEGINSFEOPERATION) {
                        this.domain.canInitiateOp = false;
                        showedWarning = true;
                    }
                    if (result[i] == ITEM_MASTER_HOLD.COMPLETESFEOPERATION) {
                        self.canCompleteOp = false;
                        showedWarning = true;
                    }
                }
                self.partIsOnHold = true;
            }
            return showedWarning;
        });
    }

    loadWoOperationsList(selectedWorkOrderData: ShopFloorWorkOrderItem, fromNotification = false, reselect = true, afterCompletion = false): Promise<void> {
        $log.info("loadWoOperationsList");
        let self = this.domain.parentScope;
        return new Promise<void>((resolve) => {
            if (selectedWorkOrderData && selectedWorkOrderData.workOrder && selectedWorkOrderData.routeRev) {
                let params = this.getWoOpStepListParams(selectedWorkOrderData);
                self.opListResPromise = firstValueFrom(self.shopFloorExecutionService.getOperationsList(params)).then(data => {
                    this.performOpStepListUpdate(self, data, selectedWorkOrderData, fromNotification, reselect, afterCompletion, resolve);
                });
            } else {
                this.setOriginalOperationGridData();
                this.domain.opGridResults = [];
                this.setSfeOperationQuickGridData();
                $log.info("loadWoOperationsList resolved else");
                resolve();
            }
        });
    }

    getWoOpStepListParams(selectedWorkOrderData: ShopFloorWorkOrderItem): WorkOrderOperationRequestDTO {
        return {
            "workOrder":              selectedWorkOrderData.workOrder,
            "routeRev":               selectedWorkOrderData.routeRev,
            "businessUnit":           selectedWorkOrderData.businessUnit,
            "allowQueryLbu":          this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T' && this.userData.businessUnitObj.buIsMasterBu == 'T' ? 'T' : 'F',
            "partNumber":             selectedWorkOrderData.partNumber,
            "planNumber":             selectedWorkOrderData.planNumber,
            "planRevision":           selectedWorkOrderData.planRevision,
            "checkChangeEventNumber": selectedWorkOrderData.planApprovalStatus != "APPROVED",
            "changeEventNumber":      ((selectedWorkOrderData.changeEventNum && selectedWorkOrderData.changeEventNum > 0) ? (selectedWorkOrderData.changeEventNum - 1) : 0)
        };
    }
    
    performOpStepListUpdate(self: ShopFloorExecutionComponent, data: WorkOrderOperationsListResponseDTO, selectedWorkOrderData: ShopFloorWorkOrderItem, 
            fromNotification: boolean,  reselect: boolean, afterCompletion: boolean, resolve: ()=>void): void {
        let selectedOperationStepsn = ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.stepSn ) ? this.domain.currentOperationInfo.woOperationStepRecord.stepSn : null;
        $log.info("loadWoOperationsList: ", data);
        self.setOriginalOperationGridData();
        this.domain.opGridResults = [];
        self.setSfeOperationQuickGridData();
        if (data.message) {
            self.warningMessage = data.message;
            self.openWarningModel();
        } else {
            self.setOriginalOperationGridData(data.workOrderOperationsList);
            this.domain.opGridResults = data.workOrderOperationsList;
            self.allShopToolsGridData = data.sfeToolUsage ? data.sfeToolUsage : [];
            self.critReqToolListingData = data.requiredToolsList ? data.requiredToolsList : [];
            self.setSfeOperationQuickGridData(this.domain.originalOperationGridData ? this.domain.originalOperationGridData : []);
            if (reselect) {
                let alreadySelectedOperation = this.domain.originalOperationGridData.find(x => (x.stepSn == selectedOperationStepsn && x.operationStatus != 'C'));
                if (alreadySelectedOperation) {
                    self.setCurrentOperation(alreadySelectedOperation, self);
                } else {
                    self.setLowestWoOpSelected(this.domain.originalOperationGridData, self);
                }
            }
            if (reselect) {
                this.domain.opResIndex = this.domain.opGridResults.indexOf(this.domain.currentOperationInfo.woOperationStepRecord);
                $log.info("opResIndex: " + this.domain.opResIndex);
            }
            if (!this.domain.opGridConfig) {
                this.domain.opGridConfig = self.opListGetGridConfig();
            }
            if (!afterCompletion) {
                this.domain.dispatchEvent('LOAD_OPERATIONS');
            }
            $log.info("broadcast LOAD_OPERATIONS");

            let workOrderRefreshed = false;
            // if (this.domain.prevWo && this.domain.prevWo == selectedWorkOrderData.workOrder) {
            //     workOrderRefreshed = true;
            // } else {
            //     this.domain.prevWo = selectedWorkOrderData.workOrder;
            // }

            if (this.domain.prevWo && selectedWorkOrderData && this.domain.prevWo == selectedWorkOrderData.workOrder) {
                workOrderRefreshed = true;
            } else {
                this.domain.prevWo = selectedWorkOrderData ? selectedWorkOrderData.workOrder : null;
            }

            if (self.stepOrderChangeNotification) {
                this.refreshSfeOperationQuickGrid();
            }
            // operationListModifiedNotApproved is only populated when work order in change event and only usage was to show warning
            // But as per current requirement only change event warning needs to be shown when in change event mode
            // So the usage of operationListModifiedNotApproved is now obsolete and thats why commenting all the codes
            // edge case that user is refreshing screen waiting for wo to be approved if this is the case keep rows highlighted so they know what was changed
            this.processWorkOrderChangeEventInformationForWorkOrder(selectedWorkOrderData, data.stepsThatAreChangedInApprovedChangeEvent, fromNotification);
            this.domain.workOrderActionItemList = data.actionItemList;
            this.addRedBorderToShopDataButton();
        }
        if (resolve) {
            resolve();
        }
        $log.info("loadWoOperationsList resolved");
    }

    setSfeOperationQuickGridData(data: ShopFloorWorkOrderStep[] = []): void {
        this.domain.sfeOperationQuickGridData = data;
        this.angularDataService.setSfeOperationQuickGridData(this.domain.sfeOperationQuickGridData);
    }

    refreshSfeOperationQuickGrid(): void {
        // TODO Migration, need to use grid instance once all instances are done
        let dataGrid = getGridInstance(this.domain.sfeOperationQuickGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
        dataGrid = getGridInstance(this.domain.opGridController);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    processWorkOrderChangeEventInformationForWorkOrder(workOrderData: ShopFloorWorkOrderItem, 
            stepsThatAreChangedInApprovedChangeEvent: WorkOrderOperationStepModifiedResponseDTO[], fromNotification: boolean = false) {
        this.populateStepsToColor(stepsThatAreChangedInApprovedChangeEvent);
        if (workOrderData.planApprovalStatus != 'APPROVED') {
            if (fromNotification) {
                this.refreshSfeOperationQuickGrid();
            } else {
                let { message, workOrderHoldStepInfoNeedToDisplay } = this.generateChangeEventRelatedMessage(workOrderData.workOrder, workOrderData.holdStepOrder, workOrderData.holdStepOrderSub, false, "APPROVED");
                this.showSingleWarningMessage(message, MESSAGE_DIALOG_BOX.OK, null, {
                    "isHtmlMessage": workOrderHoldStepInfoNeedToDisplay,
                    "onModalReady": null
                }).then(() => {
                    if (!workOrderHoldStepInfoNeedToDisplay) {
                        this.domain.sfeViewOnly = true;
                        this.domain.disableWOButtons = true;
                    }
                });
            }
        }
    }

    populateStepsToColor(stepsThatAreChangedInApprovedChangeEvent: WorkOrderOperationStepModifiedResponseDTO[]): void {
        this.domain.stepsToColor = [];

        if (stepsThatAreChangedInApprovedChangeEvent && stepsThatAreChangedInApprovedChangeEvent.length > 0) {
            let mappedOpListModifiedNotApproved = stepsThatAreChangedInApprovedChangeEvent.map(row => ({ "stepOrder": row.operationStep, "stepOrderSub": row.operationStepSub }));
            this.domain.stepsToColor.push(...mappedOpListModifiedNotApproved);
        }
    }

    generateChangeEventRelatedMessage(workOrder: string, holdStepOrder: number, holdStepOrderSub: number, 
            forApprStatus: boolean, previousPlanApprovalStatus: string): {message: string, workOrderHoldStepInfoNeedToDisplay: boolean}  {
        let message = forApprStatus ? this.vari[0].WORK_INST_HAS_BEED_UPDATED
            : (previousPlanApprovalStatus == 'APPROVED' && !isNullOrEmpty(holdStepOrder) && !isNullOrEmpty(holdStepOrderSub))
                ? "<b>" + this.vari[0].WORK_ORDER_IS_TO_BE_HELD_AT_STEP_ORDER_SUB_STEP_ORDER + "</b>\n\n" + this.vari[0].WORK_INST_IS_BEING_CHANGED
                : previousPlanApprovalStatus == 'NEW' ?  "" : this.vari[0].WORK_INST_IS_BEING_CHANGED;

        let workOrderHoldStepInfoNeedToDisplay = message.includes(this.getVariMessage("WORK_ORDER_IS_TO_BE_HELD_AT_STEP_ORDER_SUB_STEP_ORDER"));

        message = message.replace('%wo%', workOrder);
        message = message.replace('%so%', holdStepOrder);
        message = message.replace('%sso%', holdStepOrderSub);

        return {
            message,
            workOrderHoldStepInfoNeedToDisplay
        };
    }

    showSingleWarningMessage(key: string, modalMode: MESSAGE_DIALOG_BOX, modalHeader?: string, additionalConfigs?: {isHtmlMessage: boolean, onModalReady: Function}): Promise<MESSAGE_DIALOG_BOX> {
        if (this.domain.singleModalDialogInstance) {
            this.domain.singleModalDialogInstance.dismiss();
        }
        const additionalConfigsForSingleWarning = {
            "onModalReady": (instance) => {
                this.domain.singleModalDialogInstance = instance;
            }
        };
        return this.messageDialogBoxService.show(key, modalMode, modalHeader, lodash.merge(additionalConfigsForSingleWarning, additionalConfigs));
    }

    addRedBorderToShopDataButton(): void {
        let foundOpNote = this.isOperationNotesNotBlank();
        let found = this.getAnyOpenActionItem();
        if (found || foundOpNote) {
            $('#shopDataButton').addClass("red-border-for-button");
        } else {
            $('#shopDataButton').removeClass("red-border-for-button");
        }
    }

    isOperationNotesNotBlank(): boolean {
        return  !isNullOrEmpty(this.domain.currentOperationInfo) && !isNullOrEmpty(this.domain.currentOperationInfo.woOperationStepRecord) && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C' && !this.isNullOrEmpty(this.domain.operationNotes) && !this.isNullOrEmpty(this.domain.operationNotes.text);
    }

    getAnyOpenActionItem(): ActionItem {
        return lodash.find(this.domain.workOrderActionItemList, (record) => {
            return record.status !== 'CLS' &&
                record.stepOrder === this.domain.currentOperationInfo.woOperationStepRecord.stepOrder &&
                record.stepOrderSub === this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                record.operationCode === this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        });
    }

    setOriginalOperationGridData(data?: any): void {
        this.domain.originalOperationGridData = data ? data : [];
        this.dataService.setOriginalOperationGridData(this.domain.originalOperationGridData);
    }

    checkForTimeLapseWarning(isCompletion: boolean = false, fromClockOn: boolean = false, completeAll: boolean = false, groupManagementInfo?: any): Promise<void> {
        let currentStepPk = this.objectIsEmpty(groupManagementInfo) ? this.domain.currentOperationInfo.woOperationStepRecord ? this.domain.currentOperationInfo.woOperationStepRecord.gworkOrderOperStepsPk : 0 : groupManagementInfo.gworkOrderOperStepsPk;

        if (this.objectIsEmpty(groupManagementInfo) && (this.domain.timeLapsePrevCheck == null || this.domain.timeLapsePrevCheck == undefined || this.domain.timeLapsePrevCheck != this.domain.selectedWorkOrderData.workOrder)) {
            //clear out work order if data segments exist below -- attempting to improve performance by not calling timelapse warning
            //if call was already made and no time lapse data segments on work order
            this.domain.timeLapsePrevCheck = this.domain.selectedWorkOrderData.workOrder;
        } else if (this.objectIsEmpty(groupManagementInfo) && this.domain.timeLapsePrevCheck == this.domain.selectedWorkOrderData.workOrder) {
            return Promise.resolve();
        }
        var params = {
            "businessUnit":    this.userData.businessUnit,
            "workOrder":       this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.workOrder : groupManagementInfo.workOrder,
            "routeRev":        this.objectIsEmpty(groupManagementInfo) ? this.domain.selectedWorkOrderData.routeRev : groupManagementInfo.routeRev,
            "moduleName":      "SN",
            "operationStepPk": isCompletion ? currentStepPk : 0
        };
        return new Promise<void>((resolve, reject) => {
            this.shopFloorExecutionService.checkForTimeLapseWarning(params).subscribe(data => { 
                if (data.message) {
                    this.domain.timeLapsePrevCheck = null;
                    this.showWarningMessageOk(data.message);
                    this.resolveSingleStepCompletionPromise(false);
                    reject();
                } else if (isCompletion && data.nonCompletableTimeLapseOpStepKeys) {
                    this.domain.timeLapsePrevCheck = null;
                    let index;
                    if (fromClockOn) {
                        index = data.nonCompletableTimeLapseOpStepKeys.findIndex(x => x.gworkOrderOperStepsPk === currentStepPk);
                    } else {
                        if (completeAll) {
                            index = data.nonCompletableTimeLapseOpStepKeys.findIndex(x =>
                                this.domain.batchList.findIndex(batch => batch.batchNumber === x.batchNumber) > -1 && x.gworkOrderOperStepsPk === currentStepPk);
                        } else {
                            index = data.nonCompletableTimeLapseOpStepKeys.findIndex(x =>
                                x.batchNumber === this.domain.currentSelectedBatch.batchNumber && x.gworkOrderOperStepsPk === currentStepPk);
                        }
                    }
                    if (index > -1) {
                        this.warningMessage = this.vari[0].NO_TIME_LAPSE_END_TIME;
                        if (!this.objectIsEmpty(groupManagementInfo)) {
                            this.checkForGroupCompletionDeferResolve(groupManagementInfo, this.enums.GROUP_MANAGEMENT_VALIDATION_FAILED, this.warningMessage, true);
                        } else {
                            this.showWarningMessageOk(this.warningMessage);
                        }
                        this.resolveSingleStepCompletionPromise(false);
                        reject();
                    } else {
                        resolve();
                    }
                } else if (!isCompletion && data.showTimeLapseWarning) {
                    this.domain.timeLapsePrevCheck = null;
                    this.domain.parentScope.timeLapseWarningResponseData = data;
                    this.domain.parentScope.currentTimeLapseWarneBatchIndex = 0;
                    this.domain.parentScope.isSerialized = this.domain.workOrderSerializable;
                    // this.isSerialized = (this.domain.selectedWorkOrderData.woSerialCount && this.domain.selectedWorkOrderData.woSerialCount > 0) ? true : false;
                    if (this.isSerialized) {
                        this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
                    } else {
                        this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
                    }
                    this.initiateTimeLapseWarning().then(() => {
                        resolve();
                    });
                } else {
                    resolve();
                }
            });
        })
    }

    resolveSingleStepCompletionPromise(success: boolean): void {
        if (this.domain.singleStepCompletionPromise) {
            this.domain.
            (success);
        }
    }

}
