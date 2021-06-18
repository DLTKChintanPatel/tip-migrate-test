// LINT_TAG EC6CEA9A28CF9F74BD34ED5EF28001F11286B132D8A0420FD0B3137835EBDBFA
'use strict';

class RskTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskTypeRelationsService(dataService);
    }
}

RskTypeRelationsService.factory.$inject = ['dataService'];
export default RskTypeRelationsService;