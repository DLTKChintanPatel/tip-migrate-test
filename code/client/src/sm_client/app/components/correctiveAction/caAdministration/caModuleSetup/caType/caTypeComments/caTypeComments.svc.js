// LINT_TAG A3F336AC0B8DEB3CDDA9AB6F4310F0F1D58BF93322A4513FDAD665CD40653F19
'use strict';

class CaTypeCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaTypeCommentsService(dataService);
    }
}

CaTypeCommentsService.factory.$inject = ['dataService'];
export default CaTypeCommentsService;