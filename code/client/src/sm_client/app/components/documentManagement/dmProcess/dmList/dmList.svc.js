// LINT_TAG 60AC1827B0641A49C9DA5B0DE1FF8102EF18461379F2932228A86C1CFD41C362
'use strict';
import $log from 'hlog';

class dmListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService, $compile, $scope) {
        return new dmListService(dataService, $compile, $scope);
    }
}

dmListService.factory.$inject = ['dataService'];
export default dmListService;
