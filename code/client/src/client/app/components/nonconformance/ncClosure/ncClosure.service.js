'use strict';
import $log from 'hlog';

class NcClosureService {
    constructor (dataService, $q, domain) {
        this.dataService = dataService;
        this.$q = $q;
        this.domain = domain;
    }

    getNonconformanceClosureInfo(nonconformanceListDto) {
        return this.dataService.getNonconformanceClosureInfo(nonconformanceListDto);
    }

    nonconformanceClosureGet(nonconformCloseRequestDto) {
        var deferred = this.$q.defer();

        if (this.domain.nonconformCloseResponseDto) {
            deferred.resolve(this.domain.nonconformCloseResponseDto);
        }
        this.dataService.nonconformanceClosureGet(nonconformCloseRequestDto)
            .then(response => {
                // todo do some error checking...
                deferred.resolve(response.data);
            });
        return deferred.promise;
    }

    static factory (dataService, $q, domain) {
        return new NcClosureService(dataService, $q, domain);
    }
}

export default NcClosureService;
