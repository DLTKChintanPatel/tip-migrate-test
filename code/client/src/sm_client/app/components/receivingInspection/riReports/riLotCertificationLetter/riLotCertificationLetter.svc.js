// LINT_TAG 41A4A42F1A8A9F0C589FB3EBEAC438B9296544F91C6C558D08B17BD623B32CC6
'use strict';

class RiLotCertificationLetterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRiRecord(params) {
        return this.dataService.getRiRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiLotCertificationLetterService(dataService);
    }
}

RiLotCertificationLetterService.factory.$inject = [ 'dataService' ];
export default RiLotCertificationLetterService;