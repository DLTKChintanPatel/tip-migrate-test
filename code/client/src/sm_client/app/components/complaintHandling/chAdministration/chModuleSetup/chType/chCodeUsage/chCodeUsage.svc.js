// LINT_TAG 740870EEA5F68A5987D6D52BBF41662C7B7BEDF1462DFE40FB9C0388E1055355
'use strict';

class ChCodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChCodeUsageService(dataService);
    }
}

ChCodeUsageService.factory.$inject = ['dataService'];
export default ChCodeUsageService;