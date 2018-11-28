// LINT_TAG B540158585B794A57D491538B6DFD0317EFB46F8E781AE3207016875E0CFABB8
'use strict';

class RiPriorityByPoLineNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiPriorityByPoLineNumberRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiPriorityByPoLineNumber(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPoLineNumberService( dataService );
    }
}

RiPriorityByPoLineNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberService;