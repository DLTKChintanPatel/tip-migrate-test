'use strict'
import $log from '../../../../hiram-logger.js';

class NCSecurityGroupLoginIdService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }

    saveExistingNonConformance(data, cleanup) {
        return this.dataService.nonconformanceUpdate(data, cleanup).then(result => result.data);
    }
    unlock(data) {
        return this.dataService.nonconformanceUnlock(data).then(result => result.data);
    }

    static dataFactory(dataService, $q) {
        $log.info('datafactory');
        return new NCSecurityGroupLoginIdService(dataService, $q);
    }

}
NCSecurityGroupLoginIdService.dataFactory.$inject = ['dataService', '$q'];

angular.module('NCSecurityGroupLoginIdService', [])
        .factory('NCSecurityGroupLoginIdService', NCSecurityGroupLoginIdService.dataFactory);

export default NCSecurityGroupLoginIdService;