// LINT_TAG 9D5406E2EB16D4374046C0528E2778F1A0A06BBDC585A8A73ADCE60BF16FF214
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';

class CustomerMasterAddressController extends CustomerMasterController {
    constructor(customerMasterAddressService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice, messageDialogBoxService) {
        super('customerMasterAddress', customerMasterAddressService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterAddressService = customerMasterAddressService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.addressDataEdited = false;

        this.accessType = this.userData.menuAccessMap.MDtsGCustAddress964.accessType;

        this.setScreenData();

        let self = this;
        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('CANCEL_DATA', function (event, arg) {
            self.rowCancelChanges();
        });
   
        $scope.$on('DELETE_DATA', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.addressDataEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterAddress tip:logout");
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

    setScreenData() {
        if (this.domain.selectedCustomerSiteData) {
            this.selectedAddressIndex = 0;
            this.addressDataObj = this.domain.selectedCustomerSiteData;
            this.setSelectedAdress(this.domain.selectedCustomerSiteData[this.selectedAddressIndex]);
        } else {
            this.addressDataObj = {};
            this.setSelectedAdress({});
        }
        this.screenViewOnly = this.accessType != 'E' || this.domain.viewOnly || (this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit)));
    }

    dataModified() {
        this.addressDataEdited = true;
        //this.addressNewRecord = false;
    }

    rowCancelChanges() {
        this.selectedAddress = angular.copy(this.selectedAddressCopy);
        this.addressDataEdited = false;
        this.addressNewRecord = false;
    }

    addAddress() {
        this.selectedAddressCopy = angular.copy(this.selectedAddress);
        this.selectedAddress = {
            "customerNumber":        this.domain.currentSelectedRecord.customerNumber,
            "RStatus":               "A",
            "businessUnit":          this.userData.businessUnit,
            "useForComplaintReport": "F"
        };
        this.addressDataEdited = true;
        this.addressNewRecord = true;
    }

    saveAddress() {
        if (this.selectedAddress.country && this.selectedAddress.address1 != null) {
            if (!this.selectedAddress.gCustomerSitesPk) {
                this.selectedAddress.gCustomerSitesPk = 0;
            }
            let params = {
                "gCustomerSites": this.selectedAddress
            };

            this.dataService.saveUpdateCustomerAddress(params)
                .then(data => {
                    $log.info('saveUpdateCustomerAddress: ', data);
                    if (data.data.message) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.addressDataObj = data.data.gCustomerSites;
                        this.domain.selectedCustomerSiteData = angular.copy(this.addressDataObj);
                        //this.domain.selectedCustomerSiteData = data.data.gCustomerSites;
                        if (this.addressNewRecord == true) {
                            //this.addressDataObj.push( data.data.gCustomerSites );
                            this.selectedAddressIndex = (this.addressDataObj.length - 1);
                        }
                        this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
                        this.addressNewRecord = false;
                        this.addressDataEdited = false;
                    }
                });
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].WARRING_ENTER_CUSTOMER_ADDRESS);
            angular.element('#warningMess').modal('show');
        }
    }

    deleteAddress() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoAddressWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteAddressData();
    }

    deleteAddressData() {
        let params = {
            "gcustomerSitesPk": this.selectedAddress.gcustomerSitesPk,
            "customerNumber":   this.selectedAddress.customerNumber,
            "rstatus":          this.selectedAddress.RStatus,
            "businessUnit":     this.selectedAddress.businessUnit
        };
        this.dataService.deleteCustomerAddress(params).then(data => {
            if (data.data.message) {
                this.scope.$emit("SET_WARNING_MESS", data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.addressDataObj = data.data.gCustomerSites;
                this.domain.selectedCustomerSiteData = data.data.gCustomerSites;
                if (this.addressDataObj.length > 0) {
                    if (this.selectedAddressIndex == 0) {
                        this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
                    } else {
                        this.selectedAddressIndex--;
                        this.newRec = this.selectedAddressIndex;
                        this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
                    }
                } else {
                    this.setSelectedAdress({});
                }
            }
        });
    }

    //navigation
    prevRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1 && this.selectedAddressIndex > 0) {
            this.selectedAddressIndex--;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    nextRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1 && this.selectedAddressIndex < this.addressDataObj.length - 1) {
            this.selectedAddressIndex++;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    firstRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1) {
            this.selectedAddressIndex = 0;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    lastRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1) {
            this.selectedAddressIndex = this.addressDataObj.length - 1;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    allowFirst() {
        let result = (this.selectedAddressIndex > 0 ? true : false);
        if (this.addressDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.selectedAddressIndex > 0 ? true : false);
        if (this.addressDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.addressDataObj) {
            result = (this.selectedAddressIndex < (this.addressDataObj.length - 1) ? true : false);
            if (this.addressDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.addressDataObj) {
            result = (this.selectedAddressIndex < (this.addressDataObj.length - 1) ? true : false);
            if (this.addressDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    setSelectedAdress(address) {
        if (address) {
            this.selectedAddress = angular.copy(address);
            this.selectedAddressCopy = angular.copy(address);
        }
    }
}

export default CustomerMasterAddressController;
