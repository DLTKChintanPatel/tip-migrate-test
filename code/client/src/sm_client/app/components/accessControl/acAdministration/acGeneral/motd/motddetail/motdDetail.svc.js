// LINT_TAG 1BB3935B97C80C5FF46235CD6F4B1CAC5CFD3D74BFC65264E15930DDFE966E88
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

    static factory ( dataService ) {
        return new MotdDetailService( dataService );
    }
}

MotdDetailService.factory.$inject = [ 'dataService' ];
export default MotdDetailService;
