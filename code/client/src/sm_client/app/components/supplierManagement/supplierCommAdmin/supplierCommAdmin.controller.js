// LINT_TAG 702791785517660F8861A2D41F0BDD9A0A64E34CF9D61E131E9CAB87058F7E2F
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

class SupplierCommAdminController extends SupplierManagementController {
    constructor(name, supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.parent = SupplierManagementController;
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();
        this.domain.isScreenReadOnlyForAdmin = this.getIsScreenReadOnly();
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        this.validateUnAuthorizedAccess("SRfrmSrLetterText468");
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }
    getIsScreenReadOnly() {
        return lodash.get(this.dataService, 'getUser().getUserData().menuAccessMap.SRfrmSrLetterText468.accessType') != 'E';
    }

    updateField() {
        this.supplierCommAdminService.isLetterUpdated = true;
    }

    getNewLetterType() {
        this.supplierCommAdminService.addLetter = true;
        this.supplierCommAdminService.isLetterReadOnly = false;
        this.supplierCommAdminService.resetCommAdminData();
        this.supplierCommAdminService.resetLetterSetupQmData();
        this.supplierCommAdminService.resetCommAdminMemoData();
        this.supplierCommAdminService.commAdminData.businessUnit = this.userData.businessUnit;
        this.supplierCommAdminService.letterSetupQmData.businessUnit = this.userData.businessUnit;
        this.navigateToHeader();
    }

    openDeleteConfirm() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteLetterType();
                }
            });
    }

    deleteLetterType() {
        this.supplierCommAdminService.addLetter = false;
        var params = {
            "letterSetup":   this.supplierCommAdminService.commAdminData,
            "letterSetupQm": this.supplierCommAdminService.letterSetupQmData
        };
        this.supplierCommAdminService.deleteLetterSetup(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                if (data.isSuccess) {
                    let idx = this.supplierCommAdminService.letterSetupData.findIndex(row => row.configName == this.supplierCommAdminService.commAdminData.configName);
                    if (idx >= 0) {
                        this.supplierCommAdminService.letterSetupData.splice(idx, 1);
                        if (this.supplierCommAdminService.letterSetupData.length == 0) {
                            this.supplierCommAdminService.reset();
                            this.supplierCommAdminService.isLetterUpdated = false;
                            this.supplierCommAdminService.isLetterReadOnly = false;
                        } else if (idx < this.supplierCommAdminService.letterSetupData.length) {
                            this.supplierCommAdminService.commAdminData = this.supplierCommAdminService.letterSetupData[idx];
                        } else {
                            idx = this.supplierCommAdminService.letterSetupData.length - 1;
                            this.supplierCommAdminService.commAdminData = this.supplierCommAdminService.letterSetupData[idx];
                        }
                    }
                    angular.element('#tabLetterList').trigger('click');
                }
            });
    }

    saveLetterType() {
        var changesMade = this.supplierCommAdminService.isLetterUpdated || this.supplierCommAdminService.commAdminMemoData.updateAddressText ||
            this.supplierCommAdminService.commAdminMemoData.updateIntroText || this.supplierCommAdminService.commAdminMemoData.updateTrendsText ||
            this.supplierCommAdminService.commAdminMemoData.updateGoalsText || this.supplierCommAdminService.commAdminMemoData.updateCloseText;
        if (changesMade) {
            if (this.supplierCommAdminService.addLetter) {
                this.supplierCommAdminService.commAdminData.configName = this.supplierCommAdminService.commAdminData.configName.toUpperCase();
                this.supplierCommAdminService.letterSetupQmData.configName = this.supplierCommAdminService.commAdminData.configName;
                var typeParams = {
                    "businessUnit": this.supplierCommAdminService.commAdminData.businessUnit,
                    "configName":   this.supplierCommAdminService.commAdminData.configName
                };
                this.supplierCommAdminService.checkForDuplicateLetterType(typeParams).then(data =>{
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.processSaveLetterType();
                    }
                });
            } else {
                this.processSaveLetterType();
            }
        }
    }

    processSaveLetterType() {
        var params = {
            "letterSetup":   this.supplierCommAdminService.commAdminData,
            "letterSetupQm": this.supplierCommAdminService.letterSetupQmData,
            "memoText":      this.supplierCommAdminService.commAdminMemoData,
            "loginId":       this.userData.loginId,
            "databaseType":  this.userData.setupObj.dbType,
            "businessUnit":  this.supplierCommAdminService.commAdminData.businessUnit
        };
        this.supplierCommAdminService.saveLetterSetup(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                if (data.isSuccess) {
                    this.supplierCommAdminService.commAdminMemoData.updateAddressText = false;
                    this.supplierCommAdminService.commAdminMemoData.updateIntroText = false;
                    this.supplierCommAdminService.commAdminMemoData.updateTrendsText = false;
                    this.supplierCommAdminService.commAdminMemoData.updateGoalsText = false;
                    this.supplierCommAdminService.commAdminMemoData.updateCloseText = false;
                    if (this.supplierCommAdminService.addLetter) {
                        this.supplierCommAdminService.letterSetupQmData = data.letterSetupQm;
                        this.supplierCommAdminService.commAdminData = data.letterSetup;
                    }
                    this.supplierCommAdminService.addLetter = false;
                    this.supplierCommAdminService.isLetterUpdated = false;
                    this.supplierCommAdminService.origCommAdminData = JSON.stringify(this.supplierCommAdminService.commAdminData);
                    this.supplierCommAdminService.origCommAdminMemoData = JSON.stringify(this.supplierCommAdminService.commAdminMemoData);
                    this.supplierCommAdminService.origLetterSetupQmData = JSON.stringify(this.supplierCommAdminService.letterSetupQmData);
                }
            });
    }

    cancelChanges() {
        this.supplierCommAdminService.addLetter = false;
        this.supplierCommAdminService.isLetterUpdated = false;
        this.supplierCommAdminService.isLetterReadOnly = this.supplierCommAdminService.origIsLetterReadOnly;
        this.supplierCommAdminService.commAdminData = JSON.parse(this.supplierCommAdminService.origCommAdminData);
        this.supplierCommAdminService.commAdminMemoData = JSON.parse(this.supplierCommAdminService.origCommAdminMemoData);
        this.supplierCommAdminService.letterSetupQmData = JSON.parse(this.supplierCommAdminService.origLetterSetupQmData);
    }

    navigateToHeader() {
        angular.element('#tabHeader').trigger('click');
    }

    isRecordEdited() {
        return this.supplierCommAdminService.addLetter || this.supplierCommAdminService.isLetterUpdated;
    }

    checkShouldPreventStateChange() {
        let shouldPreventStateChange = false;
        let goingToState = super.getGoingToState();
        let supplierLetterTabList = [ 'commLetterList', 'commHeader', 'commIntro', 'commBody',
            'commChart', 'commClosing' ];
        if (supplierLetterTabList.indexOf(this.name) != -1) {
            let allowedState = [ 'app.suppliermanagement.suppliercommadmin.letterlist', 'app.suppliermanagement.suppliercommadmin.header', 'app.suppliermanagement.suppliercommadmin.introduction',
                'app.suppliermanagement.suppliercommadmin.bodytext', 'app.suppliermanagement.suppliercommadmin.chart', 'app.suppliermanagement.suppliercommadmin.closing' ];
            shouldPreventStateChange = this.isRecordEdited() && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false; }
                break;
        }
        return doLogout;
    }
}

export default SupplierCommAdminController;
