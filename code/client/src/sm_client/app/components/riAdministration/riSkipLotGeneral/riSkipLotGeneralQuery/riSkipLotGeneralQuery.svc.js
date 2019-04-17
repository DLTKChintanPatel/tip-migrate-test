// LINT_TAG 4DD0311439DD727BA90C863483AB561C3268F26BCDBDF3D4A189948BDC33C236
'use strict';

class RiSkipLotGeneralQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiSkipLotTmplList(params) {
        return this.dataService.getRiSkipLotTmplList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiSkipLotGeneralQueryService( dataService );
    }
}

RiSkipLotGeneralQueryService.factory.$inject = [ 'dataService' ];
export default RiSkipLotGeneralQueryService;
