// LINT_TAG 4B9D5B5A9BC1C50FFFEFEEBD1220406AE77B7E6CD8C8CF3B704E84820955BBC7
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
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "code":         this.domain.queryData.qicCode,
            "codeDesc":     this.domain.queryData.qicDesc,
            "RStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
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
