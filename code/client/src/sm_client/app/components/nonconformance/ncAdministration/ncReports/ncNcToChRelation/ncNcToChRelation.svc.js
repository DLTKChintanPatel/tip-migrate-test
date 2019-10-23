// LINT_TAG 3449541103E689839462227D5DB0A0A865FBB9ADC6175583E90066D3EC059FF4
'use strict';

class ncNcToChRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncNcToChRelationService(dataService);
    }
}

ncNcToChRelationService.factory.$inject = [ 'dataService' ];
export default ncNcToChRelationService;