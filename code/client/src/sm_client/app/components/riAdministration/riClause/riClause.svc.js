// LINT_TAG D912F3A57F4BBF227A57ABB0E257F24BD919B3801F6D54B7AA5556824E404FCD
'use strict';

class RiClauseService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiClauseRecord(params) {
        return new Promise((resolve, reject) => {
            resolve({});
        });
        // return this.dataService.saveOrUpdateRiClause(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiClauseService( dataService );
    }
}

RiClauseService.factory.$inject = [ 'dataService' ];
export default RiClauseService;