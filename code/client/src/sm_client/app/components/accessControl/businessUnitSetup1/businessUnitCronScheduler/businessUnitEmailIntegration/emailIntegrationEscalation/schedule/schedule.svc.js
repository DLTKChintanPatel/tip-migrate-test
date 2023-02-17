// LINT_TAG FF49ED66961855073597E01DE7CAA1FFE289C9DB0AC31A9967401E1BB6C69D02
'use strict';

class scheduleService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    saveAgentsInfo(params) {
        return this.dataService.saveAgentsInfo(params).then(result => result.data);
    }

    getAgentServers(params) {
        return this.dataService.getAgentServers(params).then(result => result.data);
    }

    static factory (dataService) {
        return new scheduleService(dataService);
    }
}

scheduleService.factory.$inject = [ 'dataService' ];
export default scheduleService;