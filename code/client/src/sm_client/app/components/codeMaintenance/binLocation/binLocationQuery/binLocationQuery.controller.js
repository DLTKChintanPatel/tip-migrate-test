// LINT_TAG 60E1612EADC5D8FE9162A67864569463AEFD5EA3FAD2AB1781D6C8C5957ADB8C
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
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "binLocationCode":     this.domain.queryData.binLocationCode,
            "binLocationCodeDesc": this.domain.queryData.binLocationCodeDesc,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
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
