import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { Observable, Observer, Subscription } from "rxjs";
import * as lodash from "lodash";
import { NotificationService } from "../../../common/notification/notification.service";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "../../../utils/uiLayoutUtils";
import { ChangeDetectionService } from "../../../utils/performance/change-detection.service";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import NonconformanceService from "../nonconformance.service";
import { ExtendedNonconformanceDTO, ExtendedStringCodes, GCaCodeExtended, GCauseCodesExtended, NcLineItem, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import { NcCauseCorrectiveActionService } from "./ncCauseCorrectiveAction.service";
import { firstValueFrom } from "../../../utils/observableUtils";
import { NclineCListDTO } from "../../../common/dataservice/dto/nclineCListDTO.model";
import { NcLetterRequestDTO } from "../../../common/dataservice/dto/ncLetterRequestDTO.model";
import { MemoRequestDTO } from "../../../common/dataservice/dto/memoRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from "../../../utils/objectUtils";
import { NcProcessToNextStatusRequestDTO } from "../../../common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "../../../common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "../../../common/dataservice/domain/gApprGroupsToLoginRel.model";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { hideModal, showModal } from "../../../utils/htmlComponentUtils";
import { NonconformanceGetRequestDTO } from "../../../common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { LoadLayoutRequestDTO } from "../../../common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "../../../utils/recordLockUtils";
import { SaveLayoutRequestDTO } from "../../../common/dataservice/dto/saveLayoutRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "../../../common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { NcProcessToNextStatusResponseDTO } from "../../../common/dataservice/dto/ncProcessToNextStatusResponseDTO.model";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { listNullOrEmpty } from "../../../utils/listUtils";

// Define missing constants
const TIP_POPUP_CODE_TYPES = {
    NC_PREDISP_POPUP_13_ESCP_TYPE: 'NC_PREDISP_POPUP_13_ESCP_TYPE',
    NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE: 'NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE'
};

// Define missing functions
function getAdditionalDmWhereUsedData(param1: any, param2: any, param3: any, param4: string, param5: any): any {
    // Implement the function or return a placeholder
    return {}; 
}

interface PopupAdditionalParamsType {
    dropDownData?: any;
    modalWidth?: string;
}

@Component({
    selector: 'nc-cause-corrective-action',
    templateUrl: './ncCauseCorrectiveAction.html',
})
export class NcCauseCorrectiveActionComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {

    // Required component lifecycle methods
    ngOnInit(): void {
        // Implement initialization logic
        // This should be overridden with actual implementation
    }

    ngOnDestroy(): void {
        // Implement cleanup logic
        // This should be overridden with actual implementation
    }

    ngAfterViewInit(): void {
        // Implement after view init logic
        // This should be overridden with actual implementation
    }

    // Property declarations
    loginIdGridContainer: string;
    ncCaCoService: NcCauseCorrectiveActionService;
    assignToTemp: string;
    continueWithoutSaving: boolean;
    ncDomainData: any;
    currentLetterScope: any;
    splittedWarningMsgs: any[];
    elementComponentList: any[];
    causeAttachSettings: any;
    correctiveActionAttachSettings: any;
    ncDescAttachmentSettings: any;
    isStatusViewOnly: boolean;
    screenPerm: boolean;
    domain: any;
    ncRecord: any;
    warningMessage: string;
    enums: any;
    vari: any[];
    userData: any;
    ncLineItem: any;
    ncLineItemOrig: any;
    ncType: any;
    goingToStateWithoutSaving: string;
    isFromNcUIConfig: boolean;
    
    // Missing method implementations from template
    allowNavPreviousLine(): boolean { return false; }
    allowNavNextLine(): boolean { return false; }
    clickFirst(): void {}
    clickPrevious(): void {}
    clickNext(): void {}
    clickLast(): void {}
    clickCancel(): void {}
    cancleDisable(): boolean { return false; }
    hasDependency: boolean = false;
    openPopup(typeCaPopup: any): void {}
    generalView: any[] = [];
    
    // Grid related properties and methods
    loginIdGridData: any[] = [];
    
    // Add this property for the template binding
    get loginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        return this.getLoginIdGridConfig();
    }
    
    // Modal related methods
    loginIdModalClickCancel(): void {}
    loginIdModalClickOk(): void {}
    
    // Other required methods
    getAttachmentSettings(): any { return {}; }
    getNcDescription(letter: string): string { return ''; }
    getNcDescriptionAttachmentGrp(letter: string): number { return 0; }
    saveData(param?: boolean): void {}
    checkBeforeGoingToTestInspection(state: string): boolean { return true; }
    doesPwAdminAllowEditWithoutRevese(status: string): boolean { return false; }
    saveNcData(): void {}
    showNextSplittedWarningMessage(): void {}

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdGridContainer);
        gridConfig.columns = this.ncCaCoService.getLoginIdGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setData(e.component.getSelectedRowsData()[0]);
            } else {
                this.setData(e.component.getSelectedRowsData()[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    contWithoutSave(): void {
        this.continueWithoutSaving = true;
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.ncLineItem = this.ncDomainData.nclinesCaCo[this.currentLetterScope.currentNumber] = lodash.cloneDeep(this.ncLineItemOrig);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                }, 100);
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {
                    if (transitionInfo) {
                        let goingToState = transitionInfo.goingToState;
                        if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                            return false;
                        }
                        
                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving && this.domain.isNcUpdating) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.contWithoutSave();
                                    }
                                });
                            return false;
                        }
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("app.nonconformance") && !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))
                            || transitionInfo.goingToState.includes("app.nonconformance.nclist") || transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    break;
            }
        }
        return true;
    }

    showSplittedWarningYesNo(): void {
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickSplittedWarningYes();
            }
        });
    }
    
    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.splice(0, 1);
        this.showNextSplittedWarningMessage();
    }

    getAllAttachments(): void {
        this.domain.allAttachmentBarComponents = [];
        this.elementComponentList.forEach(component => {
            if (component.getElement().elementType.startsWith("attachmentbar")) {
                if (component.getElement().id == "causeDescription") {
                    component.getAttachmentBarComponent().settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Cause Description", this.ncRecord.ncsn);
                } else if (component.getElement().id == "correctiveActionDescription") {
                    component.getAttachmentBarComponent().settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Corrective Action Description", this.ncRecord.ncsn);
                }
                this.domain.allAttachmentBarComponents.push(component.getAttachmentBarComponent());
            }
        });
        this.domain.allAttachmentBarComponents.forEach(att => att.settings.prevAttachGrp = att.settings.attachmentGrp);
        this.causeAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCa;
        this.ncDescAttachmentSettings.attachmentGrp = this.getNcDescriptionAttachmentGrp(this.ncLineItem.ncLetter);
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc};
            }),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc};
            })
        };
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly 
            && this.screenPerm
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'WCA';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseWca === 'T' 
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

    isPopupDetailsDisabled(): boolean {
        return !this.ncType?.typeCaPopup 
                || this.isFromNcUIConfig 
                || !this.domain.relatedNcTypeAllowsEdit 
                || !this.ncLineItem 
                || !this.ncLineItem?.ncLetter;
    }

    isPopupRequired(): boolean {
        return this.ncType?.frcCmpltCaPop == 'T' && this.ncRecord?.ncStatus == 'WCA';
    }
}