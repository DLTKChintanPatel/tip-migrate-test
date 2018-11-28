// LINT_TAG 1BD6F3E706AA6A3D0F01A4AF71CB9ABC183094B51E6EDBCB3D8709BA1CB557C3
'use strict';
import $log from 'hlog';

class dmEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmEscalationQueryService(dataService);
    }
}

dmEscalationQueryService.factory.$inject = ['dataService'];
export default dmEscalationQueryService;