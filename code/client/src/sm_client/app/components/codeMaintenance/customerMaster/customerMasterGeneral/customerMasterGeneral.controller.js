// LINT_TAG 90A060F39F65ECD1576D54264AF13374998EB0F76532BE477DBD6D670CACDFF9
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class CustomerMasterFormViewController extends CustomerMasterController {
    constructor(customerMasterGeneralService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $timeout, customermasterservice) {
        super(customerMasterGeneralService, dataService, $state, customermasterdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterGeneralService = customerMasterGeneralService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();

        this.agencyCodeList = [
            { "id": "D" },
            { "id": "LB" },
            { "id": "LD" },
            { "id": "LH" },
            { "id": "0" },
            { "id": "1" },
            { "id": "2" },
            { "id": "3" },
            { "id": "4" },
            { "id": "5" },
            { "id": "6" },
            { "id": "7" },
            { "id": "8" },
            { "id": "9" }
        ];

        let self = this;
        self.copyGeneralData = {};
        if (self.domain.currentSelectedRecord) {
            self.gerenarlDataObj = self.domain.currentSelectedRecord;
            self.copyGeneralData = angular.copy(self.domain.currentSelectedRecord);
        } else {
            self.gerenarlDataObj = {};
        }

        //    if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
        //         this.record = angular.copy(this.domain.currentSelectedRecord);
        //     }

        //     if(this.domain.recordEdited){
        //         this.record.businessUnit = this.userData.businessUnit;
        //     }

        if (self.domain.newRecord) {
            self.gerenarlDataObj = {};
            self.gerenarlDataObj = {
                "businessUnit": self.userData.businessUnit,
            };
        }

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.gerenarlDataObj.customerNumber && self.gerenarlDataObj.customerName != "") {
                self.saveData(self.gerenarlDataObj);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].PLEASE_ENTER_CUSTOMER_NAME_BEFORE_CONTINUING);
                angular.element('#warningMess').modal('show');
            }
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.gerenarlDataObj = angular.copy(self.copyGeneralData);
        } );

        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.copyGeneralData  = angular.copy(self.gerenarlDataObj);
            self.gerenarlDataObj = {};
            self.gerenarlDataObj = {
                "businessUnit": self.userData.businessUnit,
            };
        } );

        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.gerenarlDataObj = self.domain.currentSelectedRecord;
            self.domain.recordEdited = false;
        });
        //     $scope.$on( 'DELETE_DATA', function ( event, arg ) {
        //         self.record = angular.copy(self.domain.currentSelectedRecord);
        //     } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterGeneral tip:logout");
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

    dataModified() {
        this.copyGeneralData = angular.copy(this.domain.currentSelectedRecord);
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    saveData(record) {
        if (record.customerNumber && record.customerName != null) {
            if (!record.GCustomerPk) {
                record.GCustomerPk = 0;
                record.appliesToFracas = "F";
                record.RStatus = "A";
            }
            let params = {
                "gCustomer": record
            };

            this.dataService.saveUpdateGeneralCustomerData( params )
                .then( data => {
                    $log.info( 'saveUpdateCustomerMaster: ', data );
                    if ( data.data.message ) {
                        if ( data.data.message == "WARRING_DUPLICATE_CUSTOMER_RECORD" ) {
                            this.customerScope.$emit("SET_WARNING_MESS", this.vari[0].WARRING_DUPLICATE_CUSTOMER_RECORD);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.customerScope.$emit("SET_WARNING_MESS", data.data.message);
                            angular.element('#warningMess').modal('show');
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.data.gCustomer;
                        if ( this.domain.newRecord == true ) {
                            this.domain.customerListGridData.push( data.data.gCustomer );
                            this.domain.currentRecordIndex = ( this.domain.customerListGridData.length - 1 );
                        } else {
                            this.domain.customerListGridData[this.domain.currentRecordIndex] = data.data.gCustomer;
                        }
                        this.domain.saveCancel();
                        this.gerenarlDataObj = this.domain.currentSelectedRecord;
                    }
                } );
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].WARRING_PLEASE_ENTER_CUSTOMER);
            angular.element('#warningMess').modal('show');
        }
    }

    //Find Form Start
    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.gerenarlDataObj.customerNumber = selectedRows[0].customer;
        }
        angular.element('#customerQuery').modal('hide');
    }

    //Find Form End
}

export default CustomerMasterFormViewController;
