// LINT_TAG E7876A7F25255A58C344C45E7A2AD2156742D5CA131A47CD5520213E1334D1AC
'use strict';

class ncTypeSetupNotificationsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupNotificationsService(dataService);
    }
}

ncTypeSetupNotificationsService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupNotificationsService;