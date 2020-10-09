// LINT_TAG B187FBE866FDE07FC78985A355C3CECEE494C3588336686D0B36F7B3824A3F2D
'use strict';
import $log from 'hlog';
import QualitativeIndicatorController from '../qualitativeIndicator.controller';

class QualitativeIndicatorQueryController extends QualitativeIndicatorController {
    constructor(qualitativeIndicatorQueryService, dataService, $state, qualitativeIndicatordomain, $stateParams, $q, $scope, $location, $timeout, qualitativeIndicatorservice) {
        super(qualitativeIndicatorQueryService, dataService, $state, qualitativeIndicatordomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.qualitativeIndicatorQueryService = qualitativeIndicatorQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.qualitativeIndicatorService = qualitativeIndicatorservice;
        this.domain = qualitativeIndicatordomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "code":         this.domain.queryData.qicCode,
            "codeDesc":     this.domain.queryData.qicDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getQICCodesList( params )
            .then( data => {
                $log.info( 'getQICCodesList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.srQICCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default QualitativeIndicatorQueryController;
