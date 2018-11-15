// LINT_TAG 4CBE5C6034EE1EB697DCA46AA626F661ECF0FAE6C4479799985411C6F711DE0E
'use strict';

class RiParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiParametersService( dataService );
    }
}

RiParametersService.factory.$inject = [ 'dataService' ];
export default RiParametersService;