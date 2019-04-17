// LINT_TAG EC5BE9A1551C100C13C0EBA8A11D3786E71E4B043D26B01AF16DF31EE9940DD3
'use strict';

class RiSkipLotGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveRiSkipLotTmpl(params) {
        return this.dataService.updateSaveRiSkipLotTmpl(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiSkipLotGeneralService( dataService );
    }
}

RiSkipLotGeneralService.factory.$inject = [ 'dataService' ];
export default RiSkipLotGeneralService;
