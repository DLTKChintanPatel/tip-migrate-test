// LINT_TAG D4A4DF6EEFF33FA2A54562FB4C36DD8831638ACF2E9DCEF4747246FCFD232C1E
'use strict';

import $log from 'hlog';
import AssetFamilyController from '../assetFamily.controller';

class AssetFamilyFormViewController extends AssetFamilyController {
    constructor(assetFamilyFormViewService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("assetFamilyFormView", assetFamilyFormViewService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.assetFamilyFormViewService = assetFamilyFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;

        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];

        this.newAssetFamilyRecord = {
            "whoModified":      this.userData.loginId,
            "businessUnit":     this.userData.businessUnit,
            "reqCalAdjustment": 'N',
            "activateFreqAdj":  'F',
            "revision":         0
        };

        if (this.domain.newRecord) {
            this.changeRecordTo(this.newAssetFamilyRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('LANGUAGE_READY', function() {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('ASSET_FAMILY_RECORD_CHANGED', function(event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_ASSET_FAMILY_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_ASSET_FAMILY_RECORD', function(event, arg) {
            self.changeRecordTo(self.newAssetFamilyRecord);
        } );

        $scope.$on('DELETE_ASSET_FAMILY_RECORD', function(event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );

        $scope.$on('SAVE_ASSET_FAMILY_CHANGES', function(event) {
            self.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.toolFamily) {
            let warningMessage = this.vari[0].ENTER_ASSET_FAMILY ? this.vari[0].ENTER_ASSET_FAMILY : "Please Enter Asset Family before continuing";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            angular.element('#AF').focus(); // Asset Family input field
            return true;
        }
        if (this.record.revision > 0 && (this.record.toolFamilyDesc == null || this.record.toolFamilyDesc == "")) {
            let warningMessage = this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING : "Please Enter Description before continuing";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            angular.element('#AFD').focus(); // Asset Family Description input field
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }

        let params = {
            ...this.record,
            "status": this.domain.newRecord ? "A" : this.record.status,
            "isNew":  this.domain.newRecord,
        };
        params.revision++;
        params.whoModified = this.userData.loginId;

        this.assetFamilyFormViewService.saveOrUpdateAssetFamily(params).then(data => {
            let self = this;
            console.log(data);
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data) {
                let assetFamilyRecord = data;
                assetFamilyRecord.dateModified = self.frmtDateToDate(assetFamilyRecord.dateModified);
                assetFamilyRecord.gtCronRunDate = self.frmtDateToDate(assetFamilyRecord.gtCronRunDate);
                let index = self.domain.originalGridData.findIndex(item => item.toolFamily == assetFamilyRecord.toolFamily);
                console.log("INDEX : " + index);
                if (index != -1) {
                    self.domain.originalGridData[index] = assetFamilyRecord;
                } else {
                    self.domain.originalGridData.push(assetFamilyRecord);
                }
                index = self.domain.currentAssetFamilyGridResults.findIndex(item => item.toolFamily == assetFamilyRecord.toolFamily);
                if (index != -1) {
                    self.domain.currentAssetFamilyGridResults[index] = assetFamilyRecord;
                } else {
                    self.domain.currentAssetFamilyGridResults.push(assetFamilyRecord);
                }
                self.domain.currentSelectedRecord = assetFamilyRecord;
                this.domain.headerAssetFamily = assetFamilyRecord.toolFamily;
                this.domain.headerAssetFamilyDesc = assetFamilyRecord.toolFamilyDesc;
                self.changeRecordTo(assetFamilyRecord);
                this.clearDomainFlags();
                this.changeMovementFlags();
            }
        });
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.codemaintenance.assetfamily.assetfamilyformview") {
            return false;
        }
        return true;
    }

    cleanup(eventType, event) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default AssetFamilyFormViewController;
