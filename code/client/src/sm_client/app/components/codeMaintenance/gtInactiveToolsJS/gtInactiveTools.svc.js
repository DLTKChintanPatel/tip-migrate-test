// LINT_TAG 4CC94397C884FBE89E824330F7B317D0E082C821D2D7A17FF89D53B3B2F11B4F
'use strict';

class gtInactiveToolsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtInactiveToolsService(dataService);
    }
}

gtInactiveToolsService.factory.$inject = [ 'dataService' ];
export default gtInactiveToolsService;