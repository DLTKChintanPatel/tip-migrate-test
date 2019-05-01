// LINT_TAG D7FC690B3DD47415FF4567E9067FCE6230A45ED35CDD2E26E1DCCBB8FCD4735F
'use strict';
import $log from 'hlog';

class fracasDetailService {
    constructor(dataService) {
        $log.info("fracasDetailService");
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new fracasDetailService(dataService);
    }
}

fracasDetailService.factory.$inject = ['dataService'];

export default fracasDetailService;