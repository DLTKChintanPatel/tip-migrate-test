// LINT_TAG E42EEAB3E730614D5DCA294A5CBEF3B3391D729B558D12EB73AA1AEBC120CC84
'use strict';

class ExportClassificationQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getExportClassificationList(params) {
        return this.dataService.getExportClassificationForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ExportClassificationQueryService(dataService);
    }
}

ExportClassificationQueryService.factory.$inject = [ 'dataService' ];
export default ExportClassificationQueryService;
