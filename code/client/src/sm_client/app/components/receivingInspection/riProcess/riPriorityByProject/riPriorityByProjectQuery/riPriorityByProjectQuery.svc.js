// LINT_TAG 2347FA19829A87AF4B5450C460B615E3D20274F1906F2D00A672F962F9A20DA8
'use strict';

class RiPriorityByProjectQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityList(params) {
        return this.dataService.getRiPriorityList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectQueryService( dataService );
    }
}

RiPriorityByProjectQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectQueryService;