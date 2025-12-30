import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { PersonnelIdResponseDTO } from "src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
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
import { LoginIdDTO } from "src/sm_client/app/common/dataservice/dto/loginIdDTO.model";
import { LoadResultObject } from "devextreme/common/data";

export class LoginIdCommonController extends BaseComponentController {

    hasSavedAttachmentBars: boolean;
    createPersonnelRecord: boolean;
    isPersonnelIdRecordModified: boolean;
    currentLoggedInUserAuthenticated: boolean;
    modifyPassword: modifyPasswordType = {};
    error: string;
    personnelIdRecord: PersonnelIdResponseDTOMod;
    modifyPassModalPassFieldChanged: boolean;

    constructor(name: string, public loginIdService: LoginIdService, public domain: LoginIdDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.domain.isScreenReadOnly = false;
        this.domain.allAttachmentBarComponents = [];
        this.domain.cantAddNewLoginId = !(this.userCanEditPage('ACfrmLoginIdSetup318') && this.userCanEditPage('ACtsFormView319') && this.userCanEditPage('ACtsAccessControlPrivileges319') && this.userCanEditPage('ACtsSecurityGroups319'));
        this.hasSavedAttachmentBars = false;

        

        if (this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType == "V" || this.domain.showingInactiveRecords) {
            this.domain.isScreenReadOnly = true;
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
        if (this.domain.isCreatingNew == false && ((this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) || (this.domain.headerData && this.domain.headerData.loginid))) {
            this.domain.addedCountryCodeList = [];
            this.domain.deletedCountryCodeList = [];
            this.domain.addedAssociationList = [];
            this.domain.deletedAssociationList = [];
            this.domain.securityGroupGridData = [];
            const loginid = this.domain.currentSelectedLoginIdRecord &&
                        this.domain.currentSelectedLoginIdRecord.loginid ?
                        this.domain.currentSelectedLoginIdRecord.loginid :
                        this.domain.headerData.loginid;
            let params = {
                "loginid": loginid
            };

           return firstValueFrom(this.loginIdService.getLoginIdData(params)).then(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedLoginIdDetail = data.acIds;
                    // Legacy convention for no business unit is three question marks
                    this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
                    this.domain.digitalSignatureAttachmentSettings.attachmentGrp = this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature;
                    this.convertLoginIdDetailsData();
                    this.triggerDisablePersonnelId();
                    this.domain.preserveCurrentSelectedLoginIdDetail = lodash.cloneDeep(this.domain.currentSelectedLoginIdDetail);
                    this.domain.loginIdCountryCodeGridData = data.countryCodeList;
                    this.domain.preserveLoginIdCountryCodeGridData = lodash.cloneDeep(this.domain.loginIdCountryCodeGridData);
                    this.domain.loginIdAssociationGridData = data.associationList;
                    this.domain.preserveLoginIdAssociationGridData = lodash.cloneDeep(this.domain.loginIdAssociationGridData);
                    this.domain.currentBusinessUnitDetail = data.currentBusinessUnit ? data.currentBusinessUnit : {};
                    this.convertCurrentBusinessUnitDetailData();
                    this.domain.preserveCurrentBusinessUnitDetail = lodash.cloneDeep(this.domain.currentBusinessUnitDetail);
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
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.loginIdService.getSecurityGroupListDataForLoginId(params).subscribe(data => {
            if (data.securityGroupList) {
                data.securityGroupList = data.securityGroupList.map(row => {
                    row.securityDesc = this.lang()[row.securityDesc] ? this.lang()[row.securityDesc] : row.securityDesc;
                    // row.allowMaintainPublicGrids = (row.allowMaintainPublicGrids == 'T') ? true : false; // to do
                    return row;
                });
                this.domain.securityGroupGridData = data.securityGroupList;
            } else {
                this.domain.securityGroupGridData = [];
            }
        });
    }

       getDigitalSignatureImage() {
        if (this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature) {
            let params: AttachmentRequestDTO = {
                "moduleType":    'AC',
                "rStatus":       'A',
                "businessUnit":  "???",
                "atSn":          0,
                "atRev":         0,
                "attachmentGrp": this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature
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
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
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
      return (this.domain.isEditMode === false &&
              this.domain.isCreatingNew === false &&
              !this.domain.dataChanged);
  }
    allowNext() {
      return (this.domain.isEditMode === false &&
              this.domain.isCreatingNew === false &&
              !this.domain.dataChanged);
    }
    createNewLoginId() {
        this.clearHeaderInfo();
        this.domain.dataChanged = true;
         this.domain.recordCreationInProcess = true;
        this.domain.currentSelectedLoginIdDetail = {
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
        };

        this.domain.currentBusinessUnitDetail = this.createNewBusinessUnit();
        this.domain.currentBusinessUnitDataModified = true;
        this.domain.securityGroupGridData = [];
        this.domain.loginIdCountryCodeGridData = [];
        this.domain.loginIdAssociationGridData = [];
        this.domain.addedAssociationList = [];
        this.domain.deletedAssociationList = [];
        this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
        this.domain.digitalSignatureAttachmentSettings.attachmentGrp = 0;
        this.getDigitalSignatureImage();
        this.navigate(["/app/accesscontrol/loginid/loginiddetails"]);
        this.domain.isCreatingNew = true;
        this.domain.isEditMode = true;
        this.domain.personnelIdLocked = false;
        if(this.tipSharedService.stateInfoService.getCurrentState() == "/app/accesscontrol/loginid/loginiddetails")
        {
            this.triggerDisablePersonnelId();
        }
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
        if ((!this.domain.securityGroupGridData || !this.domain.securityGroupGridData.length) && (this.domain.currentBusinessUnitDetail && this.domain.currentBusinessUnitDetail.allowBuAccessValue == true)) {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_VALID_SECURITY_GROUP_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.userData.businessUnitObj.activateTmPm == "T" && this.isNullOrEmpty(this.domain.currentSelectedLoginIdDetail.personnelId)) {
            this.promptCreatingPersonnelIdBasedOnLoginIdInfo();
        } else {
            this.proceedSavingData();
        }
        this.domain.dataChanged = false;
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
        if (!this.domain.isCreatingNew) {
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
          if (this.domain.isCreatingNew) {
            this.domain.isGridUninitializedAfterRecordCreation = true;
            }
        if (this.domain.loginIdDataModified || this.createPersonnelRecord) {
            this.domain.currentSelectedLoginIdDetail.chgPwNextLogin = this.domain.currentSelectedLoginIdDetail.chgPwNextLoginValue == true ? 'T' : 'F';

            this.domain.currentSelectedLoginIdDetail.receiveAmEmail = this.domain.currentSelectedLoginIdDetail.receiveAmEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveCaEmail = this.domain.currentSelectedLoginIdDetail.receiveCaEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveChEmail = this.domain.currentSelectedLoginIdDetail.receiveChEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveDmEmail = this.domain.currentSelectedLoginIdDetail.receiveDmEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveNcEmail = this.domain.currentSelectedLoginIdDetail.receiveNcEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveRiEmail = this.domain.currentSelectedLoginIdDetail.receiveRiEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveSprEmail = this.domain.currentSelectedLoginIdDetail.receiveSprEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveTmEmail = this.domain.currentSelectedLoginIdDetail.receiveTmEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveGtEmail = this.domain.currentSelectedLoginIdDetail.receiveGtEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveFmeEmail = this.domain.currentSelectedLoginIdDetail.receiveFmeEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveRskEmail = this.domain.currentSelectedLoginIdDetail.receiveRskEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveCmEmail = this.domain.currentSelectedLoginIdDetail.receiveCmEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveApqEmail = this.domain.currentSelectedLoginIdDetail.receiveApqEmailValue == true ? 'T' : 'F';
            this.domain.currentSelectedLoginIdDetail.receiveSfeEmail = this.domain.currentSelectedLoginIdDetail.receiveSfeEmailValue == true ? 'T' : 'F';

            acIdsToSave = this.domain.currentSelectedLoginIdDetail;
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
            this.domain.currentBusinessUnitDetail.amTrace = this.domain.currentBusinessUnitDetail.amTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.caTrace = this.domain.currentBusinessUnitDetail.caTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.ipTrace = this.domain.currentBusinessUnitDetail.ipTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.gtTrace = this.domain.currentBusinessUnitDetail.gtTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.ncTrace = this.domain.currentBusinessUnitDetail.ncTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.riTrace = this.domain.currentBusinessUnitDetail.riTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.snTrace = this.domain.currentBusinessUnitDetail.snTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.spcTrace = this.domain.currentBusinessUnitDetail.spcTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.srTrace = this.domain.currentBusinessUnitDetail.srTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.chTrace = this.domain.currentBusinessUnitDetail.chTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.tmTrace = this.domain.currentBusinessUnitDetail.tmTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.acTrace = this.domain.currentBusinessUnitDetail.acTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.dmTrace = this.domain.currentBusinessUnitDetail.dmTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.psTrace = this.domain.currentBusinessUnitDetail.psTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.sprTrace = this.domain.currentBusinessUnitDetail.sprTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.sfeTrace = this.domain.currentBusinessUnitDetail.sfeTraceValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.showPartCost = this.domain.currentBusinessUnitDetail.showPartCostValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.printPartCost = this.domain.currentBusinessUnitDetail.printPartCostValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.allowBuAccess = this.domain.currentBusinessUnitDetail.allowBuAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.webAdministrator = this.domain.currentBusinessUnitDetail.webAdministratorValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.mdAccess = this.domain.currentBusinessUnitDetail.mdAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.tcmAccess = this.domain.currentBusinessUnitDetail.tcmAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.apqAccess = this.domain.currentBusinessUnitDetail.apqAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.rskAccess = this.domain.currentBusinessUnitDetail.rskAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.fmeAccess = this.domain.currentBusinessUnitDetail.fmeAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.dmViewerOnly = this.domain.currentBusinessUnitDetail.dmViewerOnlyValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.cmAccess = this.domain.currentBusinessUnitDetail.cmAccessValue == true ? 'T' : 'F';
            this.domain.currentBusinessUnitDetail.programCodeAccess = this.domain.currentBusinessUnitDetail.programCodeAccess ? this.domain.currentBusinessUnitDetail.programCodeAccess : 'D';
            currentBusinessUnitToSave = lodash.cloneDeep(this.domain.currentBusinessUnitDetail);

            if (currentBusinessUnitToSave.restrictCustomer) {
                this.angularDataService.addMRUEntry('customerNumberMRU', currentBusinessUnitToSave.restrictCustomer);
            }
        }

        let param: SaveLoginIdRequestDTO = {
            "loginid":                     this.domain.currentSelectedLoginIdDetail.loginid,
            "acIds":                       acIdsToSave,
            "addedCountryCodeList":        countryCodeToAdd,
            "deletedCountryCodeList":      countryCodeToDelete,
            "addedAssociationList":        associationToAdd,
            "deletedAssociationList":      associationToDelete,
            "currentBusinessUnit":         currentBusinessUnitToSave,
            "isPersonnelIdRecordModified": this.isPersonnelIdRecordModified,
            "createPersonnelRecord":       this.createPersonnelRecord,
            "businessUnit":                this.domain.currentBusinessUnitDetail.businessUnit
        };

        if (this.domain.isCreatingNew) {
            param.securityGroups = this.domain.securityGroupGridData.map(item => Object.assign({}, item, {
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
        if (!this.domain.currentSelectedLoginIdDetail.email) {
            receiveEmailCheckboxes.forEach(item => {
                emailAbsent = emailAbsent || this.domain.currentSelectedLoginIdDetail[item];
            });
        }

        if (!this.domain.currentSelectedLoginIdDetail.loginid) {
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
                        this.domain.currentSelectedLoginIdDetail = data.acIds;
                        this.convertLoginIdDetailsData();
                        this.domain.preserveCurrentSelectedLoginIdDetail = lodash.cloneDeep( this.domain.currentSelectedLoginIdDetail );
                        this.loadLoginIdCommentText();
                    }
                    if (data.currentBusinessUnit) {
                        this.domain.currentBusinessUnitDetail = data.currentBusinessUnit;
                        this.convertCurrentBusinessUnitDetailData();
                        this.domain.preserveCurrentBusinessUnitDetail = lodash.cloneDeep(this.domain.currentBusinessUnitDetail);
                        this.loadCurrentBusinessUnitCommentText();
                    }
                    if (!this.domain.loginIdGridData.some(item => item.loginid === this.domain.currentSelectedLoginIdDetail.loginid)) {
                        this.insertNewLoginIdIntoList();
                    }
                    if (this.domain.isCreatingNew) {
                        if (!this.userData.samlUser || this.userData.samlUser != true) {
                            this.domain.dispatchEvent('MODIFY_PASSWORD');
                        }
                        this.domain.isCreatingNew = false;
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
                    this.domain.preserveLoginIdAssociationGridData = lodash.cloneDeep(this.domain.loginIdAssociationGridData);
                    this.updateDmWhereUsedList();
                    this.triggerDisablePersonnelId();
                }
            });
        
        }
        
    }

    insertNewLoginIdIntoList() {
        let tempLoginIdRecord = null;
        if (this.domain.currentBusinessUnitDetail) {
            tempLoginIdRecord = {
                ...this.domain.currentSelectedLoginIdDetail,
                "supervisor":               this.domain.currentBusinessUnitDetail.supervisor,
                "businessUnit":             this.domain.currentBusinessUnitDetail.businessUnit,
                "departmentNum":            this.domain.currentBusinessUnitDetail.deptNum,
                "restrictAccessToCustomer": this.domain.currentBusinessUnitDetail.restrictCustomer,
                "customerName":             this.domain.currentBusinessUnitDetail.restrictCustomerName,
                "workShift":                this.domain.currentBusinessUnitDetail.workShift,
                "showPartCost":             this.domain.currentBusinessUnitDetail.printPartCost,
                "printPartCost":            this.domain.currentBusinessUnitDetail.showPartCost
            };
        } else {
            tempLoginIdRecord = {
                ...this.domain.currentSelectedLoginIdDetail
            };
        }

        this.domain.currentSelectedLoginIdRecord = tempLoginIdRecord;
        this.domain.loginIdGridData.push(this.domain.currentSelectedLoginIdRecord);
        this.domain.currentLoginIdGridResults.push(this.domain.currentSelectedLoginIdRecord);
        this.domain.currentRecordIndex = this.domain.loginIdGridData.length - 1;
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
  
        if (this.domain.currentSelectedLoginIdDetail != null && this.domain.currentSelectedLoginIdDetail.loginid) {
            let params: DeleteLoginIdRequestDTO = {
                "loginid": this.domain.currentSelectedLoginIdDetail.loginid
            };
            this.loginIdService.activateOrDeleteLoginId(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedLoginIdDetail = data.acIds;
                    this.domain.currentBusinessUnitDetail = data.currentBusinessUnit;
                    this.domain.loginIdCountryCodeGridData = data.countryCodeList;
                    this.domain.loginIdAssociationGridData = data.associationList || [];
                    this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
                    this.domain.digitalSignatureAttachmentSettings.attachmentGrp = this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature;
                    this.convertLoginIdDetailsData();
                    this.domain.preserveCurrentSelectedLoginIdDetail = lodash.cloneDeep(this.domain.currentSelectedLoginIdDetail);
                    this.domain.preserveLoginIdCountryCodeGridData = lodash.cloneDeep(this.domain.loginIdCountryCodeGridData);
                    this.domain.preserveLoginIdAssociationGridData = lodash.cloneDeep(this.domain.loginIdAssociationGridData);
                    this.convertCurrentBusinessUnitDetailData();
                    this.domain.preserveCurrentBusinessUnitDetail = lodash.cloneDeep(this.domain.currentBusinessUnitDetail);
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

        this.domain.currentLoginIdRStatus = this.domain.currentSelectedLoginIdRecord.rstatus;
        if (this.domain.currentSelectedLoginIdRecord != null && this.domain.currentSelectedLoginIdRecord.loginid) {
            let params: DeleteLoginIdRequestDTO = {
                "loginid": this.domain.currentSelectedLoginIdRecord.loginid
            };
            this.loginIdService.activateOrDeleteLoginId(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedLoginIdDetail = data.acIds;
                    this.updateloginIdGridData();
                    this.domain.currentSelectedLoginIdDetail = {};
                    this.domain.currentBusinessUnitDetail = {};
                    this.domain.loginIdCountryCodeGridData = [];
                    this.domain.loginIdAssociationGridData = [];
                    this.clearPreserveRecords.call(this);
                    this.domain.setDeletionPerformed(true, this.domain.currentSelectedLoginIdRecord.loginid);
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
        this.domain.isEditMode = false;
        this.domain.isCreatingNew = false;
        this.domain.currentBusinessUnitDataModified = false;
        this.domain.loginIdDataModified = false;
        this.domain.countryCodeDataModified = false;
        this.domain.associationDataModified = false;
        this.isPersonnelIdRecordModified = null;
        this.createPersonnelRecord = false;
        this.domain.recordCreationInProcess = false;
    }

    updateloginIdGridData () {
        if ( this.domain.currentSelectedLoginIdDetail.revision > 1 ) {
            if ( this.domain.loginIdGridData && this.domain.loginIdGridData.length > 0 ) {
                let rowIndex = this.domain.loginIdGridData.indexOf( this.domain.currentSelectedLoginIdRecord );
                if ( rowIndex > -1 ) {
                    if ( this.domain.currentSelectedLoginIdDetail.rstatus != this.domain.currentLoginIdRStatus ) {
                        let deletedLoginId =  this.domain.currentSelectedLoginIdRecord.loginid;
                        let loginIdData = this.domain.loginIdGridData.filter( loginId => loginId.loginid != deletedLoginId);
                        this.domain.loginIdGridData = lodash.cloneDeep(loginIdData);
                    }
                }
            }
            if ( this.domain.currentLoginIdGridResults && this.domain.currentLoginIdGridResults.length > 0 ) {
                let rowIndex = this.domain.currentLoginIdGridResults.indexOf( this.domain.currentSelectedLoginIdRecord );
                if ( rowIndex > -1 ) {
                    if ( this.domain.currentSelectedLoginIdDetail.rstatus != this.domain.currentLoginIdRStatus ) {
                        let deletedLoginId =  this.domain.currentSelectedLoginIdRecord.loginid;
                        let loginIdData = this.domain.currentLoginIdGridResults.filter( loginId => loginId.loginid != deletedLoginId);
                        this.domain.currentLoginIdGridResults = lodash.cloneDeep(loginIdData);
                        if (this.domain.currentLoginIdGridResults.length <= rowIndex && this.domain.currentLoginIdGridResults.length > 0) {
                            rowIndex = 0;
                        }
                        if (rowIndex < this.domain.currentLoginIdGridResults.length) {
                            this.domain.currentSelectedLoginIdRecord = this.domain.currentLoginIdGridResults[rowIndex];
                        } else {
                            this.domain.currentSelectedLoginIdRecord = {};
                        }
                    }
                }
            }
        }
    }

    loadLoginIdCommentText() {
        if (this.domain.currentSelectedLoginIdDetail && this.domain.currentSelectedLoginIdDetail.commentsMtsn != null && this.domain.currentSelectedLoginIdDetail.commentsMtsn != 0) {
            let loginIdCommentTextParams: MemoRequestDTO = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedLoginIdDetail.commentsMtsn,
                "businessUnit": "???"
            };

            this.loginIdService.getMemoText( loginIdCommentTextParams )
                .subscribe( data => {
                    this.domain.currentSelectedLoginIdDetail.acIdsCommentTextUpdated = false;
                    this.domain.currentSelectedLoginIdDetail.acIdsCommentText = data.text;
                    this.domain.preserveCurrentSelectedLoginIdDetail.acIdsCommentText = data.text;
                } );
        }
    }

    loadCurrentBusinessUnitCommentText() {
        if (this.domain.currentBusinessUnitDetail && this.domain.currentBusinessUnitDetail.commentsMtsn != null && this.domain.currentBusinessUnitDetail.commentsMtsn != 0) {
            let currentBusinessUnitCommentTextParams = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentBusinessUnitDetail.commentsMtsn,
                "businessUnit": this.domain.currentBusinessUnitDetail.businessUnit
            };

            this.loginIdService.getMemoText(currentBusinessUnitCommentTextParams)
                .subscribe( data => {
                    this.domain.currentBusinessUnitDetail.commentTextUpdated = false;
                    this.domain.currentBusinessUnitDetail.commentText = data.text;
                    this.domain.preserveCurrentBusinessUnitDetail.commentText = data.text;
                } );
        }
    }

    cancelData() {
        this.domain.isCreatingNew = false;
        this.domain.dataChanged = false;
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.isCreatingNew) {
                this.domain.securityGroupGridData = [];
            }
            this.resetEditStatus();
            this.domain.currentSelectedLoginIdDetail = lodash.cloneDeep( this.domain.preserveCurrentSelectedLoginIdDetail );
            this.domain.loginIdCountryCodeGridData = lodash.cloneDeep( this.domain.preserveLoginIdCountryCodeGridData );
            this.domain.loginIdAssociationGridData = lodash.cloneDeep( this.domain.preserveLoginIdAssociationGridData );
            this.domain.addedAssociationList = [];
            this.domain.deletedAssociationList = [];
            this.domain.currentBusinessUnitDetail = lodash.cloneDeep(this.domain.preserveCurrentBusinessUnitDetail);
            this.triggerDisablePersonnelId();
            this.domain.dispatchEvent('CANCEL_EDIT_MODE');
            this.updateHeaderInfo(this.domain.currentSelectedLoginIdRecord)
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
        this.domain.currentSelectedLoginIdRecord = record;
        this.domain.gridStateInfo.selectedHeaderRowIndex = this.domain.currentRecordIndex;
        this.domain.currentSelectedLoginIdRecord = record;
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
        if (this.domain.isCreatingNew) {
            this.domain.disablePersonnelId = this.domain.personnelIdLocked || this.userData.businessUnitObj.activateTmPm != 'T';
        } else if (!this.domain.showingInactiveRecords && this.domain.currentSelectedLoginIdDetail && this.domain.currentSelectedLoginIdDetail.loginid) {
            this.domain.disablePersonnelId = this.isNullOrEmpty(this.domain.currentSelectedLoginIdDetail.personnelId) ? this.userData.businessUnitObj.activateTmPm != 'T' : true;
        } else {
            this.domain.disablePersonnelId = true;
        }
    }

    personnelIdInserted() {
        // Sync personnel ID from headerData to currentSelectedLoginIdDetail for manual typing
        if (this.domain.headerData && this.domain.headerData.personelId) {
            if (!this.domain.currentSelectedLoginIdDetail) {
                this.domain.currentSelectedLoginIdDetail = {};
            }
            this.domain.currentSelectedLoginIdDetail.personnelId = this.domain.headerData.personelId;
            this.personnelIdValidate();
        }
    }

    dataModified() {
        this.domain.isEditMode = true;
        this.domain.dataChanged = true;
    }
    convertLoginIdDetailsData() {
        this.domain.currentSelectedLoginIdDetail.lastLoggedInDateText = this.domain.currentSelectedLoginIdDetail.lastLoggedInDate ? dateToFrmtDateDetailed(this.domain.currentSelectedLoginIdDetail.lastLoggedInDate) : null;
        this.domain.currentSelectedLoginIdDetail.dateModifiedText = this.domain.currentSelectedLoginIdDetail.dateModified ? dateToFrmtDateDetailed(this.domain.currentSelectedLoginIdDetail.dateModified) : null;
        this.domain.currentSelectedLoginIdDetail.chgPwNextLoginValue = this.domain.currentSelectedLoginIdDetail.chgPwNextLogin == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveAmEmailValue = this.domain.currentSelectedLoginIdDetail.receiveAmEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveCaEmailValue = this.domain.currentSelectedLoginIdDetail.receiveCaEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveChEmailValue = this.domain.currentSelectedLoginIdDetail.receiveChEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveDmEmailValue = this.domain.currentSelectedLoginIdDetail.receiveDmEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveNcEmailValue = this.domain.currentSelectedLoginIdDetail.receiveNcEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveRiEmailValue = this.domain.currentSelectedLoginIdDetail.receiveRiEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveSprEmailValue = this.domain.currentSelectedLoginIdDetail.receiveSprEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveTmEmailValue = this.domain.currentSelectedLoginIdDetail.receiveTmEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveGtEmailValue = this.domain.currentSelectedLoginIdDetail.receiveGtEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveFmeEmailValue = this.domain.currentSelectedLoginIdDetail.receiveFmeEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveRskEmailValue = this.domain.currentSelectedLoginIdDetail.receiveRskEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveCmEmailValue = this.domain.currentSelectedLoginIdDetail.receiveCmEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveApqEmailValue = this.domain.currentSelectedLoginIdDetail.receiveApqEmail == 'T' ? true : false;
        this.domain.currentSelectedLoginIdDetail.receiveSfeEmailValue = this.domain.currentSelectedLoginIdDetail.receiveSfeEmail == 'T' ? true : false;
    }

    convertCurrentBusinessUnitDetailData() {
        if (this.domain.currentBusinessUnitDetail) {
            this.domain.currentBusinessUnitDetail.dateRevisedText = this.domain.currentBusinessUnitDetail.dateRevised ? dateToFrmtDateDetailed(this.domain.currentBusinessUnitDetail.dateRevised) : null;
            this.domain.currentBusinessUnitDetail.amTraceValue = this.domain.currentBusinessUnitDetail.amTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.caTraceValue = this.domain.currentBusinessUnitDetail.caTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.ipTraceValue = this.domain.currentBusinessUnitDetail.ipTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.gtTraceValue = this.domain.currentBusinessUnitDetail.gtTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.ncTraceValue = this.domain.currentBusinessUnitDetail.ncTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.riTraceValue = this.domain.currentBusinessUnitDetail.riTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.snTraceValue = this.domain.currentBusinessUnitDetail.snTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.spcTraceValue = this.domain.currentBusinessUnitDetail.spcTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.srTraceValue = this.domain.currentBusinessUnitDetail.srTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.chTraceValue = this.domain.currentBusinessUnitDetail.chTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.tmTraceValue = this.domain.currentBusinessUnitDetail.tmTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.acTraceValue = this.domain.currentBusinessUnitDetail.acTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.dmTraceValue = this.domain.currentBusinessUnitDetail.dmTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.psTraceValue = this.domain.currentBusinessUnitDetail.psTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.sprTraceValue = this.domain.currentBusinessUnitDetail.sprTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.sfeTraceValue = this.domain.currentBusinessUnitDetail.sfeTrace == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.showPartCostValue = this.domain.currentBusinessUnitDetail.showPartCost == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.printPartCostValue = this.domain.currentBusinessUnitDetail.printPartCost == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.allowBuAccessValue = this.domain.currentBusinessUnitDetail.allowBuAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.webAdministratorValue = this.domain.currentBusinessUnitDetail.webAdministrator == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.mdAccessValue = this.domain.currentBusinessUnitDetail.mdAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.tcmAccessValue = this.domain.currentBusinessUnitDetail.tcmAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.apqAccessValue = this.domain.currentBusinessUnitDetail.apqAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.rskAccessValue = this.domain.currentBusinessUnitDetail.rskAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.fmeAccessValue = this.domain.currentBusinessUnitDetail.fmeAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.dmViewerOnlyValue = this.domain.currentBusinessUnitDetail.dmViewerOnly == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.cmAccessValue = this.domain.currentBusinessUnitDetail.cmAccess == 'T' ? true : false;
            this.domain.currentBusinessUnitDetail.programCodeAccess = this.domain.currentBusinessUnitDetail.programCodeAccess ? this.domain.currentBusinessUnitDetail.programCodeAccess : 'D';
        }
    }

    modifyPasswordOpen() {
        if (window.localStorage.getItem('ssoapproverlogin')  !=  "true") {
            this.currentLoggedInUserAuthenticated = false;
        } else {
            this.currentLoggedInUserAuthenticated = true;
        }
        this.modifyPassword = {
            "loginId":                 this.userData.loginId,
            "password":                "",
            "newpassword":             "",
            "confirmpassword":         "",
            "chgPwNextLogin":          false,
            "loginIdToChangePassword": this.domain.currentSelectedLoginIdDetail.loginid
        };
        if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
            this.modifyPassword.password = "**SSO Enabled**";
            this.modifyPassword.ssoUser = true;
        } else {
            this.modifyPassword.ssoUser = false;
        }

        showModal("#modifyPassword")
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
                hideModal("#modifyPassword");
                window.open("../saml/login", '_blank');
                //User should be the same and we now allow user to stayed logged in with multiple sessions
                //showModal("#newuserDetectMessage");
            } else {
                this.modifyPassword.loginId = "";
                this.angularDataService.changeOtherPassword(this.modifyPassword).subscribe(result => {
                    let message = result.message;
                    console.log(message);
                    if (message == "SUCCESS") {
                        hideModal("#modifyPassword");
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
                    hideModal("#modifyPassword")
                    showModal("#pwChangeFailed")
                } else if (this.isNullOrEmpty(this.modifyPassword.password)) {
                    this.error = this.lang().PLEASE_ENTER_VALID_LOGINID_PASS_COMBINATION;
                    hideModal("#modifyPassword")
                    showModal("#pwChangeFailed")
                }
            }
        }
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
                this.domain.loginIdGridData = lodash.size(data.loginIdList) > 0 ? data.loginIdList : [];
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
                this.domain.currentSelectedLoginIdDetail.personnelId = this.domain.headerData.personelId;
            }
        if (this.domain.currentSelectedLoginIdDetail && this.domain.currentSelectedLoginIdDetail.personnelId) {
            let params: PersonnelIdFindFormRequestDTO = {
                "businessUnit": this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit ? this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit : this.userData.businessUnit,
                "personnelId":  this.domain.currentSelectedLoginIdDetail.personnelId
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
        if (this.domain.isCreatingNew) {
            this.domain.currentSelectedLoginIdDetail.firstname = this.personnelIdRecord.firstname ? this.personnelIdRecord.firstname : this.domain.currentSelectedLoginIdDetail.firstname;
            this.domain.currentSelectedLoginIdDetail.lastname = this.personnelIdRecord.lastname ? this.personnelIdRecord.lastname : this.domain.currentSelectedLoginIdDetail.lastname;
            this.domain.currentSelectedLoginIdDetail.firstInitial = this.personnelIdRecord.firstInitial ? this.personnelIdRecord.firstInitial : this.domain.currentSelectedLoginIdDetail.firstInitial;
            this.domain.currentSelectedLoginIdDetail.phoneExtension = this.personnelIdRecord.phoneExtension ? this.personnelIdRecord.phoneExtension : this.domain.currentSelectedLoginIdDetail.phoneExtension;
            this.domain.currentSelectedLoginIdDetail.phone = this.personnelIdRecord.phone ? this.personnelIdRecord.phone : this.domain.currentSelectedLoginIdDetail.phone;
            this.domain.currentSelectedLoginIdDetail.email = this.personnelIdRecord.email ? this.personnelIdRecord.email : this.domain.currentSelectedLoginIdDetail.email;
            this.domain.currentSelectedLoginIdDetail.inspStampId = this.personnelIdRecord.inspStampId ? this.personnelIdRecord.inspStampId : this.domain.currentSelectedLoginIdDetail.inspStampId;
            this.domain.currentBusinessUnitDetail.deptNum = this.personnelIdRecord.deptNum ? this.personnelIdRecord.deptNum : this.domain.currentBusinessUnitDetail.deptNum;
            this.domain.currentBusinessUnitDetail.workShift = this.personnelIdRecord.workShift ? this.personnelIdRecord.workShift : this.domain.currentBusinessUnitDetail.workShift;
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
        if (this.modifyPassModalPassFieldChanged) {
            this.modifyPassModalPassFieldChanged = false;
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":  this.userData.loginId,
                "password": this.modifyPassword.password
            };
            this.loginIdService.supervisorAuthenticate(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.currentLoggedInUserAuthenticated = false;
                    this.doFocus("passWord")
                } else {
                    this.currentLoggedInUserAuthenticated = true;
                }
            });
        }
    }

    isDisableDeleteReactive() {
        return this.domain.loginIdGridData === null || this.domain.loginIdGridData.length === 0;
    }

    updateDmWhereUsedList(): void {
        this.domain.allAttachmentBarComponents.forEach((att, index) => {
            const currentSettings = att.settings();
            this.domain.allAttachmentSettings[index] = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature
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
                let shouldPreventStateChange =  this.domain.isEditMode && this.checkShouldPreventStateChange(transitionInfo);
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

    /**
     * Convert UI-Router state names to Angular Router paths
     * Uses NavigationService for proper path mapping
     */
    protected convertStateToRoute(stateName: string): string {
        return this.navigationService.getRouteForState(stateName);
    }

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