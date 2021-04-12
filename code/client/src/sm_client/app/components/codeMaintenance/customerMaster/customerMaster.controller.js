// LINT_TAG 4BFC6F037F41338F3369E7C43952AE3208A8E0FF0EA75B4309D9AE0783A659D9
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CustomerMasterController extends ComponentController {
    constructor(name, customermasterservice, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        //super('customerMaster', dataService, customermasterdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = customermasterdomain;
        this.Scope = $scope.vm;
        this.customerScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.customerMasterService = customermasterservice;

        this.messageDialogBoxService = messageDialogBoxService;

        this.timeout = $timeout;

        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.validateUnAuthorizedAccess("MDfrmCustomerMaster953", "NOT_AUTHORIZED");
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
            $log.info("CustomerMasterQuery tip:logout");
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

        if (this.userData.restrictCustomer) {
            this.$state.go( 'error', { "data": this.getVariMessage('ACCESS_NOT_PERMITTED_WITH_CUSTOMER_RESTRICTED_ACCESS') } );
        }
    }

    triggerSave() {
        this.customerScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.customerScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.customerScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewCustomer() {
        this.domain.createRecord();
        // let self = this;
        // setTimeout(function(){self.customerScope.$broadcast('CREATE_DATA')},150);
        this.customerScope.$broadcast('CREATE_DATA');
        this.navToGeneralTab();
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    inactiveCustomer() {
        let params = {
            "gCustomerPk":    this.domain.currentSelectedRecord.gCustomerPk,
            "customerNumber": this.domain.currentSelectedRecord.customerNumber,
            "businessUnit":   this.userData.businessUnit,
            "RStatus":        "I"
        };

        this.dataService.inactivateOrActiveCustomer(params)
            .then(data => {
                $log.info('inactivateCustomer: ', data);
                if (data.data.message) {
                    this.customerScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.customerListGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.customerListGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.loadCustomerSiteData(false);
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.loadCustomerSiteData(false);
                        this.navToQueryTab();
                    }
                }
            });
    }

    reactivateCustomer() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CUSTOMER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "gCustomerPk":    this.domain.currentSelectedRecord.gCustomerPk,
                        "customerNumber": this.domain.currentSelectedRecord.customerNumber,
                        "businessUnit":   this.userData.businessUnit,
                        "RStatus":        "A"
                    };

                    this.dataService.inactivateOrActiveCustomer(params)
                        .then(data => {
                            $log.info('reactivateCustomer: ', data);
                            if (data.data.message) {
                                this.customerScope.$emit("SET_WARNING_MESS", data.data.message);
                                angular.element('#warningMess').modal('show');
                            } else {
                                this.domain.customerListGridData.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.customerListGridData.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
                                    }
                                    this.domain.saveCancel();
                                    this.loadCustomerSiteData(false);
                                } else {
                                    this.domain.currentSelectedRecord = null;
                                    this.domain.saveCancel();
                                    this.loadCustomerSiteData(false);
                                    this.navToQueryTab();
                                }
                            }
                        });
                }
            });
    }

    loadCustomerSiteData(onClick) {
        if (this.domain.currentSelectedRecord) {
            $log.info('loadCustomerSiteData');
            let params = {
                "customerNumber": this.domain.currentSelectedRecord.customerNumber,
                "RStatus":        this.domain.currentSelectedRecord.RStatus,
                "businessUnit":   this.userData.businessUnit
            };
            this.dataService.getCustomerSites(params)
                .then(data => {
                    $log.info('getCustomerSites: ', data);
                    if (data.data.message) {
                        this.customerScope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.selectedCustomerSiteData = data.data.customerSitesData;
                        this.domain.selectedCustomerPartRel = data.data.customerPartNumberRel;
                        if (onClick) {
                            if (this.userData.menuAccessMap.MDtsGCustGeneral964) {
                                this.navToGeneralTab();
                            } else if (this.userData.menuAccessMap.MDtsGCustAddress964) {
                                this.$state.go('app.codemaintenance.customermaster.customermasteraddress');
                            } else if (this.userData.menuAccessMap.MDtsGCustContact964) {
                                this.$state.go('app.codemaintenance.customermaster.customermastercontact');
                            } else if (this.userData.menuAccessMap.MDtsGCustPartRel964) {
                                this.$state.go('app.codemaintenance.customermaster.customermasterpartnumber');
                            } else {
                                this.navToQueryTab();
                            }
                        } else {
                            this.customerScope.$broadcast('CUSTOMER_CHANGED');
                        }
                    }
                });
        } else {
            this.domain.selectedCustomerPartRel = null;
            this.domain.selectedCustomerSiteData = null;
            this.customerScope.$broadcast('CUSTOMER_CHANGED');
        }
    }

    prevRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
            this.loadCustomerSiteData(false);
        }
    }

    nextRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.customerListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
            this.loadCustomerSiteData(false);
        }
    }

    firstRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
            this.loadCustomerSiteData(false);
        }
    }

    lastRecord() {
        if (this.domain.customerListGridData && this.domain.customerListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.customerListGridData.length - 1;
            this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
            this.loadCustomerSiteData(false);
        }
    }

    allowPrev() {
        return (this.domain.customerListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.customerListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.customerListGridData.length - 1)) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.customermaster.customermasterlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.customermaster.customermasterquery');
    }

    navToGeneralTab() {
        this.$state.go('app.codemaintenance.customermaster.customermastergeneral');
    }
}

export default CustomerMasterController;
