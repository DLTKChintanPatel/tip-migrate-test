// LINT_TAG E591EFF55AE35E0E499DD766417492EDD647ED2E0711C29995F8F315A59E17DB
'use strict';
import $log from 'hlog';
import MDRiskAssessmentLevelController from '../mdRiskAssessmentLevel.controller';

class MDRiskAssessmentLevelQueryController extends MDRiskAssessmentLevelController {
    constructor(mdRiskAssessmentLevelQueryService, dataService, $state, mdriskassessmentleveldomain, $stateParams, $q, $scope, $location, $timeout, mdriskassessmentlevelservice) {
        super('riskAssessmentLevelQuery', dataService, mdriskassessmentleveldomain, mdRiskAssessmentLevelQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.mdRiskAssessmentLevelQueryService = mdRiskAssessmentLevelQueryService;
        this.mdRiskAssessmentLevelService = mdriskassessmentlevelservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = mdriskassessmentleveldomain;
        this.domain.clear();
        this.warningMessage = "";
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

        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "riskAssessmentLevel":       this.domain.queryData.riskAssessmentLevel,
            "riskAssessmentDescription": this.domain.queryData.riskAssessmentDescription,
            "businessUnit":              this.userData.businessUnit,
            "RStatus":                   this.domain.active == true ? "A" : "I",
            "queryLbu":                  this.domain.queryData.usingChildren
        };
        this.dataService.getRiskAssessmentLevelListByQuery(params).then(data =>{
            $log.info("getRiskAssessmentLevelListByQuery: ", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningModal").modal("show");
            } else {
                if (data.data.riskAssessmentLevelList) {
                    this.domain.mdRiskAssessmentLevelGridData = data.data.riskAssessmentLevelList;
                } else {
                    this.domain.mdRiskAssessmentLevelGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.domain.activeQuery = this.domain.active;
                this.$state.go("app.mdriskassessmentlevel.mdriskassessmentlevellist");
            }
        });
    }

    clear() {
        this.domain.active = true;
        this.domain.clearQueryData();
    }
}

export default MDRiskAssessmentLevelQueryController;
