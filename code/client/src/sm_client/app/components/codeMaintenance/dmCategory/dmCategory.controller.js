// LINT_TAG 280A630465F9292E86551B076FE3581C845B3CB3DD220C6B63E4494900EF935F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class DMCategoryController extends ComponentController {
    constructor(name, dataService, $state, $stateParams, $q, $scope, dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService) {
        //super(name, dataService, $state, $stateParams, $q, $scope);
        super(name, dataService, $state, $q, $scope, dmcategorydomain);

        this.domain = dmcategorydomain;
        this.scope = $scope;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmCategoryService = dmcategoryservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.setUserData(this.userData);

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.validateUnAuthorizedAccess("DMfrmDmCategoryCode649");
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("DMCategoryController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = this.domain.visibleItems[0];
        this.updateBtnStateAndSendBroadCast();
    }

    prevRecord() {
        let index = this.domain.currentRecordIndex - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    nextRecord() {
        let index = this.domain.currentRecordIndex + 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    lastRecord() {
        let index = this.domain.visibleItems.length - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    newRecord() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_NEW;
        this.scope.$broadcast('DM_CATEGORY_ADD');

        //Check the currentTab ??
        this.$state.go('app.dmcategory.dmcategoryformview');
    }

    deleteOrReactiveRecord(btnName) {
        let warningMessage = btnName == 'Delete' ?
            this.vari[0].DELETE_RECORD_CONFIRM : this.vari[0].REACTIVATE_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let reactivating = true;
                    if (btnName == 'Delete') {
                        reactivating = false;
                    }
                    let record = {
                        "dmCategory":     this.domain.currentSelectedRecord,
                        "isReactivating": reactivating,
                        "rStatus":        this.domain.currentSelectedRecord.rstatus,
                        "businessUnit":   this.userData.businessUnit
                    };
                    this.dmCategoryService
                        .deleteOrReactivateDmCategory(record).then(response => {
                            if (response.message) {
                                let message = response.message;
                                this.warningMessage = this.getVariMessage(message);
                                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CHANGE_DISPOSITION);
                                this.messageDialogBoxService.show(this.warningMessage,
                                    this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.recordDeleted();
                                this.scope.$broadcast('DM_CATEGORY_DELETED');
                            }
                        });
                }
            });
    }

    acceptChange() {
        this.scope.$broadcast('DM_CATEGORY_ACCEPT');
    }
    cancelChange() {
        this.scope.$broadcast('DM_CATEGORY_CANCEL');
    }

    updateBtnStateAndSendBroadCast() {
        this.domain.setBrowseModeBtnState();
        this.scope.$broadcast('DM_CATEGORY_RECORD_CHANGED');
    }
}

export default DMCategoryController;
