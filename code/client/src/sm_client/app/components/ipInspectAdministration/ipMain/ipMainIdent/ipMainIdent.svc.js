// LINT_TAG E818049894F85F9C46FBF47921C83B84FD67E59C246F8DA91A4A0C702AD65184
'use strict';

class ipMainIdentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveIpIdent(params, isCreate) {
        if (isCreate) {
            return this.dataService.createIpRecord(params).then(data => data.data);
        } else {
            return this.dataService.updateIpRecord(params).then(data => data.data);
        }
    }

    findWorkOrderOperationStepsList(params) {
        return this.dataService.findWorkOrderOperationStepsList(params).then( result => result.data );
    }

    static factory(dataService) {
        return new ipMainIdentService(dataService);
    }
}

ipMainIdentService.factory.$inject = [ 'dataService' ];

export default ipMainIdentService;
