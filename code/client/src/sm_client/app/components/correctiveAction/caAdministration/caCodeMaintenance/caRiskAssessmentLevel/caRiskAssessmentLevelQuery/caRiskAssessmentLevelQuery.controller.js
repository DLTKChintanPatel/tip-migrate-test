// LINT_TAG A97CE9DB0E0376D1FEC8B7346F56C6201CD87C4D6A9D94ED24185C6A97F15276
'use strict';
import $log from 'hlog';
import CARiskAssessmentLevelController from './../caRiskAssessmentLevel.controller';

class CARiskAssessmentLevelQueryController extends CARiskAssessmentLevelController {
    constructor(caRiskAssessmentLevelQueryService, dataService, $state, cariskassessmentleveldomain, $stateParams, $q, $scope, $location, $timeout, cariskassessmentlevelservice) {
        super('riskAssessmentLevelQuery', dataService, cariskassessmentleveldomain, caRiskAssessmentLevelQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caRiskAssessmentLevelQueryService = caRiskAssessmentLevelQueryService;
        this.caRiskAssessmentLevelService = cariskassessmentlevelservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = cariskassessmentleveldomain;
        this.domain.clear();
        this.warningMessage = ""
        this.initializeVariables();
        
        $scope.$on('tip:logout', (event) => {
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

        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables(){
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            "riskAssessmentLevel": this.domain.queryData.riskAssessmentLevel,
            "riskAssessmentDescription": this.domain.queryData.riskAssessmentDescription,
            "businessUnit": this.userData.businessUnit,
            "RStatus": this.domain.active == true ? "A" : "I"
        };
        this.dataService.getRiskAssessmentLevelListByQuery(params).then(data =>{

            $log.info("getRiskAssessmentLevelListByQuery: ", data);
            if(data.data.message){
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.data.riskAssessmentLevelList){
                    this.domain.caRiskAssessmentLevelGridData = data.data.riskAssessmentLevelList;
                } else{
                    this.domain.caRiskAssessmentLevelGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.domain.activeQuery = this.domain.active;
                this.$state.go("app.cariskassessmentlevel.cariskassessmentlevellist");
            }
        });
    }

    clear(){
        this.domain.active = true;
        this.domain.clearQueryData();
    }
  
}

export default CARiskAssessmentLevelQueryController;
