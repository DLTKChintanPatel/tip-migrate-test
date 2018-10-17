// LINT_TAG CE3B7A17191CF26BEE6565BA5F34A1A8E5B59388735FB44145FAD36EC2EF09EB
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller'

class CustomerMasterFormViewController extends CustomerMasterController {
    constructor(customerMasterAddressService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $timeout, customermasterservice) {
        super(customerMasterAddressService, dataService, $state, customermasterdomain, $stateParams, $q, $scope)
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
        this.setScreenData();

        let self = this;
        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.setScreenData();
        });

        /*   $scope.$on( 'SAVE_DATA', function ( event, arg ) {
              if(self.addressDataObj.customerNumber && self.addressDataObj.customerName != ""){
                  self.saveData(self.addressDataObj);
              }else{
                  self.scope.$emit("SET_WARNING_MESS",self.vari[0].PLEASE_ENTER_CUSTOMER_NAME_BEFORE_CONTINUING);
                  angular.element('#warningMess').modal('show');
              }
          } );
  
          $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
              self.addressDataObj = angular.copy(self.copyAddressData);
          } );
  
          $scope.$on( 'CREATE_DATA', function ( event, arg ) {
              self.copyAddressData  = angular.copy(self.addressDataObj);
              self.addressDataObj = {};
              self.addressDataObj = {
                  businessUnit: self.userData.businessUnit,
              }
          } );
  
          $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
              self.addressDataObj = self.domain.currentSelectedRecord;
              self.domain.addressDataEdited = false;
          }); */
        //     $scope.$on( 'DELETE_DATA', function ( event, arg ) {
        //         self.record = angular.copy(self.domain.currentSelectedRecord);
        //     } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.addressDataEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        } );

         $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterAddress tip:logout");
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

    setScreenData() {
        if (this.domain.selectedCustomerSiteData) {
            this.selectedAddressIndex = 0;
            this.selectedAddress = this.domain.selectedCustomerSiteData[this.selectedAddressIndex];
            this.addressDataObj = this.domain.selectedCustomerSiteData;
        } else {
            this.addressDataObj = {};
        }
    }


    dataModified(){
        this.selectedAddressCopy = angular.copy(this.selectedAddress);
        this.addressDataEdited = true;
        this.addressNewRecord = false;
    }

    rowCancelChanges() {
        this.selectedAddress = this.selectedAddressCopy;
        this.addressDataEdited = false;
        this.addressNewRecord = false;
    }

    addAddress() {
        this.selectedAddressCopy = angular.copy(this.selectedAddress);
        this.selectedAddress = {};
        this.addressDataEdited = true;
        this.addressNewRecord = true;
    }


    saveAddress(){
        if(this.selectedAddress.country && this.selectedAddress.address1 != null){
            if(!this.selectedAddress.gCustomerSitesPk){
                this.selectedAddress.gCustomerSitesPk = 0;
            }
            let params = {
                gCustomerSites: this.selectedAddress
            }
    
            this.dataService.saveUpdateCustomerAddress( params )
                .then( data => {
                    $log.info( 'saveUpdateCustomerAddress: ', data );
                    if ( data.data.message ) {
                            this.scope.$emit("SET_WARNING_MESS",data.data.message);
                            angular.element('#warningMess').modal('show');
                    } else {
                        this.addressDataObj = data.data.gCustomerSites;
                        //this.domain.selectedCustomerSiteData = data.data.gCustomerSites;
                        if ( this.addressNewRecord == true ) {
                            //this.addressDataObj.push( data.data.gCustomerSites );
                            this.selectedAddressIndex = ( this.addressDataObj.length - 1 );     
                        }
                        this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
                        this.addressNewRecord = false;
                        this.addressDataEdited = false;
                    }
                } );
        }else{
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].WARRING_ENTER_CUSTOMER_ADDRESS);
            angular.element('#warningMess').modal('show');
        }
    }
    
    deleteAddress() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoAddressWarningModal').modal('show');
    }

    
    modelClickYes() {
        this.deleteAddress();
    }

    deleteAddress() {
        let params = {
            "gCustomerSitesPk": this.selectedAddress.gCustomerSitesPk,
            "customerNumber": this.selectedAddress.customerNumber,
            "RStatus": this.selectedAddress.RStatus,
            "businessUnit": this.selectedAddress.businessUnit
        };
        this.dataService.deleteCustomerAddress(params).then(data => {
            if (data.data.message) {
                this.scope.$emit("SET_WARNING_MESS", data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.addressDataObj = data.data.gCustomerSites;
                if (this.addressDataObj.length > 0) {
                    if (this.selectedAddressIndex == 0) {
                        this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
                    } else {
                        this.selectedAddressIndex--;
                        this.newRec = this.selectedAddressIndex;
                        this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
                    }
                }else{
                    this.selectedAddress = {};
                }
            }
        });
    }

    //navigation
    prevRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1 && this.selectedAddressIndex > 0) {
            this.selectedAddressIndex--;
            this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
        }
    }

    nextRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1 && this.selectedAddressIndex < this.addressDataObj.length - 1) {
            this.selectedAddressIndex++;
            this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
        }

    }

    firstRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1) {
            this.selectedAddressIndex = 0;
            this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
        }

    }

    lastRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1) {
            this.selectedAddressIndex = this.addressDataObj.length - 1;
            this.selectedAddress = this.addressDataObj[this.selectedAddressIndex];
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

}

export default CustomerMasterFormViewController;
