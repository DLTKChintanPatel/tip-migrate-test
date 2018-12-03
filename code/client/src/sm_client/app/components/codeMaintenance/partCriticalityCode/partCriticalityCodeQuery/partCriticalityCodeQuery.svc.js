// LINT_TAG 70249A41C161BF9281A4CDBAF89C2DB31AC2C8A6E425940FDC31B1CBD53FF112
'use strict';

class PartCriticalityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPartCriticalityCodeList(params) {
        return this.dataService.listFindingCodes(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PartCriticalityCodeQueryService( dataService );
    }
}

PartCriticalityCodeQueryService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeQueryService;