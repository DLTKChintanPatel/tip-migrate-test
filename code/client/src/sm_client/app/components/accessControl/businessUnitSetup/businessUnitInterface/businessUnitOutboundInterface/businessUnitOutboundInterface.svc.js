// LINT_TAG 483FF1175A9064AB99582485EAF1E99A14AA9F072E351BEF5BFF61E8C254C8E0
'use strict';

class businessUnitOutboundInterfaceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new businessUnitOutboundInterfaceService(dataService);
    }
}

businessUnitOutboundInterfaceService.factory.$inject = ['dataService'];
export default businessUnitOutboundInterfaceService;