import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "./shopFloorExecution.domain";
import { ShopFloorExecutionService } from "./shopFloorExecution.service";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import $log from 'hlog';
import { ShopFloorWorkOrderItem } from "./shopFloorExecution.types";
import { isNullOrEmpty } from "../../utils/objectUtils";
import lodash from "lodash";
import { Observable } from "rxjs";
import { AttachmentResponseDTO } from "../../common/dataservice/dto/attachmentResponseDTO.model";
import { AttachmentRequestDTO } from "../../common/dataservice/dto/attachmentRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../common/dataservice/dto/memoResponseDTO.model";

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
            let promise1 = this.doCheckItemMasterControl(this, showItemHoldWarning);
            let promise2 = this.loadWoOperationsList(this.domain.selectedWorkOrderData, this, fromNotification);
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

}
