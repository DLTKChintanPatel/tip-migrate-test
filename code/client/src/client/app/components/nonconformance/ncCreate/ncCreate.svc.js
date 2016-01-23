'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const REST = new WeakMap();

class NCCreateService {
    constructor($http, restService) {
        HTTP.set(this, $http);
        REST.set(this, restService);
    }
    getNonConformances(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/Get';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveNewNonConformance(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/Create';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveNewNonConformanceFromLinked(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/createNonconformanceFromLinked';
        $log.info(JSON.stringify(data));
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveExistingNonConformance(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/Update';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    unlock(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    lock(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/Lock';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getNCType(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/getNcType';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getDefectCodes(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/DefectCodes';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getDefectLocations(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/DefectLocations';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    process(data) {
        const url = REST.get(this).getUrl() + '/Nonconformances/ProcessToNextStatus';
        return HTTP.get(this).put(url, data).then(result => result.data);
    }
    static dataFactory ($http, restService) {
        $log.info('datafactory');
        return new NCCreateService($http, restService);
    }
}

NCCreateService.dataFactory.$inject = ['$http', 'restService'];

angular.module('NCCreateService', [])
    .factory('NCCreateService', NCCreateService.dataFactory);

export default NCCreateService;
