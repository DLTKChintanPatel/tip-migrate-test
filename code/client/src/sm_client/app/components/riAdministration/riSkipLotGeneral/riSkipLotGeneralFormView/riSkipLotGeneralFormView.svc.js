// LINT_TAG 47D8F63D40B6EE227223E4BEA8B22717F2D55A7F8678057F3C6FC3379A4893DE
'use strict';

class RiSkipLotGeneralFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveRiSkipLotTmpl(params) {
        return this.dataService.updateSaveRiSkipLotTmpl(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiSkipLotGeneralFormViewService( dataService );
    }
}

RiSkipLotGeneralFormViewService.factory.$inject = [ 'dataService' ];
export default RiSkipLotGeneralFormViewService;
