// LINT_TAG E03064D2F2319089ADC10D5AEA87816435618366B71D8E7E9252F9B7D3844FA1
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