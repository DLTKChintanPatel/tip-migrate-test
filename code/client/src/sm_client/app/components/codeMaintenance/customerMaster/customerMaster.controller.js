// LINT_TAG E1311EA734B9FB56122DD859605297237D52FFF612BCA27618E1BE759E7BBEB6
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class CustomerMasterController extends CodeMaintenanceController {
    constructor(customermasterservice, dataService, $state, customermasterdomain, $stateParams, $q, $scope) {
        super('customerMaster', dataService, customermasterdomain, $state, $stateParams, $q, $scope);
        this.domain = customermasterdomain;
        this.Scope = $scope.vm;
        this.customerScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.customerMasterService = customermasterservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
            this.domain.viewOnly = false;
        }else{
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

    triggerSave(){
        this.customerScope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        if(this.domain.newRecord){
            if(this.domain.currentSelectedRecord){
                this.domain.saveCancel();
                this.customerScope.$broadcast('CANCEL_DATA');
            }else{
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        }else{
            this.domain.saveCancel();
            this.customerScope.$broadcast('CANCEL_DATA');
        }
        
    }

    createNewCustomer(){
        this.domain.createRecord();
        this.navToGeneralTab();
        this.customerScope.$broadcast('CREATE_DATA');
    }

    triggerDelete(){
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    // deleteCustomerData(){

    //     let params = {
    //         complaintRecord: this.domain.currentSelectedRecord,
    //         businessUnit: this.userData.businessUnit
    //     }
    //     params.complaintRecord.RStatus = "I";

    //     this.dataService.saveUpdateCustomerMaster( params )
    //         .then( data => {
    //             $log.info( 'saveUpdateCustomerMaster: ', data );
    //             if ( data.data.message ) {
    //                 this.customerScope.$emit("SET_WARNING_MESS",data.data.message);
    //                 angular.element('#warningMess').modal('show');
    //             } else {
    //                 this.domain.customerListGridData.splice(this.domain.currentRecordIndex,1);
    //                 if(this.domain.customerListGridData.length > 0){
    //                     if(this.domain.currentRecordIndex == 0){
    //                         this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
    //                     }else{
    //                         this.domain.currentRecordIndex--;
    //                         this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
    //                     }
    //                     this.domain.saveCancel();
    //                     this.customerScope.$broadcast('DELETE_DATA');
    //                 }else{
    //                     this.domain.currentSelectedRecord = null;
    //                     this.domain.saveCancel();
    //                     this.navToQueryTab();
    //                 }
    //             }
    //         } );
    // }

//     reactivateSegment(){

//         let params = {
//             isNew: false,
//             complaintRecord: this.domain.currentSelectedRecord,
//             businessUnit: this.userData.businessUnit
//         }
//         params.complaintRecord.RStatus = "A";

//         this.dataService.saveUpdateCustomerMaster( params )
//             .then( data => {
//                 $log.info( 'saveUpdateCustomerMaster: ', data );
//                 if ( data.data.message ) {
//                     this.customerScope.$emit("SET_WARNING_MESS",data.data.message);
//                     angular.element('#warningMess').modal('show');
//                 } else {
//                     this.domain.customerListGridData.splice(this.domain.currentRecordIndex,1);
//                     if(this.domain.customerListGridData.length > 0){
//                         if(this.domain.currentRecordIndex == 0){
//                             this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
//                         }else{
//                             this.domain.currentRecordIndex--;
//                             this.domain.currentSelectedRecord = this.domain.customerListGridData[this.domain.currentRecordIndex];
//                         }
//                         this.domain.saveCancel();
//                         this.customerScope.$broadcast('DELETE_DATA');
//                     }else{
//                         this.domain.currentSelectedRecord = null;
//                         this.domain.saveCancel();
//                         this.navToQueryTab();
//                     }
//                 }
//             } );
//     }


    loadCustomerSiteData(onClick){
        $log.info( 'loadCustomerSiteData' );
        let params = {
            customerNumber: this.domain.currentSelectedRecord.customerNumber,
            RStatus: this.domain.currentSelectedRecord.RStatus,
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getCustomerSites( params )
            .then( data => {
                $log.info( 'getCustomerSites: ', data );
                if ( data.data.message ) {
                    this.customerScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.selectedCustomerSiteData = data.data.customerSitesData;
                    this.copyAddressData = {};
                    if(this.domain.selectedCustomerSiteData.length > 0){
                        this.addressDataObj = this.domain.selectedCustomerSiteData[0];
                        this.copyAddressData = angular.copy(this.domain.selectedCustomerSiteData);
                    }else{
                        this.addressDataObj = {};
                    }
                    if(onClick){
                        this.navToGeneralTab();
                    }else {
                        this.customerScope.$broadcast('CUSTOMER_CHANGED');
                    }  
                }
            } );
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
    
    allowPrev () {
        return ( this.domain.customerListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.customerListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.customerListGridData.length - 1 ) ) ? true : false;
    }

    navToListTab(){
        this.$state.go('app.codemaintenance.customermaster.customermasterlist');
    }

    navToQueryTab(){
        this.$state.go('app.codemaintenance.customermaster.customermasterquery');
    }

    navToGeneralTab(){
        this.$state.go('app.codemaintenance.customermaster.customermastergeneral');
    }


}

export default CustomerMasterController;
