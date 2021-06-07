// LINT_TAG 5103F7ED3F89CDB5C6E5A14E10031676AF93AAC30A1AAD4CF356926DAD31B007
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
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "fracasIdentifier": this.domain.queryData.fracasIdentifier,
            "description":      this.domain.queryData.description,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit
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
