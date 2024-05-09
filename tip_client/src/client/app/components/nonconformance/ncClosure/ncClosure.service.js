'use strict';
import $log from '../../../../hiram-logger.js';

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
		//JPC 4/6/16 cache scheme not needed. causes memo text to get lost.  But if coming back from NC Reassign, don't reload 
        if (this.domain.nonconformCloseResponseDto && this.domain.nonconformCloseResponseDto.ncWhoRespIsDirty) {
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
