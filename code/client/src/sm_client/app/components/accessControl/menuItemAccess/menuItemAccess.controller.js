// LINT_TAG CB010DEDCF9335B4A951452BAB52B00680C1405329A21DDB584A5737956099C3
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class MenuItemAccessController extends ComponentController {
    constructor(name, dataService, menuItemAccessDomain, menuItemAccessService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.menuItemAccessScope = $scope;
        this.domain = menuItemAccessDomain;
        this.menuItemAccessService = menuItemAccessService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.loadAllowedModules();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("MenuItemAccessController tip:logout");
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

        if(!this.$state.previousState.name.includes("app.accesscontrol.menuitemaccess")){
            this.domain.clearDomain();
        }

        this.activate();
    }

    loadAllowedModules() {
        this.menuItemAccessService
            .getAllowedModules({businessUnit: this.userData.businessUnit})
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.moduleList) {
                        this.domain.moduleList = data.moduleList;
                    } else {
                        this.domain.moduleList = [];
                    }
                }
            })
    }

    switchTabs(tab) {
        if (tab == "SECURITY_GROUP_LIST") {
            if (this.domain.accessTypeChanged) {
                this.showWarningForSaveOrCancel(true);
            } else {
                this.$state.go('app.accesscontrol.menuitemaccess.securitygrouplist');
            }
        } else if (tab == "MENU_ITEM_ACCESS") {
            if (!this.domain.currentSelectedModule) {
                this.showWarningForModuleSelect();
            } else {
                this.$state.go('app.accesscontrol.menuitemaccess.menuitemaccessdetails');
            }
        }
    }

    moduleTypeChanged(previousModule){
        if(this.domain.accessTypeChanged){
            this.domain.currentSelectedModule = previousModule;
            this.showWarningForSaveOrCancel();
            return;
        }
        this.menuItemAccessScope.$broadcast('MODULE_TYPE_CHANGED');
    }

    setRecord(record) {
        this.domain.currentSelectedSecurityGroupRecord = record;
        this.menuItemAccessScope.$broadcast('SECURITY_GROUP_RECORD_CHANGED');
    }

    showWarningForSaveOrCancel( switchTab = false ) {
        let warningMessage;
        if (switchTab) {
            warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_LEAVING_THIS_TAB;
        } else {
            warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
        }
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showWarningForModuleSelect() {
        let warningMessage = this.vari[0].PREVENT_UM_0007;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    prevRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSecurityGroupGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }

    }

    lastRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.length - 1;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

}

export default MenuItemAccessController;
