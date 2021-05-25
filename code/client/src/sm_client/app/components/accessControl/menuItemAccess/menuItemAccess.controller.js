// LINT_TAG BA9E343D44D0650C8B641AF02D28C04380FB0DD1A1AD0D0698CB040EB782A429
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class MenuItemAccessController extends ComponentController {
    constructor(name, dataService, menuItemAccessDomain, menuItemAccessService, $state, $stateParams, $q,
        $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.menuItemAccessScope = $scope;
        this.domain = menuItemAccessDomain;
        this.menuItemAccessService = menuItemAccessService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.validateUnAuthorizedAccess("ACfrmAcAccessSetup318", "NOT_AUTHORIZED");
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

        if (!this.$state.previousState.name.includes("app.accesscontrol.menuitemaccess")) {
            this.domain.clearDomain();
        }

        $scope.$on('SEC_GROUP_CHANGED', function (event, arg) {
            self.moduleTypeChanged(self.domain.currentSelectedModule);
        });

        this.activate();
    }

    loadGtToolData() {
        const params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedSecurityGroupRecord.securityGroup
        };

        return this.dataService
            .getMenuGtAccessList(params)
            .then(response => {
                if (response.data.message) {
                    let warningMessage = response.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.gtTool.init(response.data);
            });
    }
    gtToolFirstRecord() {
        this.domain.gtTool.currentRecordIndex = 0;
        this.domain.gtTool.updateGTModuleState();
    }
    gtToolPrevRecord() {
        this.domain.gtTool.currentRecordIndex--;
        this.domain.gtTool.updateGTModuleState();
    }
    gtToolNextRecord() {
        this.domain.gtTool.currentRecordIndex++;
        this.domain.gtTool.updateGTModuleState();
    }
    gtToolLastRecord() {
        this.domain.gtTool.currentRecordIndex =
            this.domain.gtTool.menuGtAccessList.length - 1;
        this.domain.gtTool.updateGTModuleState();
    }

    loadAllowedModules() {
        this.menuItemAccessService
            .getAllowedModules({ "businessUnit": this.userData.businessUnit })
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
            });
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

    moduleTypeChanged(previousModule) {
        if (this.domain.accessTypeChanged) {
            this.domain.currentSelectedModule = previousModule;
            this.showWarningForSaveOrCancel();
            return;
        }

        if (this.domain.currentSelectedModule == 'GT') {
            //let that = this;
            this.timeout(() => {
                this.loadGtToolData();
            }, 0);
        } else {
            this.menuItemAccessScope.$broadcast('MODULE_TYPE_CHANGED');
            this.domain.gtTool.reset();
        }
    }

    setRecord(record) {
        this.domain.currentSelectedSecurityGroupRecord = record;
        this.menuItemAccessScope.$broadcast('SECURITY_GROUP_RECORD_CHANGED');
    }

    showWarningForSaveOrCancel(switchTab = false) {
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

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    if (super.getGoingToState().includes("menuitemaccessdetails") && !this.domain.currentSelectedModule) {
                        event.preventDefault();
                    }
                    if (super.getGoingToState().includes("securitygrouplist") && this.domain.accessTypeChanged) {
                        event.preventDefault();
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                // this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    downloadReportClicked() {
        this.menuItemAccessScope.$broadcast('DOWNLOAD_REPORT_CLICKED');
    }
}

export default MenuItemAccessController;
