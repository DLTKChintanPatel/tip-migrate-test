// LINT_TAG 7A9C0FF2DAD2348F49D52C355481554CEB33AC3E7B4F905C0E57B05FFFADEA37
'use strict';
import $log from 'hlog';
import BinLocationController from '../binLocation.controller'

class BinLocationQueryController extends BinLocationController {
    constructor(binLocationQueryService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, $location, $timeout, binlocationservice) {
        super(binLocationQueryService, dataService, $state, binlocationdomain, $stateParams, $q, $scope)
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

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            binLocationCode: this.domain.queryData.binLocationCode,
            binLocationCodeDesc: this.domain.queryData.binLocationCodeDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getBinLocationList( params )
            .then( data => {
                $log.info( 'binLocationList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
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
