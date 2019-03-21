// LINT_TAG 91E62B1C78F803A599D79C06340452705C8476424DF0BD663E26267AA519C3E9
'use strict';

class dmHeaderPageBodyService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new dmHeaderPageBodyService(dataService);
    }
}

dmHeaderPageBodyService.factory.$inject = ['dataService'];
export default dmHeaderPageBodyService;
