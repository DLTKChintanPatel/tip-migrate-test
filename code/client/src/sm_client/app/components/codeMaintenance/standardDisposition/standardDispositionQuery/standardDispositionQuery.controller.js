// LINT_TAG 9A5E7672071C0FDFA61AEEFBDF3C3B19FBC20C3DCB99B4E3CF1AB6DEEAD1C5CA
'use strict';
import $log from 'hlog';
import StandardDispositionController from '../standardDisposition.controller';

class StandardDispositionQueryController extends StandardDispositionController {
    constructor(standardDispositionQueryService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope, $location, $timeout, standarddispositionservice) {
        super(standardDispositionQueryService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardDispositionQueryService = standardDispositionQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispositionService = standarddispositionservice;
        this.domain = standarddispositiondomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        if (this.domain.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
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
            "shortDesc":    this.domain.queryData.shortDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getStandardDispositionList( params )
            .then( data => {
                $log.info( 'getStandardDispositionList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.dispositionRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default StandardDispositionQueryController;
