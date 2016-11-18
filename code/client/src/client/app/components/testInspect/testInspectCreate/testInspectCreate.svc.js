'use strict';

import $log from 'hlog';

class testInspectCreateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    //TODO this is just a place holder until dev gets underway
    getTestInspectionCreateing() {
        return this.dataService.getTestInspectCreate().then(result => result.data);
    }

    static factory(dataService) {
        return new testInspectCreateService(dataService);
    }
}

testInspectCreateService.factory.$inject = ['dataService'];
export default testInspectCreateService;