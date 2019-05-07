// LINT_TAG 17CC3BDE10828DDEF857D14E48B014A4C1F4A46C4885F92BF871439F956A8DDF
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class OperationCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    addOperationCodeToPlan(params) {
        return this.dataService.addOperationCodeToPlan(params).then(result => result.data);
    }

    static factory(dataService) {
        return new OperationCodeService(dataService);
    }
}

OperationCodeService.factory.$inject = [ 'dataService' ];
export default OperationCodeService;