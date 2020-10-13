// LINT_TAG B02321C5415CEE58328B8C05E21325BB21872431FF21627691BFFE3EBF868BC3
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class LetterDistributionFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    sendReport(params) {
        return this.dataService.sendPerformanceReport(params).then(result => result.data);
    }

    getSupplierSites(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    saveOrUpdateSrLetterDistribution(params) {
        return this.dataService.saveOrUpdateSrLetterDistribution(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LetterDistributionFormViewService(dataService);
    }
}
LetterDistributionFormViewService.factory.$inject = [ 'dataService' ];
export default LetterDistributionFormViewService;