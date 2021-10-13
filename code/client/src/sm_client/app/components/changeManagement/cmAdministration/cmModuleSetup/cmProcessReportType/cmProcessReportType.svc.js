// LINT_TAG EA9681694A9FBDF22EF18AFA89A3619CCEE8B44B2873C29B4A1B5B7367A72D31
'use strict';

class CmProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteCmProcessReportRecord(params) {
        return this.dataService.deleteCmProcessReportRecord(params).then(result => result.data);
    }

    updateSaveCmProcessReportRecord(params) {
        return this.dataService.updateSaveCmProcessReportRecord(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CmProcessReportTypeService(dataService);
    }
}

CmProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default CmProcessReportTypeService;