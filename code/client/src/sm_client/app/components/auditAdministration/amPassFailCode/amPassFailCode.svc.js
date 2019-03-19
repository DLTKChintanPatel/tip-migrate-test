// LINT_TAG DFBF0B8888EAD2D0656254FBC3A3829F727C398C1C8C8B54F9B185E7909D1A4F
'use strict';

class amPassFailCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new amPassFailCodeService(dataService);
    }
}

amPassFailCodeService.factory.$inject = ['dataService'];
export default amPassFailCodeService;