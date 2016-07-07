'use strict';
import $log from 'hlog';

// const HTTP = new WeakMap();
// const REST = new WeakMap();

class NCCreateService {
//    constructor($http, restService, dataService) {
    constructor(dataService) {
        this.dataService = dataService;        
        // HTTP.set(this, $http);
        // REST.set(this, restService);
    }
    getNonConformances(data) {
        return this.dataService.getNonConformances(data).then(result => result.data);        
        // const url = REST.get(this).getUrl() + '/Nonconformances/Get';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveNewNonConformance(data) {
        return this.dataService.nonconformanceCreate(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Create';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveNewNonConformanceFromLinked(data) {  
        $log.info(JSON.stringify(data));
        return this.dataService.nonconformanceCreateFromLinked(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/CreateFromLinked';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveExistingNonConformance(data, cleanup) {
        return this.dataService.nonconformanceUpdate(data, cleanup).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Update';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    unlock(data) {
        return this.dataService.nonconformanceUnlock(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    lock(data) {
        return this.dataService.nonconformanceLock(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Lock';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getNCType(data) {
        return this.dataService.nonconformanceGetNcType(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/getNcType';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getDefectCodes(data) {
        return this.dataService.nonconformanceDefectCodes(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/DefectCodes';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getDefectLocations(data) {
        return this.dataService.nonconformanceDefectLocations(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/DefectLocations';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    process(data) {
        return this.dataService.nonconformanceProcessToNextStatus(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/ProcessToNextStatus';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getStandardDispData(useNcFactoryRelationship, factoryCode) {
        return this.dataService.getStandardDispData(useNcFactoryRelationship, factoryCode).then(result => result.data);                
    }
    getStandardDispMemo(qryParms){
        let parms = {
            rStatus: 'A',
            mtsn: qryParms.standardDispMtsn,
            moduleType: 'NC',      // Standard Disp is in the NC module.
            businessUnit: qryParms.businessUnit   //Each standard disp may be from the lbu or mbu. 
        }
        return this.dataService.getStandardDispMemo(parms).then(result => result.data);        
    }
    static dataFactory (dataService) {
        $log.info('datafactory');
        return new NCCreateService(dataService);
    }
}

NCCreateService.dataFactory.$inject = ['dataService'];
//NCCreateService.dataFactory.$inject = ['$http', 'restService'];

angular.module('NCCreateService', [])
    .factory('NCCreateService', NCCreateService.dataFactory);

export default NCCreateService;
