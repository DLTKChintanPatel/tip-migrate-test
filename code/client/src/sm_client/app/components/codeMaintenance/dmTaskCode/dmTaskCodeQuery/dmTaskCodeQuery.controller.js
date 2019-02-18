// LINT_TAG 7E6CEC4C0CD22A6D362D522027434E9CBD50F92FF566F9DC0C7185684BD74C9D
'use strict';
import $log from 'hlog';
import DMTaskCodeController from './../dmTaskCode.controller'
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class DMTaskCodeQueryController extends DMTaskCodeController {
    constructor(dmTaskCodeQueryService, dataService, $state, dmTaskCodeDomain, $stateParams, $q, $scope, $timeout, $location, dmTaskCodeService, messageDialogBoxService) {
        super('dmTaskCodeQuery', dataService, dmTaskCodeDomain, dmTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.fromState = $stateParams.fromState;
        this.dmTaskCodeQueryService = dmTaskCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmTaskCodeService = dmTaskCodeService;
        this.domain = dmTaskCodeDomain;     

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true
        }
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            taskCode: this.domain.queryData.taskCode,
            taskDesc: this.domain.queryData.taskDesc,
            appliesToDM: this.domain.queryData.appliesToDM,
            rstatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            taskPlanCompletion: this.domain.queryData.exportType
        };
        this.dataService.getDMTaskCode( params )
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
