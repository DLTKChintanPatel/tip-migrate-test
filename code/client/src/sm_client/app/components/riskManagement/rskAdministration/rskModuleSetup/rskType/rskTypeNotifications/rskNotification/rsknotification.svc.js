// LINT_TAG 9D3DD0A73F5724A82226E5215BEFEB29E9F22E82800385FD38D460BF89C65BC8
'use strict';

class rskNotificationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new rskNotificationService(dataService);
    }
}

rskNotificationService.factory.$inject = [ 'dataService' ];

export default rskNotificationService;