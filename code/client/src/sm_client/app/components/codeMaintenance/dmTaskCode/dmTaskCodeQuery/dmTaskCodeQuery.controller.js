// LINT_TAG 7E6CEC4C0CD22A6D362D522027434E9CBD50F92FF566F9DC0C7185684BD74C9D
'use strict';
import $log from 'hlog';
import DMTaskCodeController from './../dmTaskCode.controller'
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class DMTaskCodeQueryController extends DMTaskCodeController {
    constructor(dmTaskCodeQueryService, dataService, $state, dmtaskcodedomain, $stateParams, $q, $scope, $location, $timeout, dmtaskcodeservice) {
        super(dmTaskCodeQueryService, dataService, $state, dmtaskcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.fromState = $stateParams.fromState;
        this.dmTaskCodeQueryService = dmTaskCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmTaskCodeService = dmtaskcodeservice;
        this.domain = dmtaskcodedomain;     

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            dmTaskCode: this.domain.queryData.dmTaskCode,
            taskDesc: this.domain.queryData.taskDesc,
            appliesToDM: this.domain.queryData.appliesToDM,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            taskPlanCompletion: this.domain.queryData.appliesToDM
        };
        this.dataService.getDMTaskCode( params )
            .then( data => {
                $log.info( 'getTaskCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.dmTaskCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.dmtaskcode.dmtaskcodelist');
                }
            } );
    }

    findSkillLevel(){
        openSkillLevelFindForm(this)
        angular.element("#skillLevelQuery").modal("show");
    }

    skillLevelFindFormGridClickOK(result){
        this.domain.queryData.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }
  
}

export default DMTaskCodeQueryController;
