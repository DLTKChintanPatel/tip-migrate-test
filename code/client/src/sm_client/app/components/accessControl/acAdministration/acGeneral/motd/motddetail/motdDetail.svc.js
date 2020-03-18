// LINT_TAG 545AD4F0419670B839555C2EA5F43506FE278F74F52C5E25CAFF1F57B306DB9F
'use strict';

class MotdDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateMotd(params) {
        return this.dataService.saveOrUpdateMotd(params).then(result => result.data);
    }

    getMotdLastRead(params) {
        return this.dataService.getMotdLastRead(params).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getAllGtPwadminList( request ) {
        return this.dataService.getAllGtPwadminList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new MotdDetailService( dataService );
    }
}

MotdDetailService.factory.$inject = [ 'dataService' ];
export default MotdDetailService;
