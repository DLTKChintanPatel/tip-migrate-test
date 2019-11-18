// LINT_TAG 40BA90292108584CED1E37F4A3F3ED05ED37DEAAF63F14CCE944940861386C13
'use strict';
import $log from 'hlog';

class OfflineIpInspectService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    ipInspectionSave(request) {
        return this.dataService.ipInspectionSave(request).then(result => result.data);
    }

    static factory (dataService) {
        return new OfflineIpInspectService(dataService);
    }
}

OfflineIpInspectService.factory.$inject = [ 'dataService' ];
export default OfflineIpInspectService;