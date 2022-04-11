// LINT_TAG 1BC5424DA6BD21CC911CA07222424E07CC3D7DB22DE5DC6409A7EFD4A306E8AC
'use strict';
import $log from 'hlog';
import MDTaskCodeController from './../mdTaskCode.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class MDTaskCodeQueryController extends MDTaskCodeController {
    constructor(mdTaskCodeQueryService, dataService, $state, mdTaskCodeDomain, $stateParams, $q, $scope, $timeout, $location, mdTaskCodeService, messageDialogBoxService) {
        super('mdTaskCodeQuery', dataService, mdTaskCodeDomain, mdTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.fromState = $stateParams.fromState;
        this.mdTaskCodeQueryService = mdTaskCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.mdTaskCodeService = mdTaskCodeService;
        this.domain = mdTaskCodeDomain;
        this.domain.disableNavigation = true;
        this.domain.disableDelete = true;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.setDefaultFieldValues();
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "taskCode":                 this.domain.queryData.taskCode,
            "taskDesc":                 this.domain.queryData.taskDesc,
            "appliesToDM":              this.domain.queryData.appliesToDM ? this.domain.queryData.appliesToDM === true ? "T" : "F" : this.domain.queryData.appliesToDM === false ? "F" : null,
            "rstatus":                  this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "taskPlanCompletion":       this.domain.queryData.exportType,
            "appliesToAPQ":             this.domain.queryData.appliesToAPQ ? this.domain.queryData.appliesToAPQ === true ? "T" : "F" : this.domain.queryData.appliesToAPQ === false ? "F" : null,
            "appliesToCM":              this.domain.queryData.appliesToCM ? this.domain.queryData.appliesToCM === true ? "T" : "F" : this.domain.queryData.appliesToCM === false ? "F" : null,
            "header":                   this.domain.queryData.header ? this.domain.queryData.header === true ? "T" : "F" : this.domain.queryData.header === false ? "F" : null,
            "riskAssesmentRequired":    this.domain.queryData.riskAssesmentRequired ? this.domain.queryData.riskAssesmentRequired === true ? "T" : "F" : this.domain.queryData.riskAssesmentRequired === false ? "F" : null,
            "alwScheduleStatImpactApq": this.domain.queryData.alwScheduleStatImpactApq ? this.domain.queryData.alwScheduleStatImpactApq === true ? "T" : "F" : this.domain.queryData.alwScheduleStatImpactApq === false ? "F" : null,
            "queryLbu":                 this.domain.queryData.usingChildren,
            "taskApprovalRequired":     this.domain.queryData.taskApprovalRequired ? this.domain.queryData.taskApprovalRequired === true ? "T" : "F" : this.domain.queryData.taskApprovalRequired === false ? "F" : null,
        };
        this.dataService.getMDTaskCode( params )
            .then( data => {
                $log.info( 'getTaskCodeList: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.data.dmTaskCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.mdtaskcode.mdtaskcodelist');
                }
            } );
    }

    findSkillLevel() {
        openSkillLevelFindForm(this);
        angular.element("#skillLevelQuery").modal("show");
    }

    skillLevelFindFormGridClickOK(result) {
        this.domain.queryData.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }
}

export default MDTaskCodeQueryController;
