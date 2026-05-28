import lodash from 'lodash';
import $log from 'hlog';
import { Signal } from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController, { AttachmentModuleName, StateTransitionInfo } from "../../baseComponent.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterDomain } from "./gtMaster.domain";
import { GtMasterService } from "./gtMaster.service";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { GtToolClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtToolClassRequestDTO.model';
import { GetAssetStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { GtFedSupplyCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeRequestDTO.model';
import { GtFedSupplyClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyClassRequestDTO.model';
import { GtIndustrialSecClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassRequestDTO.model';
import { EnableCustomDataCaptureRequestDTO } from 'src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtCustomDataSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCustomDataSaveRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { GtCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCustomDataGetRequestDTO.model';
import { CustomElementDataDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDataDTO.model';
import { ElementSpecificDataDTO } from 'src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { GtTypeDomain } from '../gtType/gtType.domain';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { GtCustomData } from 'src/sm_client/app/common/dataservice/domain/gtCustomData.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getAdditionalDmWhereUsedData, prepareSingularMessage } from 'src/sm_client/app/utils/tipUtils';
import { RecordLockStatusDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { map } from 'rxjs';

export class GtMasterCommonController extends BaseComponentController  {
    gtType: GtType;
    messageDialogBoxService: MessageDialogBoxService;
    recalStatusList: string[];
    focusId: string;
    userAcceptedAllWarnings: boolean;
    validData: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    savedDataWarningMsgs: any[];
    customElementData: any;
    currentScreenName: string;
    customElementMemoUpdating: boolean;
    zoomElement: TipQaUiElement;
    zoomMemoForm: TipZoomMemoFormComponent | Signal<TipZoomMemoFormComponent>;
    isFromGtMasterUIConfig: boolean;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    GTDrawerView: TipQaUiElement[] = [];
    creationDisabled: boolean;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    recordLockIsProcessing: boolean = false;

    constructor(public name: string,
        public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public gtTypeDomain: GtTypeDomain,
        router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.domain.enablePrintLable.set(false);
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("gtmasteridentification")) {
            this.domain.enablePrintLable.set(true);
        }

        this.creationDisabled = !this.doesUserHaveEditAccessOnTab("GTtsFormView232"); // if identification is read-only then user should not have ability to create
        this.domain.viewOnly.set(!this.getUserHasEditAccess(this));
        this.domain.userHasEditAccess.set(this.getUserHasEditAccess(this));
        this.domain.userHasViewAccess = this.getUserHasViewAccess(this);
        this.domain.userHasViewAccessGtType = this.gtTypeDomain && this.gtTypeDomain.accessType && this.gtTypeDomain.accessType == "V";
    }

    getUserHasViewAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.GTfrmGtMaintBase231) && thisScope.userData.menuAccessMap.GTfrmGtMaintBase231.accessType == 'V');
    }

    getGtType() {
        let params: GtTypeGetRequestDTO = {
            "gtType":       this.userData.gtData.gtype,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.gtMasterService.getGtType(params))
            .then(data => {
                // TODO: Fix hlog usage - $log.info("getGtType result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.userData.gtData.gtTypeObj = data.gtType;
                    this.gtType = this.userData.gtData.gtTypeObj;
                    this.domain.gtType = this.gtType;
                }
            });
    }

    checkIfSelectedGtMasterHasReadOnlyToolStatus() {
        let readOnly = false;
        if (this.recalStatusList && this.recalStatusList.length > 0 && this.userData.gtData && this.domain.currentSelectedRecord() && this.userData.gtData.gtPwadmin && this.userData.gtData.gtPwadmin.allowMaintainRecalcStatus == 'F') {
            if (this.recalStatusList.indexOf(this.domain.currentSelectedRecord().gtStatusCode) > -1) {
                readOnly = true;
                this.messageDialogBoxService.show(this.getVariMessage("YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        this.domain.isGtMasterRecReadOnly.set(readOnly);
    }

    populateGtMasterDescList() {
        this.domain.gtDescriptionList.set([]);
        this.domain.getListGridCurrentPageResults().map((data) => {
            this.addToGtMasterDescription(data.toolNumDesc);
        });
        this.sortGtMasterDescription();
    }

    addToGtMasterDescription(description) {
        if (description == null || description == "") {
            return;
        }
        let gtMsterDescriptionExistIntheList = (this.domain.gtDescriptionList() && this.domain.gtDescriptionList().indexOf(description) != -1) ? true : false;
        if (!gtMsterDescriptionExistIntheList) {
            this.domain.gtDescriptionList.update(list => [...list, description]);
        }
    }

    sortGtMasterDescription() {
        this.domain.gtDescriptionList.update(list => [...list].sort((a, b) => (a.toUpperCase() > b.toUpperCase()) ? 1 : -1));
        this.assignDescriptionListToGtMaster();
    }

    assignDescriptionListToGtMaster() {
        if (!this.domain.gtDescriptionList() || this.domain.gtDescriptionList().length == 0) {
            this.domain.gtMaster.gtDescriptionList = [" "];
        } else {
            this.domain.gtMaster.gtDescriptionList = lodash.cloneDeep(this.domain.gtDescriptionList());
        }
    }

    getUserHasEditAccess(thisScope) {
        return ( !thisScope.objectIsEmpty( thisScope.userData.menuAccessMap.GTfrmGtMaintBase231 ) && thisScope.userData.menuAccessMap.GTfrmGtMaintBase231.accessType == 'E' );
    }

    doesUserHaveEditAccessOnTab(tabAccessKey: string) {
        return this.getUserHasEditAccess(this) && this.userData.menuAccessMap[tabAccessKey]?.accessType == 'E';
    }

    saveGtMasterDataToDb(cleanup?: boolean) {
        if ( this.domain.gtMaster && this.domain.gtMaster.gtStatusCode && this.domain.gtMaster.gtStatusCodeUpdated ) {
            let notAllowdedTransaction = [ 'OC', 'OE', 'OS', 'TO', 'IC', 'IE', 'IS', 'TI' ];
            if (notAllowdedTransaction.indexOf(this.domain.gtMaster.gtStatusCode) >= 0) {
                this.warningMessage = this.lang().ASSET_TRANSACTION_IS_NOT_ALLOWED_IN_THIS_SCREEN;
                this.focusId = 'gtStatusCode';
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                return;
            }
        }

        if (this.domain.newRecord() || this.domain.recordEdited() || cleanup) {
            this.updateDateFreqChanged();

            let gtMasterParams = lodash.cloneDeep(this.domain.gtMaster) as GtMasterRequestDTO;
            this.changeDateFormatForSaving(gtMasterParams);
            gtMasterParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            gtMasterParams.isNew = this.domain.newRecord();
            if (!cleanup || !gtMasterParams.isNew) {
                this.gtMasterService.saveUpdateGTMaster(gtMasterParams)
                    .subscribe(data => {
                        // TODO: Fix hlog usage - $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (!cleanup) {
                                if (message == "DUPLICATE_GTMASTER") {
                                    this.focusId = 'toolNum';
                                    this.warningMessage = this.lang().DUPLICATE_GTMASTER;
                                    this.domain.refreshDataSource.update(v => v + 1);
                                    showModal('#warningMessGTMasterIdentification');
                                } else {
                                    this.handleValidationErrors(message);
                                }
                            }
                        } else {
                            this.updateDmWhereUsedList();
                            this.domain.gtMaster = data;
                            this.saveCustomElementsData().then(() => {
                                this.unlockGtMaster(this.domain.gtMaster.toolNum);
                                this.domain.currentSelectedRecord.set(lodash.cloneDeep(this.domain.gtMaster));
                                this.domain.headerToolNum = this.domain.currentSelectedRecord()?.toolNum;
                                this.domain.gtMasterOrig = lodash.cloneDeep(this.domain.gtMaster);
                                // Update grid cache with saved data
                                this.domain.updateSelectedHeaderRowData(lodash.cloneDeep(this.domain.gtMaster));
                                if (!this.domain.gtDescriptionList()) {
                                    this.domain.gtDescriptionList.set([]);
                                }
                                this.addToGtMasterDescription(this.domain.gtMaster.toolNumDesc);
                                this.sortGtMasterDescription();
                                //Reset the flags
                                this.domain.saveCancel();
                                this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                                this.domain.dispatchEvent('RECORD_CHANGED');
                                // Trigger grid refresh in child components
                                this.domain.refreshDataSource.update(val => val + 1);
                            });
                        }
                    });
            }
        }
    }

    changeDateFormatForSaving(newGtMasterRecord: GtMasterRequestDTO) {
        newGtMasterRecord.lastActivityDate = dateToFrmtDate(newGtMasterRecord.lastActivityDate);
        newGtMasterRecord.lastCalDate = dateToFrmtDate(newGtMasterRecord.lastCalDate);
        newGtMasterRecord.calDueDate = dateToFrmtDate(newGtMasterRecord.calDueDate);
        newGtMasterRecord.statusCodeDate = dateToFrmtDate(newGtMasterRecord.statusCodeDate);
        newGtMasterRecord.delinqNoticeDate = dateToFrmtDate(newGtMasterRecord.delinqNoticeDate);
        newGtMasterRecord.purchaseDate = dateToFrmtDate(newGtMasterRecord.purchaseDate);
        newGtMasterRecord.freqChangeDate = dateToFrmtDate(newGtMasterRecord.freqChangeDate);
        newGtMasterRecord.escCalibDate = dateToFrmtDate(newGtMasterRecord.escCalibDate);
        newGtMasterRecord.escTransDate = dateToFrmtDate(newGtMasterRecord.escTransDate);
        newGtMasterRecord.contractAuthDate = dateToFrmtDate(newGtMasterRecord.contractAuthDate);
        newGtMasterRecord.contractPostDate = dateToFrmtDate(newGtMasterRecord.contractPostDate);
        newGtMasterRecord.dueDate = dateToFrmtDate(newGtMasterRecord.dueDate);
        newGtMasterRecord.invDate = dateToFrmtDateDetailedWithoutAmPm(newGtMasterRecord.invDate, true);
        newGtMasterRecord.invRefDocDate = dateToFrmtDate(newGtMasterRecord.invRefDocDate);
        newGtMasterRecord.invPostDate = dateToFrmtDateDetailedWithoutAmPm(newGtMasterRecord.invPostDate, true);
        newGtMasterRecord.dateService = dateToFrmtDate(newGtMasterRecord.dateService);
        newGtMasterRecord.dateService = dateToFrmtDate(newGtMasterRecord.dateService);
        newGtMasterRecord.recalcCalStatusDate = dateToFrmtDate(newGtMasterRecord.recalcCalStatusDate);
        newGtMasterRecord.dateConfirmed = dateToFrmtDate(newGtMasterRecord.dateConfirmed);
        newGtMasterRecord.dateModified = dateToFrmtDate(newGtMasterRecord.dateModified);
    }

    handleValidationErrors(message, isFromCopyWizard = false) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            this.domain.refreshDataSource.update(v => v + 1);
            showModal('#warningMessGTMasterIdentification');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N' || (errors[key] == 'L' && isFromCopyWizard)) {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'chRcvrWoPn') {
                        errorMsg = this.lang().RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        let item = this.lookUpUIElementById ? this.lookUpUIElementById.get(key) : null;
                        if (item) {
                            item.drawRedBorder = true;
                            str = isFromCopyWizard
                                ? this.lang().MISSING_VALID_VARIABLE_IN_THE_ORIGINAL_RECORD
                                : this.lang().ENTER_VALID_VARIABLE;
                            let fieldLabelKey = key == "poNumber" ? "PO_NUMBER_PO_LINE_NUMBER_COMBINATION" : item.displayLabelID;
                            errorMsg += str.replace("%1%", this.lang()[fieldLabelKey]) + '\n';
                            if (this.focusId == "") {
                                this.focusId = key;
                            }
                        } else {
                            let itemValidateElement = this.validateLookupElementbyId();
                            if (itemValidateElement[key]) {
                                key = itemValidateElement[key];
                                str = isFromCopyWizard
                                    ? this.lang().MISSING_VALID_VARIABLE_IN_THE_ORIGINAL_RECORD
                                    : this.lang().ENTER_VALID_VARIABLE;
                                if (errorMsg != "") {
                                    errorMsg += ', ' +  str.replace("%1%", key) ;
                                } else {
                                    errorMsg += str.replace("%1%", key);
                                }
                            } else {
                                str = isFromCopyWizard
                                    ? this.lang().MISSING_VALID_VARIABLE_IN_THE_ORIGINAL_RECORD
                                    : this.lang().ENTER_VALID_VARIABLE;
                                if (errorMsg != "") {
                                    errorMsg += ', ' +  str.replace("%1%", key) ;
                                } else {
                                    errorMsg += str.replace("%1%", key);
                                }
                            }
                        }
                        if (isFromCopyWizard) {
                            errorMsg = errorMsg.replace("%2%", this.lang().GT_MASTER);
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                if (isFromCopyWizard) {
                    this.focusId = 'newAssetNumberInput';
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus();
                    });
                } else {
                    showModal('#warningMessGTMasterIdentification');
                }
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs && this.savedDataWarningMsgs.length > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    validateLookupElementbyId () {
        let elementDisplayId = {
            "fedSupplyCode":  this.lang().FEDERAL_SUPPLY_CODE,
            "fedSupplyClass": this.lang().FEDERAL_SUPPLY_CLASSIFICATION,
            "commRefNum":     this.lang().PROCEDURE_CODE,
            "partNumber":     this.lang().PART_NUMBER,
            "toolClass":      this.lang().ASSET_CLASSIFICATION,
            "poNumber":       this.lang().PO_NUMBER_PO_LINE_NUMBER_COMBINATION,
        };
        return elementDisplayId;
    }

    showNextWarningMessage(): boolean {
        if (this.savedDataWarningMsgs.length > 0) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            let notFoundFieldLabels: string[] = [];
            this.savedDataWarningMsgs.forEach(key => {
                let displayId = key;
                let lookUpElement = this.lookUpUIElementById ? this.lookUpUIElementById.get(key) : null;
                if (lookUpElement) {
                    let fieldLabelKey = key == "poNumber" ? "PO_NUMBER_PO_LINE_NUMBER_COMBINATION" : lookUpElement.displayLabelID;
                    displayId = this.lang()[fieldLabelKey];
                } else if ( this.lang()[this.domain.lookUpField[displayId]]) {
                    displayId = this.lang()[this.domain.lookUpField[displayId]];
                }
                notFoundFieldLabels.push(displayId);
            });
            this.warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
            })
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveGtMasterDataToDb();
            return true;
        }
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).trigger('focus');
            $('#newAssetNumberInput').trigger('focus');
            this.focusId = "";
        }
    }

    lockGtMasterRecord(toolNum: string): Promise<RecordLockStatusDTO> {
        if (!this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockGtMaster(toolNum).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockGtMaster(toolNum: string): Promise<RecordLockStatusDTO> {
        if (toolNum) {
            if (this.domain.lockedToolNum != toolNum || this.domain.lockedByOther) {
                let params: RecordLockingRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "lockValue":    toolNum,
                    "businessUnit": this.userData.businessUnit
                };
                return firstValueFrom(this.gtMasterService.lockGtMaster(params)).then( result => {
                    if ( result && result.lockStatus && result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("GT", toolNum);
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(toolNum, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }
                    return result.lockStatus;
                });
            } else {
                return Promise.resolve({});
            }
        } else {
            return Promise.resolve({});
        }
    }

    unlockGtMaster(toolNum: string) {
        let params: RecordLockingRequestDTO = {
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtMasterService.unlockGtMaster(params).subscribe();
        this.updateLockStatus(0, false);
    }

    updateLockStatus(lockSn, lockByOther: boolean) {
        this.domain.lockedToolNum = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    /**Called when user click on Add Data segment from GT Type setup */
    addDataSegment() {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "GT"
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    let warningMessage = this.lang().DUPLICATE_DATA_SEGMENT_IN_TAB;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd);
                    this.GTDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateGtType(this);
                }
            }
        }
    }

    protected isSegmentLabelEditAllowed(): boolean {
        return this.isFromGtMasterUIConfig;
    }

    /**
     * Resets segmentLabelEditEnabled on all elements in the given views.
     * Called after processUILayoutString() because mergeUiLayout() may restore
     * a stale segmentLabelEditEnabled:true from saved layout JSON.
     */
    protected resetSegmentLabelEditEnabled(views: TipQaUiElement[][]): void {
        const allowed = this.isSegmentLabelEditAllowed();
        views.forEach(view => {
            if (view) {
                view.forEach(element => {
                    if (element.isCustomElement) {
                        element.segmentLabelEditEnabled = allowed;
                        if (!allowed) {
                            element.onSegmentLabelEdit = undefined;
                        }
                    }
                });
            }
        });
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(customElement: CustomElementDTO) {
        const elementToView: TipQaUiElement = customElement as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        if (this.isFromGtMasterUIConfig) {
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateGtType(this);
            };
        }
        elementToView.isRequiredIconVisible = true;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.updateGtType(this);
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (let key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        // When Cal Cert is moved from GTDrawerView to criticalView via mergeUiLayout(), Case 4 removes
        // GTDrawerEl from GTDrawerView. createAndLoadLookUpMap() then maps calCertId → mergedCalCert
        // (the criticalView element), NOT GTDrawerEl. refreshAllAttachmentBars() creates a new
        // attachmentSettings object on mergedCalCert. So elementToView (GTDrawerEl) and the
        // lookUpUIElementById entry (mergedCalCert) have DIFFERENT attachmentSettings objects.
        // We must also update the lookUp element so createCustomElemenetDataDto() reads the correct value.
        const lookupEl = this.lookUpUIElementById?.get(elementToView.id ?? elementToView.elementId);
        if (lookupEl && lookupEl !== elementToView && lookupEl.attachmentSettings) {
            lookupEl.attachmentSettings.attachmentGrp = attachmentGrp;
        }
        this.dataModified(this);
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn: number ) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'GT',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.gtMasterService.getMemoText( params )).then( data => {
            if ( data.text ) {
                return data.text;
            }
        } );
    }

    getMemoTextByMtsnForItemMaster( mtsn: number ) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'G',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.gtMasterService.getMemoText( params )).then( data => {
            if ( data.text ) {
                return data.text;
            }
        } );
    }

    updateCustomElementValidations() {
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                const element = this.lookUpUIElementById.get(key);
                if (element.isCustomElement) {
                    if (element.isRequired != element.forceRequired) {
                        element.isRequired = element.forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    /**Save custom element data in DB*/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElemenetDataDto();
        return new Promise((resolve, reject) => {
            if (this.domain.gtMaster.toolNum && dataToSave && dataToSave.length > 0) {
                let params: GtCustomDataSaveRequestDTO = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "toolNum":            this.domain.gtMaster.toolNum,
                    "screenName":         this.currentScreenName
                };
                this.gtMasterService.saveCustomElementDataForGt(params).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        let warningMessage = this.lang()[message] || message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto(): CustomElementDataDTO[] {
        let customElementDataDTO: CustomElementDataDTO[] = [];
        if (this.customElementData) {
            //TODO: Time duration element for NC
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            // eslint-disable-next-line no-redeclare
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {} as any;
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById.get(data.elementId).elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal && !this.customElementMemoUpdating && (!this.lookUpUIElementById.get(data.elementId).textMtsn || 'memoTextOriginal' in this.lookUpUIElementById.get(data.elementId))) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let gtType = this.isFromGtMasterUIConfig ? this.gtTypeDomain.gtType : this.domain.gtType;
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     gtType.gtTypePk,
            "moduleRev":    gtType.typeRev,
            "businessUnit": gtType.businessUnit,
            "moduleName":   "GT",
            "screenName":   this.currentScreenName
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.gtMasterService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    let warningMessage = this.lang()[message] || message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.GTDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }
        let businessUnit  = "";
        if (this.domain.gtMaster && this.domain.gtMaster.businessUnit) {
            businessUnit = this.domain.gtMaster.businessUnit;
        } else {
            businessUnit = this.userData.businessUnit;
        }

        this.clearCustomDataElementValues(elementIdList);

        //No need to call if there are no custom elements in screen
        if (this.domain.gtMaster.toolNum && elementIdList.length > 0 && !this.domain.newRecord()) {
            let params: GtCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "toolNum":      this.domain.gtMaster.toolNum,
                "screenName":   this.currentScreenName,
                "businessUnit": businessUnit
            };
            return this.gtMasterService.getSavedCustomElementDataForGt(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    let warningMessage = this.lang()[message] || message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                        // Trigger change detection after custom elements are loaded
                        this.domain.refreshDataSource.update(val => val + 1);
                    }
                }
            });
        }
    }
    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (elementIdList[i] == this.lookUpUIElementById.get(key).elementId) {
                    switch (this.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById.get(key).attachmentSettings) {
                                this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = null;
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev2'] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb: GtCustomData[], isFlowOver: boolean = false, isfromOtherModule?: boolean) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let value of this.lookUpUIElementById.values() ) {
                    if ( dataFromDb[i].elementId == value.elementId ) {
                        switch ( value.elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                             case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                   if(isFlowOver) {
                                    this.getMemoTextByMtsnForItemMaster( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data;
                                        value.memoTextOriginal = "";
                                        // Trigger change detection after memo text is loaded
                                        this.domain.refreshDataSource.update(val => val + 1);
                                    });
                                   } else {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data;
                                        value.memoTextOriginal = "";
                                        // Trigger change detection after memo text is loaded
                                        this.domain.refreshDataSource.update(val => val + 1);
                                    });
                                   }
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if (dataFromDb[i].attachmentGrp && value.attachmentSettings) {
                                    if (isfromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule("G" as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "GT", this.userData.businessUnit).then(data => {
                                            value.attachmentSettings.attachmentGrp = data;
                                            // Trigger change detection after attachment is copied
                                            this.domain.refreshDataSource.update(val => val + 1);
                                        });
                                    } else {
                                        value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                } else if(value.attachmentSettings) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    } else if(typeof value.elementId == "number" && this.customElementData[value.elementId] && !dataFromDb.find(item => item.elementId === value.elementId)) {
                        this.customElementData[value.elementId] = null;
                        if(value.attachmentSettings) {
                            value.attachmentSettings.attachmentGrp = 0;
                        }
                        if(value.elementType == "radiogroup") {
                            this.customElementData[ value.elementId ] = this.lookUpUIElementById.get(value.elementId).defaultSelectedOption;
                        }
                    }
                }
            }
        }
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let element of this.lookUpUIElementById.keys()) {
            if (this.lookUpUIElementById.get(element).isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = Number.parseInt(this.lookUpUIElementById.get(element).elementId + "");
                spec.isRequired = this.lookUpUIElementById.get(element).isRequired ? "T" : "F";
                spec.segmentLabel = this.lookUpUIElementById.get(element).segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          this.gtTypeDomain.gtType.gtTypePk,
                "moduleRev":         this.gtTypeDomain.gtType.typeRev,
                "moduleName":        "GT",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.currentScreenName,
                "businessUnit":      this.userData.businessUnit
            };
            this.gtMasterService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    let warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    checkNotGoingToLockedState(transitionInfo: StateTransitionInfo) {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum &&
            (!transitionInfo.goingToState.includes("/app/gtmaster") ||
            transitionInfo.goingToState.includes("/app/gtmaster/gtmastergridview") ||
            transitionInfo.goingToState.includes('/app/gtmaster/gtmastertoolusage') ||
            transitionInfo.goingToState.includes('/app/gtmaster/gtmasterviewtransaction') ||
            transitionInfo.goingToState.includes("/app/gtmaster/gtmasterrevisionhistory"))) {
            this.unlockGtMaster(this.domain.gtMaster.toolNum);
            this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
        }
    }

    viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType, drilldownValue2?: string) {
        this.domain.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    drilldownValue2: drilldownValue2,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        const zoomForm = typeof this.zoomMemoForm === 'function'
            ? (this.zoomMemoForm as Signal<TipZoomMemoFormComponent>)()
            : this.zoomMemoForm as TipZoomMemoFormComponent;
        zoomForm.openZoomMemoForm(element)
    }

    gtStatusCodeUpdated() {
        this.domain.gtMaster.gtStatusCodeUpdated = true;
        let result = this.domain.gtMaster.assetStatusList.filter(obj => {
            return obj.gtStatusCode === this.domain.gtMaster.gtStatusCode;
        });
        let gtPwadmin = this.userData.gtData.gtPwadmin || {};
        if (result.length > 0 && (result[0].recalcCalDueChkOutEmp === "T" || result[0].recalcCalDueChkOutSup === "T" || result[0].recalcCalDueTransOut === "T")) {
            this.domain.gtMaster.recalcCalDue = "T";
            if (gtPwadmin && gtPwadmin.allowEditRecalcDueDate == 'F') {
                this.tipSharedService.angularDataService.getCurrentDBTime()
                    .subscribe(data => {
                        // TODO: Fix hlog usage - $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            this.handleValidationErrors(message);
                        } else {
                            this.domain.gtMaster.recalcCalStatusDate = frmtDateToDate(data.currentDate);
                            this.domain.refreshDataSource.update(val => val + 1);
                        }
                    });
            } else {
                this.domain.gtMaster.recalcCalStatusDate = null;
            }
        } else {
            this.domain.gtMaster.recalcCalDue = "F";
            this.domain.gtMaster.recalcCalStatusDate = null;
        }
        this.domain.refreshDataSource.update(val => val + 1);
        // this.domain.gtMaster.recalcCalStatusDate
        //just default record to date no need to force user to put in date
        //this.setElementState("recalcCalStatusDate", gtPwadmin.allowEditRecalcDueDate == 'T' ? 'F' : 'T', "O", this.domain.gtMaster.recalcCalDue);
        this.domain.dispatchEvent('DATA_MODIFIED');
    }

    checkRecordLockStatus(toolNum: string) {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther) || this.domain.wasRecordLockedbyOther) ? true : false;
        this.domain.lockedByOther = false;
        this.domain.wasRecordLockedbyOther = false;
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "moduleCode":   "GT"
        };
        return firstValueFrom(this.gtMasterService.recordLockStatusWithValue(params)).then( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("GT", toolNum).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(toolNum, false);
                    }
                } else {
                    if(previouslock) {
                        this.refreshSelectedRecord();
                    }
                    this.updateLockStatus(0, false);
                }
                return data;
            }
            return null;
        });
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.gtMasterService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockValue, false);
                }
            }
        });
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromGtMasterUIConfig);
    }

    getStockRoomLocationsList() {
        if (!this.domain.gtMaster.stockRoom) {
            this.domain.gtMaster.stockRoom = this.userData.gtData.stockRoom;
        }
        if (!this.domain.gtLocations || this.domain.gtLocations.length == 0 || this.domain.gtLocations[0].gtype != this.domain.gtMaster.gtype || this.domain.gtLocations[0].stockRoom != this.domain.gtMaster.stockRoom) {
            let params: GtLocationRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "rstatus":       "A",
                "stockRoom":    this.domain.gtMaster.stockRoom,
                "gtype":        this.domain.gtMaster.gtype
            };
            this.gtMasterService.listStockRoomLocation(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#warningMessGTMasterIdentification');
                } else {
                    this.domain.gtLocations = data.gtLocationList;
                    const sortedList = [...data.gtLocationList].sort((a, b) => (a.location > b.location) ? 1 : -1);
                    sortedList.unshift({});
                    this.domain.gtMaster.gtLocations = sortedList;
                    if (this.domain.gtMaster.useAssetStockLocRel === "T") {
                        this.filterStockRoomLocation();
                    }
                }
            });
        } else {
            const sortedList = [...this.domain.gtLocations].sort((a, b) => (a.location > b.location) ? 1 : -1);
            sortedList.unshift({});
            this.domain.gtMaster.gtLocations = sortedList;
            if (this.domain.gtMaster.useAssetStockLocRel === "T") {
                this.filterStockRoomLocation();
            }
        }
    }

    filterStockRoomLocation() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
            let params: GtAssetToStockRoomDTO = {
                "toolNum":      this.domain.gtMaster.toolNum,
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit,
            };
            this.gtMasterService.getAssetToStockRoomLocationRelList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal( '#warningMessGTMasterIdentification' );
                    } else {
                        let locations = data.assetToStockRoomLocationList.map(row => row.location);
                        if (!locations.includes(this.domain.gtMaster.location)) {
                            this.domain.gtMaster.location = null;
                        }
                        const filteredLocations = this.domain.gtLocations.filter(row => {
                            return locations.includes(row.location);
                        });
                        filteredLocations.unshift({});
                        this.domain.gtMaster.gtLocations = filteredLocations;
                    }
                });
        }
    }


    getAssetClassificationList() {
        if (!this.domain.assetClassificationList().length) {
            let params: GtToolClassRequestDTO = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listAssetClassification( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.assetClassificationList.set(data.gtToolClassList);
                        this.domain.gtMaster.assetClassificationList = data.gtToolClassList;
                    }
                } );
        } else {
            const sortedList = [...this.domain.assetClassificationList()].sort((a, b) => (a.toolClass > b.toolClass) ? 1 : -1);
            this.domain.gtMaster.assetClassificationList = sortedList;
        }
    }

    getAssetStatusList() {
        if (!this.domain.assetStatusList().length) {
            let params: GetAssetStatusListRequestDTO = {
                "rStatus":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.getAssetStatusList( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.assetStatusList.set(data.statusList);
                        if (this.domain.gtMaster ) {
                            const sortedList = [...data.statusList].sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
                            this.domain.gtMaster.assetStatusList = sortedList;
                        }

                        this.generateListStatusWithRecalDueDate();
                        this.domain.refreshDataSource.update(v => v + 1);
                    }
                } );
        } else {
            if (this.domain.gtMaster ) {
                const sortedList = [...this.domain.assetStatusList()].sort((a, b) => (a.gtStatusCode > b.gtStatusCode) ? 1 : -1);
                this.domain.gtMaster.assetStatusList = sortedList;
            }
            this.generateListStatusWithRecalDueDate();
        }
    }

    getFedSupplyCodeList() {
        if (!this.domain.fedSupplyCodeList) {
            let params: GtFedSupplyCodeRequestDTO = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listFederalSupplyCode( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.fedSupplyCodeList = data.gtFedSupplyCodeList;
                        const sortedList = [...data.gtFedSupplyCodeList].sort((a, b) => (a.fedSupplyCode > b.fedSupplyCode) ? 1 : -1);
                        this.domain.gtMaster.fedSupplyCodeList = sortedList;
                    }
                } );
        } else {
            const sortedList = [...this.domain.fedSupplyCodeList].sort((a, b) => (a.fedSupplyCode > b.fedSupplyCode) ? 1 : -1);
            this.domain.gtMaster.fedSupplyCodeList = sortedList;
        }
    }

    getFedSupplyClassificationList() {
        if (!this.domain.fedSupplyClassificationList) {
            let params: GtFedSupplyClassRequestDTO = {
                "rstatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listFederalSupplyClassification( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.fedSupplyClassificationList = data.gtFedSupplyClassList;
                        const sortedList = [...data.gtFedSupplyClassList].sort((a, b) => (a.fedSupplyClass > b.fedSupplyClass) ? 1 : -1);
                        this.domain.gtMaster.fedSupplyClassificationList = sortedList;
                    }
                } );
        } else {
            const sortedList = [...this.domain.fedSupplyClassificationList].sort((a, b) => (a.fedSupplyClass > b.fedSupplyClass) ? 1 : -1);
            this.domain.gtMaster.fedSupplyClassificationList = sortedList;
        }
    }

    getSecurityClassificationList() {
        if (!this.domain.securityClassificationList) {
            let params: GtIndustrialSecClassRequestDTO = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterService.listIndustrialSecurityClassification( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        this.domain.securityClassificationList = data.gtIndustrialSecClassList;
                        const sortedList = [...data.gtIndustrialSecClassList].sort((a, b) => (a.industrialSecClass > b.industrialSecClass) ? 1 : -1);
                        this.domain.gtMaster.securityClassificationList = sortedList;
                    }
                } );
        } else {
            const sortedList = [...this.domain.securityClassificationList].sort((a, b) => (a.industrialSecClass > b.industrialSecClass) ? 1 : -1);
            this.domain.gtMaster.securityClassificationList = sortedList;
        }
    }

    generateListStatusWithRecalDueDate() {
        this.recalStatusList = [];
        this.recalStatusList = this.domain.assetStatusList().filter(row => row.recalcCalDueChkOutEmp == 'T' || row.recalcCalDueChkOutSup == 'T' || row.recalcCalDueTransOut == 'T').map(ele => ele.gtStatusCode);
    }

    clickWarningYes() {
        this.savedDataWarningMsgs = [];
        hideModal('#warningMessYesNoGtIdent');
        this.showNextWarningMessage();
    }

    clickWarningNo() {
        hideModal('#warningMessYesNoGtIdent');
        this.doFocus();
    }

    updateGtType(self) {
        // placeholder method.
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.fetchRecordLockStatusWithValue(data.lockValue, "GT")
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.isLocked && data.lockedBy == this.userData.loginId && data.lockedInOtherSession === 'T') {
                            this.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.resetEditFlags();
                            });
                            this.setScreenViewOnly(true);
                            this.updateLockStatus(0, true);
                        } else {
                            this.updateLockStatus(data.lockValue, false);
                        }
                    }
                });
        }
    }

    fetchRecordLockStatusWithValue(sn: string, moduleCode: string) {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    sn,
            "moduleCode":   moduleCode
        };
        return firstValueFrom(this.gtMasterService.recordLockStatusWithValue(params));
    }

    resetEditFlags() {
        this.domain.newRecord.set(false);
        this.domain.recordEdited.set(false);
    }

    getCurrentDate() {
        let currentDate = dateToFrmtDate(new Date());
        return currentDate;
    }

    navToFormViewTab( forceReload?: boolean, params? ) {
        let pagePath = '/app/gtmaster/gtmasteridentification';
        if (forceReload) {
            this.navigateWithReload(pagePath, params || {});
        } else {
            this.navigate([pagePath], params || {});
        }
    }

    dataModified(self) {
        // placeholder method
    }

    updateDateFreqChanged() {
        if (this.domain.gtMaster?.frequency !== this.domain.currentSelectedRecord()?.frequency) {
            this.domain.gtMaster.freqChangeDate = this.getCurrentDate();
        }
    }

    tabShouldDisplay(tabAccessKey) {
        let shouldShow = lodash.get(this.userData.gtData.gtAccessMap[tabAccessKey], "accessType", null);
        return (shouldShow == 'E' || shouldShow == 'V') ? true : false;

    }

    getDefaultToolNum(): string {
        let toolNum = '';
        if (this.domain.gtType.autoSequenceToolnumbers == "T") {
            if (this.domain.gtType.toolNumPrefix) {
                toolNum = this.domain.gtType.toolNumPrefix + '-';
            }

            toolNum += 'NEW';
        }

        return toolNum;
    }

    isToolNumEditable(): boolean {
        return this.domain.gtType.autoSequenceToolnumbers != "T" || this.domain.gtType.forceAutoSequenceUse != "T";
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        let dmAttachmentSettings: TipAttachmentSettings[] = [];

        if (this.domain.commentAttachment) {
            const commentSettings = this.domain.commentAttachment.settings();
            this.domain.commentAttachmentSettings = {
                ...commentSettings,
                prevAttachGrp: commentSettings.attachmentGrp,
                attachmentGrp: this.domain.gtMaster.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.gtMaster.toolNum,
                    null, "Identification Comments", null)
            };
            dmAttachmentBarComponents.push(this.domain.commentAttachment);
            dmAttachmentSettings.push(this.domain.commentAttachmentSettings);
        }
        if (this.domain.toolLimitationAttachment) {
            const toolLimitationSettings = this.domain.toolLimitationAttachment.settings();
            this.domain.toolLimitationAttachmentSettings = {
                ...toolLimitationSettings,
                prevAttachGrp: toolLimitationSettings.attachmentGrp,
                attachmentGrp: this.domain.gtMaster.toolLimitationAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.gtMaster.toolNum,
                    null, "Asset Limitation Comments", null)
            };
            dmAttachmentBarComponents.push(this.domain.toolLimitationAttachment);
            dmAttachmentSettings.push(this.domain.toolLimitationAttachmentSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        if (dmAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;

        let request: GtMasterRequestDTO = {
            "toolNum":      this.domain.gtMaster.toolNum,
            "businessUnit": this.userData.businessUnit
        };

        this.gtMasterService.getGTMasterRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.gtMaster = data;
                    this.domain.currentSelectedRecord.set(data);
                    this.domain.headerToolNum = this.domain.currentSelectedRecord()?.toolNum;
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                }
            });

    }

    getGtMasterListData(params: QueryRequestDTO) {
        return this.angularDataService.queryGtMaster(params).pipe(
            map(res => res.body)
        );
    }

    override hasUnsavedChanges(): boolean {
        $log.info("GT Master hasUnsavedChanges called - newRecord:", this.domain.newRecord(), "recordEdited:", this.domain.recordEdited());
        // Check if user is currently creating or updating a GT Master record
        if (this.domain.newRecord() || this.domain.recordEdited()) {
            $log.info("GT Master has unsaved changes - creating/updating flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking GT Master records on confirmed exit");
        // Unlock the current record if it exists and is locked in current session
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && this.domain.lockedToolNum) {
            this.unlockGtMaster(this.domain.gtMaster.toolNum);
        }
    }
}
