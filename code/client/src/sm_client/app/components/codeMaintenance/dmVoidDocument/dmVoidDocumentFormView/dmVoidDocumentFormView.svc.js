// LINT_TAG 9C36548068807CCBFCDF1333B3D31B83B88B5BE1DF898BDD5CB50B1EC9FBA39
'use strict';
import $log from 'hlog';

class dmVoidDocumentFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
	validateAssignToDataForNc(request){
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new dmVoidDocumentFormViewService(dataService);
    }
}


dmVoidDocumentFormViewService.factory.$inject = ['dataService'];
export default dmVoidDocumentFormViewService;