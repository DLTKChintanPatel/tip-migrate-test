// LINT_TAG F674E579C85694E019D1C997E2C3A14411A5368D3B0A2254E7ECE7BD7C96912F
'use strict';
import $log from 'hlog';
import FracasController from '../fracas.controller';

class FracasQueryController extends FracasController {
    constructor(fracasQueryService, dataService, $state, fracasdomain, $stateParams, $q, $scope, $location, $timeout, fracasservice, messageDialogBoxService) {
        super(fracasQueryService, dataService, $state, fracasdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.fracasQueryService = fracasQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.fracasService = fracasservice;
        this.domain = fracasdomain;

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
            "fracasIdentifier": this.domain.queryData.fracasIdentifier,
            "description":      this.domain.queryData.description,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.dataService.getgFracasIdentifierList( params )
            .then( data => {
                $log.info( 'getFracasList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gFracasIdentifierList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default FracasQueryController;
