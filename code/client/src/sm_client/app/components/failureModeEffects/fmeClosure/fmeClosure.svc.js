// LINT_TAG 52794BECB550D5C0C7F696CE31A2CA648D013B779FDE94FAE560F30C6286044E
'use strict';
import $log from 'hlog';

class FMEClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new FMEClosureService(dataService);
    }
}

FMEClosureService.factory.$inject = [ 'dataService' ];
export default FMEClosureService;
