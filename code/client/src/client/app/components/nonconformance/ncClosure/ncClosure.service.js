'use strict';
import $log from 'hlog';

class NcClosureService {
    constructor (dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }

    getNonconformanceClosureInfo(ncList) {
        return this.dataService.getNonconformanceClosureInfo(ncList);
    }

    nonconformanceClosureGet(nonconformCloseRequestDto) {
        var deferred = this.$q.defer();

        this.dataService.nonconformanceClosureGet(nonconformCloseRequestDto)
            .then(response => {
                deferred.resolve(response);
            });
        return deferred.promise;
    }

    static factory (dataService, $q) {
        return new NcClosureService(dataService, $q);
    }
}

export default NcClosureService;
