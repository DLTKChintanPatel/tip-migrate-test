// LINT_TAG DA2772ABBCF3E0B353E0FA9B1F6767F06198A5C23C9EF4A7CD919A76B4FC4184
'use strict';
import $log from 'hlog';
import TmSkillClassificationController from '../tmSkillClassification.controller';

class TmSkillClassificationQueryController extends TmSkillClassificationController {
    constructor(tmSkillClassificationQueryService, dataService, $state, tmskillclassificationdomain, $stateParams, $q, $scope, $location, $timeout, tmskillclassificationservice, messageDialogBoxService) {
        super(tmSkillClassificationQueryService, dataService, $state, tmskillclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSkillClassificationQueryService = tmSkillClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSkillClassificationService = tmskillclassificationservice;
        this.domain = tmskillclassificationdomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "skillClass":     this.domain.queryData.skillClassification,
            "skillClassDesc": this.domain.queryData.skillClassificationDesc,
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.getTmSkillClassificationList( params )
            .then( data => {
                $log.info( 'getTmSkillClassificationList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.skillClassificationList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmSkillClassificationQueryController;
