// LINT_TAG E92CC91ACCD6F48FC2995FF41ED1954E1F8A72F025DCC09E93D6AB097BE4C313
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class BusinessUnitSetupController extends ComponentController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.businessUnitSetupScope = $scope;
        this.domain = businessUnitSetupDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("BusinessUnitSetupController tip:logout");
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
        // this.activate();
    }

    // switchTabs(tab) {
    //     if (tab == "SECURITY_GROUP_LIST") {
    //         if (this.domain.accessTypeChanged) {
    //             this.showWarningForSaveOrCancel(true);
    //         } else {
    //             this.$state.go('app.accesscontrol.menuitemaccess.securitygrouplist');
    //         }
    //     } else if (tab == "MENU_ITEM_ACCESS") {
    //         if (!this.domain.currentSelectedModule) {
    //             this.showWarningForModuleSelect();
    //         } else {
    //             this.$state.go('app.accesscontrol.menuitemaccess.menuitemaccessdetails');
    //         }
    //     }
    // }

    // moduleTypeChanged(previousModule){
    //     if(this.domain.accessTypeChanged){
    //         this.domain.currentSelectedModule = previousModule;
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     this.menuItemAccessScope.$broadcast('MODULE_TYPE_CHANGED');
    // }

    // setRecord(record) {
    //     this.domain.currentSelectedSecurityGroupRecord = record;
    //     this.menuItemAccessScope.$broadcast('SECURITY_GROUP_RECORD_CHANGED');
    // }

    // showWarningForSaveOrCancel( switchTab = false ) {
    //     if (switchTab) {
    //         this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_LEAVING_THIS_TAB;
    //     } else {
    //         this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
    //     }
    //     angular.element("#menuItemAccessWarningModal").modal("show");
    // }

    // showWarningForModuleSelect() {
    //     this.warningMessage = this.vari[0].PREVENT_UM_0007;
    //     angular.element("#menuItemAccessWarningModal").modal("show");
    // }

    // prevRecord() {
    //     if (this.domain.accessTypeChanged) {
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
    //         this.domain.currentRecordIndex--;
    //         this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.domain.accessTypeChanged) {
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSecurityGroupGridResults.length - 1) {
    //         this.domain.currentRecordIndex++;
    //         this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.domain.accessTypeChanged) {
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
    //         this.domain.currentRecordIndex = 0;
    //         this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
    //     }

    // }

    // lastRecord() {
    //     if (this.domain.accessTypeChanged) {
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
    //         this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.length - 1;
    //         this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

}

export default BusinessUnitSetupController;
