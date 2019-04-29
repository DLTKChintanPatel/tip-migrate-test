// LINT_TAG 7EA5FCD0D8984D87A3A33072F14A06541A08F79CBC8D75115AEA2828E49C4FC4
'use strict';
import $log from 'hlog';

class fracasListService {
    constructor(dataService) {
        $log.info("fracasListService");
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new fracasListService(dataService);
    }
}

fracasListService.factory.$inject = ['dataService'];

export default fracasListService;