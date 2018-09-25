// LINT_TAG 8536F6577AD68565486C4D3469FA07ED817D8048AACFF4DE10887FFFB59CF2D2
'use strict';

class ncReportsParetoService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncReportsParetoService(dataService);
    }
}

ncReportsParetoService.factory.$inject = ['dataService'];
export default ncReportsParetoService;