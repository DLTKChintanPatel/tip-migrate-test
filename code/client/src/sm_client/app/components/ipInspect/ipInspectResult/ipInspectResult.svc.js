'use strict';
import $log from 'hlog';

class ipInspectResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ipInspectResultService(dataService);
    }
}

ipInspectResultService.factory.$inject = ['dataService'];
export default ipInspectResultService;
