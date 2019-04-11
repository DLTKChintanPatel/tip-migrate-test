// LINT_TAG 718A48FB11FC1BF1D8E587508CC0A597D02D5BC2611789267BFCC0A5DA4361AE
'use strict';

class SampleMethodToSampleSizeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        return new SampleMethodToSampleSizeService( dataService );
    }
}

SampleMethodToSampleSizeService.factory.$inject = [ 'dataService' ];
export default SampleMethodToSampleSizeService;
