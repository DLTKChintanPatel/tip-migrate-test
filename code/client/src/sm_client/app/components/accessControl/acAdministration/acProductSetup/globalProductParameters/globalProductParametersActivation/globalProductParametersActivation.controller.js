// LINT_TAG 6CAE4F549F0109EF3E1A2B6CB5B7EB4DD1516B0C7308137B90E1E18C9C5896B9
'use strict';
//import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';

class globalProductParametersActivationController extends globalProductParametersController {
    constructor(globalProductParametersActivationService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout) {
        super('globalProductParametersActivation', dataService, globalproductparametersdomain, globalProductParametersActivationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersActivationService = globalProductParametersActivationService;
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

        if($stateParams && $stateParams.accessType){
            this.domain.viewOnly = $stateParams.accessType != "E";
        }
    }

    getGSetup() {
        let params = {
        }
        this.dataService.getGSetup(params)
            .then(result => {
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#globalActivationWarningModal').modal('show');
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

export default globalProductParametersActivationController;