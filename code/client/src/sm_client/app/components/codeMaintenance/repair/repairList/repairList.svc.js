// LINT_TAG 995A0356930944A9E51CAAA5D69DDD6DB7A9A98BDD3BE0D8B73915D56092BDFC
'use strict';

class repairListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairListService( dataService );
    }
}

repairListService.factory.$inject = [ 'dataService' ];
export default repairListService;
