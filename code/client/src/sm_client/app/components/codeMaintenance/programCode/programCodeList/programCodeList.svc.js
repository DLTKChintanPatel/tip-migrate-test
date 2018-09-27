// LINT_TAG 22DC9987A3F4E6BDC8929AEE8369DD57585C317F9FC63F66758566F2F0A74FFF
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;