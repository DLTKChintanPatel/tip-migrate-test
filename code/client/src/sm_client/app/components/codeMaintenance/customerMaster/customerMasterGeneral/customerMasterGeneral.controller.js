// LINT_TAG B2876A8EB43B6121A200F2635A4323D586F4E6FE875BB9564A6880171F598E44
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class CustomerMasterGeneralController extends CustomerMasterController {
    constructor(customerMasterGeneralService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice, messageDialogBoxService) {
        super('customerMasterGeneral', customerMasterGeneralService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterGeneralService = customerMasterGeneralService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();

        this.accessType = this.userData.menuAccessMap.MDtsGCustGeneral964.accessType;
        this.screenViewOnly = this.accessType != 'E' || this.domain.viewOnly || (this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit)));
        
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
            self.generalDataObj = self.domain.currentSelectedRecord;
            self.copyGeneralData = angular.copy(self.domain.currentSelectedRecord);
        } else {
            self.generalDataObj = {};
        }

        //    if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
        //         this.record = angular.copy(this.domain.currentSelectedRecord);
        //     }

        //     if(this.domain.recordEdited){
        //         this.record.businessUnit = this.userData.businessUnit;
        //     }

        if (self.domain.newRecord) {
            self.generalDataObj = {};
            self.generalDataObj = {
                "businessUnit":    self.userData.businessUnit,
                "GCustomerPk":     0,
                "appliesToFracas": "F",
                "RStatus":         "A",
            };
            self.domain.newRecord = true;
            self.screenViewOnly =  self.accessType != 'E' || self.domain.viewOnly;
        }

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.generalDataObj.customerNumber == null || self.generalDataObj.customerNumber == "") {
                self.messageDialogBoxService.show("WARRING_PLEASE_ENTER_CUSTOMER", self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (self.generalDataObj.customerName == null || self.generalDataObj.customerName == "") {
                self.messageDialogBoxService.show("PLEASE_ENTER_CUSTOMER_NAME_BEFORE_CONTINUING", self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.saveData(self.generalDataObj);
            }
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.generalDataObj = angular.copy(self.copyGeneralData);
            let isReadOnlyScreen =  self.accessType != 'E' || self.domain.viewOnly ;
            if (!isReadOnlyScreen && self.domain.saveDataDisable && self.domain.currentSelectedRecord) {
                isReadOnlyScreen =  ( self.domain.currentSelectedRecord.businessUnit === self.userData.businessUnit ? false : true );
            }
            self.screenViewOnly = isReadOnlyScreen;
        } );

        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.copyGeneralData  = angular.copy(self.generalDataObj);
            self.generalDataObj = {};
            self.generalDataObj = {
                "businessUnit":    self.userData.businessUnit,
                "GCustomerPk":     0,
                "appliesToFracas": "F",
                "RStatus":         "A",
            };
            self.domain.newRecord = true;
            self.screenViewOnly =  self.accessType != 'E' || self.domain.viewOnly ;
        } );

        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.generalDataObj = self.domain.currentSelectedRecord;
            self.copyGeneralData = angular.copy(self.generalDataObj);
            self.domain.recordEdited = false;
            self.screenViewOnly = self.accessType != 'E' || self.domain.viewOnly || (self.domain.currentSelectedRecord && (self.domain.currentSelectedRecord.rstatus === 'I' || (self.userData.businessUnit != self.domain.currentSelectedRecord.businessUnit)));
        });

        $scope.$on('DELETE_DATA', function (event, arg) {
            self.generalDataObj = self.domain.currentSelectedRecord;
            self.copyGeneralData = angular.copy(self.generalDataObj);
        });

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
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    saveData(record) {
        if (record.customerNumber && record.customerName) {
            // if (!record.GCustomerPk) {
            //     record.GCustomerPk = 0;
            //     record.appliesToFracas = "F";
            //     record.RStatus = "A";
            //     this.domain.newRecord = true;
            // }
            let params = {
                "gCustomer": record
            };

            this.dataService.saveUpdateGeneralCustomerData( params ).then( data => {
                $log.info( 'saveUpdateCustomerMaster: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.data.gCustomer;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.gCustomer );
                        this.domain.gridDataResults.push( data.data.gCustomer );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        let index = this.domain.originalGridData.findIndex(customer => customer.customerNumber == this.domain.currentSelectedRecord.customerNumber
                                            && customer.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, this.domain.currentSelectedRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
                    }
                    this.domain.saveCancel();
                    this.generalDataObj = this.domain.currentSelectedRecord;
                    this.copyGeneralData = angular.copy(this.generalDataObj);
                }
            } );
        } else {
            this.messageDialogBoxService.show("WARRING_PLEASE_ENTER_CUSTOMER", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    //Find Form Start
    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.generalDataObj.customerNumber = selectedRows[0].customer;
        }
        angular.element('#customerQuery').modal('hide');
    }

    //Find Form End
}

export default CustomerMasterGeneralController;
