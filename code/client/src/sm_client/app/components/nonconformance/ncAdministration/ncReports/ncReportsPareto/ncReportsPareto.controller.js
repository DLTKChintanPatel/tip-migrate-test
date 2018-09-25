// LINT_TAG EB553D9EEDBB90241BDDFC4644E528E334BC741D9024A4A7322E4A784962563F
'use strict';
//import $log from 'hlog';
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
    }

    triggerReport(){
        
    }
    
}

export default ncReportsParetoController;