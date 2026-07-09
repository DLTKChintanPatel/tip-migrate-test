import { Router } from '@angular/router';
import { signal, inject } from '@angular/core';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { StateInfoService } from "src/sm_client/app/common/stateInfoService/stateInfoService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController, { AttachmentModuleName } from "../baseComponent.controller";
import {  ComplaintHandlingDomain } from "./complaintHandling.domain";
import { ComplaintHandlingService } from "./complaintHandling.service";
import lodash from 'lodash';
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "../common/enums-angular";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import $log from 'hlog';
import { ChListDTO } from "../../common/dataservice/dto/chListDTO.model";
import { ChIdentification } from "../../common/dataservice/domain/chIdentification.model";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { ChCca } from "src/sm_client/app/common/dataservice/domain/chCca.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import { ComplaintCleanupRequestDTO } from "src/sm_client/app/common/dataservice/dto/complaintCleanupRequestDTO.model";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { ComplaintHandlingDTO } from "src/sm_client/app/common/dataservice/dto/complaintHandlingDTO.model";
import { ChProductComplaintDTO } from "src/sm_client/app/common/dataservice/dto/chProductComplaintDTO.model";
import { ChEvaluationDTO } from "src/sm_client/app/common/dataservice/dto/chEvaluationDTO.model";
import { LinkedCaCreationParams } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component";
import { ChProductDTO } from "src/sm_client/app/common/dataservice/dto/chProductDTO.model";
import { ChComplaintDTO } from "src/sm_client/app/common/dataservice/dto/chComplaintDTO.model";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { TipZoomMemoFormComponent, ZoomElementDataType } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { ChCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model";
import { ChCustomData } from "src/sm_client/app/common/dataservice/domain/chCustomData.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ChCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataSaveRequestDTO.model";
import { NcCustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomElementDataDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { ChTypeDomain } from "./chAdministration/chModuleSetup/chType/chType.domain";
import { CorrectiveActionRequestDTO } from "../../common/dataservice/dto/correctiveActionRequestDTO.model";
import { ChSerialEvaluation } from "../../common/dataservice/domain/chSerialEvaluation.model";
import { ChSerialProductDTO } from "../../common/dataservice/dto/chSerialProductDTO.model";
import { ReassignChRequestDTO } from "../../common/dataservice/dto/reassignChRequestDTO.model";
import { ReassignFindFormReassignEvent } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { hideModal } from "../../utils/htmlComponentUtils";
import { LinkedNcCreationParams } from "../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";

export type ExtendedChRecordType = ChIdentification & ChProductDTO & ChComplaintDTO;

export class ComplaintHandlingCommonController extends BaseComponentController {

    private featureFlagService = inject(FeatureFlagService);
    focusId: string;
    currentStateName: string;
    previousStateName: string;
    stateInfoService: StateInfoService;
    messageDialogBoxService: MessageDialogBoxService;
    chRecord: ChIdentification;
    chType: string;
    chTypeObject: ChType;
    chData: ComplaintHandlingDTO;
    chDataCopy: ComplaintHandlingDTO;
    currentNumber = signal<number>(-1);
    sortableOptionsCHDrawer = signal<TipUiSortableOptions>({});
    CHDrawerView = signal<TipQaUiElement[]>([]);
    receiving: boolean;
    updating: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    isCreateApprovalGroup = signal<boolean>(false);

    dataSegmentFindFormComponent = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    customElementData: any;
    customDataDivArray: TipQaUiElementId[];

    zoomMemoFormComponent = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    zoomElement: ZoomElementDataType;
    goingToStateWithoutSaving: string;
    serialToCreateNc: ChSerialEvaluation[];
    chDomainData: ComplaintHandlingDTO;

    ncIdentificationStateRedirectionParams: {
        ncsn?: number;
        stateToReturn?: string;
        ncCreatingFromCH?: boolean;
        fromModule?: string;
    } = {};
    fiveWhyPopUpTitle: string;
    recordLockIsProcessing: boolean = false;

    constructor(public name: string, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public complainthandlingservice: ComplaintHandlingService, public chTypeDomain: ChTypeDomain, router: Router) {
            super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
            this.stateInfoService = tipSharedService.stateInfoService;
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    onInit() {
        super.onInit();
        this.currentStateName = this.stateInfoService.getCurrentState();
        this.previousStateName = this.stateInfoService.getPreviousState();
        this.domain.allAttachmentBarComponents = [];

        this.getPwadmin();
        this.getCaPwadmin();
        this.getNcPwadmin();

        this.setReassignButton();
        this.domain.userHasEditAccess.set(this.getUserHasEditAccess());
        this.domain.userHasViewAccessForChType = this.getUserHasViewAccessForChType();
        this.domain.relatedChTypeAllowsEdit.set(this.getChTypeAllowEdit());
        this.setViewAccessFlagsForTheTasbs();

        if (this.previousStateName.includes('nonconformance') && this.domain.chData?.chRecord?.chsn) {
            this.setRecord(this.domain.chData.chRecord);
        }
        if (!this.previousStateName.includes('/app/complainthandling')) {
            this.domain.clearOnStateChange();
        }
    }

    setViewAccessFlagsForTheTasbs(): void {
        let menuMap = this.userData.menuAccessMap;
        this.domain.userCanViewProduct.set(menuMap.CHtsProduct503 && (menuMap.CHtsProduct503.accessType == 'E' || menuMap.CHtsProduct503.accessType == 'V'));
        this.domain.userCanViewComplaint.set(menuMap.CHtsComplaint503 && (menuMap.CHtsComplaint503.accessType == 'E' || menuMap.CHtsComplaint503.accessType == 'V'));
        this.domain.userCanViewEvaluation.set(menuMap.CHtsEvaluation503 && (menuMap.CHtsEvaluation503.accessType == 'E' || menuMap.CHtsEvaluation503.accessType == 'V'));
        this.domain.userCanViewCCA.set(menuMap.CHtsCause503 && (menuMap.CHtsCause503.accessType == 'E' || menuMap.CHtsCause503.accessType == 'V'));
        this.domain.userCanViewApprovals.set(menuMap.CHtsApprovals503 && (menuMap.CHtsApprovals503.accessType == 'E' || menuMap.CHtsApprovals503.accessType == 'V'));
        this.domain.userCanViewClosure.set(menuMap.CHtsClosure503 && (menuMap.CHtsClosure503.accessType == 'E' || menuMap.CHtsClosure503.accessType == 'V'));
    }

    getUserHasEditAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.CHfrmChProcess502) && this.userData.menuAccessMap.CHfrmChProcess502.accessType == 'E');
    }

    getUserHasViewAccessForChType(): boolean {
        let accessType: string = lodash.get(this, "userData.menuAccessMap.CHfrmChType506.accessType", null);
        return accessType == 'V';
    }

    setReassignButton(): void {
        this.currentStateName = this.stateInfoService.getCurrentState();
        this.domain.setReassignEnabled(this.domain.userHasEditAccess() && this.currentStateName.indexOf('chlist') == -1
        && !this.domain.chData?.chRecord?.isChViewOnly
        && !this.domain.lockedByOther() && this.domain.chData?.chRecord?.chStatus != 'CLS'
        && this.domain.getPwadmin() && this.domain.getPwadmin().alwReassign == "T" && this.domain.relatedChTypeAllowsEdit());
    }

    getPwadmin(): void {
        if (lodash.isEmpty(this.domain.getPwadmin())) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.complainthandlingservice.getChPwAdmin(params)
                .subscribe(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setPwadmin(data.chPwadmin);
                    }
                });
        }
    }

    getCaPwadmin(): void {
        if (lodash.isEmpty(this.domain.caPwadmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.complainthandlingservice.getCaPwAdmin(params).subscribe(data => {
                $log.info('get ca pwadmin: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.caPwadmin = data.caPwadmin;
                }
            });
        }
    }

    getNcPwadmin(): void {
        if (lodash.isEmpty(this.domain.ncPwadmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.complainthandlingservice.getNcPwAdmin(params)
                .subscribe(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.ncPwadmin = data.ncPwAdmin;
                    }
                });
        }
    }

    async setRecord(record: ChListDTO, skipBroadcast?: boolean): Promise<void> {
        if (!record) {
            return;
        }
        this.domain.relatedChTypeAllowsEdit.set(this.getChTypeAllowEdit());
        this.setReassignButton();
        const request: ChRecordGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   record.businessUnit,
            "chsn":           record.chsn,
            "chnumber":       record.chNumber,
            "securityGroups": this.userData.securityGroups,
            "isChViewOnly":   record.isChViewOnly
        };
        const data = await firstValueFrom(this.complainthandlingservice.getChRecord(request));
        if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.domain.setChData(data);
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        this.setHeaderInfo(data.chRecord);
        this.domain.setChType(data.chRecord.chType);
        this.domain.chTypeObject = data.chTypeObject;
        if (!skipBroadcast) {
            this.domain.dispatchEvent("CH_RECORD_CHANGED");
        }
    }

    getChTypeAllowEdit(): boolean {
        return (!this.domain.chData || !this.domain.chData.chRecord
                    || this.userData.allowDenyMap.CHTypesEdit.includes(this.domain.chData.chRecord.chType));
    }

    allowReverse(): boolean {
        let row: ChListDTO = this.domain.chData?.chRecord;
        if (!row) {
            return false;
        }
        if (row.chStatus === 'NEW' || row.chStatus === 'VD') {
            return false;
        }
        if (this.domain.lockedByOther()) {
            return false;
        }
        if ((this.domain.getPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.alwRvrsFromCls !== 'T')) && row.chStatus === 'CLS') {
            return false;
        }

        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WE' &&
            !(this.checkCurrentPage('evaluation') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        // $log.info('getChData: ',  this.domain.getChData());
        // $log.info('CHTypeObject: ',  this.domain.getChData().chTypeObject);
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca != 'T') ||
                    this.checkCurrentPage('approvals') ||
                    this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }

        if (this.domain.getPwadmin().alwRvrsRvsOther === 'T' && row.chStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe != 'T') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca != 'T') ||
                (this.checkCurrentPage('approvals') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWa != 'T') ||
                this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwadmin().alwRvrsRvsCls === 'T' && row.chStatus === 'CLS' &&
            !(this.checkCurrentPage('list') ||
                (this.checkCurrentPage('evaluation') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWe == 'F') ||
                (this.checkCurrentPage('causecorrectiveaction') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWca == 'F') ||
                (this.checkCurrentPage('approvals') &&
                    this.domain.getChData() &&
                    this.domain.getChData().chTypeObject &&
                    this.domain.getChData().chTypeObject.activateWa == 'F') ||
                this.checkCurrentPage('actionhistory')) &&
            this.domain.getChData() && this.domain.getChData().chTypeObject && this.domain.getChData().chTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    allowSubscription(): boolean {
        return  this.domain.userHasEditAccess() && this.domain.headerInfo.chSubscriptionChsn && this.domain.getPwadmin() && (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwadmin().allowSubscribeAllLogin === 'T')
                    && this.domain.relatedChTypeAllowsEdit();
    }

    allowNcCreate(): boolean {
        let result: boolean = false;
        if (this.domain.ncPwadmin &&
                this.domain.ncPwadmin.allowDocumentCreation == 'T' &&
                this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.usingNcTrace == 'T' &&
                this.domain.userHasEditAccess() &&
                !this.domain.lockedByOther() &&
                (this.domain.chData.chRecord.chStatus == 'WE' || this.domain.chData.chRecord.chStatus == 'WCA') &&
                this.domain.chData.chProductComplaint && this.domain.chData.chProductComplaint.length > 0 &&
                (this.checkCurrentPage('chcausecorrectiveaction') || this.checkCurrentPage('chclosure') || this.checkCurrentPage('chevaluation') || this.checkCurrentPage('chproductcomplaint')) &&
                this.domain.relatedChTypeAllowsEdit()
                && this.userData.businessUnitObj.buIsMasterBu == 'F'
                && !this.domain.isChUpdating()) {
            result = true;
        }
        return result;
    }

    allowCaCreate(): boolean {
        return (
            (this.domain.caPwadmin &&
                this.domain.caPwadmin.allowDocumentCreation == 'T' &&
                this.domain.chData && this.domain.chData.chTypeObject && this.domain.chData.chTypeObject.usingCaTrace == 'T' &&
                this.domain.userHasEditAccess() &&
                !this.domain.lockedByOther() &&
                (this.domain.chData.chRecord.chStatus == 'WE' || this.domain.chData.chRecord.chStatus == 'WCA') &&
                (this.checkCurrentPage('chcausecorrectiveaction') || this.checkCurrentPage('chclosure') || this.checkCurrentPage('chevaluation') || this.checkCurrentPage('chproductcomplaint')) &&
                this.domain.chData.chProductComplaint && this.domain.chData.chProductComplaint.length > 0) ? true : false &&
                this.domain.relatedChTypeAllowsEdit());
    }

    checkCurrentPage(pageName: string): boolean {
        return this.tipSharedService.stateInfoService.getCurrentState().indexOf(pageName) != -1;
    }

    //Set the header information
    setHeaderInfo(rowData: ChIdentification): void {
        if (rowData) {
            this.domain.headerInfo.revision = rowData.revision;
            this.domain.headerInfo.chStatus = rowData.chStatus;
            this.domain.headerInfo.chType = rowData.chType;
            this.domain.headerInfo.chTypeRev = rowData.chTypeRev;
            this.domain.headerInfo.whoModified = rowData.whoModified;
            this.domain.headerInfo.dateModified = dateToFrmtDate(rowData.dateModified);
            this.domain.headerInfo.chWhoResp = rowData.chWhoResp;
            this.domain.headerInfo.chSupplier = rowData.chSupplier;
            this.domain.headerInfo.siteCode = rowData.siteCode;
            this.domain.headerInfo.businessUnit = rowData.businessUnit;
            this.domain.headerInfo.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "";
            this.domain.headerInfo.chnumber = (rowData.chNumber ? rowData.chNumber : rowData.chnumber);
            this.domain.headerInfo.chsn = rowData.chsn;
            this.domain.headerInfo.chSubscriptionChsn = rowData.chsn;
            this.domain.headerInfo.keyDataChsn = rowData.chsn;
            this.domain.headerInfo.chDateCreat = dateToFrmtDate(rowData.chDateCreat);
            this.domain.headerInfo.dateComplaint = dateToFrmtDate(lodash.get(this.domain.getChData(), "chProductComplaint[0].complaint.dateOfIncident", null));
        }
    }

    emptyHeaderInfo(): void {
        this.domain.headerInfo = {};
    }

    getPaddedSn(chsn: number): string {
        if (chsn != null) {
            let padding = "00000000";
            let paddedChsn = padding.substring(chsn.toString().length) + chsn;
            return paddedChsn;
        } else {
            return "";
        }
    }

    objectIsEmpty(obj: any): boolean {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getCHLine(lines: ChCca[], currentLetter: string): ChCca {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].chLetter === currentLetter) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    getNumberFromLetter(letter: string): number {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestCHLine(lines: ChCca[]): ChCca {
        if (lines && lines.length > 0) {
            let largestCHLineIndex: number = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].chLetter) > this.getNumberFromLetter(lines[largestCHLineIndex].chLetter)) {
                    largestCHLineIndex = i;
                }
            }
            return lines[largestCHLineIndex];
        }
        return {};
    }

    getMessageOrException(message: string): string {
        if (message) {
            if (message.indexOf("exception") >= 0) {
                return message;
            } else {
                return this.lang()[message];
            }
        } else {
            return null;
        }
    }

    unlockCh(chsn: number, cleanup?: boolean): void {
        // if ( this.domain.lockedChsn != 0 ) {
        if (chsn != 0) {
            let params: ChRecordGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "chsn":         chsn,
            };

            this.complainthandlingservice.unlockCh(params, cleanup).subscribe(() => {});
            this.updateLockStatus(0, false);
        }
    }

    lockChRecord(casn: number): Promise<RecordLockStatusDTO> {
        if (this.domain.lockedChsn() != casn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockCh(casn).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockCh(chsn: number): Promise<RecordLockStatusDTO> {
        if (chsn) {
            let params: ChRecordGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "chsn":         chsn,
            };
            let self = this;
            return firstValueFrom(this.complainthandlingservice.complaintHandlingLock(params)).then( result => {
                $log.info("lockCh result: ", result);
                if ( result && result && result.lockStatus ) {
                    self.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), result.lockStatus);
                    if ( result && result && result.lockStatus && result.lockStatus.lockedBy == self.userData.loginId) {
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return self.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE"), MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == MESSAGE_DIALOG_BOX.YES) {
                                    return self.updateRecordLockWithNewSession("CH", chsn).then(() => {
                                        self.setReassignButton();
                                        return result.lockStatus;
                                    });
                                } else {
                                    self.updateLockStatus(0, true);
                                    self.setReassignButton();
                                }
                                result.lockStatus;
                            });
                        } else {
                            self.updateLockStatus(chsn, false);
                            self.setReassignButton();
                        }
                    } else {
                        self.updateLockStatus(0, true);
                        self.setReassignButton();
                    }
                    return result.lockStatus;
                }

                return null;
            });
        }
    }

     // Return memotext for mtsn from other modules
     getMemoTextByMtsnFromOtheModule(mtsn: number, moduleName: string): Promise<MemoResponseDTO> {
        let ncParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.complainthandlingservice.getMemoText(ncParams)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
        let ncParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'CH',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.complainthandlingservice.getMemoText(ncParams)).then(data => {
            return data ? data : null;
        });
    }

    checkRecordLockStatus(chsn: number): Promise<RecordLockStatusDTO> {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther());
        this.domain.lockedByOther.set(false);
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       chsn,
            "moduleCode":   "CH"
        };
        return firstValueFrom(this.complainthandlingservice.recordLockStatus(params)).then( result => {
            if (result) {
                if ( result.isLocked && result.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), result);
                    this.updateLockStatus(0, true);
                } else if ( result.isLocked && result.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), result);
                    if (result.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE"), MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("CH", chsn).then(() => {
                                    return result;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result;
                        });
                    } else {
                        this.updateLockStatus(chsn, false);
                    }
                } else {
                    this.domain.recordLockStatusMessage = '';
                    this.updateLockStatus(0, false);
                    if(previouslock) {
                        this.refreshSelectedRecord();
                    }
                }
                this.setReassignButton();
                return result;
            }
            return null;
        });
    }

    setScreenViewOnly(value: boolean) {
        // this is a placeholder, this child class should implement this
    }

    onNotificationArrived(data: RecordLockStatusDTO): void {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message: string = generateRecordLockInfoMessage(this.lang(), data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther.set(true);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CH", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        } else {
            this.domain.lockedByOther.set(false);
        }
        this.setReassignButton();
    }

    updateLockStatus(lockSn: number, lockByOther: boolean): void {
        this.domain.lockedChsn.set(lockSn);
        this.domain.lockedByOther.set(lockByOther);
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<any> {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.complainthandlingservice.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }


    subscribeRecordLockUpdate(record: ChIdentification): void {
        if (this.notificationService) {
            if (record && record.chsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("CH" + record.chsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("CH" + record.chsn + this.userData.businessUnit, this);
        }
    }

    saveAndCleanup(request: ComplaintCleanupRequestDTO, cleanup: boolean) {
        this.chDataWasSaved();
        return this.complainthandlingservice.saveAndCleanupCh(request, cleanup);
    }

    resetEditFlags(): void {
        this.domain.isChUpdating.set(false);
        this.domain.isChCreating.set(false);
    }

    chDataWasSaved() {
        this.resetEditFlags();
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        if (this.domain.chData?.chRecord?.chsn) {
            this.unlockCh(this.domain.chData.chRecord.chsn);
        }
        if (this.domain.externalDomain) {
            this.domain.externalDomain.refreshData = true;
        }
        this.domain.serialsAddedToCh = false;
    }

    navigateToPage(pageName: string, params?: any, reloadPage?: boolean): void {
        let pagePath: string = lodash.cloneDeep(this.currentStateName);
        if (pagePath.indexOf('app/complainthandling') != -1) {
            pagePath = '/app/complainthandling/' + pageName;
        } else {
            pagePath = '/app/shopfloorexecution/sfecomplainthandling/sfe' + pageName;
        }
        const targetRoute = pagePath;
        if (reloadPage) {
            this.navigateWithReload(targetRoute, params);
        } else {
            this.navigate([targetRoute], params );
        }
    }

    showInfoDrillDown(caption: string, params: InfoDrilldownRequestDTO): void {
        this.domain.infoDrillDownComponent.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params);
            })
    }

    getAttachmentSettings(isFieldReadOnly: boolean): TipAttachmentSettings {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly":          isFieldReadOnly,
            "moduleType":          "CH",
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

     //This method is currently commented because everywhere the method being called is currently commented
    // saveChType() {
    //     let params = {
    //         "chType":       this.chType,
    //         "businessUnit": this.userData.businessUnit
    //     };

    //     return this.angularDataService.saveUpdateChType(params).then(data => {
    //         if (data.data.message) {
    //             this.messageDialogBoxService.show(this.getVariMessage(data.data.message), MESSAGE_DIALOG_BOX.OK);
    //             return false;
    //         } else {
    //             if (data.data.chType) {
    //                 this.domain.setChType(data.data.chType);
    //                 this.domain.setChTypeObject(data.data);
    //                 this.chType = this.domain.getChType();
    //                 this.chTypeObject = this.domain.getChTypeObject();
    //                 this.chTypeDomain.currentSelectedRecordOriginalData = this.chTypeObject;
    //                 this.chTypeDomain.convertDataForUi(this.chTypeDomain.currentSelectedRecordOriginalData);
    //                 this.chTypeDomain.currentSelectedRecord = lodash.cloneDeep(this.chTypeDomain.currentSelectedRecordOriginalData);
    //                 this.chTypeDomain.updateChTypeGridData();
    //                 this.chTypeDomain.clearFlags();
    //             }
    //             return true;
    //         }
    //     });
    // }

    getChProductComplaint(index: number): ChProductComplaintDTO {
        // this.resetMemoTextFlags();
        if (index > -1) {
            if (this.chData.chProductComplaint && this.chData.chProductComplaint.length > 0) {
                this.domain.currentNumber.set(index);
                return this.chData.chProductComplaint[index];
            }
        }
        this.domain.currentNumber.set(-1);
        return {};
    }

    getChEvaluation(index: number): ChEvaluationDTO {
        // this.resetMemoTextFlags();
        if (index > -1) {
            if (this.chData.chEvaluation && this.chData.chEvaluation.length > 0) {
                this.domain.currentNumber.set(index);
                return this.chData.chEvaluation[index];
            }
        }
        this.domain.currentNumber.set(-1);
        return {};
    }

    canEditThisRecord(record: ChIdentification): boolean {
        let setup: ChType = this.domain.getChData().chTypeObject;
        let currentLoginId: string = this.userData.loginId;
        return !(record && setup && currentLoginId && record.chStatus == 'WCL' && setup.restrictCls == 'T' && currentLoginId != record.chWhoResp);
    }

    navigateToIdentification(params: any, reload?: boolean): void {
        // this.navigate(['/app/complainthandling/chidentification'], { queryParams: params });
        this.navigateToPage('chidentification', params, reload);
    }

    getSortableOptionsProperties(view: TipQaUiElement[], updateTypeFunc: Function): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    console.log("RECEIVING");
                    view.map((i)=> {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    updateTypeFunc();
                }
                this.updating = false;
            }
        };
    }

    zoomMemoEvent(e: Event, element: TipQaUiElement): void {
        this.openZoomMemoForm(element);
    }

    openZoomMemoForm(element: TipQaUiElement): void {
        this.zoomElement = element;
        this.zoomElement.textValue = element.dataSource[element.bindValue];
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoForm => {
            zoomMemoForm.openZoomMemoForm(this.zoomElement);
        });
    }

    //  /**Called when user click on Add Data segment from CH Type setup */
    addDataSegment(): void {
        this.dataSegmentFindFormComponent.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "CH"
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRows: DataSegmentFindFormEvent): void {
        let selectedElements = lodash.size(selectedRows) > 0 ? selectedRows: null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB")
                        , MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true);
                    // newElementToAdd.isRequired = 'T';
                    this.CHDrawerView.update(view => [...view, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    if (this.name == "chClosure") {
                        this.chTypeDomain.recordEdited = true;
                    } else {
                        this.domain.updateChType();
                    }
                }
            }
        }
    }

    protected isSegmentLabelEditAllowed(): boolean {
        return this.domain.isFromChUIConfig;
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

    // /**Call this function for each custom element */
    prepareElementToDisplay(element: CustomElementDTO, isFieldReadOnly: boolean = false): TipQaUiElement {
        let elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        isFieldReadOnly = this.domain.isFromChUIConfig || isFieldReadOnly;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.domain.updateChType();
            };
        }
        elementToView.isRequiredIconVisible = true;

        if (this.name == "chIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }

        if (this.domain.isFromChUIConfig) {
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.domain.updateChType();
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEvent = this.startStampClickEvent.bind(this);
        }

        if (this.name == "chIdentification") {
            elementToView.isFlowOverIconVisible = true;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataSegmentElementModified.bind(this);
        elementToView.zoomMemoEvent = this.zoomMemoEvent.bind(this);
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
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataSegmentElementModified();
    }

    dataSegmentElementModified(): void {
        this.domain.dispatchEvent("DATA_SEGMENT_ELEMENT_MODIFIED");
    }

    // /**Load custom element in screen */
    loadCustomElements(): Promise<void> {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.chTypeObject.chTypeKey,
            "moduleRev":    this.chTypeObject.typeRev,
            "moduleSn":     this.chRecord ? this.chRecord.chsn : 0,
            "businessUnit": this.chRecord ? this.chRecord.businessUnit : "",
            "moduleName":   "CH",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.complainthandlingservice.getAllCustomElements(params))
                .then(data => {
                    let message: string = data.message;
                    if (message) {
                        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.customDataDivArray = [];
                        if (lodash.size(data.elements) > 0) {
                            this.hasCustomElement = true;
                            this.isCustomElementUpdated = false;
                            for (let i = 0; i < data.elements.length; i++) {
                                data.elements[i].isCustomElement = true;
                                let newElement: TipQaUiElement = this.prepareElementToDisplay(data.elements[i]);
                                this.CHDrawerView.update(view => [...view, newElement]);
                                this.customDataDivArray.push(newElement.id);
                            }
                        }
                    }
            });
        }
    }

    // /**Get custom element data from DB */
    loadCustomElementsData(chLetter?: string): Promise<void> {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
                }
            }
        }

        if (this.chRecord && this.chRecord.chsn && elementIdList.length > 0) {
            let params: ChCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "chsn":         this.chRecord.chsn,
                "screenName":   this.name,
                "chLetter":     chLetter,
                "businessUnit": this.chRecord.businessUnit
            };
            return firstValueFrom(this.complainthandlingservice.getSavedCustomElementDataForCh(params))
                .then(data => {
                    let message = data.message;
                    if (message) {
                        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.customElementsData) {
                            this.assignCustomDataToElement(data.customElementsData);
                        }
                    }
                    Promise.resolve([]);
            });
        }
    }

    // /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: ChCustomData[], moduleName?: string, isFromOtherModule?: boolean): any {
        if (lodash.size(dataFromDb) > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let value of this.lookUpUIElementById.values()) {
                    if (dataFromDb[i].elementId == value.elementId as number) {
                        switch (value.elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    if (isFromOtherModule) {
                                        this.getMemoTextByMtsnFromOtheModule(dataFromDb[i].textMtsn, moduleName).then(data => {
                                            value.memoTextOriginal = lodash.cloneDeep(this.customElementData[dataFromDb[i].elementId]);
                                            this.customElementData[dataFromDb[i].elementId] = data.text;
                                        });
                                    } else {
                                        this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                            this.customElementData[dataFromDb[i].elementId] = data.text;
                                            value.memoTextOriginal = lodash.cloneDeep(this.customElementData[dataFromDb[i].elementId]);
                                        });
                                    }
                                    value.textMtsn = dataFromDb[i].textMtsn;
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                    value.memoTextOriginal = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    if (isFromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule(moduleName as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "CH", this.userData.businessUnit).then(data => {
                                            value.attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                }
                                break;
                            case 'number':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.customElementData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
            return this.customElementData;
        }
    }

    // /**Save custom element data in DB*/
    saveCustomElementsData(chLetter?: string): void {
        let dataToSave: NcCustomElementDataDTO[] = this.createCustomElemenetDataDto();
        if (this.chRecord && this.chRecord.chsn) {
            let params: ChCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "chsn":               this.chRecord.chsn,
                "screenName":         this.name,
                "chLetter":           chLetter
            };
            this.complainthandlingservice.saveCustomElementDataForCh(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    // /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto(): NcCustomElementDataDTO[] {
        let customElementDataDTO: NcCustomElementDataDTO[] = [];
        if (this.customElementData) {
            //TODO: Time duration element for CH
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
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: NcCustomElementDataDTO = {};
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
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal) {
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
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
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

    updateCustomElementValidations(): void {
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value.isCustomElement) {
                    if (value.isRequired != value.forceRequired) {
                        value.isRequired = value.forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                    if ( this.name == "chIdentification") {
                        if (value.orignalCanFlowOver != value.canFlowOver) {
                            value.orignalCanFlowOver = value.canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    // /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation(): void {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = (value.elementId) as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                spec.segmentLabel = value.segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          this.chTypeObject.chTypeKey,
                "moduleRev":         this.chTypeObject.typeRev,
                "moduleName":        "CH",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.complainthandlingservice.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    startStampClickEvent(e: Event, element: TipQaUiElement): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.domain.dispatchEvent("CUSTOM_DATE_TIME_MODIFIED");
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent("CUSTOM_DATE_TIME_MODIFIED");
            }
        }
    }

    createCa(currentNumber: number): void {
        let currentChEvaluation: ChEvaluationDTO = this.getChEvaluation(currentNumber);
        let chEvaluations: ChEvaluationDTO[] = [];
        chEvaluations.push(currentChEvaluation);
        let chProductComplaint: ChProductComplaintDTO = this.getChProductComplaint(currentNumber);
        let chRecord: ExtendedChRecordType = Object.assign({}, chProductComplaint.product, chProductComplaint.complaint, this.chRecord);

        let propertyMapObj: any = {
            "caPn":                 "partNumber",
            "workOrder":            "workOrder",
            "caContract":           "contract",
            "caModelNumber":        "productModelNum",
            "caProject":            "project",
            "caLocation":           "locationCode",
            "caProgramCode":        "programCode",
            "caSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "chsn",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "orgSalesOrderNumber",
            "salesOrderLineNumber": "orgSalesOrderLineNumber",
            "workSupervisor":       "workSupervisor",
            "caLotQty":             "chQtyCh",
            "caSummary":            "chSummary"
        };
        let params: LinkedCaCreationParams = {
            "parentRecord":      chRecord,     //Object from where you want to copy data to CA identification
            "parentLines":       chEvaluations,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":       new Map<string, string>(Object.entries(propertyMapObj)),      //Map which map properties of two module
            "currentModule":     'CH',           //Module in which you are currently in
            "letterFieldName":   'chLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect": false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":       currentChEvaluation,     //allowLetterSelect is false than set the current line as default line
            "caDataField":       'casn',       //casn or canumber in defaultLine/parentLines
            "moduleFk":          this.domain.chData.chTypeObject.chTypeKey,
            "moduleRev":         this.domain.chData.chTypeObject.typeRev,
            "moduleName":        "CH",
            "moduleSn":          this.domain.chData.chRecord.chsn,
            "screenName":        "chIdentification"
        };

        this.domain.linkedCaCreationPrompt.loadComponent().then(prompt => {
            prompt.openLinkedCaCreationPrompt(params);
        });
    }

    createNc(currentNumber: number): void {
        let self = this;
        let promiseList = [];
        let currentChEvaluation: ChEvaluationDTO = this.getChEvaluation(currentNumber);
        if (this.chRecord.chSerials == "T") {
            let promise = this.getSerialsForNc(currentChEvaluation.chLetter);
            promiseList.push(promise);
        }
        let chProductComplaint: ChProductComplaintDTO = this.getChProductComplaint(currentNumber);
        let chEvaluations: ChEvaluationDTO[] = [];
        // Bug 2528974: Complaint Code is captured on the Product Complaint record (CH_COMPLAINT),
        // not the Evaluation record. Copy it onto the letter passed to NC creation so it flows to
        // the NC Discrepancy line. Gated behind feature flag.
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.NC_COMPLAINT_CODE)) {
            chEvaluations.push({
                ...currentChEvaluation,
                "complaintCode": chProductComplaint?.complaint?.complaintCode || currentChEvaluation.complaintCode || ''
            });
        } else {
            chEvaluations.push(currentChEvaluation);
        }
        let chRecord: ExtendedChRecordType = Object.assign({}, chProductComplaint.product, chProductComplaint.complaint, this.chRecord);

        let propertyMapObject: any = {
            "ncPn":                 "partNumber",
            "workOrder":            "workOrder",
            "ncContract":           "contract",
            "ncModelNumber":        "productModelNum",
            "ncProject":            "project",
            "ncLocation":           "locationCode",
            "ncProgramCode":        "programCode",
            "ncSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "chsn",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "orgSalesOrderNumber",
            "salesOrderLineNumber": "orgSalesOrderLineNumber",
            "workSupervisor":       "workSupervisor",
            "ncLotQty":             "chQtyCh",
            "ncQtyNc":              "lineQty"
        };
        // CH Sequence, Work Order Number, Part Number, Contract, Project, and Program Code
        Promise.all(promiseList).then( () => {
            let params: LinkedNcCreationParams = {
                "parentRecord":            chRecord,     //Object from where you want to copy data to NC identification
                "parentLines":             chEvaluations,       //Object(s) from where you want to copy data to NC Discrepancy
                "propertyMap":             new Map<string, string>(Object.entries(propertyMapObject)),      //Map which map properties of two module
                "currentModule":           'CH',           //Module in which you are currently in
                "letterFieldName":         'chLetter',    //Filled name of letter eg: ncLetter, chLetter
                "allowLetterSelect":       self.chRecord.chSerials == "T",     //If you want to create CA using multiple letter then true, else false
                "defaultLine":             currentChEvaluation,     //allowLetterSelect is false than set the current line as default line
                "serialList":              self.serialToCreateNc,
                "ncDataField":             'ncsn',       //ncsn or ncnumber in defaultLine/serialList
                "isSerialized":            self.chRecord.chSerials == "T",
                "moduleFk":                self.domain.chData.chTypeObject.chTypeKey,
                "moduleRev":               self.domain.chData.chTypeObject.typeRev,
                "moduleName":              "CH",
                "moduleSn":                self.domain.chData.chRecord.chsn,
                "screenNameforCustomData": "chIdentification",
                "ncType":                self.chTypeObject.ncType
            };
            self.domain.linkedNcCreationPrompt.loadComponent().then(linkedNcCreationPrompt => {
                linkedNcCreationPrompt.openLinkedNcCreationPrompt(params);
            })

        });
    }

    getSerialsForNc(chLetter: string): Promise<void> {
        let params: ChSerialProductDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "chLetter":     chLetter
        };
        return firstValueFrom(this.complainthandlingservice.getAllocatedBasedOnLetterForEvaluation(params))
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chSerialEvaluationList) {
                        this.serialToCreateNc = data.chSerialEvaluationList;
                    }
                }
            });
    }

    reassignCh(event: ReassignFindFormReassignEvent): void {
        this.domain.reassignFindFormComponent.unloadComponent();
        let chWhoResp: string = lodash.get(this, "chRecord.chWhoResp", null);
        let chsn: number = lodash.get(this, "chRecord.chsn", null);
        if (!lodash.isEmpty(chWhoResp) && chWhoResp == event.newWhoResp) {
            this.messageDialogBoxService.show(this.getVariMessage("SAME_WHO_RESP_REASSIGN_WARN"), MESSAGE_DIALOG_BOX.OK);
            this.unlockCh(this.chRecord.chsn, false);
        } else if (chsn) {
            let params: ReassignChRequestDTO = {
                "businessUnit":      this.userData.businessUnit,
                "chsn":              this.chRecord.chsn,
                "reassignComntText": event.reassignComntText ? event.reassignComntText : null,
                "newChWhoResp":      event.newWhoResp,
                "ccLoginId":         event.ccLoginId
            };
            this.complainthandlingservice.reassignCh(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    // this.updateChRecordFieldAfterReassign(data.chRecord);
                    this.domain.chData.chRecord = data.chRecord;
                    this.setHeaderInfo(data.chRecord);
                    this.warningMessage = this.getVariMessage("CH_REASSIGNED_TO") + " " + data.chRecord.ChWhoResp;
                    this.domain.dispatchEvent("CH_RECORD_CHANGED");
                }
                this.unlockCh(this.chRecord.chsn, false);
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_CH_FIRST"), MESSAGE_DIALOG_BOX.OK);
            this.unlockCh(this.chRecord.chsn, false);
        }
    }

    warningClickOk() {
        let okAction = () => {
            hideModal('#warningMessCh');
        };
        okAction();
    }

    openPopup83(isScreenViewOnly: boolean, chRecord, isRequired, letter) {
        this.domain.popup5WhyComponent.loadComponent().then((element) => {
            let params = {
                screenIsViewOnly : isScreenViewOnly,
                moduleSn : chRecord.chsn,
                letter : letter,
                record : chRecord,
                isRequired : isRequired
            };
            this.fiveWhyPopUpTitle = this.enums.POP_UP_5_WHY_TITLES.CH_5_WHY_POPUP_TITLE;
            element.openPopup5Why(params);
         });
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;

        let request: ChRecordGetRequestDTO = {
            "loginId":        self.userData.loginId,
            "businessUnit":   self.userData.businessUnit,
            "chsn":           this.domain.chData.chRecord.chsn,
            "chnumber":       this.domain.chData.chRecord.chNumber,
            "securityGroups": self.userData.securityGroups,
            "isChViewOnly":   this.domain.chData.chRecord.isChViewOnly
        };
        this.complainthandlingservice.getChRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setChData(data);
                    this.setHeaderInfo(data.chRecord);
                    this.domain.setChType(data.chRecord.chType);
                    this.domain.chTypeObject = data.chTypeObject;
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                }
        });
    }

    /**
     * Common method to get CA details based on casn value.
     * Updates the caStatus of the provided target object.
     *
     * @param casn The CA sequence number to look up
     * @param target The target object to update with caStatus
     */
    getCaDetails(casn: number, target: { caStatus?: string }): void {
        if (!casn) {
            return;
        }
        const params: CorrectiveActionRequestDTO = {
            "casn":         casn,
            "businessUnit": this.userData.businessUnit
        };
        this.complainthandlingservice.getCorrectRecord(params, true).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else if (data.casn) {
                target.caStatus = data.caStatus;
            }
        });
    }

    override hasUnsavedChanges(): boolean {
        $log.info("CH hasUnsavedChanges called - isChCreating:", this.domain.isChCreating(), "isChUpdating:", this.domain.isChUpdating());

        // Check if user is currently creating or updating a CH record
        if (this.domain.isChCreating() || this.domain.isChUpdating()) {
            $log.info("CH has unsaved changes - creating/updating flag is true");
            return true;
        }

        if (this.domain.chData && this.chDataCopy) {
            // Use lodash deep equality check to detect any changes in the data
            const hasDataChanges = !lodash.isEqual(this.domain.chData, this.chDataCopy);
            $log.info("CH data comparison - hasDataChanges:", hasDataChanges);
            if (hasDataChanges) {
                $log.info("CH form has unsaved changes detected via data comparison");
                return true;
            }
        }
        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking CH records on confirmed exit");
        // Unlock the current CH record if it exists
        if (this.domain.chData?.chRecord?.chsn && this.domain.lockedChsn() !== 0) {
            this.unlockCh(this.domain.chData.chRecord.chsn, true);
        }
    }
}
