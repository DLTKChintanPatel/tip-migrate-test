// LINT_TAG F8FFCEA5AD5A2BA0D7F57B96204541CD9FA07305677A9D9AB3247D414DF6F327
'use strict';

class CharManagementFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new CharManagementFormViewService(dataService);
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;