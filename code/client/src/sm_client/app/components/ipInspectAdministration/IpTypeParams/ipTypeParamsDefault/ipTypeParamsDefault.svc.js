// LINT_TAG D3950A4A8CA22F682B8BCCC3E69649412FFAAD2AA2651142B202B56A37D42E11
'use strict';

class ipTypeParamsDefaultService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ipTypeParamsDefaultService( dataService );
    }
}

ipTypeParamsDefaultService.factory.$inject = [ 'dataService' ];
export default ipTypeParamsDefaultService;
