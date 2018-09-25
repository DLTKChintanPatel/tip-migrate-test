// LINT_TAG 5F804F06EB302697F0ABA8EED95714491C6D9C7A8DF82792332DEE087759ED44
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';

class ncReportsParetoController extends ncReportsController {
    constructor(ncReportsParetoService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncReportsPareto', dataService, ncprocessreporttypedomain, ncReportsParetoService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncReportsParetoService = ncReportsParetoService;
        this.record = [];
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180)
        this.record.dateCreatedFrom = fromDate;

        this.activate();
    }

    activate(){
        this.ncTypes = [];
        this.ncReportsParetoService.getNcTypeList( "", "" )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypes = data.ncTypeList;
                }
            } );
    }

    triggerReport(){
        
    }
    
}

export default ncReportsParetoController;