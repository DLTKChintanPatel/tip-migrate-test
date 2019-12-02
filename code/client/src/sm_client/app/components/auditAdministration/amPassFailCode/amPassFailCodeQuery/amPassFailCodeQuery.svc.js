// LINT_TAG A934BAC782841D3D8CE5C198CEA1B1DEF257D975E4E8751A623EE788E66D7B30
'use strict';
import $log from 'hlog';

class AmPassFailCodeQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmPassFailCodes(params) {
        return this.dataService.getAmPassFailCodes(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmPassFailCodeQueryService(dataService);
    }
}

AmPassFailCodeQueryService.factory.$inject = [ 'dataService' ];

export default AmPassFailCodeQueryService;
