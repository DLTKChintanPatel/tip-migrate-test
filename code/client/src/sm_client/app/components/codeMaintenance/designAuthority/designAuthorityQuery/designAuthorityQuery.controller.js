// LINT_TAG 4E8682C8FCE821F8460B4AD5F14A186CEAC037AC21BD7759E81B0871D66EDBEF
'use strict';
import $log from 'hlog';
import DesignAuthorityController from '../designAuthority.controller';

class DesignAuthorityQueryController extends DesignAuthorityController {
    constructor(designAuthorityQueryService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, $location, $timeout, designauthorityservice, messageDialogBoxService) {
        super(designAuthorityQueryService, dataService, $state, designauthoritydomain, $stateParams, $q, $scope, messageDialogBoxService);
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

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "designAuthority": this.domain.queryData.designAuthority,
            "description":     this.domain.queryData.description,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit
        };
        this.dataService.getDesignAuthorityList( params )
            .then( data => {
                $log.info( 'getDesignAuthorityList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.designAuthorityList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default DesignAuthorityQueryController;
