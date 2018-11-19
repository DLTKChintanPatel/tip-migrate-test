// LINT_TAG 9AA38C8926551B1C443F93F1C13631D4F1ED0CA5D704C46526C214D3B147CADC
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openCountryCodeFindForm } from '../../../common/countryCodeFindForm/countryCodeFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller'

class LoginIdDetailsController extends LoginIdController {
    constructor(loginIdDetailsService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('loginIdDetails', dataService, loginIdDomain, loginIdDetailsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.loginIdDetailsService = loginIdDetailsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.loginIdCountryCodeListGridContainer = this.enums.LOGIN_ID_COUNTRY_CODE_LIST_GRID_CONTAINER;
        this.loginIdCountryCodeListGenericName = this.enums.LOGIN_ID_COUNTRY_CODE_LIST_GENERIC_NAME;
        this.isScreenReadOnly = false;
        this.setMenuItemAccess("ACtsFormView319");
        if(!this.domain.isScreenReadOnly){
            if(this.userData.menuAccessMap.ACtsAccessControlPrivileges319.accessType == "E" && this.domain.acPwAdmin && this.domain.acPwAdmin.alwFullOrLimitedLoginEdit == 0){
                this.isScreenReadOnly = false;
                this.domain.isScreenReadOnly = true;
            }
        }
        else{
            this.isScreenReadOnly = true;
        }
        this.initAttachmentBars();

        if (!this.domain.currentSelectedLoginIdDetail.loginid || this.domain.currentSelectedLoginIdRecord.loginid != this.domain.currentSelectedLoginIdDetail.loginid) {
            this.loadLoginIdDetails();
        }
        this.refreshData()
        var self = this;
        this.loginIdCountryCodeGridCanEdit = false;

        $scope.$on('CANCEL_EDIT_MODE', function (event, arg) {
            if (!self.domain.currentSelectedLoginIdDetail.loginid || self.domain.currentSelectedLoginIdRecord.loginid != self.domain.currentSelectedLoginIdDetail.loginid) {
                self.loadLoginIdDetails();
            }
            self.refreshDigitalSignature(self);
        });
        $scope.$on('LOGIN_ID_RECORD_CHANGED', function (event, arg) {
            self.loadLoginIdDetails();
        });

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('tip:logout', () => {
            $log.info("loginIdDetails tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }

    refreshDigitalSignature(self) {
        self.domain.digitalSignatureAttachmentSettings.attachmentGrp = self.domain.currentSelectedLoginIdDetail.attachmentGrpSignature;
        self.getDigitalSignatureImage(self);
    }

    initAttachmentBars() {
        this.domain.digitalSignatureAttachmentSettings = {
            "isViewOnly": false,
            "moduleType": "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": true,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes": ["png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG"],
            "invalidFileMessage": this.vari[0].PLEASE_SELECT_VALID_IMAGE_FILE
        };

        this.setupAttachBars(this.domain.digitalSignatureAttachmentSettings);
        if(this.domain.currentSelectedLoginIdDetail.loginid != null && this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature) {
            //As we are saving digital signature attachment grp id in AC_IDS table so we need to
            //use default business unit to upload and fetch image
            this.domain.digitalSignatureAttachmentSettings.businessUnit = this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit;
            this.domain.digitalSignatureAttachmentSettings.attachmentGrp = this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature;
        }
        this.domain.digitalSignatureAttachmentSettings.isViewOnly = this.domain.isScreenReadOnly;
    }

    saveDigitalSignatureAttachment(attachmentGrp) {
        this.loginIdDataChenged();
        this.domain.currentSelectedLoginIdDetail.attachmentGrpSignature = attachmentGrp;
        this.getDigitalSignatureImage(this);
    }

    loginIdDataChenged() {
        this.domain.loginIdDataModified = true;
        this.dataModified();
    }

    countryCodeDataChanged() {
        this.domain.countryCodeDataModified = true;
        this.dataModified();
    }

    refreshData() {
        this.loginIdCountryCodeGridConfig = this.getCountryCodeGridConfig(this);

    }

    getCountryCodeGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdDetailsService.getCountryCodeColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 245
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (self.domain.loginIdCountryCodeGridData.length > 0) {
                e.component.selectRowsByIndexes(0);
            }
        };

        gridConfig.onRowUpdated = (e) =>{
            this.countryCodeDataChanged();
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdCountryCodeListGridContainer, self.loginIdCountryCodeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdCountryCodeListGridContainer, self.loginIdCountryCodeListGenericName, self.loginIdCountryCodeGridConfig, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    openModifyPassword(){
        this.parentScope.modifyPasswordOpen();
    }

    countryCodeAuditTrail() {
        if (this.domain.currentSelectedLoginIdDetail.loginid) {
            let self = this;
            this.loginIdCountryCodeAuditTrailListGridContainer = this.enums.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GRID_CONTAINER;
            this.loginIdCountryCodeAuditTrailListGenericName = this.enums.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GENERIC_NAME;
            this.loginIdCountryCodeAuditTrailGridCanEdit = false;
            this.loginIdCountryCodeAuditTrailGridData = [];
            this.qyeryButton = false;
            let params = {
                loginid: this.domain.currentSelectedLoginIdDetail.loginid
            }
            angular.element("#loginIdCountryCodeAuditTrailModal").modal("show");
            this.loginIdDetailsService.getLoginIdCountryCodeAuditTrail(params).then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    angular.element("#loginIdCountryCodeAuditTrailModal").modal("hide");
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.loginIdCountryCodeAuditTrailListGridConfig = self.getCountryCodeAuditTrailGridConfig(self);
                    if (data.acIdCountryCodeRelAuditList) {
                        self.loginIdCountryCodeAuditTrailGridData = data.acIdCountryCodeRelAuditList;
                    } else {
                        self.loginIdCountryCodeAuditTrailGridData = [];
                    }
                }
            })
        }
    }

    loginIdAuditTrail() {
        if (this.domain.currentSelectedLoginIdDetail.loginid) {
            let self = this;
            this.loginIdAuditTrailListGridContainer = this.enums.LOGIN_ID_AUDIT_TRAIL_LIST_GRID_CONTAINER;
            this.loginIdAuditTrailListGenericName = this.enums.LOGIN_ID_AUDIT_TRAIL_LIST_GENERIC_NAME;
            this.loginIdAuditTrailGridCanEdit = false;
            this.loginIdAuditTrailGridData = [];
            this.qyeryButton = false;
            let params = {
                loginid: this.domain.currentSelectedLoginIdDetail.loginid
            }
            angular.element("#loginIdAuditTrailModal").modal("show");
            this.loginIdDetailsService.getLoginIdAuditTrail(params).then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    angular.element("#loginIdAuditTrailModal").modal("hide");
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.loginIdAuditTrailListGridConfig = self.getLoginIdAuditTrailGridConfig(self);
                    if (data.acIdsAuditList) {
                        self.loginIdAuditTrailGridData = data.acIdsAuditList;
                    } else {
                        self.loginIdAuditTrailGridData = [];
                    }
                }
            })
        }
    }

    createNewCountryCode() {
        angular.element('#countryCodeQuery').modal('show');
        openCountryCodeFindForm(this);
    }

    countryCodeFindFormGridClickOK(selectedRow) {
        angular.element('#countryCodeQuery').modal('hide');
        if (selectedRow && selectedRow[0].countryCode) {
            let countryCodeItem = selectedRow[0];
            if (this.domain.loginIdCountryCodeGridData.filter(data => data.countryCode === countryCodeItem.countryCode).length > 0) {
                this.messageDialogBoxService.show(this.vari[0].DUPLICATE_COUNTRY_CODE_EXISTS, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.deletedCountryCodeList.findIndex(item => item.countryCode === countryCodeItem.countryCode);
                if (index > -1) {
                    this.domain.deletedCountryCodeList.splice(index, 1);
                } else {
                    this.domain.addedCountryCodeList.push(countryCodeItem);
                }
                this.domain.loginIdCountryCodeGridData.push(countryCodeItem);
                this.countryCodeDataChanged();
            }
        }
    }

    deleteCountryCode() {
        let dataGrid = getGridInstance(this.loginIdCountryCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let index = this.domain.addedCountryCodeList.findIndex(item => item.countryCode === selectedRows[0].countryCode);
        if (index > -1) {
            this.domain.addedCountryCodeList.splice(index, 1);
        } else {
            this.domain.deletedCountryCodeList.push(selectedRows[0]);
        }
        index = this.domain.loginIdCountryCodeGridData.findIndex(item => item.countryCode === selectedRows[0].countryCode);
        this.domain.loginIdCountryCodeGridData.splice(index, 1);
        this.countryCodeDataChanged();
    }

    // saveCountryCodeData() {

    // }

    // cancelCountryCodeData() {

    // }

    commentTextUpdated() {
        this.domain.currentSelectedLoginIdDetail.acIdsCommentTextUpdated = true;
        this.loginIdDataChenged();
    }

    showClearFailedLoginConfirmation() {
        let message = this.vari[0].CLEAR_FAILED_LOGIN_COUNT_CONFIRMATION ? this.vari[0].CLEAR_FAILED_LOGIN_COUNT_CONFIRMATION : 'CLEAR_FAILED_LOGIN_COUNT_CONFIRMATION';
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clearFailedLoginCount();
                }
            });
    }

    clearFailedLoginCount() {
        let params = {
            loginid: this.domain.currentSelectedLoginIdDetail.loginid
        }
        let self = this;
        this.loginIdDetailsService.clearFailedLoginCount(params).then(data => {
            if (data.success) {
                self.domain.currentSelectedLoginIdDetail.failedLogins = 0;
            } else {
                let warningMessage = data.message;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })
    }

    getCountryCodeAuditTrailGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.loginIdDetailsService.getCountryCodeAuditTrailGridColumns(self.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdCountryCodeAuditTrailListGridContainer, self.loginIdCountryCodeAuditTrailListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdCountryCodeAuditTrailListGridContainer, self.loginIdCountryCodeAuditTrailListGenericName, self.loginIdCountryCodeAuditTrailListGridConfig, self.vari[0], self.qyeryButton);
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (self.loginIdCountryCodeAuditTrailGridData.length > 0) {
                e.component.selectRowsByIndexes(0);
            }
        };

        return gridConfig;
    }

    getLoginIdAuditTrailGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.loginIdDetailsService.getLoginIdAuditTrailGridColumns(self.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdAuditTrailListGridContainer, self.loginIdAuditTrailListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdAuditTrailListGridContainer, self.loginIdAuditTrailListGenericName, self.loginIdAuditTrailListGridConfig, self.vari[0], self.qyeryButton);
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (self.loginIdAuditTrailGridData.length > 0) {
                e.component.selectRowsByIndexes(0);
            }
        };

        return gridConfig;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params)
        }
    }
}

export default LoginIdDetailsController;
