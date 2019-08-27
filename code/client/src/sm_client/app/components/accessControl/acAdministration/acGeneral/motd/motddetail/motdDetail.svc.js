// LINT_TAG 75706047870DB7029066157E932C5E66F2ED5860436BA3B31447D2E87B30F5F4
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
