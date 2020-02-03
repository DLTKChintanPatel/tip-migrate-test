// LINT_TAG 32C495E1A1B98E1E3D4FC87118E54E38FE4A768195E1993A3D827A5142006820
'use strict';
import $log from 'hlog';

class ipCommonCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    queryIpCommonCriteria(params) {
        return this.dataService.queryIpCommonCriteria(params).then(data => data.data);
    }

    saveIpCommonCriteria(params) {
        return this.dataService.saveIpCommonCriteria(params).then(data => data.data);
    }

    deleteIpCommonCriteria(params) {
        return this.dataService.deleteIpCommonCriteria(params).then(data => data.data);
    }

    getRequiredToolsGridList(params) {
        return this.dataService.getIpCriteriaReqToolList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ipCommonCriteriaService(dataService);
    }
}

ipCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default ipCommonCriteriaService;
