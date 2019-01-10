// LINT_TAG 7D68B2621C3D82AC84F69B03A04899E56BD2EB8CCE3F206B20D8F8DA1643768F
'use strict';

class RISkipLotService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RISkipLotService(dataService);
    }

}

RISkipLotService.factory.$inject = ['dataService'];
export default RISkipLotService;
