// LINT_TAG C66DACFACE1901536434644396F9042EC29F44FE79BB8F49FE619122385DC8D8
'use strict';
import $log from 'hlog';

class programToNotificationRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToNotificationRelationListService(dataService);
    }
}

programToNotificationRelationListService.factory.$inject = ['dataService'];
export default programToNotificationRelationListService;