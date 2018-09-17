// LINT_TAG 59F1CE223ACDF152B090C17829FA2D7A87BF8376DF9A7AF97DEE15881C8F8C95
'use strict';
import $log from 'hlog';
import DesignAuthorityController from '../designAuthority.controller'

class DesignAuthorityQueryController extends DesignAuthorityController {
    constructor(designAuthorityQueryService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, $location, $timeout, designauthorityservice) {
        super(designAuthorityQueryService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.designAuthorityQueryService = designAuthorityQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.designAuthorityService = designauthorityservice;
        this.domain = designauthoritydomain;     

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
            designAuthority: this.domain.queryData.designAuthority,
            description: this.domain.queryData.description,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getDesignAuthorityList( params )
            .then( data => {
                $log.info( 'getDesignAuthorityList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.designAuthorityList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default DesignAuthorityQueryController;
