'use strict';
import $log from 'hlog';

class NcClosureService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNonconformanceClosureInfo(ncList) {
        return this.dataService.getNonconformanceClosureInfo(ncList);
    }
}
export default NcClosureService;
