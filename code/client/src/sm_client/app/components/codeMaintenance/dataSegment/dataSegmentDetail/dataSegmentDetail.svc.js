// LINT_TAG 8A2F6713C69AAF410AB25BBC11955A0BECCCB5A139FE097C222A7FEC92B11B9F
'use strict';

class dataSegmentDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dataSegmentDetailService( dataService );
    }
}

dataSegmentDetailService.factory.$inject = [ 'dataService' ];
export default dataSegmentDetailService;
