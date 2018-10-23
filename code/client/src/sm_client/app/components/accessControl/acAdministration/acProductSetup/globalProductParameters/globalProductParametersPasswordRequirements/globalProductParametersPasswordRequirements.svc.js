// LINT_TAG BD02E024916D17AA6CC340CE6DF54EB09695336CB8FD174C160EF66458D90D48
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