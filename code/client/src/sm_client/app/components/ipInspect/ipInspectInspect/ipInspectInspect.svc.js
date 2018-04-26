'use strict';
import $log from 'hlog';

class ipInspectInspectService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ipInspectInspectService(dataService);
    }
}

ipInspectInspectService.factory.$inject = ['dataService'];
export default ipInspectInspectService;
