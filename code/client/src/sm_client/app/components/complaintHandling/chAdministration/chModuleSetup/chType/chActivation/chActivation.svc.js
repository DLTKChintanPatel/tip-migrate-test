// LINT_TAG 9B43591A3DB52493024B6A3FABAEB569B92F8E4CC800120F500A56E249FA341C
'use strict';

class ChActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChActivationService(dataService);
    }
}

ChActivationService.factory.$inject = ['dataService'];
export default ChActivationService;