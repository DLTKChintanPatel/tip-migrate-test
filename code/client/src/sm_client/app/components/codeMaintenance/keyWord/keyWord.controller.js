// LINT_TAG B96DFE564F7F2C5421DAF73EB9838B79E5D5F59F561DE8C90DC7A9462ABAF60A
'use strict';
import ComponentController from './../../components.controller';
import $log from 'hlog';

class KeywordController extends ComponentController {
    constructor(name, dataService, $state, $stateParams, $q, $scope, keywordDomain, keywordService, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, keywordDomain);

        this.domain = keywordDomain;
        this.scope = $scope;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.keywordService = keywordService;
        this.vari = this.dataService.returnLanguage();
        this.domain.setUserData(this.userData);

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.validateUnAuthorizedAccess("DMfrmGKeyword649", "NOT_AUTHORIZED");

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
            $log.info("KeywordController tip:logout");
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
        this.scope.$broadcast('KEYWORD_ADD');

        //Check the currentTab ??
        this.$state.go('app.keyword.keywordformview');
    }

    deleteOrReactiveRecord(btnName) {
        let warningMessage = btnName == 'Delete' ?
            this.vari[0].DELETE_RECORD_CONFIRM : this.vari[0].REACTIVATE_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let isReactivating = true;
                    if (btnName == 'Delete' ) {
                        isReactivating = false;
                    }
                    let record = {
                        "gkeyword":       this.domain.currentSelectedRecord,
                        "isNew":          false,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": isReactivating
                    };
                    this.keywordService
                        .deleteOrReactivateKeywordRecord(record).then(response => {
                            if (response.message) {
                                let message = response.message;
                                this.warningMessage = this.getVariMessage(message);
                                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].KEYWORD);
                                this.messageDialogBoxService.show(this.warningMessage,
                                    this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.recordDeleted();
                                this.scope.$broadcast('KEYWORD_DELETED');
                            }
                        });
                }
            });
    }

    acceptChange() {
        this.scope.$broadcast('KEYWORD_ACCEPT');
    }
    cancelChange() {
        this.scope.$broadcast('KEYWORD_CANCEL');
    }

    updateBtnStateAndSendBroadCast() {
        this.domain.setBrowseModeBtnState();
        this.scope.$broadcast('KEYWORD_RECORD_CHANGED');
    }
}

export default KeywordController;
