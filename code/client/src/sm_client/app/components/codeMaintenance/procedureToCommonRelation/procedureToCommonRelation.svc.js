'use strict';
import $log from 'hlog';

class procedureToCommonRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    queryProcedureToCommonRelation(params) {
        return this.dataService.queryProcedureToCommonRelation(params).then(data => data.data);
    }

    saveProcedureToCommonRelation(params) {
        return this.dataService.saveProcedureToCommonRelation(params).then(data => data.data);
    }

    deleteProcedureToCommonRelation(params) {
        return this.dataService.deleteProcedureToCommonRelation(params).then(data => data.data);
    }

    static factory(dataService) {
        return new procedureToCommonRelationService(dataService);
    }
}

procedureToCommonRelationService.factory.$inject = ['dataService'];
export default procedureToCommonRelationService;
