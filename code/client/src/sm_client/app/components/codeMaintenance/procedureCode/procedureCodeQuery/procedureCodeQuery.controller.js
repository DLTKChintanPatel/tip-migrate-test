// LINT_TAG 5F83E2A059683E0D5112717981303B38D1C207610664A78C64FECE633D211817
'use strict';
import $log from 'hlog';
import ProcedureCodeController from '../procedureCode.controller';
import { openProcedureFindForm } from "../../../common/procedureCodeFindForm/procedureCodeFindForm.controller";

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
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "commRefNum":           this.domain.queryData.commRefNum,
            "commDesc":             this.domain.queryData.commDesc,
            "status":               this.domain.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "appliesToCalibration": this.domain.queryData.appliesToCalibration ? this.domain.queryData.appliesToCalibration == true ? "T" : "F" : this.domain.queryData.appliesToCalibration == false ? "F" : null,
            "appliesToPm":          this.domain.queryData.appliesToPm ? this.domain.queryData.appliesToPm == true ? "T" : "F" : this.domain.queryData.appliesToPm == false ? "F" : null,
        };
        this.listProcedureCode( params )
            .then( data => {
                $log.info( 'listProcedureCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistProcedureCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCommCodeList;
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
    openProcedureFindForm() {
        angular.element('#procedureFindQuery').modal('show');
        openProcedureFindForm(this);
    }

    listProcedureCode( params ) {
        return this.dataService.listProcedureCode(params).then(result => result.data);
    }
}

export default ProcedureCodeQueryController;
