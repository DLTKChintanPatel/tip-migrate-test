// LINT_TAG 69A220BB30504864C69343815E596D420789F9626BD17215A7F0F65C7748EB63
'use strict';
import $log from 'hlog';

class globalProductParametersPasswordRequirementsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new globalProductParametersPasswordRequirementsService(dataService);
    }
}

globalProductParametersPasswordRequirementsService.factory.$inject = ['dataService'];
export default globalProductParametersPasswordRequirementsService;