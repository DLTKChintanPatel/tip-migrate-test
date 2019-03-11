// LINT_TAG 8DC7134B17E57A5D07764EC2972349C0DC0152F6DC7933417ABD50837E6B8043
'use strict';

class snParamsCodeUsageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsCodeUsageService( dataService );
    }
}

snParamsCodeUsageService.factory.$inject = [ 'dataService' ];
export default snParamsCodeUsageService;
