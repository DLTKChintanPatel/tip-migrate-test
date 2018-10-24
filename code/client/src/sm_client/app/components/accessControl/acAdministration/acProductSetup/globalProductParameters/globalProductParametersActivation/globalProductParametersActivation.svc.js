// LINT_TAG A32AFC4289756B20FB86C1A18F25C661A78AA21A48391A619497D89012F97BF
'use strict';
import $log from 'hlog';

class globalProductParametersActivationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new globalProductParametersActivationService(dataService);
    }
}

globalProductParametersActivationService.factory.$inject = ['dataService'];
export default globalProductParametersActivationService;