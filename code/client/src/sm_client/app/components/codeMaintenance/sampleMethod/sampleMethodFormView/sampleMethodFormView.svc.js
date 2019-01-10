// LINT_TAG 285D723CBBE0B6CBA5E4F434B85E527157CA9216A06EF131DBEEE6B892E101A7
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
