// LINT_TAG 9D2A1ADE8F508308D24DCA2C69B782EB17E84043325664FE4A66F19300E8C461
'use strict';

class rskNotificationsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new rskNotificationsService(dataService);
    }
}

rskNotificationsService.factory.$inject = [ 'dataService' ];

export default rskNotificationsService;