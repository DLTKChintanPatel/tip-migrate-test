// LINT_TAG B7F1F35B1D031892159EF50060CC7C153E66281937858DAD9C29938A4FA3A1C2
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class ProcessMonthlyResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessMonthlyResultsService(dataService);
    }

    getSupplierDescription(supplierId) {
        // Needed a service to return a supplier Description
        let userData = this.dataService.getUser().getUserData();
        let parms = {
            "supplier":     supplierId,
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getSupplierName(parms).then(result => result.data);
    }

    getProcessMonthlyResultsData(request) {
        $log.info('request: ', request);
        return this.dataService.getProcessMonthlyResultsData(request).then(result => result.data);
    }
}

ProcessMonthlyResultsService.factory.$inject = [ 'dataService' ];
export default ProcessMonthlyResultsService;