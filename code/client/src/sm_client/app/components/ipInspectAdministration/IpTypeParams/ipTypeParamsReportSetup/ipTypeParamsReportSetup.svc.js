// LINT_TAG D3950A4A8CA22F682B8BCCC3E69649412FFAAD2AA2651142B202B56A37D42E11
'use strict';

class ipTypeParamsReportSetupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ipTypeParamsReportSetupService( dataService );
    }
}

ipTypeParamsReportSetupService.factory.$inject = [ 'dataService' ];
export default ipTypeParamsReportSetupService;
