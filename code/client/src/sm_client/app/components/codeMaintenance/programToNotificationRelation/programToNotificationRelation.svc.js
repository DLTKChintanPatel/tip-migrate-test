'use strict';
import $log from 'hlog';

class programToNotificationRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    queryProgramToNotificationRelation(params) {
        return this.dataService.queryProgramToNotificationRelation(params).then(data => data.data);
    }

    saveProgramToNotificationRelation(params) {
        return this.dataService.saveProgramToNotificationRelation(params).then(data => data.data);
    }

    deleteProgramToNotificationRelation(params) {
        return this.dataService.deleteProgramToNotificationRelation(params).then(data => data.data);
    }

    static factory(dataService) {
        return new programToNotificationRelationService(dataService);
    }
}

programToNotificationRelationService.factory.$inject = ['dataService'];
export default programToNotificationRelationService;
