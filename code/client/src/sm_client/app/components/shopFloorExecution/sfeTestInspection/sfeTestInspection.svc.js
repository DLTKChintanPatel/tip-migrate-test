'use strict';
import $log from 'hlog';

class testInspectionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    
    static factory(dataService) {
        return new testInspectionService(dataService);
    }
}

testInspectionService.factory.$inject = ['dataService'];
export default testInspectionService;
