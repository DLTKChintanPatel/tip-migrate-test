'use strict';
import $log from 'hlog';

class ipInspectIdentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ipInspectIdentService(dataService);
    }
}

ipInspectIdentService.factory.$inject = ['dataService'];
export default ipInspectIdentService;
