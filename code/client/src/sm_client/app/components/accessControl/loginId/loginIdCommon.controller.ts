import * as lodash from 'lodash';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { PersonnelIdResponseDTO } from "src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { BsModalRef } from 'ngx-bootstrap/modal';
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LoginIdDomain } from "./loginId.domain";
import { LoginIdService } from "./loginId.service";
import { AttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";
import { SaveLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLoginIdRequestDTO.model";
import { DeleteLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/deleteLoginIdRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { PersonnelIdFindFormRequestDTO } from "src/sm_client/app/common/dataservice/dto/personnelIdFindFormRequestDTO.model";
import { SupervisorAuthenticateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model";
import { OtherUserChangePinRequestDTO } from "src/sm_client/app/common/dataservice/dto/otherUserChangePinRequestDTO.model";
import { LoginIdDTO } from "src/sm_client/app/common/dataservice/dto/loginIdDTO.model";
import { LoadResultObject } from "devextreme/common/data";

export class LoginIdCommonController extends BaseComponentController {

    hasSavedAttachmentBars: boolean;
    createPersonnelRecord: boolean;
    isPersonnelIdRecordModified: boolean;
    passwordTabAuthenticated = signal(false);
    pinTabAuthenticated = signal(false);
    passwordTabAuthError = signal(false);
    pinTabAuthError = signal(false);
    modifyPassword: modifyPasswordType = {};
    resetPin: resetPinType = {};
    pinModalRef: BsModalRef;
    showPinPassword = signal(false);
    showNewPin = signal(false);
    showReEnterPin = signal(false);
    pinMismatchError = signal(false);
    activeTab: 'password' | 'pin' = 'password';
    error: string;

    get enablePinAuth(): boolean { return this.userData?.setupObj?.usePwTimeout === 'T'; }
    get enablePinAuthOverShoulder(): boolean { return this.userData?.setupObj?.enablePinAuthOts === 'T'; }
    get isPinEnabled(): boolean { return this.enablePinAuth && this.enablePinAuthOverShoulder; }
    personnelIdRecord: PersonnelIdResponseDTOMod;
    modifyPassModalPassFieldChanged: boolean;

    constructor(name: string, public loginIdService: LoginIdService, public domain: LoginIdDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.domain.isScreenReadOnly.set(false);
        this.domain.allAttachmentBarComponents = [];
        this.domain.cantAddNewLoginId = !(this.userCanEditPage('ACfrmLoginIdSetup318') && this.userCanEditPage('ACtsFormView319') && this.userCanEditPage('ACtsAccessControlPrivileges319') && this.userCanEditPage('ACtsSecurityGroups319'));
        this.hasSavedAttachmentBars = false;



        if (this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType == "V" || this.domain.showingInactiveRecords) {
            this.domain.isScreenReadOnly.set(true);
        }

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'BUSINESS_UNIT_CHANGED', () => {
            this.userData = this.loginIdService.getUser().getUserData();
            this.domain.onBusinessUnitUpdated(this.userData);
        });

        this.domain.disablePersonnelId = true;
        this.triggerDisablePersonnelId();
        this.activate();
        this.getAcPwAdmin();

    }

    getAcPwAdmin() {
        if (!this.domain.acPwAdmin) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.loginIdService.getAcPwAdmin(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.acPwAdmin = data.acPwadmin ? data.acPwadmin : null;
                }
            });
        }
    }

    loadLoginIdDetails() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        if (this.domain.isCreatingNew() == false && ((currentRecord && currentRecord.loginid) || (this.domain.headerData && this.domain.headerData.loginid))) {
            this.domain.addedCountryCodeList = [];
            this.domain.deletedCountryCodeList = [];
            this.domain.addedAssociationList = [];
            this.domain.deletedAssociationList = [];
            this.domain.securityGroupGridData.set([]);
            const loginid = currentRecord && currentRecord.loginid ?
                        currentRecord.loginid :
                        this.domain.headerData.loginid;
            let params = {
                "loginid": loginid
            };

           return firstValueFrom(this.loginIdService.getLoginIdData(params)).then(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedLoginIdDetail.set(data.acIds);
                    // Legacy convention for no business unit is three question marks
                    this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
                    this.domain.digitalSignatureAttachmentSettings.attachmentGrp = data.acIds.attachmentGrpSignature;
                    this.convertLoginIdDetailsData();
                    this.triggerDisablePersonnelId();
                    this.domain.preserveCurrentSelectedLoginIdDetail = lodash.cloneDeep(this.domain.currentSelectedLoginIdDetail());
                    this.domain.loginIdCountryCodeGridData.set(data.countryCodeList);
                    this.domain.preserveLoginIdCountryCodeGridData = lodash.cloneDeep(data.countryCodeList);
                    this.domain.loginIdAssociationGridData.set(data.associationList);
                    this.domain.preserveLoginIdAssociationGridData = lodash.cloneDeep(data.associationList);
                    this.domain.currentBusinessUnitDetail.set(data.currentBusinessUnit ? data.currentBusinessUnit : {});
                    this.convertCurrentBusinessUnitDetailData();
                    this.domain.preserveCurrentBusinessUnitDetail = lodash.cloneDeep(this.domain.currentBusinessUnitDetail());
                    this.loadLoginIdCommentText();
                    this.loadCurrentBusinessUnitCommentText();
                    this.getDigitalSignatureImage();
                    this.loadSecurityGroupList();
                    this.domain.personnelIdLocked = true;
                    this.updateHeaderInfo({loginid: data.acIds.loginid,personnelId: data.acIds.personnelId});
                }
            });
        }
    }

    loadSecurityGroupList() {
        let params = {
            "loginId": this.domain.currentSelectedLoginIdRecord().loginid
        };
        this.loginIdService.getSecurityGroupListDataForLoginId(params).subscribe(data => {
            if (data.securityGroupList) {
                data.securityGroupList = data.securityGroupList.map(row => {
                    row.securityDesc = this.lang()[row.securityDesc] ? this.lang()[row.securityDesc] : row.securityDesc;
                    // row.allowMaintainPublicGrids = (row.allowMaintainPublicGrids == 'T') ? true : false; // to do
                    return row;
                });
                this.domain.securityGroupGridData.set(data.securityGroupList);
            } else {
                this.domain.securityGroupGridData.set([]);
            }
        });
    }

       getDigitalSignatureImage() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail.attachmentGrpSignature) {
            let params: AttachmentRequestDTO = {
                "moduleType":    'AC',
                "rStatus":       'A',
                "businessUnit":  "???",
                "atSn":          0,
                "atRev":         0,
                "attachmentGrp": detail.attachmentGrpSignature
            };

            this.loginIdService.getAdhocAttachment(params).subscribe(result => {
                if (result?.attachment) {
                    this.domain.digitalSignatureImageSrc = result.attachment;
                } else {
                    this.domain.digitalSignatureImageSrc = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
                }
            });
        } else {
            this.domain.digitalSignatureImageSrc = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        }

        this.domain.digitalSignatureImageSrc = `data:image/*;base64,${this.domain.digitalSignatureImageSrc}`
    }

    setMenuItemAccess(menuItem: string) {
        if (this.userCanEditPage(menuItem)) {
            this.domain.isScreenReadOnly.set(false);
        } else {
            this.domain.isScreenReadOnly.set(true);
        }
    }

    userCanViewPage(menuItem: string) {
        return (!this.objectIsEmpty(this.userData.menuAccessMap[menuItem]) && this.userData.menuAccessMap[menuItem].accessType != 'N');
    }

    userCanEditPage(menuItem: string) {
        return (!this.domain.showingInactiveRecords && this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType != "V" && !this.objectIsEmpty(this.userData.menuAccessMap[menuItem]) && this.userData.menuAccessMap[menuItem].accessType == 'E' && this.domain.acPwAdmin && this.domain.acPwAdmin.alwFullOrLimitedLoginEdit != 0);
    }

    firstRecord() {
        if (this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentLoginIdGridResults[this.domain.currentRecordIndex]);
            this.loadLoginIdDetails();
        }
    }

    prevRecord() {
        if (this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentLoginIdGridResults[this.domain.currentRecordIndex]);
            this.loadLoginIdDetails();
        }
    }

    nextRecord() {
        if (this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentLoginIdGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentLoginIdGridResults[this.domain.currentRecordIndex]);
            this.loadLoginIdDetails();
        }
    }

    lastRecord() {
        if (this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.length - 1;
            this.setRecord(this.domain.currentLoginIdGridResults[this.domain.currentRecordIndex]);
            this.loadLoginIdDetails();
        }
    }
      allowPrev() {
      return (this.domain.isEditMode() === false &&
              this.domain.isCreatingNew() === false &&
              !this.domain.dataChanged());
  }
    allowNext() {
      return (this.domain.isEditMode() === false &&
              this.domain.isCreatingNew() === false &&
              !this.domain.dataChanged());
    }
    createNewLoginId() {
        this.clearHeaderInfo();
        this.domain.dataChanged.set(true);
         this.domain.recordCreationInProcess = true;
        this.domain.currentSelectedLoginIdDetail.set({
            "dfltBusinessUnit":     this.userData.businessUnit,
            "chgPwNextLoginValue":  false,
            "receiveAmEmailValue":  false,
            "receiveCaEmailValue":  false,
            "receiveChEmailValue":  false,
            "receiveDmEmailValue":  false,
            "receiveNcEmailValue":  false,
            "receiveRiEmailValue":  false,
            "receiveSprEmailValue": false,
            "receiveTmEmailValue":  false,
            "receiveGtEmailValue":  false,
            "receiveFmeEmailValue": false,
            "receiveRskEmailValue": false,
            "receiveCmEmailValue":  false,
            "receiveApqEmailValue": false,
            "receiveSfeEmailValue": false,
            "primarySecGroup":      null,
            "rStatus":              "A"
        });

        this.domain.currentBusinessUnitDetail.set(this.createNewBusinessUnit());
        this.domain.currentBusinessUnitDataModified = true;
        this.domain.securityGroupGridData.set([]);
        this.domain.loginIdCountryCodeGridData.set([]);
        this.domain.loginIdAssociationGridData.set([]);
        this.domain.addedAssociationList = [];
        this.domain.deletedAssociationList = [];
        this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
        this.domain.digitalSignatureAttachmentSettings.attachmentGrp = 0;
        this.getDigitalSignatureImage();
        this.navigate(["/app/accesscontrol/loginid/loginiddetails"]).then(success => {
            if (success) {
                this.domain.isCreatingNew.set(true);
                this.domain.isEditMode.set(true);
                this.domain.personnelIdLocked = false;
                this.triggerDisablePersonnelId();
            }
        });
    }

    createNewBusinessUnit() {
        this.domain.recordCreationInProcess = true;
        return {
            "businessUnit":          this.userData.businessUnit,
            "amTraceValue":          false,
            "caTraceValue":          false,
            "ipTraceValue":          false,
            "gtTraceValue":          false,
            "ncTraceValue":          false,
            "riTraceValue":          false,
            "snTraceValue":          false,
            "spcTraceValue":         false,
            "srTraceValue":          false,
            "chTraceValue":          false,
            "tmTraceValue":          false,
            "acTraceValue":          false,
            "dmTraceValue":          false,
            "psTraceValue":          false,
            "sprTraceValue":         false,
            "sfeTraceValue":         false,
            "showPartCostValue":     false,
            "printPartCostValue":    false,
            "allowBuAccessValue":    true,
            "webAdministratorValue": false,
            "mdAccessValue":         false,
            "tcmAccessValue":        false,
            "apqAccessValue":        false,
            "fmeAccessValue":        false,
            "dmViewerOnlyValue":     false,
            "rskAccessValue":        false,
            "programCodeAccess":     'D'
        };
    }

    saveData() {
        const securityGroupData = this.domain.securityGroupGridData();
        const currentBusinessUnit = this.domain.currentBusinessUnitDetail();
        const currentDetail = this.domain.currentSelectedLoginIdDetail();

        if ((!securityGroupData || !securityGroupData.length) && (currentBusinessUnit && currentBusinessUnit.allowBuAccessValue == true)) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_VALID_SECURITY_GROUP_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.userData.businessUnitObj.activateTmPm == "T" && this.isNullOrEmpty(currentDetail.personnelId)) {
            this.promptCreatingPersonnelIdBasedOnLoginIdInfo();
        } else {
            this.proceedSavingData();
        }
        this.domain.dataChanged.set(false);
    }

    promptCreatingPersonnelIdBasedOnLoginIdInfo() {
        this.tipSharedService.messageDialogBoxService.show(this.lang().CREATE_PERSONNEL_MASTER_BASED_ON_LOGIN_ID_INFORMATION, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.createPersonnelRecord = true;
                this.proceedSavingData();
            } else {
                this.navigate(['/app/accesscontrol/loginid/loginiddetails']);
            }
        });
    }

    proceedSavingData() {
        if ((this.domain.loginIdDataModified || this.domain.currentBusinessUnitDataModified || this.domain.countryCodeDataModified || this.domain.associationDataModified)) {
            this.validateAssociationData().then(() => {
                TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                    this.saveLoginIdData();
                });
            });
        }
        if (!this.domain.isCreatingNew()) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.dispatchEvent('LOGIN_ID_SAVE_CHANGES');
            });
        }
    }

    saveLoginIdData() {
        let acIdsToSave = null;
        let countryCodeToAdd = null;
        let countryCodeToDelete = null;
        let associationToAdd = null;
        let associationToDelete = null;
        let currentBusinessUnitToSave = null;
          if (this.domain.isCreatingNew()) {
            this.domain.isGridUninitializedAfterRecordCreation = true;
            }
        if (this.domain.loginIdDataModified || this.createPersonnelRecord) {
            const currentDetail = this.domain.currentSelectedLoginIdDetail();
            this.domain.currentSelectedLoginIdDetail.update(detail => ({
                ...detail,
                chgPwNextLogin: currentDetail.chgPwNextLoginValue == true ? 'T' : 'F',
                receiveAmEmail: currentDetail.receiveAmEmailValue == true ? 'T' : 'F',
                receiveCaEmail: currentDetail.receiveCaEmailValue == true ? 'T' : 'F',
                receiveChEmail: currentDetail.receiveChEmailValue == true ? 'T' : 'F',
                receiveDmEmail: currentDetail.receiveDmEmailValue == true ? 'T' : 'F',
                receiveNcEmail: currentDetail.receiveNcEmailValue == true ? 'T' : 'F',
                receiveRiEmail: currentDetail.receiveRiEmailValue == true ? 'T' : 'F',
                receiveSprEmail: currentDetail.receiveSprEmailValue == true ? 'T' : 'F',
                receiveTmEmail: currentDetail.receiveTmEmailValue == true ? 'T' : 'F',
                receiveGtEmail: currentDetail.receiveGtEmailValue == true ? 'T' : 'F',
                receiveFmeEmail: currentDetail.receiveFmeEmailValue == true ? 'T' : 'F',
                receiveRskEmail: currentDetail.receiveRskEmailValue == true ? 'T' : 'F',
                receiveCmEmail: currentDetail.receiveCmEmailValue == true ? 'T' : 'F',
                receiveApqEmail: currentDetail.receiveApqEmailValue == true ? 'T' : 'F',
                receiveSfeEmail: currentDetail.receiveSfeEmailValue == true ? 'T' : 'F'
            }));

            acIdsToSave = this.domain.currentSelectedLoginIdDetail();
        }

        if (this.domain.countryCodeDataModified && this.domain.addedCountryCodeList.length > 0) {
            countryCodeToAdd = this.domain.addedCountryCodeList;
        }

        if (this.domain.countryCodeDataModified && this.domain.deletedCountryCodeList.length > 0) {
            countryCodeToDelete = this.domain.deletedCountryCodeList;
        }

        if (this.domain.associationDataModified && this.domain.addedAssociationList.length > 0) {
            associationToAdd = this.domain.addedAssociationList;
        }

        if (this.domain.associationDataModified && this.domain.deletedAssociationList.length > 0) {
            associationToDelete = this.domain.deletedAssociationList;
        }

        if (this.domain.currentBusinessUnitDataModified) {
            const currentBusinessUnit = this.domain.currentBusinessUnitDetail();
            this.domain.currentBusinessUnitDetail.update(detail => ({
                ...detail,
                amTrace: currentBusinessUnit.amTraceValue == true ? 'T' : 'F',
                caTrace: currentBusinessUnit.caTraceValue == true ? 'T' : 'F',
                ipTrace: currentBusinessUnit.ipTraceValue == true ? 'T' : 'F',
                gtTrace: currentBusinessUnit.gtTraceValue == true ? 'T' : 'F',
                ncTrace: currentBusinessUnit.ncTraceValue == true ? 'T' : 'F',
                riTrace: currentBusinessUnit.riTraceValue == true ? 'T' : 'F',
                snTrace: currentBusinessUnit.snTraceValue == true ? 'T' : 'F',
                spcTrace: currentBusinessUnit.spcTraceValue == true ? 'T' : 'F',
                srTrace: currentBusinessUnit.srTraceValue == true ? 'T' : 'F',
                chTrace: currentBusinessUnit.chTraceValue == true ? 'T' : 'F',
                tmTrace: currentBusinessUnit.tmTraceValue == true ? 'T' : 'F',
                acTrace: currentBusinessUnit.acTraceValue == true ? 'T' : 'F',
                dmTrace: currentBusinessUnit.dmTraceValue == true ? 'T' : 'F',
                psTrace: currentBusinessUnit.psTraceValue == true ? 'T' : 'F',
                sprTrace: currentBusinessUnit.sprTraceValue == true ? 'T' : 'F',
                sfeTrace: currentBusinessUnit.sfeTraceValue == true ? 'T' : 'F',
                showPartCost: currentBusinessUnit.showPartCostValue == true ? 'T' : 'F',
                printPartCost: currentBusinessUnit.printPartCostValue == true ? 'T' : 'F',
                allowBuAccess: currentBusinessUnit.allowBuAccessValue == true ? 'T' : 'F',
                webAdministrator: currentBusinessUnit.webAdministratorValue == true ? 'T' : 'F',
                mdAccess: currentBusinessUnit.mdAccessValue == true ? 'T' : 'F',
                tcmAccess: currentBusinessUnit.tcmAccessValue == true ? 'T' : 'F',
                apqAccess: currentBusinessUnit.apqAccessValue == true ? 'T' : 'F',
                rskAccess: currentBusinessUnit.rskAccessValue == true ? 'T' : 'F',
                fmeAccess: currentBusinessUnit.fmeAccessValue == true ? 'T' : 'F',
                dmViewerOnly: currentBusinessUnit.dmViewerOnlyValue == true ? 'T' : 'F',
                cmAccess: currentBusinessUnit.cmAccessValue == true ? 'T' : 'F',
                programCodeAccess: currentBusinessUnit.programCodeAccess ? currentBusinessUnit.programCodeAccess : 'D'
            }));
            currentBusinessUnitToSave = lodash.cloneDeep(this.domain.currentBusinessUnitDetail());

            if (currentBusinessUnitToSave.restrictCustomer) {
                this.angularDataService.addMRUEntry('customerNumberMRU', currentBusinessUnitToSave.restrictCustomer);
            }
        }

        const currentDetail = this.domain.currentSelectedLoginIdDetail();
        const currentBusinessUnit = this.domain.currentBusinessUnitDetail();
        let param: SaveLoginIdRequestDTO = {
            "loginid":                     currentDetail.loginid,
            "acIds":                       acIdsToSave,
            "addedCountryCodeList":        countryCodeToAdd,
            "deletedCountryCodeList":      countryCodeToDelete,
            "addedAssociationList":        associationToAdd,
            "deletedAssociationList":      associationToDelete,
            "currentBusinessUnit":         currentBusinessUnitToSave,
            "isPersonnelIdRecordModified": this.isPersonnelIdRecordModified,
            "createPersonnelRecord":       this.createPersonnelRecord,
            "businessUnit":                currentBusinessUnit.businessUnit
        };

        if (this.domain.isCreatingNew()) {
            const securityGroupData = this.domain.securityGroupGridData();
            param.securityGroups = securityGroupData.map(item => Object.assign({}, item, {
                "allowMaintainPublicGrids": item.allowMaintainPublicGrids ? 'T' : 'F'
            }));
        }

        let receiveEmailCheckboxes = [
            'receiveAmEmailValue',
            'receiveCaEmailValue',
            'receiveChEmailValue',
            'receiveDmEmailValue',
            'receiveNcEmailValue',
            'receiveRiEmailValue',
            'receiveTmEmailValue',
            'receiveGtEmailValue',
            'receiveFmeEmailValue',
            'receiveRskEmailValue',
            'receiveCmEmailValue',
            'receiveApqEmailValue',
            'receiveSfeEmailValue'
        ];
        let emailAbsent = false;
        const loginIdDetail = this.domain.currentSelectedLoginIdDetail();
        if (!loginIdDetail.email) {
            receiveEmailCheckboxes.forEach(item => {
                emailAbsent = emailAbsent || loginIdDetail[item];
            });
        }

        if (!loginIdDetail.loginid) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_LOGIN_ID_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (emailAbsent) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().EMAIL_ABSENT_FOR_RECEIVE_EMAIL_MESSAGE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
           
            this.loginIdService.saveOrUpdateLoginId(param).subscribe(data => {
                if (data.message) {
                    let message = data.message.split(":")[0];
                    let erroneousTab = data.message.split(":").length > 1 ? data.message.split(":")[1] : null;
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    if (message === "LOGIN_ID_REACTIVATE_CONFIRM") {
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.activateDuplicateLoginIdRecord.call(this);
                                }
                            });
                    } else if (message === "A_PERSONNEL_MASTER_RECORD_WITH_SAME_LOGIN_ID") {
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.activatePersonnelIdModified.call(this);
                                }
                            });
                    } else if (message === "DUPLICATE_ASSOCIATION") {
                        var duplicateAssociationsData = '';
                        if (data.duplicateAssociations.length == 1) {
                            var item = data.duplicateAssociations[0];
                            duplicateAssociationsData =  item.loginid +
                                                         ',' + item.associationType +
                                                         ',' + item.association;
                        } else {
                            this.warningMessage = this.lang().MULTIPLE_DUPLICATE_ASSOCIATION;
                            for (var i = 0; i < data.duplicateAssociations.length; i++) {
                                var currentItem = data.duplicateAssociations[i];
                                duplicateAssociationsData += currentItem.loginid +
                                                             ',' + currentItem.associationType +
                                                             ',' + currentItem.association + '\n';
                            }
                        }
                        this.warningMessage = this.warningMessage.replace('%1%', duplicateAssociationsData);
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    if (erroneousTab) {
                        this.navigate(['/app/accesscontrol/loginid/' + erroneousTab]);
                    }
                } else {
                    if (data.acIds) {
                        this.domain.currentSelectedLoginIdDetail.set(data.acIds);
                        this.convertLoginIdDetailsData();
                        this.domain.preserveCurrentSelectedLoginIdDetail = lodash.cloneDeep( this.domain.currentSelectedLoginIdDetail() );
                        this.loadLoginIdCommentText();
                    }
                    if (data.currentBusinessUnit) {
                        this.domain.currentBusinessUnitDetail.set(data.currentBusinessUnit);
                        this.convertCurrentBusinessUnitDetailData();
                        this.domain.preserveCurrentBusinessUnitDetail = lodash.cloneDeep(this.domain.currentBusinessUnitDetail());
                        this.loadCurrentBusinessUnitCommentText();
                    }
                    const gridData = this.domain.loginIdGridData();
                    const currentDetail = this.domain.currentSelectedLoginIdDetail();
                    if (!gridData.some(item => item.loginid === currentDetail.loginid)) {
                        this.insertNewLoginIdIntoList();
                    }
                    if (this.domain.isCreatingNew()) {
                        if (!this.userData.samlUser || this.userData.samlUser != true) {
                            this.domain.dispatchEvent('MODIFY_PASSWORD');
                        }
                        this.domain.isCreatingNew.set(false);
                        this.domain.dispatchEvent("REFRESH_SECURITY_GROUP_DATA");
                    }
                    this.domain.addedCountryCodeList = [];
                    this.domain.deletedCountryCodeList = [];
                    this.domain.addedAssociationList = [];
                    this.domain.deletedAssociationList = [];
                    this.resetEditStatus.call(this);
                    this.isPersonnelIdRecordModified = null;
                    this.createPersonnelRecord = false;
                    this.domain.personnelIdLocked = true;
                    this.domain.preserveLoginIdAssociationGridData = lodash.cloneDeep(this.domain.loginIdAssociationGridData());
                    this.updateDmWhereUsedList();
                    this.triggerDisablePersonnelId();
                }
            });
        
        }
        
    }

    insertNewLoginIdIntoList() {
        let tempLoginIdRecord = null;
        const currentBusinessUnit = this.domain.currentBusinessUnitDetail();
        const currentDetail = this.domain.currentSelectedLoginIdDetail();
        if (currentBusinessUnit) {
            tempLoginIdRecord = {
                ...currentDetail,
                "supervisor":               currentBusinessUnit.supervisor,
                "businessUnit":             currentBusinessUnit.businessUnit,
                "departmentNum":            currentBusinessUnit.deptNum,
                "restrictAccessToCustomer": currentBusinessUnit.restrictCustomer,
                "customerName":             currentBusinessUnit.restrictCustomerName,
                "workShift":                currentBusinessUnit.workShift,
                "showPartCost":             currentBusinessUnit.printPartCost,
                "printPartCost":            currentBusinessUnit.showPartCost
            };
        } else {
            tempLoginIdRecord = {
                ...currentDetail
            };
        }

        this.domain.currentSelectedLoginIdRecord.set(tempLoginIdRecord);
        const recordToAdd = this.domain.currentSelectedLoginIdRecord();
        this.domain.loginIdGridData.update(data => [...data, recordToAdd]);
        this.domain.currentLoginIdGridResults.push(recordToAdd);
        this.domain.currentRecordIndex = this.domain.loginIdGridData().length - 1;
    }

    deleteData() {
        this.tipSharedService.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.activateOrDeleteLoginId.call(this);
                }
            });
    }

    reactivateLoginId() {
        this.tipSharedService.messageDialogBoxService.show(this.lang().LOGIN_ID_REACTIVATE_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.activateOrDeleteLoginId.call(this);
                }
            });
    }

    activateDuplicateLoginIdRecord() {
        const currentDetail = this.domain.currentSelectedLoginIdDetail();
        if (currentDetail != null && currentDetail.loginid) {
            let params: DeleteLoginIdRequestDTO = {
                "loginid": currentDetail.loginid
            };
            this.loginIdService.activateOrDeleteLoginId(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedLoginIdDetail.set(data.acIds);
                    this.domain.currentBusinessUnitDetail.set(data.currentBusinessUnit);
                    this.domain.loginIdCountryCodeGridData.set(data.countryCodeList);
                    this.domain.loginIdAssociationGridData.set(data.associationList || []);
                    this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
                    this.domain.digitalSignatureAttachmentSettings.attachmentGrp = this.domain.currentSelectedLoginIdDetail().attachmentGrpSignature;
                    this.convertLoginIdDetailsData();
                    this.domain.preserveCurrentSelectedLoginIdDetail = lodash.cloneDeep(this.domain.currentSelectedLoginIdDetail());
                    this.domain.preserveLoginIdCountryCodeGridData = lodash.cloneDeep(this.domain.loginIdCountryCodeGridData());
                    this.domain.preserveLoginIdAssociationGridData = lodash.cloneDeep(this.domain.loginIdAssociationGridData());
                    this.convertCurrentBusinessUnitDetailData();
                    this.domain.preserveCurrentBusinessUnitDetail = lodash.cloneDeep(this.domain.currentBusinessUnitDetail());
                    this.loadLoginIdCommentText();
                    this.loadCurrentBusinessUnitCommentText();
                    this.getDigitalSignatureImage();
                    this.resetEditStatus();
                    this.insertNewLoginIdIntoList();
                    this.domain.dispatchEvent('LOGIN_ID_RECORD_CHANGED');
                    this.tipSharedService.messageDialogBoxService.show(this.lang().SUCCESSFULLY_DONE, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    activateOrDeleteLoginId() {
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        this.domain.currentLoginIdRStatus = currentRecord.rstatus;
        if (currentRecord != null && currentRecord.loginid) {
            let params: DeleteLoginIdRequestDTO = {
                "loginid": currentRecord.loginid
            };
            this.loginIdService.activateOrDeleteLoginId(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedLoginIdDetail.set(data.acIds);
                    this.updateloginIdGridData();
                    this.domain.currentSelectedLoginIdDetail.set({});
                    this.domain.currentBusinessUnitDetail.set({});
                    this.domain.loginIdCountryCodeGridData.set([]);
                    this.domain.loginIdAssociationGridData.set([]);
                    this.clearPreserveRecords.call(this);
                    this.domain.setDeletionPerformed(true, currentRecord.loginid);
                    this.domain.dispatchEvent('RELOAD_LOGIN_ID_LIST');
                    this.navigate(['/app/accesscontrol/loginid/loginidlist']);
                    this.updateHeaderInfo(null);
                    this.tipSharedService.messageDialogBoxService.show(this.lang().SUCCESSFULLY_DONE, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    activatePersonnelIdModified() {
        this.isPersonnelIdRecordModified = true;
        this.saveLoginIdData();
    }

    clearPreserveRecords() {
        this.domain.preserveCurrentSelectedLoginIdDetail = {};
        this.domain.preserveLoginIdCountryCodeGridData = {};
        this.domain.preserveLoginIdAssociationGridData = [];
        this.domain.preserveCurrentBusinessUnitDetail = {};
    }

    resetEditStatus() {
        this.domain.isEditMode.set(false);
        this.domain.isCreatingNew.set(false);
        this.domain.currentBusinessUnitDataModified = false;
        this.domain.loginIdDataModified = false;
        this.domain.countryCodeDataModified = false;
        this.domain.associationDataModified = false;
        this.isPersonnelIdRecordModified = null;
        this.createPersonnelRecord = false;
        this.domain.recordCreationInProcess = false;
    }

    updateloginIdGridData () {
        const currentDetail = this.domain.currentSelectedLoginIdDetail();
        const currentRecord = this.domain.currentSelectedLoginIdRecord();
        if ( currentDetail.revision > 1 ) {
            const gridData = this.domain.loginIdGridData();
            if ( gridData && gridData.length > 0 ) {
                let rowIndex = gridData.indexOf( currentRecord );
                if ( rowIndex > -1 ) {
                    if ( currentDetail.rstatus != this.domain.currentLoginIdRStatus ) {
                        let deletedLoginId =  currentRecord.loginid;
                        let loginIdData = gridData.filter( loginId => loginId.loginid != deletedLoginId);
                        this.domain.loginIdGridData.set(lodash.cloneDeep(loginIdData));
                    }
                }
            }
            if ( this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 0 ) {
                let rowIndex = this.domain.currentLoginIdGridResults.indexOf( currentRecord );
                if ( rowIndex > -1 ) {
                    if ( currentDetail.rstatus != this.domain.currentLoginIdRStatus ) {
                        let deletedLoginId =  currentRecord.loginid;
                        let loginIdData = this.domain.currentLoginIdGridResults.filter( loginId => loginId.loginid != deletedLoginId);
                        this.domain.currentLoginIdGridResults = lodash.cloneDeep(loginIdData);
                        if (this.domain.currentLoginIdGridResults.length <= rowIndex && this.domain.currentLoginIdGridResults.length > 0) {
                            rowIndex = 0;
                        }
                        if (rowIndex < this.domain.currentLoginIdGridResults.length) {
                            this.domain.currentSelectedLoginIdRecord.set(this.domain.currentLoginIdGridResults[rowIndex]);
                        } else {
                            this.domain.currentSelectedLoginIdRecord.set({});
                        }
                    }
                }
            }
        }
    }

    loadLoginIdCommentText() {
        const currentDetail = this.domain.currentSelectedLoginIdDetail();
        if (currentDetail && currentDetail.commentsMtsn != null && currentDetail.commentsMtsn != 0) {
            let loginIdCommentTextParams: MemoRequestDTO = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         currentDetail.commentsMtsn,
                "businessUnit": "???"
            };

            this.loginIdService.getMemoText( loginIdCommentTextParams )
                .subscribe( data => {
                    this.domain.currentSelectedLoginIdDetail.update(detail => ({
                        ...detail,
                        acIdsCommentTextUpdated: false,
                        acIdsCommentText: data.text
                    }));
                    this.domain.preserveCurrentSelectedLoginIdDetail.acIdsCommentText = data.text;
                } );
        }
    }

    loadCurrentBusinessUnitCommentText() {
        const currentBusinessUnit = this.domain.currentBusinessUnitDetail();
        if (currentBusinessUnit && currentBusinessUnit.commentsMtsn != null && currentBusinessUnit.commentsMtsn != 0) {
            let currentBusinessUnitCommentTextParams = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         currentBusinessUnit.commentsMtsn,
                "businessUnit": currentBusinessUnit.businessUnit
            };

            this.loginIdService.getMemoText(currentBusinessUnitCommentTextParams)
                .subscribe( data => {
                    this.domain.currentBusinessUnitDetail.update(detail => ({
                        ...detail,
                        commentTextUpdated: false,
                        commentText: data.text
                    }));
                    this.domain.preserveCurrentBusinessUnitDetail.commentText = data.text;
                } );
        }
    }

    cancelData() {
        this.domain.isCreatingNew.set(false);
        this.domain.dataChanged.set(false);
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.isCreatingNew()) {
                this.domain.securityGroupGridData.set([]);
            }
            this.resetEditStatus();
            this.domain.currentSelectedLoginIdDetail.set(lodash.cloneDeep( this.domain.preserveCurrentSelectedLoginIdDetail ));
            this.domain.loginIdCountryCodeGridData.set(lodash.cloneDeep( this.domain.preserveLoginIdCountryCodeGridData ));
            this.domain.loginIdAssociationGridData.set(lodash.cloneDeep( this.domain.preserveLoginIdAssociationGridData ));
            this.domain.addedAssociationList = [];
            this.domain.deletedAssociationList = [];
            this.domain.currentBusinessUnitDetail.set(lodash.cloneDeep(this.domain.preserveCurrentBusinessUnitDetail));
            this.triggerDisablePersonnelId();
            this.domain.dispatchEvent('CANCEL_EDIT_MODE');
            this.updateHeaderInfo(this.domain.currentSelectedLoginIdRecord())
        });
    }
    clearHeaderInfo(){
        this.domain.headerData.loginid = "";
        this.domain.headerData.personelId = "";
    }
    updateHeaderInfo(data: LoginIdDTO): void {
        this.domain.headerData.loginid = data ? data.loginid : "";
        this.domain.headerData.personelId = data ? data.personnelId : "";
    }

    setRecord(record) {
        this.domain.currentSelectedLoginIdRecord.set(record);
        this.domain.gridStateInfo.selectedHeaderRowIndex = this.domain.currentRecordIndex;
        this.isPersonnelIdRecordModified = null;
        this.domain.recordCreationInProcess = false;
        this.createPersonnelRecord = false;
        this.updateHeaderInfo(record);
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null ) {
            return true;
        }
        return false;
    }

    triggerDisablePersonnelId() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (this.domain.isCreatingNew()) {
            this.domain.disablePersonnelId = this.domain.personnelIdLocked || this.userData.businessUnitObj.activateTmPm != 'T';
        } else if (!this.domain.showingInactiveRecords && detail && detail.loginid) {
            this.domain.disablePersonnelId = this.isNullOrEmpty(detail.personnelId) ? this.userData.businessUnitObj.activateTmPm != 'T' : true;
        } else {
            this.domain.disablePersonnelId = true;
        }
    }

    personnelIdInserted() {
        // Sync personnel ID from headerData to currentSelectedLoginIdDetail for manual typing
        if (this.domain.headerData && this.domain.headerData.personelId) {
            this.domain.currentSelectedLoginIdDetail.update(detail => ({
                ...detail,
                personnelId: this.domain.headerData.personelId
            }));
            this.personnelIdValidate();
        }
    }

    dataModified() {
        this.domain.isEditMode.set(true);
        this.domain.dataChanged.set(true);
    }
    convertLoginIdDetailsData() {
        const detail = this.domain.currentSelectedLoginIdDetail();
        this.domain.currentSelectedLoginIdDetail.update(d => ({
            ...d,
            lastLoggedInDateText: detail.lastLoggedInDate ? dateToFrmtDateDetailed(detail.lastLoggedInDate) : null,
            dateModifiedText: detail.dateModified ? dateToFrmtDateDetailed(detail.dateModified) : null,
            chgPwNextLoginValue: detail.chgPwNextLogin == 'T' ? true : false,
            receiveAmEmailValue: detail.receiveAmEmail == 'T' ? true : false,
            receiveCaEmailValue: detail.receiveCaEmail == 'T' ? true : false,
            receiveChEmailValue: detail.receiveChEmail == 'T' ? true : false,
            receiveDmEmailValue: detail.receiveDmEmail == 'T' ? true : false,
            receiveNcEmailValue: detail.receiveNcEmail == 'T' ? true : false,
            receiveRiEmailValue: detail.receiveRiEmail == 'T' ? true : false,
            receiveSprEmailValue: detail.receiveSprEmail == 'T' ? true : false,
            receiveTmEmailValue: detail.receiveTmEmail == 'T' ? true : false,
            receiveGtEmailValue: detail.receiveGtEmail == 'T' ? true : false,
            receiveFmeEmailValue: detail.receiveFmeEmail == 'T' ? true : false,
            receiveRskEmailValue: detail.receiveRskEmail == 'T' ? true : false,
            receiveCmEmailValue: detail.receiveCmEmail == 'T' ? true : false,
            receiveApqEmailValue: detail.receiveApqEmail == 'T' ? true : false,
            receiveSfeEmailValue: detail.receiveSfeEmail == 'T' ? true : false
        }));
    }

    convertCurrentBusinessUnitDetailData() {
        const detail = this.domain.currentBusinessUnitDetail();
        if (detail) {
            this.domain.currentBusinessUnitDetail.update(d => ({
                ...d,
                dateRevisedText: detail.dateRevised ? dateToFrmtDateDetailed(detail.dateRevised) : null,
                amTraceValue: detail.amTrace == 'T' ? true : false,
                caTraceValue: detail.caTrace == 'T' ? true : false,
                ipTraceValue: detail.ipTrace == 'T' ? true : false,
                gtTraceValue: detail.gtTrace == 'T' ? true : false,
                ncTraceValue: detail.ncTrace == 'T' ? true : false,
                riTraceValue: detail.riTrace == 'T' ? true : false,
                snTraceValue: detail.snTrace == 'T' ? true : false,
                spcTraceValue: detail.spcTrace == 'T' ? true : false,
                srTraceValue: detail.srTrace == 'T' ? true : false,
                chTraceValue: detail.chTrace == 'T' ? true : false,
                tmTraceValue: detail.tmTrace == 'T' ? true : false,
                acTraceValue: detail.acTrace == 'T' ? true : false,
                dmTraceValue: detail.dmTrace == 'T' ? true : false,
                psTraceValue: detail.psTrace == 'T' ? true : false,
                sprTraceValue: detail.sprTrace == 'T' ? true : false,
                sfeTraceValue: detail.sfeTrace == 'T' ? true : false,
                showPartCostValue: detail.showPartCost == 'T' ? true : false,
                printPartCostValue: detail.printPartCost == 'T' ? true : false,
                allowBuAccessValue: detail.allowBuAccess == 'T' ? true : false,
                webAdministratorValue: detail.webAdministrator == 'T' ? true : false,
                mdAccessValue: detail.mdAccess == 'T' ? true : false,
                tcmAccessValue: detail.tcmAccess == 'T' ? true : false,
                apqAccessValue: detail.apqAccess == 'T' ? true : false,
                rskAccessValue: detail.rskAccess == 'T' ? true : false,
                fmeAccessValue: detail.fmeAccess == 'T' ? true : false,
                dmViewerOnlyValue: detail.dmViewerOnly == 'T' ? true : false,
                cmAccessValue: detail.cmAccess == 'T' ? true : false,
                programCodeAccess: detail.programCodeAccess ? detail.programCodeAccess : 'D'
            }));
        }
    }

    modifyPasswordOpen() {
        if (window.localStorage.getItem('ssoapproverlogin')  !=  "true") {
            this.passwordTabAuthenticated.set(false);
        } else {
            this.passwordTabAuthenticated.set(true);
        }
        const detail = this.domain.currentSelectedLoginIdDetail();
        this.modifyPassword = {
            "loginId":                 this.userData.loginId,
            "password":                "",
            "newpassword":             "",
            "confirmpassword":         "",
            "chgPwNextLogin":          false,
            "loginIdToChangePassword": detail.loginid
        };
        if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
            this.modifyPassword.password = "**SSO Enabled**";
            this.modifyPassword.ssoUser = true;
        } else {
            this.modifyPassword.ssoUser = false;
        }
        this.passwordTabAuthError.set(false);
        // Also initialize resetPin so PIN tab is ready if user switches to it
        this.resetPin = {
            password: "",
            loginIdToChangePin: detail.loginid,
            newPin: "",
            reEnterPin: "",
            chgPinNextLogin: false
        };
        this.pinTabAuthError.set(false);
        this.pinMismatchError.set(false);
        this.showPinPassword.set(false);
        this.showNewPin.set(false);
        this.showReEnterPin.set(false);
        this.activeTab = 'password';
        // showModal("#passwordAndPin"); // replaced by ngx-bootstrap BsModalService in loginId.component.ts
    }

    changePassword() {

        if (!this.isNullOrEmpty(this.modifyPassword.password) && !this.isNullOrEmpty(this.modifyPassword.newpassword) && !this.isNullOrEmpty(this.modifyPassword.confirmpassword) && this.modifyPassword.newpassword == this.modifyPassword.confirmpassword) {
            this.modifyPassword.chgPwNextLogin = this.modifyPassword.chgPwNextLogin == true ? 'T' : 'F';
            if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                window.localStorage.setItem('moduleName', 'CHANGE_PASSWORD');
                window.localStorage.setItem('loginIdModify', this.modifyPassword.loginId);
                window.localStorage.setItem('password', this.modifyPassword.password);
                window.localStorage.setItem('newpassword', this.modifyPassword.newpassword);
                window.localStorage.setItem('confirmpassword', this.modifyPassword.confirmpassword);
                window.localStorage.setItem('chgPwNextLogin', this.modifyPassword.chgPwNextLogin);
                window.localStorage.setItem('loginIdToChangePassword', this.modifyPassword.loginIdToChangePassword);
                // hideModal("#passwordAndPin");
                this.pinModalRef?.hide();
                window.open("../saml/login", '_blank');
                //User should be the same and we now allow user to stayed logged in with multiple sessions
                //showModal("#newuserDetectMessage");
            } else {
                this.modifyPassword.loginId = "";
                this.angularDataService.changeOtherPassword(this.modifyPassword).subscribe(result => {
                    let message = result.message;
                    console.log(message);
                    if (message == "SUCCESS") {
                        // hideModal("#passwordAndPin");
                        this.pinModalRef?.hide();
                        showModal("#successUpdate");
                        this.domain.dispatchEvent('LOGIN_ID_RECORD_CHANGED');
                    } else {
                        if (message) {
                            this.error = this.lang()[message];
                        }
                       showModal("#pwChangeFailed");
                    }
                });
            }
        } else {
            if (window.localStorage.getItem('ssoapproverlogin')  !==  "true") {
                if (this.isNullOrEmpty(this.modifyPassword.newpassword) || this.isNullOrEmpty(this.modifyPassword.confirmpassword) || this.modifyPassword.newpassword != this.modifyPassword.confirmpassword) {
                    this.error = this.lang().PASSWORDS_DO_NOT_MATCH;
                    // hideModal("#passwordAndPin")
                    this.pinModalRef?.hide();
                    showModal("#pwChangeFailed")
                } else if (this.isNullOrEmpty(this.modifyPassword.password)) {
                    this.error = this.lang().PLEASE_ENTER_VALID_LOGINID_PASS_COMBINATION;
                    // hideModal("#passwordAndPin")
                    this.pinModalRef?.hide();
                    showModal("#pwChangeFailed")
                }
            }
        }
    }

    resetPinOpen() {
        if (window.localStorage.getItem('ssoapproverlogin') !== "true") {
            this.pinTabAuthenticated.set(false);
        } else {
            this.pinTabAuthenticated.set(true);
        }
        const detail = this.domain.currentSelectedLoginIdDetail();
        this.resetPin = {
            password: "",
            loginIdToChangePin: detail.loginid,
            newPin: "",
            reEnterPin: "",
            chgPinNextLogin: false
        };
        this.pinTabAuthError.set(false);
        this.pinMismatchError.set(false);
        this.showPinPassword.set(false);
        this.showNewPin.set(false);
        this.showReEnterPin.set(false);
        // Also initialize modifyPassword so Password tab is ready if user switches to it
        this.modifyPassword = {
            "loginId": this.userData.loginId,
            "password": "",
            "newpassword": "",
            "confirmpassword": "",
            "chgPwNextLogin": false,
            "loginIdToChangePassword": detail.loginid
        };
        if (window.localStorage.getItem('ssoapproverlogin') === "true") {
            this.modifyPassword.password = "**SSO Enabled**";
            this.modifyPassword.ssoUser = true;
        } else {
            this.modifyPassword.ssoUser = false;
        }
        this.passwordTabAuthenticated.set(false);
        this.passwordTabAuthError.set(false);
        this.activeTab = 'pin';
        // showModal("#passwordAndPin"); // replaced by ngx-bootstrap BsModalService in loginId.component.ts
    }

    togglePinPasswordVisibility() {
        this.showPinPassword.update(v => !v);
    }

    toggleNewPinVisibility() {
        this.showNewPin.update(v => !v);
    }

    toggleReEnterPinVisibility() {
        this.showReEnterPin.update(v => !v);
    }

    checkReEnterPinMatch() {
        const newPin = this.resetPin.newPin || '';
        const reEnterPin = this.resetPin.reEnterPin || '';
        if (!this.isNullOrEmpty(newPin) && !this.isNullOrEmpty(reEnterPin) && newPin !== reEnterPin) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PIN_MISMATCH, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => document.getElementById('reEnterPin')?.focus({ preventScroll: true }), 400);
            });
        } else {
            this.pinMismatchError.set(false);
        }
    }

    submitPasswordAndPin() {
        if (this.activeTab === 'password') {
            this.changePassword();
        } else {
            this.submitResetPin();
        }
    }

    get minPinLength(): number { return this.userData?.setupObj?.pinMinLength ?? 4; }
    readonly maxPinLength = 40;
    get enforcePinComplexity(): boolean { return this.userData?.setupObj?.enforcePinComplexity === 'T'; }
    get pinHistoryCount(): number { return this.userData?.setupObj?.pinNumToRemember ?? 0; }

    get pinLengthTooltipMessage(): string {
        return `${this.minPinLength}-${this.maxPinLength} characters`;
    }

    get pinHistoryTooltipMessage(): string {
        const template = this.lang().NEW_PIN_RULE_NO_REUSE || 'Do not reuse your last {0} PINs';
        return template.replace('{0}', String(this.pinHistoryCount));
    }


    isPinComplexityValid(pin: string): boolean {
        const codes = pin.split('').map(c => c.charCodeAt(0));
        const allSame = codes.every(c => c === codes[0]);
        const isAscending = codes.every((c, i) => i === 0 || c === codes[i - 1] + 1);
        const isDescending = codes.every((c, i) => i === 0 || c === codes[i - 1] - 1);
        const hasUppercase = /[A-Z]/.test(pin);
        const hasLowercase = /[a-z]/.test(pin);
        const hasDigit = /[0-9]/.test(pin);
        return !allSame && !isAscending && !isDescending && hasUppercase && hasLowercase && hasDigit;
    }

    submitResetPin() {
        const newPin = this.resetPin.newPin || '';
        const reEnterPin = this.resetPin.reEnterPin || '';
        if (!this.isNullOrEmpty(newPin) && (newPin.length < this.minPinLength || newPin.length > this.maxPinLength)) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PIN_LENGTH_INVALID, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => document.getElementById('reEnterPin')?.focus({ preventScroll: true }), 400);
            });
        } else if (!this.isNullOrEmpty(newPin) && this.enforcePinComplexity && !this.isPinComplexityValid(newPin)) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PIN_COMPLEXITY_INVALID, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => document.getElementById('reEnterPin')?.focus({ preventScroll: true }), 400);
            });
        } else if (!this.isNullOrEmpty(this.resetPin.password) && !this.isNullOrEmpty(newPin) && !this.isNullOrEmpty(reEnterPin)) {
            this.loginIdService.checkPinHistory({ loginIdToChangePin: this.resetPin.loginIdToChangePin, newPin }).subscribe(historyResult => {
                if (historyResult && historyResult.message === 'PIN_ONE_OF_THE_OLD_PIN') {
                    const message = (this.lang().PIN_HISTORY_INVALID || '').replace('{0}', String(this.pinHistoryCount));
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => document.getElementById('newPin')?.focus({ preventScroll: true }), 400);
                    });
                } else {
                    const pinRequest: OtherUserChangePinRequestDTO = {
                        loginId: this.userData.loginId,
                        password: this.resetPin.password,
                        newPin: newPin,
                        confirmPin: reEnterPin,
                        loginIdToChangePin: this.resetPin.loginIdToChangePin,
                        chgPinNextLogin: this.resetPin.chgPinNextLogin === true ? 'T' : 'F'
                    };
                    this.loginIdService.changeOtherUserPin(pinRequest).subscribe(result => {
                        if (result && result.message === 'SUCCESS') {
                            this.domain.currentSelectedLoginIdDetail.update(detail => ({
                                ...detail,
                                pin: newPin,
                                chgPinNextLogin: this.resetPin.chgPinNextLogin === true ? 'T' : 'F'
                            }));
                            this.domain.dispatchEvent('LOGIN_ID_RECORD_CHANGED');
                            // hideModal("#passwordAndPin");
                            this.pinModalRef?.hide();
                            showModal("#successUpdate");
                        } else {
                            if (result && result.message) {
                                this.error = this.lang()[result.message] || result.message;
                            }
                            // hideModal("#passwordAndPin");
                            this.pinModalRef?.hide();
                            showModal("#pwChangeFailed");
                        }
                    });
                }
            });
        } else {
            if (this.isNullOrEmpty(this.resetPin.password)) {
                this.tipSharedService.messageDialogBoxService.show(
                    this.lang().PLEASE_ENTER_VALID_LOGINID_PASS_COMBINATION,
                    this.enums.MESSAGE_DIALOG_BOX.OK
                ).then(() => {
                    setTimeout(() => document.getElementById('pinPassword')?.focus({ preventScroll: true }), 400);
                });
            } else if (this.isNullOrEmpty(newPin)) {
                this.tipSharedService.messageDialogBoxService.show(
                    this.lang().PLEASE_ENTER_NEW_PIN_AND_REENTER_PIN,
                    this.enums.MESSAGE_DIALOG_BOX.OK
                ).then(() => {
                    setTimeout(() => document.getElementById('newPin')?.focus({ preventScroll: true }), 400);
                });
            } else if (this.isNullOrEmpty(reEnterPin)) {
                this.pinMismatchError.set(true);
                setTimeout(() => document.getElementById('reEnterPin')?.focus({ preventScroll: true }), 100);
            }
        }
    }

    closePasswordAndPinModal() {
        // hideModal("#passwordAndPin");
        this.pinModalRef?.hide();
    }

    performQuery(params?: LoginIdQueryRequestDTO, isPivotGridQuery = false): Promise<LoadResultObject> {
        if (params) {
            this.domain.savedQuery = lodash.cloneDeep(params);
        }
        return firstValueFrom(this.loginIdService.getLoginIdListQueryResult(params)).then((data) => {
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve({
                    "data": [],
                    "totalCount": 0
                });
            } else if (!isPivotGridQuery && !params.exportingData) {
                this.domain.loginIdGridData.set(lodash.size(data.loginIdList) > 0 ? data.loginIdList : []);
                this.domain.currentLoginIdGridResults = data.loginIdList || [];
                this.domain.showingInactiveRecords = !this.domain.loginIdQuery.activeRecords;
            }
            return Promise.resolve({
                "data": data.loginIdList || [],
                "totalCount": data.totalCount || (data.loginIdList ? data.loginIdList.length : 0)
            });
        })
        .catch(err => {
            console.error(err);
            return Promise.resolve({
                "data": [],
                "totalCount": 0
            });
        });
  }

    checkShouldPreventStateChange (transitionInfo: StateTransitionInfo) {

        let goingToState = transitionInfo.goingToState;
        let leavingState = transitionInfo.leavingState;
        const freeSwitchableStates = [ "/app/accesscontrol/loginid/currentbusinessunit", "/app/accesscontrol/loginid/loginiddetails", "/app/accesscontrol/loginid/loginidsecuritygrouplist" ];

        return !(freeSwitchableStates.includes(leavingState) && freeSwitchableStates.includes(goingToState)
                && leavingState !== "/app/accesscontrol/loginid/loginidsecuritygrouplist");
    }

    personnelIdValidate() {
        if (this.domain.headerData.personelId) {
            this.domain.currentSelectedLoginIdDetail.update(detail => ({
                ...detail,
                personnelId: this.domain.headerData.personelId
            }));
        }
        const detail = this.domain.currentSelectedLoginIdDetail();
        if (detail && detail.personnelId) {
            let params: PersonnelIdFindFormRequestDTO = {
                "businessUnit": detail.dfltBusinessUnit ? detail.dfltBusinessUnit : this.userData.businessUnit,
                "personnelId":  detail.personnelId
            };
            this.loginIdService.validatePersonnelId(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)                
                } else {
                    this.personnelIdRecord = data.personnelMasterRecord;
                    this.updateLoginIdRecord();
                }
            });
        }
    }

    updateLoginIdRecord() {
        if (this.domain.isCreatingNew()) {
            const detail = this.domain.currentSelectedLoginIdDetail();
            this.domain.currentSelectedLoginIdDetail.update(d => ({
                ...d,
                firstname: this.personnelIdRecord.firstname ? this.personnelIdRecord.firstname : detail.firstname,
                lastname: this.personnelIdRecord.lastname ? this.personnelIdRecord.lastname : detail.lastname,
                firstInitial: this.personnelIdRecord.firstInitial ? this.personnelIdRecord.firstInitial : detail.firstInitial,
                phoneExtension: this.personnelIdRecord.phoneExtension ? this.personnelIdRecord.phoneExtension : detail.phoneExtension,
                phone: this.personnelIdRecord.phone ? this.personnelIdRecord.phone : detail.phone,
                email: this.personnelIdRecord.email ? this.personnelIdRecord.email : detail.email,
                inspStampId: this.personnelIdRecord.inspStampId ? this.personnelIdRecord.inspStampId : detail.inspStampId
            }));

            const buDetail = this.domain.currentBusinessUnitDetail();
            this.domain.currentBusinessUnitDetail.update(d => ({
                ...d,
                deptNum: this.personnelIdRecord.deptNum ? this.personnelIdRecord.deptNum : buDetail.deptNum,
                workShift: this.personnelIdRecord.workShift ? this.personnelIdRecord.workShift : buDetail.workShift
            }));
        }
        this.isPersonnelIdRecordModified = true;
        this.createPersonnelRecord = false;
    }

    validateAssociationData() {
        var warningMessage = this.domain.validateAssociationRowData();
        if (warningMessage) {
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.reject();
        } else {
            // remove items that are deleted and then added again
            var nonAddableItems = [];
            for (var i = 0; i < this.domain.deletedAssociationList.length; i++) {
                var currentDeletedAssociation = this.domain.deletedAssociationList[i];
                var removableIndex = this.domain.addedAssociationList
                    .findIndex(x => x.association == currentDeletedAssociation.association
                                                      && x.associationType == currentDeletedAssociation.associationType);
                if (removableIndex >= 0) {
                    this.domain.addedAssociationList.splice(removableIndex, 1);
                    nonAddableItems.push(i);
                }
            }

            nonAddableItems.forEach(x => this.domain.deletedAssociationList.splice(x));
            return Promise.resolve();
        }
    }

    modifyPassModalPasswordFieldChanged() {
        this.modifyPassModalPassFieldChanged = true;
    }

    authenticateCurrentlyLoggedInUser() {
        const password = this.activeTab === 'pin' ? this.resetPin.password : this.modifyPassword.password;
        if (!this.modifyPassModalPassFieldChanged && this.isNullOrEmpty(password)) {
            return;
        }
        if (this.modifyPassModalPassFieldChanged || !this.isNullOrEmpty(password)) {
            this.modifyPassModalPassFieldChanged = false;
            const password = this.activeTab === 'pin' ? this.resetPin.password : this.modifyPassword.password;
            const focusId = this.activeTab === 'pin' ? 'pinPassword' : 'passWord';
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":  this.userData.loginId,
                "password": password
            };
            this.loginIdService.supervisorAuthenticate(params).subscribe(data => {
                if (data.message) {
                    if (this.activeTab === 'pin') {
                        this.pinTabAuthError.set(true);
                        this.pinTabAuthenticated.set(false);
                    } else {
                        this.passwordTabAuthError.set(true);
                        this.passwordTabAuthenticated.set(false);
                    }
                    this.doFocus(focusId);
                } else {
                    if (this.activeTab === 'pin') {
                        this.pinTabAuthError.set(false);
                        this.pinTabAuthenticated.set(true);
                    } else {
                        this.passwordTabAuthError.set(false);
                        this.passwordTabAuthenticated.set(true);
                    }
                }
            });
        }
    }

    isDisableDeleteReactive() {
        const gridData = this.domain.loginIdGridData();
        return gridData === null || gridData.length === 0;
    }

    updateDmWhereUsedList(): void {
        const detail = this.domain.currentSelectedLoginIdDetail();
        this.domain.allAttachmentBarComponents.forEach((att, index) => {
            const currentSettings = att.settings();
            this.domain.allAttachmentSettings[index] = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: detail.attachmentGrpSignature
            };
        });

        // Use new method with settings directly (avoids timing issues)
        if (this.domain.allAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange =  this.domain.isEditMode() && this.checkShouldPreventStateChange(transitionInfo);
                if ( shouldPreventStateChange ) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    return false;
                }
                 else if (transitionInfo.leavingState == '/app/accesscontrol/loginid/loginiddetails') {
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.navigate([goingToState], goingToStateParams);
                        });
                    } 
                }
                break; }
            case "tip:download":
                  break;
            case "unloadHandler":
                  break;
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
    
    isHidden(){
        if(this.tipSharedService.stateInfoService.getCurrentState() == '/app/accesscontrol/loginid/loginidlist' || this.tipSharedService.stateInfoService.getCurrentState() == '/app/accesscontrol/loginid/loginidquery'){
            return true;
        }else{
            return false;
        }
    }
    navigationClicked(data): void {
        this.selectGridRow(data)
    }
    selectGridRow(data): void {
        if (data.index > -1) {
            this.domain.currentRecordIndex = data.index;
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes('/loginidlist')) {
                this.domain.dispatchEvent("LOGIN_ID_RECORD_CHANGED");
            }
        }
    }
}

type resetPinType = {
    password?: string,
    loginIdToChangePin?: string,
    newPin?: string,
    reEnterPin?: string,
    chgPinNextLogin?: string | boolean,
}

type modifyPasswordType = {
    loginId?:                 string
    password?:                string,
    newpassword?:             string,
    confirmpassword?:         string,
    chgPwNextLogin?:          string | boolean,
    loginIdToChangePassword?: string,
    ssoUser?: boolean,
}

interface PersonnelIdResponseDTOMod extends PersonnelIdResponseDTO {
    phoneExtension?: string
}
