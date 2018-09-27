// LINT_TAG 89A650D2EFE59815F1CC24B4A5028196C037CE831640262FB7DA4491CCEA4FAC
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