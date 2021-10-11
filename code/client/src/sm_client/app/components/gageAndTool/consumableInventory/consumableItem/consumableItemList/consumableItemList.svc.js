// LINT_TAG 4BAEC242F1C9F98AED38A0FFDBF53BDCDF8E5E182BB4911F5791464002A2A05A
'use strict';

class ConsumableItemListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ConsumableItemListService(dataService);
    }
}

ConsumableItemListService.factory.$inject = [ 'dataService' ];

export default ConsumableItemListService;
