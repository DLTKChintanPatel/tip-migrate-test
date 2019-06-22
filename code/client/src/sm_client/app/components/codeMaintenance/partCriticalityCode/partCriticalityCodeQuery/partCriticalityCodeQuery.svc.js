// LINT_TAG 91B5B1D5F3C6B86FD23B1AA346F70B7FA40B7D17AD925791090D3D9DE2BA4BB8
'use strict';

class PartCriticalityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    listPartCriticalities(params) {
        return this.dataService.listPartCriticalities(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PartCriticalityCodeQueryService( dataService );
    }
}

PartCriticalityCodeQueryService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeQueryService;