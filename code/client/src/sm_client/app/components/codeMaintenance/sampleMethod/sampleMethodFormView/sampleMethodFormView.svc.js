// LINT_TAG 4B970E87D95C5F12F66F623F05CADF3A6796159A04C72631FF1360740A6D2CA8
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
