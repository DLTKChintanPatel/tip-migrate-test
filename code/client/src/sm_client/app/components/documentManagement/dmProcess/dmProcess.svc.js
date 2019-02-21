'use strict';

class dmProcessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new dmProcessService(dataService);
    }
}

dmProcessService.factory.$inject = ['dataService'];
export default dmProcessService;