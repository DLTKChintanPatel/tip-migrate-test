// LINT_TAG DABB9834E95C4123EF0B30E644D106CF7AECE18135D26BE43BF9742A67711757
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
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "designAuthority": this.domain.queryData.designAuthority,
            "description":     this.domain.queryData.description,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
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
