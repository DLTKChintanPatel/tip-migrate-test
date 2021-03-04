'use strict';
import $log from 'hlog';
import DataSegmentExportController from './dataSegmentExport.controller';

class DataSegmentExportStateController extends DataSegmentExportController{
      constructor(dataService, dataSegmentExportDomain, dataSegmentExportService, $state, $q, $scope, $timeout){
        super('datasegmentexport', dataService, dataSegmentExportDomain, dataSegmentExportService, $state, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DataSegmentExportStateController;