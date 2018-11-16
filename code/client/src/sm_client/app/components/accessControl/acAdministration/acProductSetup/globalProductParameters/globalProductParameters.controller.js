// LINT_TAG 46BB676B4CB4A5657C20A9792B2047DB62F9063ABD78C6F8B61D459733B28CE4
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class GlobalProductParametersController extends ComponentController {
    constructor(name, dataService, globalproductparametersdomain, globalproductparametersservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = globalproductparametersdomain;
        this.globalproductparametersservice = globalproductparametersservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;

        if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
            this.domain.viewOnly = false;
        }else{
            this.domain.viewOnly = true;
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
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

    cancelData(){
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginal);
        this.domain.saveCancel();
    }

    saveData(){
        let params = {
            ...this.domain.currentSelectedRecord,
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.updateGSetup( params )
            .then( result => {
                if ( result.data.message ) {
                    this.Scope.$emit("SET_WARNING_MESS", result.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.currentSelectedRecord = result.data;
                    this.domain.currentSelectedRecordOriginal = angular.copy(result.data);
                    this.domain.saveCancel();
                }
            } );
    }

    // prevRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
    //         this.domain.currentRecordIndex--;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
    //         this.domain.currentRecordIndex++;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.currentRecordIndex = 0;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    // lastRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
    //         this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
    //     }
    // }

    allowPrev () {
        // return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        // return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    setRecord(record) {
        // this.domain.currentSelectedRecord = record;
        // this.Scope.$broadcast('RECORD_CHANGED');
    }

    navToFormViewTab(){
    //    this.$state.go('app.accesscontrol.globalproductparameters.globalproductparametersactivation'); 
    }

    navToQueryTab(){
    //    this.$state.go('app.accesscontrol.globalproductparameters.globalproductparametersquery'); 
    }
    

}
export default GlobalProductParametersController;