// LINT_TAG 45AC71109CA9BD129E2A6A6129D8123A4CC385D10F7206469DEFA1108ABF8F1A
'use strict';

class RiClauseFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return new Promise((resolve, reject) => {
            resolve(
                {
                    riClauseRecord : params.riClauseRecord
                }
            );
        });
    }

    getMemoText(params) {
        return new Promise((resolve, reject) => {
            resolve(
                {
                    memoHtml: "Memo Html"
                }
                
            );
        });
        //return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiClauseFormViewService( dataService );
    }
}

RiClauseFormViewService.factory.$inject = [ 'dataService' ];
export default RiClauseFormViewService;
