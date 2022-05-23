// LINT_TAG 452DF1E9263828E5E9E35DD382E4034C470D133F6DE580B01BEE69053EE1FD4B
'use strict';

class PartCriticalityCodeService {
    dataService: any;
    constructor ( dataService: any ) {
        this.dataService = dataService;
    }

    saveOrUpdatePartCriticality(params: any) {
        return this.dataService.saveOrUpdatePartCriticality(params).then(result => result.data);
    }

    static factory ( dataService: any ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartCriticalityCodeService( dataService );
    }
}

PartCriticalityCodeService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeService;