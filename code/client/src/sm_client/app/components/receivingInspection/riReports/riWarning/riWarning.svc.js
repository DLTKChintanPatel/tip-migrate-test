// LINT_TAG BBA6850F1887AD89D2156B2656DA3745CA92854AEB90773B824C71B59B8244B4
'use strict';

class RiWarningService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RiWarningService(dataService);
    }
}

RiWarningService.factory.$inject = [ 'dataService' ];
export default RiWarningService;