// LINT_TAG 7D0B141AC7767EDA99B83AEC0611A2BB83444E3C7C852B20756E01342D2BF7AE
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