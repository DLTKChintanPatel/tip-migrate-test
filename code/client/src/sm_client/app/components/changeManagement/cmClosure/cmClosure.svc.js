// LINT_TAG 44537E413F9767D8F2D49B64550CD6AA31C0E6DBD9052425751464D8E91110CF
'use strict';
import $log from 'hlog';

class CMClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new CMClosureService(dataService);
    }
}

CMClosureService.factory.$inject = [ 'dataService' ];
export default CMClosureService;
