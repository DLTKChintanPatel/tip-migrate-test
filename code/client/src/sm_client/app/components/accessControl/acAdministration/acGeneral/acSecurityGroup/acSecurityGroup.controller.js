// LINT_TAG 1256478097D6BF32986CEC7CAED735F65AD6584C6CE886C5F8B974BEF7F02D28
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class AcSecurityGroupController extends ComponentController {
    constructor(name, dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = acsecuritygroupdomain;
        this.acsecuritygroupservice = acsecuritygroupservice;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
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
    }

    cancelSecurityGroup() {
        if (this.domain.newRecord) {
            if (this.domain.orignalSelectedData) {
                this.domain.saveCancel();
                this.domain.currentSelectedRecord = angular.copy(this.domain.orignalSelectedData);
                this.Scope.$broadcast('RECORD_CHANGED');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.currentSelectedRecord = angular.copy(this.domain.orignalSelectedData);
            this.Scope.$broadcast('RECORD_CHANGED');
        }
    }

    triggerSave() {
        this.Scope.$broadcast('SAVE_DATA');
    }

    saveSecurityGroup(record) {
        let params = {
            "isNewSecurityGroup": this.domain.newRecord,
            "securityGroup":      record,
            "businessUnit":       this.userData.businessUnit
        };

        this.dataService.saveOrUpdateSecurityGroup( params )
            .then( data => {
                $log.info( 'saveOrUpdateSecurityGroup: ', data );
                let message = data.data.message;
                if (message) {
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = record;
                    this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( record );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = record;
                    }
                    this.domain.saveCancel();
                    this.Scope.$broadcast('RECORD_CHANGED');
                }
            } );
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSecurityGroup();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SECURITY_GROUP);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }

    reactivateSegment() {
        let params = {
            "isNewSecurityGroup": false,
            "securityGroup":      this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit
        };
        params.securityGroup.RStatus = "A";

        this.dataService.saveOrUpdateSecurityGroup( params )
            .then( data => {
                $log.info( 'saveOrUpdateSecurityGroup: ', data );
                if (data.data.message ) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    deleteSecurityGroup() {
        let params = {
            "isNewSecurityGroup": false,
            "securityGroup":      this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit
        };
        params.securityGroup.RStatus = "I";

        this.dataService.saveOrUpdateSecurityGroup( params )
            .then( data => {
                $log.info( 'saveOrUpdateSecurityGroup: ', data );
                if (data.data.message ) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    addSecurityGroup() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.Scope.$broadcast('CREATE_DATA');
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    navToFormViewTab() {
        this.$state.go('app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview');
    }

    navToQueryTab() {
        this.$state.go('app.accesscontrol.acsecuritygroup.acsecuritygroupquery');
    }
}
export default AcSecurityGroupController;