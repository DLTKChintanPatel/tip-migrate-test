// LINT_TAG DEE45EBAD8185AFC442F91EED002EA9EAC307701661911A96E34204C63B838F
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
       
    }

    triggerReport(){
        
    }
    
}

export default ncReportsParetoController;