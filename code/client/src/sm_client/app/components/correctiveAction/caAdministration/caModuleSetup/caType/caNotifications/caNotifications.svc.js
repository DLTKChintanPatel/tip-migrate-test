// LINT_TAG 9D2A1ADE8F508308D24DCA2C69B782EB17E84043325664FE4A66F19300E8C461
'use strict';

class caNotificationsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new caNotificationsService(dataService);
    }
}

caNotificationsService.factory.$inject = [ 'dataService' ];

export default caNotificationsService;