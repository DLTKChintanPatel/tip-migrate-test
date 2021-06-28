// LINT_TAG 6DF099FEEC0203BC0FA39657DA3AC8B88BBA489CE3923A67A18275997FAAD436
'use strict';
//import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';

class globalProductParametersPasswordRequirementsController extends globalProductParametersController {
    constructor(globalProductParametersPasswordRequirementsService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout) {
        super('globalProductParametersPasswordRequirements', dataService, globalproductparametersdomain, globalProductParametersPasswordRequirementsService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersPasswordRequirementsService = globalProductParametersPasswordRequirementsService;
        this.userData = this.dataService.getUser().getUserData();
        let self = this;

        if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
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

        // $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
        //     if ( self.domain.recordEdited ) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        // } );
    }

    getGSetup() {
        let params = {
        };
        this.dataService.getGSetup(params)
            .then(result => {
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#globalPasswordRequirementsWarningModal').modal('show');
                } else {
                    if (result.data.gsetupSn) {
                        this.domain.currentSelectedRecord = result.data;
                    } else {
                        this.secGrpToSprTypeRelationGridData = [];
                    }
                    this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
                }
            });
    }

    // hideSsoAuth() {
    //     let val = true;
    //     if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
    //         val = false;
    //     }
    //     return val;
    // }
}

export default globalProductParametersPasswordRequirementsController;