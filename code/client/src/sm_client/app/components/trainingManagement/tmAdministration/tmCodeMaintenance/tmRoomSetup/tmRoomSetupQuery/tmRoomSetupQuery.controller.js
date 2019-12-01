// LINT_TAG 21C85E403E395ED81118AD82DC2F8064D7859A726B1AFD7DD6091B5A5061E957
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
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmRoomSetupQueryController;
