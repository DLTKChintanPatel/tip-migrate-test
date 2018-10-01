// LINT_TAG 3F1123741BD770A7D3896F25C0E6145B19BC343FFA34FCEA731B08F8FC0763AA
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;
