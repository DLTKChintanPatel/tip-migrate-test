// LINT_TAG 549399B5BE4CEFB8D7FBD8E52EF03265BFFC057F95CB3A67EF7413187E5DE728
'use strict';
import $log from 'hlog';
import TaskCodeController from '../taskCode.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class TaskCodeQueryController extends TaskCodeController {
    constructor(taskCodeQueryService, dataService, $state, taskcodedomain, $stateParams, $q, $scope, $location, $timeout, taskcodeservice) {
        super(taskCodeQueryService, dataService, $state, taskcodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.taskCodeQueryService = taskCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.taskCodeService = taskcodeservice;
        this.domain = taskcodedomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "taskCode":     this.domain.queryData.taskCode,
            "taskDesc":     this.domain.queryData.taskDesc,
            "skillLevel":   this.domain.queryData.skillLevel,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getTaskCodeList( params )
            .then( data => {
                $log.info( 'getTaskCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.taskRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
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

export default TaskCodeQueryController;
