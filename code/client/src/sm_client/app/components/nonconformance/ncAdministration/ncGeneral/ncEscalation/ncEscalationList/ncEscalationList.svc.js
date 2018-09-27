// LINT_TAG 37EDB161462D3B70438ED17DD56046D76405AB48C50192E5640C45DB0D9FD03
'use strict';
import $log from 'hlog';

class ncEscalationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncEscalationListService(dataService);
    }
}

ncEscalationListService.factory.$inject = ['dataService'];
export default ncEscalationListService;