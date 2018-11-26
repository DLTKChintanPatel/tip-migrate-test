// LINT_TAG A90C668CF460BE14CFEAEFEBD61322ADE6EEF6F98B736A7B74D31EB5B2FC98A2
'use strict';
import $log from 'hlog';
import ProcedureCodeController from '../procedureCode.controller'

class ProcedureCodeQueryController extends ProcedureCodeController {
    constructor(procedureCodeQueryService, dataService, $state, procedurecodedomain, $stateParams, $q, $scope, $location, $timeout, procedurecodeservice) {
        super(procedureCodeQueryService, dataService, $state, procedurecodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.procedureCodeQueryService = procedureCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.procedureCodeService = procedurecodeservice;
        this.domain = procedurecodedomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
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
            assetCode: this.domain.queryData.assetCode,
            assetDesc: this.domain.queryData.assetDesc,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            appliesToAm: this.convertCheckbox(this.domain.queryData.appliesToAm),
            appliesToIp: this.convertCheckbox(this.domain.queryData.appliesToIp),
            appliesToRi: this.convertCheckbox(this.domain.queryData.appliesToRi),
            appliesToNc: this.convertCheckbox(this.domain.queryData.appliesToNc),
            appliesToCa: this.convertCheckbox(this.domain.queryData.appliesToCa),
            appliesToDm: this.convertCheckbox(this.domain.queryData.appliesToDm)
        };
        this.listProcedureCode( params )
            .then( data => {
                $log.info( 'listProcedureCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistProcedureCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gProcedureCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listProcedureCode( params ) {
        return this.dataService.listProcedureCode(params).then(result => result.data);
    }
}

export default ProcedureCodeQueryController;
