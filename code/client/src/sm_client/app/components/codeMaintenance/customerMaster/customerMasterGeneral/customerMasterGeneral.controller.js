// LINT_TAG ECC3FA7E70A1C8D28F98E8E0728DC744B3278A299A66A86FDD9062BA4ECC140B
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller'

class CustomerMasterFormViewController extends CustomerMasterController {
    constructor(customerMasterGeneralService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $timeout, customermasterservice) {
        super(customerMasterGeneralService, dataService, $state, customermasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterGeneralService = customerMasterGeneralService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;

        this.record = {};
       /*  if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.customerMaster && self.record.customerMaster != ""){
                self.saveData(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_COMPLAINT_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } ); */
        
        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
    
    loadCustomerGeneralData(){
        $log.info( 'loadCustomerGeneralData' );
        let params = {
            customerNumber: this.domain.currentSelectedRecord.customerNumber,
            RStatus: this.domain.currentSelectedRecord.RStatus,
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getCustomerSites( params )
            .then( data => {
                $log.info( 'getCustomerSites: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.customerSitesData = data.data.customerSitesData;
                }
            } );
    }
}

export default CustomerMasterFormViewController;
