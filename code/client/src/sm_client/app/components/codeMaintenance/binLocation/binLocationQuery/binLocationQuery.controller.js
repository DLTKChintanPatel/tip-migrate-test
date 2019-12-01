// LINT_TAG 3642876F35A93FC868BF136C662F8985AF22FD558855DB9DC0DBBAAC7CCFAFE1
'use strict';
import $log from 'hlog';
import BinLocationController from '../binLocation.controller';

class BinLocationQueryController extends BinLocationController {
    constructor(binLocationQueryService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, $location, $timeout, binlocationservice, messageDialogBoxService) {
        super(binLocationQueryService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.binLocationQueryService = binLocationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.binLocationService = binlocationservice;
        this.domain = binlocationdomain;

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
            "binLocationCode":     this.domain.queryData.binLocationCode,
            "binLocationCodeDesc": this.domain.queryData.binLocationCodeDesc,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit
        };
        this.dataService.getBinLocationList( params )
            .then( data => {
                $log.info( 'binLocationList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.binRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default BinLocationQueryController;
