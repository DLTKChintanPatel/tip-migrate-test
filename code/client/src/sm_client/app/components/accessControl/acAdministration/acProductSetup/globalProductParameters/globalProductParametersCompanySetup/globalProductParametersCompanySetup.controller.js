// LINT_TAG 9CB2E05051B7BAE19212D0373F38151350F233C9DD8B19843CF853827707D321
'use strict';
//import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';

class globalProductParametersCompanySetupController extends globalProductParametersController {
    constructor(globalProductParametersCompanySetupService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout) {
        super('globalProductParametersCompanySetup', dataService, globalproductparametersdomain, globalProductParametersCompanySetupService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersCompanySetupService = globalProductParametersCompanySetupService;
        this.userData = this.dataService.getUser().getUserData();
        let self = this;
        
        if( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn){
            this.getGSetup();
        }
        
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            // if(self.record.securityGroup && self.record.securityGroup != ""){
            //     self.saveSecurityGroup(self.record);
            // }else{
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_SECURITY_GROUP);
            //     angular.element('#warningMess').modal('show');
            // }
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        } );
    }

    getGSetup() {
        let params = {
        }
        this.dataService.getGSetup(params)
            .then(result => {
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#globalCompanySetupWarningModal').modal('show');
                }
                else {
                    if (result.data.gsetupSn) {
                        this.domain.currentSelectedRecord = result.data;
                    } else {
                        this.secGrpToSprTypeRelationGridData = [];
                    }
                    this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
                }
            });
    }
}

export default globalProductParametersCompanySetupController;