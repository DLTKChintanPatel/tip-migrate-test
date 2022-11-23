// LINT_TAG 6FEB126F29E8AD37161A454ABCE82044C37166391A50EE99DCD70D3DA6A07F6E
'use strict';
import $log from 'hlog';
import TmSkillLevelController from '../tmSkillLevel.controller';

class TmSkillLevelQueryController extends TmSkillLevelController {
    constructor(tmSkillLevelQueryService, dataService, $state, tmskillleveldomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('tmSkillLevelQuery', dataService, tmskillleveldomain, tmSkillLevelQueryService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = tmskillleveldomain;
        this.tmSkillLevelQueryService = tmSkillLevelQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSkillLevelQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('tmskilllevel')) {
            this.initializeVariables();
        }
    }

    initializeVariables() {
        this.domain.queryObject.rstatus = "T";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.preSkillLevel = "";
        this.domain.queryObject.skillDesc = "";
        this.domain.queryObject.appliesToAm = undefined;
        this.domain.queryObject.appliesToNc = undefined;
        this.domain.queryObject.appliesToCa = undefined;
        this.domain.queryObject.appliesToRi = undefined;
        this.domain.queryObject.appliesToGt = undefined;
        this.domain.queryObject.appliesToSn = undefined;
        this.domain.queryObject.appliesToIp = undefined;
        this.domain.queryObject.appliesToTm = undefined;
        this.domain.queryObject.usingChildren = false;
        this.domain.queryObject.allowSupervisorOverride  =  undefined;

        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        // this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "businessUnit":            this.userData.businessUnit,
            "rStatus":                 this.domain.queryObject.rstatus == "T" ? "A" : "I",
            "skillLevel":              this.domain.queryObject.skillLevel,
            "preSkillLevel":           this.domain.queryObject.preSkillLevel,
            "skillDesc":               this.domain.queryObject.skillDesc,
            "appliesToAm":             this.domain.queryObject.appliesToAm ? (this.domain.queryObject.appliesToAm == true ? "T" : "F") :  this.domain.queryObject.appliesToAm == false ? 'F' : this.domain.queryObject.appliesToAm,
            "appliesToNc":             this.domain.queryObject.appliesToNc ? (this.domain.queryObject.appliesToNc == true ? "T" : "F") :  this.domain.queryObject.appliesToNc == false ? 'F' : this.domain.queryObject.appliesToNc,
            "appliesToCa":             this.domain.queryObject.appliesToCa ? (this.domain.queryObject.appliesToCa == true ? "T" : "F") :  this.domain.queryObject.appliesToCa == false ? 'F' : this.domain.queryObject.appliesToCa,
            "appliesToRi":             this.domain.queryObject.appliesToRi ? (this.domain.queryObject.appliesToRi == true ? "T" : "F") :  this.domain.queryObject.appliesToRi == false ? 'F' : this.domain.queryObject.appliesToRi,
            "appliesToGt":             this.domain.queryObject.appliesToGt ? (this.domain.queryObject.appliesToGt == true ? "T" : "F") :  this.domain.queryObject.appliesToGt == false ? 'F' : this.domain.queryObject.appliesToGt,
            "appliesToSn":             this.domain.queryObject.appliesToSn ? (this.domain.queryObject.appliesToSn == true ? "T" : "F") :  this.domain.queryObject.appliesToSn == false ? 'F' : this.domain.queryObject.appliesToSn,
            "appliesToIp":             this.domain.queryObject.appliesToIp ? (this.domain.queryObject.appliesToIp == true ? "T" : "F") :  this.domain.queryObject.appliesToIp == false ? 'F' : this.domain.queryObject.appliesToIp,
            "appliesToTm":             this.domain.queryObject.appliesToTm ? (this.domain.queryObject.appliesToTm == true ? "T" : "F") :  this.domain.queryObject.appliesToTm == false ? 'F' : this.domain.queryObject.appliesToTm,
            "allowSupervisorOverride": this.domain.queryObject.allowSupervisorOverride ? (this.domain.queryObject.allowSupervisorOverride == true ? "T" : "F") :  this.domain.queryObject.allowSupervisorOverride == false ? 'F' : this.domain.queryObject.allowSupervisorOverride,
            "queryLbu":                this.domain.queryObject.usingChildren,
        };
        $log.info(`getTmSkillLevelQueryResult start: ${new Date().getTime() - this.domain.startMs}`);
        this.tmSkillLevelQueryService.getTmSkillLevelQueryResult(params).then(data =>{
            $log.info(`getTmSkillLevelQueryResult received: ${new Date().getTime() - this.domain.startMs}`);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = data.message;
                angular.element("#tmSkillLevelQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                // this.domain.headerFlagsReset();
                this.domain.tmSkillLevelGridData = data.gInspSkillLevel;
                this.domain.currentGridResults = data.gInspSkillLevel;
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.$state.go( 'app.trainingmanagement.tmskilllevel.tmskilllevellist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }
}

export default TmSkillLevelQueryController;
