// LINT_TAG 7A87713A33E6FF32368DC77701D89CD21A5E191F312316D5323A0EC1F858C37E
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
