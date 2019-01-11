// LINT_TAG E2397C2BA725B0E79354C27A499A3F9D6E76A17FDEB272738202BE4B171E9E52
'use strict';

class SampleMethodFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SampleMethodFormViewService( dataService );
    }
}

SampleMethodFormViewService.factory.$inject = [ 'dataService' ];
export default SampleMethodFormViewService;
