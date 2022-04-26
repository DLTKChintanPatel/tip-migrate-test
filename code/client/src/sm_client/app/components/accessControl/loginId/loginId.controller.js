// LINT_TAG 6BEB54FD6619B3D93658A826E38339A2FF97B3D51281C545798644E572825557
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import { openPersonnelIdFindForm } from '../../common/personnelIdFindForm/personnelIdFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import  lodash from "lodash";

class LoginIdController extends ComponentController {
    constructor ( name, dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, loginIdDomain );
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = loginIdDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.loginIdService = loginIdService;
        this.vari = this.dataService.returnLanguage();
        this.domain.isScreenReadOnly = false;
        this.domain.allAttachmentBarSettings = [];
        this.domain.cantAddNewLoginId = !(this.userCanEditPage('ACfrmLoginIdSetup318') && this.userCanEditPage('ACtsFormView319') && this.userCanEditPage('ACtsAccessControlPrivileges319') && this.userCanEditPage('ACtsSecurityGroups319'));
        this.hasSavedAttachmentBars = false;
        let self = this;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("LoginIdController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        // if (!this.$state.previousState.name.includes("app.accesscontrol.loginid")) {
        //     this.domain.clear();
        // }
        if (this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType == "V" || this.domain.showingInactiveRecords) {
            this.domain.isScreenReadOnly = true;
        }

        $scope.$on('BUSINESS_UNIT_CHANGED', function(event, arg) {
            self.userData = self.dataService.getUser().getUserData();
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
            this.dataService.getAcPwAdmin(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#loginIdModal").modal("show");
                } else {
                    this.domain.acPwAdmin = data.data.acPwadmin ? data.data.acPwadmin : null;
                }
            });
        }
    }

    loadLoginIdDetails() {
        if (this.domain.isCreatingNew == false && this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            this.domain.addedCountryCodeList = [];
            this.domain.deletedCountryCodeList = [];
            this.domain.addedAssociationList = [];
            this.domain.deletedAssociationList = [];
            this.domain.securityGroupGridData = [];
            let params = {
                "loginid": this.domain.currentSelectedLoginIdRecord.loginid
            };

            let self = this;
            this.dataService.getLoginIdData(params).then(data => {
                if (data.data.message) {
                    self.warningMessage = self.vari[0][data.data.message] ? self.vari[0][data.data.message] : data.data.message;
                    self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.currentSelectedLoginIdDetail = data.data.acIds;
                    // Legacy convention for no business unit is three question marks
                    self.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
                    self.domain.digitalSignatureAttachmentSettings.attachmentGrp = self.domain.currentSelectedLoginIdDetail.attachmentGrpSignature;
                    self.convertLoginIdDetailsData(self);
                    self.triggerDisablePersonnelId();
                    self.domain.preserveCurrentSelectedLoginIdDetail = angular.copy(self.domain.currentSelectedLoginIdDetail);
                    self.domain.loginIdCountryCodeGridData = data.data.countryCodeList;
                    self.domain.preserveLoginIdCountryCodeGridData = angular.copy(self.domain.loginIdCountryCodeGridData);
                    self.domain.loginIdAssociationGridData = data.data.associationList;
                    self.domain.preserveLoginIdAssociationGridData = angular.copy(self.domain.loginIdAssociationGridData);
                    self.domain.currentBusinessUnitDetail = data.data.currentBusinessUnit;
                    self.convertCurrentBusinessUnitDetailData(self);
                    self.domain.preserveCurrentBusinessUnitDetail = angular.copy(self.domain.currentBusinessUnitDetail);
                    self.loadLoginIdCommentText(self);
                    self.loadCurrentBusinessUnitCommentText(self);
                    self.getDigitalSignatureImage(self);
                    self.loadSecurityGroupList();
                    self.domain.personnelIdLocked = true;
                }
            });
        }
    }

    loadSecurityGroupList() {
        let params = {
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.dataService.getSecurityGroupListDataForLoginId(params).then(data => {
            data = data.data;
            if (data.securityGroupList) {
                data.securityGroupList = data.securityGroupList.map(row => {
                    row.securityDesc = this.vari[0][row.securityDesc] ? this.vari[0][row.securityDesc] : row.securityDesc;
                    row.allowMaintainPublicGrids = (row.allowMaintainPublicGrids == 'T') ? true : false;
                    return row;
                });
                this.domain.securityGroupGridData = data.securityGroupList;
            } else {
                this.domain.securityGroupGridData = [];
            }
        });
    }

    getDigitalSignatureImage(self) {
        if (self.domain.currentSelectedLoginIdDetail.attachmentGrpSignature) {
            let params = {
                "moduleType":    'AC',
                "rStatus":       'A',
                "businessUnit":  "???",
                "atSn":          0,
                "atRev":         0,
                "attachmentGrp": self.domain.currentSelectedLoginIdDetail.attachmentGrpSignature
            };

            self.dataService.getAdhocAttachment(params).then(result => {
                if (result.data.attachment) {
                    self.domain.digitalSignatureImageSrc = result.data.attachment;
                } else {
                    self.domain.digitalSignatureImageSrc = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
                }
            });
        } else {
            self.domain.digitalSignatureImageSrc = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        }
    }

    setMenuItemAccess(menuItem) {
        if (this.userCanEditPage(menuItem)) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    userCanViewPage(menuItem) {
        return (!this.objectIsEmpty(this.userData.menuAccessMap[menuItem]) && this.userData.menuAccessMap[menuItem].accessType != 'N');
    }

    userCanEditPage(menuItem) {
        return (this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType != "V" && !this.objectIsEmpty(this.userData.menuAccessMap[menuItem]) && this.userData.menuAccessMap[menuItem].accessType == 'E' && this.domain.acPwAdmin && this.domain.acPwAdmin.alwFullOrLimitedLoginEdit != 0);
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
        return (this.domain.currentLoginIdGridResults && this.domain.isEditMode === false && this.domain.isCreatingNew === false
            && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentLoginIdGridResults && this.domain.isEditMode === false && this.domain.isCreatingNew === false
            && this.domain.currentRecordIndex < (this.domain.currentLoginIdGridResults.length - 1)) ? true : false;
    }

    createNewLoginId() {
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
        this.addedCountryCodeList = [];
        this.deletedCountryCodeList = [];
        this.domain.securityGroupGridData = [];
        this.domain.loginIdCountryCodeGridData = [];
        this.domain.loginIdAssociationGridData = [];
        this.domain.addedAssociationList = [];
        this.domain.deletedAssociationList = [];
        this.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
        this.domain.digitalSignatureAttachmentSettings.attachmentGrp = 0;
        this.getDigitalSignatureImage(this);
        this.$state.go("app.accesscontrol.loginid.loginiddetails");
        this.domain.isCreatingNew = true;
        this.domain.isEditMode = true;
        this.domain.personnelIdLocked = false;
    }

    createNewBusinessUnit() {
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
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_VALID_SECURITY_GROUP_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.userData.businessUnitObj.activateTmPm == "T" && this.isNullOrEmpty(this.domain.currentSelectedLoginIdDetail.personnelId)) {
            this.promptCreatingPersonnelIdBasedOnLoginIdInfo();
        } else {
            this.proceedSavingData();
        }
    }

    promptCreatingPersonnelIdBasedOnLoginIdInfo() {
        this.messageDialogBoxService.show(this.vari[0].CREATE_PERSONNEL_MASTER_BASED_ON_LOGIN_ID_INFORMATION, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.createPersonnelRecord = true;
                this.proceedSavingData();
            } else {
                this.$state.go("app.accesscontrol.loginid.loginiddetails");
            }
        });
    }

    proceedSavingData() {
        if ((this.domain.loginIdDataModified || this.domain.currentBusinessUnitDataModified || this.domain.countryCodeDataModified || this.domain.associationDataModified)) {
            this.validateAssociationData().done(() => {
                saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                    this.saveLoginIdData();
                });
            });
        }
        if (!this.domain.isCreatingNew) {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.Scope.$broadcast('LOGIN_ID_SAVE_CHANGES');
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
            currentBusinessUnitToSave = angular.copy(this.domain.currentBusinessUnitDetail);

            if (currentBusinessUnitToSave.restrictCustomer) {
                this.dataService.addMRUEntry('customerNumberMRU', currentBusinessUnitToSave.restrictCustomer);
            }
        }

        let param = {
            "loginid":                     this.domain.currentSelectedLoginIdDetail.loginid,
            "acIds":                       acIdsToSave,
            "addedCountryCodeList":        countryCodeToAdd,
            "deletedCountryCodeList":      countryCodeToDelete,
            "addedAssociationList":        associationToAdd,
            "deletedAssociationList":      associationToDelete,
            "currentBusinessUnit":         currentBusinessUnitToSave,
            "isPersonnelIdRecordModified": this.isPersonnelIdRecordModified,
            "createPersonnelRecord":       this.createPersonnelRecord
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
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_LOGIN_ID_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (emailAbsent) {
            this.messageDialogBoxService.show(this.vari[0].EMAIL_ABSENT_FOR_RECEIVE_EMAIL_MESSAGE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let self = this;
            this.loginIdService.saveOrUpdateLoginId(param).then(data => {
                if (data.message) {
                    let message = data.message.split(":")[0];
                    let erroneousTab = data.message.split(":").length > 1 ? data.message.split(":")[1] : null;
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    if (message === "LOGIN_ID_REACTIVATE_CONFIRM") {
                        self.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                    self.activateDuplicateLoginIdRecord.call(self);
                                }
                            });
                    } else if (message === "A_PERSONNEL_MASTER_RECORD_WITH_SAME_LOGIN_ID") {
                        self.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                    self.activatePersonnelIdModified.call(self);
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
                            self.warningMessage = self.vari[0].MULTIPLE_DUPLICATE_ASSOCIATION;
                            for (var i = 0; i < data.duplicateAssociations.length; i++) {
                                var currentItem = data.duplicateAssociations[i];
                                duplicateAssociationsData += currentItem.loginid +
                                                             ',' + currentItem.associationType +
                                                             ',' + currentItem.association + '\n';
                            }
                        }
                        self.warningMessage = self.warningMessage.replace('%1%', duplicateAssociationsData);
                        self.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    if (erroneousTab) {
                        self.$state.go("app.accesscontrol.loginid." + erroneousTab);
                    }
                } else {
                    if (data.acIds) {
                        self.domain.currentSelectedLoginIdDetail = data.acIds;
                        self.convertLoginIdDetailsData(self);
                        self.domain.preserveCurrentSelectedLoginIdDetail = angular.copy( self.domain.currentSelectedLoginIdDetail );
                        self.loadLoginIdCommentText(self);
                    }
                    if (data.currentBusinessUnit) {
                        self.domain.currentBusinessUnitDetail = data.currentBusinessUnit;
                        self.convertCurrentBusinessUnitDetailData(self);
                        self.domain.preserveCurrentBusinessUnitDetail = angular.copy(self.domain.currentBusinessUnitDetail);
                        self.loadCurrentBusinessUnitCommentText(self);
                    }
                    if (!self.domain.loginIdGridData.some(item => item.loginid === self.domain.currentSelectedLoginIdDetail.loginid)) {
                        self.insertNewLoginIdIntoList(self);
                    }
                    if (self.domain.isCreatingNew) {
                        if (!self.userData.samlUser || self.userData.samlUser != true) {
                            self.modifyPasswordOpen();
                        }
                        self.domain.isCreatingNew = false;
                        this.Scope.$broadcast("REFRESH_SECURITY_GROUP_DATA");
                    }
                    self.domain.addedCountryCodeList = [];
                    self.domain.deletedCountryCodeList = [];
                    self.domain.addedAssociationList = [];
                    self.domain.deletedAssociationList = [];
                    self.resetEditStatus.call(self);
                    self.isPersonnelIdRecordModified = null;
                    self.createPersonnelRecord = false;
                    self.domain.personnelIdLocked = true;
                    self.domain.preserveLoginIdAssociationGridData = angular.copy(self.domain.loginIdAssociationGridData);
                }
            });
        }
    }

    insertNewLoginIdIntoList(self) {
        let tempLoginIdRecord = null;
        if (self.domain.currentBusinessUnitDetail) {
            tempLoginIdRecord = {
                ...self.domain.currentSelectedLoginIdDetail,
                "supervisor":               self.domain.currentBusinessUnitDetail.supervisor,
                "businessUnit":             self.domain.currentBusinessUnitDetail.businessUnit,
                "departmentNum":            self.domain.currentBusinessUnitDetail.deptNum,
                "restrictAccessToCustomer": self.domain.currentBusinessUnitDetail.restrictCustomer,
                "customerName":             self.domain.currentBusinessUnitDetail.restrictCustomerName,
                "workShift":                self.domain.currentBusinessUnitDetail.workShift,
                "showPartCost":             self.domain.currentBusinessUnitDetail.printPartCost,
                "printPartCost":            self.domain.currentBusinessUnitDetail.showPartCost
            };
        } else {
            tempLoginIdRecord = {
                ...self.domain.currentSelectedLoginIdDetail
            };
        }

        self.domain.currentSelectedLoginIdRecord = tempLoginIdRecord;
        self.domain.loginIdGridData.push(self.domain.currentSelectedLoginIdRecord);
        self.domain.currentLoginIdGridResults.push(self.domain.currentSelectedLoginIdRecord);
        self.domain.currentRecordIndex = self.domain.loginIdGridData.length - 1;
    }

    deleteData() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.activateOrDeleteLoginId.call(this);
                }
            });
    }

    reactivateLoginId() {
        this.messageDialogBoxService.show(this.vari[0].LOGIN_ID_REACTIVATE_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.activateOrDeleteLoginId.call(this);
                }
            });
    }

    activateDuplicateLoginIdRecord() {
        let self = this;
        if (this.domain.currentSelectedLoginIdDetail != null && this.domain.currentSelectedLoginIdDetail.loginid) {
            let params = {
                "loginid": this.domain.currentSelectedLoginIdDetail.loginid
            };
            this.dataService.activateOrDeleteLoginId(params).then(result => {
                let data = result.data;
                if (data.message) {
                    self.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.currentSelectedLoginIdDetail = data.acIds;
                    self.domain.currentBusinessUnitDetail = data.currentBusinessUnit;
                    self.domain.loginIdCountryCodeGridData = data.countryCodeList;
                    self.domain.loginIdAssociationGridData = data.associationList || [];
                    self.domain.digitalSignatureAttachmentSettings.businessUnit = "???";
                    self.domain.digitalSignatureAttachmentSettings.attachmentGrp = self.domain.currentSelectedLoginIdDetail.attachmentGrpSignature;
                    self.convertLoginIdDetailsData(self);
                    self.domain.preserveCurrentSelectedLoginIdDetail = angular.copy(self.domain.currentSelectedLoginIdDetail);
                    self.domain.preserveLoginIdCountryCodeGridData = angular.copy(self.domain.loginIdCountryCodeGridData);
                    self.domain.preserveLoginIdAssociationGridData = angular.copy(self.domain.loginIdAssociationGridData);
                    self.convertCurrentBusinessUnitDetailData(self);
                    self.domain.preserveCurrentBusinessUnitDetail = angular.copy(self.domain.currentBusinessUnitDetail);
                    self.loadLoginIdCommentText(self);
                    self.loadCurrentBusinessUnitCommentText(self);
                    self.getDigitalSignatureImage(self);
                    self.resetEditStatus.call(self);
                    self.insertNewLoginIdIntoList(self);
                    self.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
                    self.messageDialogBoxService.show(self.vari[0].SUCCESSFULLY_DONE, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    activateOrDeleteLoginId() {
        let self = this;
        this.domain.currentLoginIdRStatus = this.domain.currentSelectedLoginIdRecord.rstatus;
        if (this.domain.currentSelectedLoginIdRecord != null && this.domain.currentSelectedLoginIdRecord.loginid) {
            let params = {
                "loginid": this.domain.currentSelectedLoginIdRecord.loginid
            };
            this.dataService.activateOrDeleteLoginId(params).then(result => {
                let data = result.data;
                if (data.message) {
                    self.warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.currentSelectedLoginIdDetail = data.acIds;
                    self.updateloginIdGridData();
                    self.domain.currentSelectedLoginIdDetail = {};
                    self.domain.currentBusinessUnitDetail = {};
                    self.domain.loginIdCountryCodeGridData = {};
                    self.domain.loginIdAssociationGridData = [];
                    self.clearPreserveRecords.call(self);
                    self.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
                    self.messageDialogBoxService.show(self.vari[0].SUCCESSFULLY_DONE, self.enums.MESSAGE_DIALOG_BOX.OK);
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

    loadLoginIdCommentText(self) {
        if (self.domain.currentSelectedLoginIdDetail && self.domain.currentSelectedLoginIdDetail.commentsMtsn != null && self.domain.currentSelectedLoginIdDetail.commentsMtsn != 0) {
            let loginIdCommentTextParams = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         self.domain.currentSelectedLoginIdDetail.commentsMtsn,
                "businessUnit": self.userData.businessUnit
            };

            self.dataService.getMemo( loginIdCommentTextParams )
                .then( data => {
                    self.domain.currentSelectedLoginIdDetail.acIdsCommentTextUpdated = false;
                    self.domain.currentSelectedLoginIdDetail.acIdsCommentText = data.data.text;
                    self.domain.preserveCurrentSelectedLoginIdDetail.acIdsCommentText = data.data.text;
                } );
        }
    }

    loadCurrentBusinessUnitCommentText(self) {
        if (self.domain.currentBusinessUnitDetail && self.domain.currentBusinessUnitDetail.commentsMtsn != null && self.domain.currentBusinessUnitDetail.commentsMtsn != 0) {
            let currentBusinessUnitCommentTextParams = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         self.domain.currentBusinessUnitDetail.commentsMtsn,
                "businessUnit": self.userData.businessUnit
            };

            self.dataService.getMemo(currentBusinessUnitCommentTextParams)
                .then( data => {
                    self.domain.currentBusinessUnitDetail.commentTextUpdated = false;
                    self.domain.currentBusinessUnitDetail.commentText = data.data.text;
                    self.domain.preserveCurrentBusinessUnitDetail.commentText = data.data.text;
                } );
        }
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.isCreatingNew) {
                this.domain.securityGroupGridData = [];
            }
            this.resetEditStatus();
            this.domain.currentSelectedLoginIdDetail = angular.copy( this.domain.preserveCurrentSelectedLoginIdDetail );
            this.domain.loginIdCountryCodeGridData = angular.copy( this.domain.preserveLoginIdCountryCodeGridData );
            this.domain.loginIdAssociationGridData = angular.copy( this.domain.preserveLoginIdAssociationGridData );
            this.domain.addedAssociationList = [];
            this.domain.deletedAssociationList = [];
            this.domain.currentBusinessUnitDetail = angular.copy(this.domain.preserveCurrentBusinessUnitDetail);
            this.triggerDisablePersonnelId();
            this.Scope.$broadcast('CANCEL_EDIT_MODE');
        });
    }

    setRecord(record) {
        this.domain.currentSelectedLoginIdRecord = record;
        this.isPersonnelIdRecordModified = null;
        this.createPersonnelRecord = false;
        this.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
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
        } else if (this.domain.currentSelectedLoginIdDetail && this.domain.currentSelectedLoginIdDetail.loginid) {
            this.domain.disablePersonnelId = this.isNullOrEmpty(this.domain.currentSelectedLoginIdDetail.personnelId) ? this.userData.businessUnitObj.activateTmPm != 'T' : true;
        } else {
            this.domain.disablePersonnelId = true;
        }
    }

    personnelIdInserted() {
        this.personnelIdValidate();
    }

    dataModified() {
        this.domain.isEditMode = true;
    }

    convertLoginIdDetailsData(self) {
        self.domain.currentSelectedLoginIdDetail.lastLoggedInDateText = self.domain.currentSelectedLoginIdDetail.lastLoggedInDate ? self.dateToFrmtDateDetailed(self.domain.currentSelectedLoginIdDetail.lastLoggedInDate) : null;
        self.domain.currentSelectedLoginIdDetail.dateModifiedText = self.domain.currentSelectedLoginIdDetail.dateModified ? self.dateToFrmtDateDetailed(self.domain.currentSelectedLoginIdDetail.dateModified) : null;
        self.domain.currentSelectedLoginIdDetail.chgPwNextLoginValue = self.domain.currentSelectedLoginIdDetail.chgPwNextLogin == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveAmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveAmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveCaEmailValue = self.domain.currentSelectedLoginIdDetail.receiveCaEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveChEmailValue = self.domain.currentSelectedLoginIdDetail.receiveChEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveDmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveDmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveNcEmailValue = self.domain.currentSelectedLoginIdDetail.receiveNcEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveRiEmailValue = self.domain.currentSelectedLoginIdDetail.receiveRiEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveSprEmailValue = self.domain.currentSelectedLoginIdDetail.receiveSprEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveTmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveTmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveGtEmailValue = self.domain.currentSelectedLoginIdDetail.receiveGtEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveFmeEmailValue = self.domain.currentSelectedLoginIdDetail.receiveFmeEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveRskEmailValue = self.domain.currentSelectedLoginIdDetail.receiveRskEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveCmEmailValue = self.domain.currentSelectedLoginIdDetail.receiveCmEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveApqEmailValue = self.domain.currentSelectedLoginIdDetail.receiveApqEmail == 'T' ? true : false;
        self.domain.currentSelectedLoginIdDetail.receiveSfeEmailValue = self.domain.currentSelectedLoginIdDetail.receiveSfeEmail == 'T' ? true : false;
    }

    convertCurrentBusinessUnitDetailData(self) {
        if (self.domain.currentBusinessUnitDetail) {
            self.domain.currentBusinessUnitDetail.dateRevisedText = self.domain.currentBusinessUnitDetail.dateRevised ? self.dateToFrmtDateDetailed(self.domain.currentBusinessUnitDetail.dateRevised) : null;
            self.domain.currentBusinessUnitDetail.amTraceValue = self.domain.currentBusinessUnitDetail.amTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.caTraceValue = self.domain.currentBusinessUnitDetail.caTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.ipTraceValue = self.domain.currentBusinessUnitDetail.ipTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.gtTraceValue = self.domain.currentBusinessUnitDetail.gtTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.ncTraceValue = self.domain.currentBusinessUnitDetail.ncTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.riTraceValue = self.domain.currentBusinessUnitDetail.riTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.snTraceValue = self.domain.currentBusinessUnitDetail.snTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.spcTraceValue = self.domain.currentBusinessUnitDetail.spcTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.srTraceValue = self.domain.currentBusinessUnitDetail.srTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.chTraceValue = self.domain.currentBusinessUnitDetail.chTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.tmTraceValue = self.domain.currentBusinessUnitDetail.tmTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.acTraceValue = self.domain.currentBusinessUnitDetail.acTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.dmTraceValue = self.domain.currentBusinessUnitDetail.dmTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.psTraceValue = self.domain.currentBusinessUnitDetail.psTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.sprTraceValue = self.domain.currentBusinessUnitDetail.sprTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.sfeTraceValue = self.domain.currentBusinessUnitDetail.sfeTrace == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.showPartCostValue = self.domain.currentBusinessUnitDetail.showPartCost == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.printPartCostValue = self.domain.currentBusinessUnitDetail.printPartCost == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.allowBuAccessValue = self.domain.currentBusinessUnitDetail.allowBuAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.webAdministratorValue = self.domain.currentBusinessUnitDetail.webAdministrator == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.mdAccessValue = self.domain.currentBusinessUnitDetail.mdAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.tcmAccessValue = self.domain.currentBusinessUnitDetail.tcmAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.apqAccessValue = self.domain.currentBusinessUnitDetail.apqAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.rskAccessValue = self.domain.currentBusinessUnitDetail.rskAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.fmeAccessValue = self.domain.currentBusinessUnitDetail.fmeAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.dmViewerOnlyValue = self.domain.currentBusinessUnitDetail.dmViewerOnly == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.cmAccessValue = self.domain.currentBusinessUnitDetail.cmAccess == 'T' ? true : false;
            self.domain.currentBusinessUnitDetail.programCodeAccess = self.domain.currentBusinessUnitDetail.programCodeAccess ? self.domain.currentBusinessUnitDetail.programCodeAccess : 'D';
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
        angular.element("#modifyPassword").modal("show");
    }

    changePassword() {
        let self = this;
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
                angular.element("#modifyPassword").modal("hide");
                window.open("../saml/login", '_blank');
                $('#newuserDetectMessage').modal('show');
            } else {
                this.dataService.changeOtherPassword(this.modifyPassword).then(result => {
                    let message = result.data.message;
                    console.log(message);
                    if (message == "SUCCESS") {
                        angular.element('#modifyPassword').modal('hide');
                        angular.element('#successUpdate').modal('show');
                        this.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
                    } else {
                        if (message) {
                            self.error = self.vari[0][message];
                        }
                        //angular.element('#modifyPassword').modal('hide');
                        angular.element('#pwChangeFailed').modal('show');
                    }
                });
            }
        } else {
            if (window.localStorage.getItem('ssoapproverlogin')  !==  "true") {
                if (this.isNullOrEmpty(this.modifyPassword.newpassword) || this.isNullOrEmpty(this.modifyPassword.confirmpassword) || this.modifyPassword.newpassword != this.modifyPassword.confirmpassword) {
                    self.error = this.vari[0].PASSWORDS_DO_NOT_MATCH;
                    angular.element('#modifyPassword').modal('hide');
                    angular.element('#pwChangeFailed').modal('show');
                } else if (this.isNullOrEmpty(this.modifyPassword.password)) {
                    self.error = this.vari[0].PLEASE_ENTER_VALID_LOGINID_PASS_COMBINATION;
                    angular.element('#modifyPassword').modal('hide');
                    angular.element('#pwChangeFailed').modal('show');
                }
            }
        }
    }

    checkShouldPreventStateChange () {
        let goingToState = super.getGoingToState();
        let leavingState = this.leavingState;
        const freeSwitchableStates = [ "app.accesscontrol.loginid.currentbusinessunit", "app.accesscontrol.loginid.loginiddetails" ];

        freeSwitchableStates.push("app.accesscontrol.loginid.loginidsecuritygrouplist");

        return !(freeSwitchableStates.includes(leavingState) && freeSwitchableStates.includes(goingToState));
    }

    openPersonnelIdFindFormModal() {
        angular.element("#personnelIdQuery").modal("show");
        openPersonnelIdFindForm(this, false);
    }

    personnelIdFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.domain.currentSelectedLoginIdDetail.personnelId = selectedRowData.personnelId;
            this.domain.currentSelectedLoginIdDetail.loginId = selectedRowData.loginId;
            this.domain.currentSelectedLoginIdDetail.firstname = selectedRowData.firstname;
            this.domain.currentSelectedLoginIdDetail.lastname = selectedRowData.lastname;
            this.domain.currentSelectedLoginIdDetail.phone = selectedRowData.phone;
            this.domain.currentSelectedLoginIdDetail.email = selectedRowData.email;
            this.domain.currentSelectedLoginIdDetail.inspStampId = selectedRowData.inspStampId;
            this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit = selectedRowData.businessUnit;
            this.domain.currentSelectedLoginIdDetail.firstInitial = selectedRowData.firstInitial;
            this.domain.loginIdDataModified = true;
            this.dataModified();
        }
        setTimeout(function() {
            $("#personnelIdFld").focus()
            ;
        }, 200);
    }

    personnelIdValidate() {
        if (this.domain.currentSelectedLoginIdDetail && this.domain.currentSelectedLoginIdDetail.personnelId) {
            let params = {
                "businessUnit": this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit ? this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit : this.userData.businessUnit,
                "personnelId":  this.domain.currentSelectedLoginIdDetail.personnelId
            };
            this.dataService.validatePersonnelId(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element('#loginIdModal').modal( 'show' );
                } else {
                    this.personnelIdRecord = data.data.personnelMasterRecord;
                    this.updateLoginIdRecord();
                }
            });
        }
    }

    updateLoginIdRecord() {
        this.domain.currentSelectedLoginIdDetail.firstname = this.personnelIdRecord.firstname ? this.personnelIdRecord.firstname : this.domain.currentSelectedLoginIdDetail.firstname;
        this.domain.currentSelectedLoginIdDetail.lastname = this.personnelIdRecord.lastname ? this.personnelIdRecord.lastname : this.domain.currentSelectedLoginIdDetail.lastname;
        this.domain.currentSelectedLoginIdDetail.firstInitial = this.personnelIdRecord.firstInitial ? this.personnelIdRecord.firstInitial : this.domain.currentSelectedLoginIdDetail.firstInitial;
        this.domain.currentSelectedLoginIdDetail.phoneExtension = this.personnelIdRecord.phoneExtension ? this.personnelIdRecord.phoneExtension : this.domain.currentSelectedLoginIdDetail.phoneExtension;
        this.domain.currentSelectedLoginIdDetail.phone = this.personnelIdRecord.phone ? this.personnelIdRecord.phone : this.domain.currentSelectedLoginIdDetail.phone;
        this.domain.currentSelectedLoginIdDetail.email = this.personnelIdRecord.email ? this.personnelIdRecord.email : this.domain.currentSelectedLoginIdDetail.email;
        this.domain.currentSelectedLoginIdDetail.inspStampId = this.personnelIdRecord.inspStampId ? this.personnelIdRecord.inspStampId : this.domain.currentSelectedLoginIdDetail.inspStampId;
        this.domain.currentBusinessUnitDetail.deptNum = this.personnelIdRecord.deptNum ? this.personnelIdRecord.deptNum : this.domain.currentBusinessUnitDetail.deptNum;
        this.domain.currentBusinessUnitDetail.workShift = this.personnelIdRecord.workShift ? this.personnelIdRecord.workShift : this.domain.currentBusinessUnitDetail.workShift;
        this.isPersonnelIdRecordModified = true;
        this.createPersonnelRecord = false;
        this.domain.personnelIdLocked = true;
        this.triggerDisablePersonnelId();
    }

    //TODO for Personnel ID FindForm

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange =  this.domain.isEditMode && this.checkShouldPreventStateChange();
                if ( shouldPreventStateChange ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#loginIdModal').modal( 'show' );
                } else if (this.$state.current.name == 'app.accesscontrol.loginid.loginiddetails') {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = super.getGoingToState();
                        let goingToStateParams = super.getGoingToStateParams();
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(goingToState, goingToStateParams);
                        });
                    } else {
                        // this.hasSavedAttachmentBars = false;
                    }
                }
                doLogout = false;
                break; }
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    validateAssociationData() {
        var deferred = $.Deferred();
        var warningMessage = this.domain.validateAssociationRowData();
        if (warningMessage) {
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            deferred.reject();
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
            deferred.resolve();
        }
        return deferred.promise();
    }

    modifyPassModalPasswordFieldChanged() {
        this.modifyPassModalPassFieldChanged = true;
    }

    authenticateCurrentlyLoggedInUser() {
        if (this.modifyPassModalPassFieldChanged) {
            this.modifyPassModalPassFieldChanged = false;
            let params = {
                "loginId":  this.userData.loginId,
                "password": this.modifyPassword.password
            };
            this.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.currentLoggedInUserAuthenticated = false;
                    $("#passWord").focus();
                } else {
                    this.currentLoggedInUserAuthenticated = true;
                }
            });
        }
    }

    performQuery(params) {
        let self = this;
        this.loginIdService.getLoginIdQueryResult(params).then(data => {
            if (data.message && !self.isMessageTypeInfo(data.message, data.messageType, self.messageDialogBoxService)) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginIdList) {
                    self.domain.loginIdGridData = data.loginIdList;
                } else {
                    self.domain.loginIdGridData = [];
                }

                self.domain.showingInactiveRecords = !self.domain.loginIdQuery.activeRecords;
                self.domain.currentSelectedLoginIdRecord = {};
                self.domain.currentSelectedLoginIdDetail = {};
                self.clearPreserveRecords.call(self);
                self.domain.currentRecordIndex = 0;
                self.domain.currentLoginIdGridResults = [];
                if (self.domain.gridRefreshClicked) {
                    self.$state.go('app.accesscontrol.loginid.loginidlist', {}, { "reload": 'app.accesscontrol.loginid.loginidlist' });
                } else {
                    self.$state.go("app.accesscontrol.loginid.loginidlist");
                }
            }
        });
    }

    isDisableDeleteReactive() {
        return this.domain.loginIdGridData === null || this.domain.loginIdGridData.length === 0;
    }
}

export default LoginIdController;
