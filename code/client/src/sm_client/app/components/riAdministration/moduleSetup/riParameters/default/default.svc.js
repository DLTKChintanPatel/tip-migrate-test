// LINT_TAG 26552A314DEEA802073CFDF617E27ECA567B123FDF0D78ADED6E9F0049BC80EA
'use strict';

class DefaultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new DefaultService(dataService);
    }
}

DefaultService.factory.$inject = ['dataService'];
export default DefaultService;
