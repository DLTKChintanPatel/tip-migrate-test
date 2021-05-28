// LINT_TAG 3F967F7503C204BE4D87A72DAC9055A7AEE1FE8C07671259891DF9E5CF2ADF9C
'use strict';
import $log from 'hlog';
import IndustrialSecurityClassificationController from '../industrialSecurityClassification.controller';

class IndustrialSecurityClassificationQueryController extends IndustrialSecurityClassificationController {
    constructor(industrialSecurityClassificationQueryService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, $location, $timeout, industrialsecurityclassificationservice) {
        super(industrialSecurityClassificationQueryService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.industrialSecurityClassificationQueryService = industrialSecurityClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.industrialSecurityClassificationService = industrialsecurityclassificationservice;
        this.domain = industrialsecurityclassificationdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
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
            "industrialSecClass":     this.domain.queryData.industrialSecClass,
            "industrialSecClassDesc": this.domain.queryData.industrialSecClassDesc,
            "status":                 this.domain.active == true ? "A" : "I",
            "businessUnit":           this.userData.businessUnit,

        };
        this.listIndustrialSecurityClassification( params )
            .then( data => {
                $log.info( 'listIndustrialSecurityClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIndustrialSecurityClassificationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtIndustrialSecClassList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = null;
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }

    listIndustrialSecurityClassification( params ) {
        return this.dataService.listIndustrialSecurityClassification(params).then(result => result.data);
    }
}

export default IndustrialSecurityClassificationQueryController;
