// LINT_TAG ACB3B2FF6F1B37310FADDE577CE5ECF16C40CF0350775689F6AA70982DB264C6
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