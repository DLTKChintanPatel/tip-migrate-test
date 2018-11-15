// LINT_TAG 786BFC14E7971C4358EF9AA1D0F14CB04C11F1CD47880518FB3D0639FDFEE9B6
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