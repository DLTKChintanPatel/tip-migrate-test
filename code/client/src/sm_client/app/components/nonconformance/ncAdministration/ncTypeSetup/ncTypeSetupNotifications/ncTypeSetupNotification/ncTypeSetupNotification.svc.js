// LINT_TAG D303BFA0B48F5D6E0ECDEFC76C79C2742496144BAF53D862837AB5F8903B23FA
'use strict';
import $log from 'hlog';

class ncTypeSetupCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupCommentsService(dataService);
    }
}

ncTypeSetupCommentsService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupCommentsService;