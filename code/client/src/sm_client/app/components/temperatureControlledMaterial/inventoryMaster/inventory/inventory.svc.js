// LINT_TAG 1B43BA57ECAD322B29F80DE4E2565FF39CAF9E8C7DC1F8A35865E58E072EFE0A
'use strict';

class inventoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService, $compile, $scope) {
        return new inventoryService(dataService, $compile, $scope);
    }
}

inventoryService.factory.$inject = ['dataService'];
export default inventoryService;
