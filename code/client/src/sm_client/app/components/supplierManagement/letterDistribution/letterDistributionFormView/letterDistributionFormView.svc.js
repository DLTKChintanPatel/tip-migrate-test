// LINT_TAG AE2CF4ACF2EE69C979DF140C6B575D0F7943D46B4F20B3CB1D32E464B94358F1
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