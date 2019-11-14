// LINT_TAG 3DC1EB93B463D57BF4E3186FD65F49A092EFBDA81C55CDD90F1F1A3D3A6E5897
'use strict';
import $log from 'hlog';

class OfflineIpInspectService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCriteria(request) {
        return this.dataService.getIpInspectCriteria(request).then(result => result.data);
    }

    saveCriteriaRow(request) {
        return this.dataService.saveIpInspectCriteriaRow(request).then(result => result.data);
    }

    saveIpInspectRecord(request) {
        return this.dataService.saveIpInspectRecord(request).then(result => result.data);
    }

    getIpInspectIdentificationData(request) {
        return this.dataService.getIpInspectIdentificationData(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getAmMemoText(request).then(result => result.data);
    }

    static factory (dataService) {
        return new OfflineIpInspectService(dataService);
    }
}

OfflineIpInspectService.factory.$inject = [ 'dataService' ];
export default OfflineIpInspectService;