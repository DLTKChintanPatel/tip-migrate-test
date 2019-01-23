// LINT_TAG DD5829259B755C7E04CAD1B2DBB17D553F9E0F0ECF192B58B1667953F376B391
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from '../tmClassScheduling.controller';
import { openSkillLevelFindForm } from '../../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class ClassSchedulingQueryController extends TmClassSchedulingController {
    constructor ( classSchedulingQueryService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'classSchedulingQuery', dataService, tmclassschedulingdomain, classSchedulingQueryService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.classSchedulingQueryService = classSchedulingQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmclassschedulingdomain;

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
        let params = {};
        //let params = angular.copy(this.domain.queryData);
        params.RStatus =  this.domain.active == true ? "A" : "I";
        params.businessUnit = this.userData.businessUnit;
        this.listClassSchedule( params )
            .then( data => {
                $log.info( 'listLocationCodes: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessLocationCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.tmClassScheduleDTO;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listClassSchedule( params ) {
        return this.dataService.getClassSchedulingList(params).then(result => result.data);
    }

    //Find Forms

    findSkillLevel(){
        openSkillLevelFindForm(this)
        angular.element("#skillLevelQuery").modal("show");
    }

    skillLevelFindFormGridClickOK(result){
        this.domain.queryData.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }

}

export default ClassSchedulingQueryController;
