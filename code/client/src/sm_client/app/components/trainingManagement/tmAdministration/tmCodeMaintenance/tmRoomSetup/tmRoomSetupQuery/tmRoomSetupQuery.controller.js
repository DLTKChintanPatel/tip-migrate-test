// LINT_TAG BAD3B9B19067974F816F014E32DC8F1B07D7EA26DA70817887E2C172B0141B0E
'use strict';
import $log from 'hlog';
import TmRoomSetupController from '../tmRoomSetup.controller';

class TmRoomSetupQueryController extends TmRoomSetupController {
    constructor(tmRoomSetupQueryService, dataService, $state, tmroomsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmroomsetupservice, messageDialogBoxService) {
        super(tmRoomSetupQueryService, dataService, $state, tmroomsetupdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmRoomSetupQueryService = tmRoomSetupQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmRoomSetupService = tmroomsetupservice;
        this.domain = tmroomsetupdomain;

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
            "roomSetup":     this.domain.queryData.roomSetup,
            "roomSetupDesc": this.domain.queryData.roomSetupDesc,
            "rStatus":       this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit
        };
        this.dataService.getTmRoomSetupList( params )
            .then( data => {
                $log.info( 'getTmRoomSetupList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.roomSetupList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmRoomSetupQueryController;
