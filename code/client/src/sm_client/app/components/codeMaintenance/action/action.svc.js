// LINT_TAG F2779F3FF3A7A1B1AB00BBFEAB44309BB20EE0066401970EEF3335516A1E7CA9
'use strict';

class ActionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateActionCode(params) {
        return this.dataService.deleteOrReactivateActionCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ActionService( dataService );
    }
}

ActionService.factory.$inject = [ 'dataService' ];
export default ActionService;
