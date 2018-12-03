// LINT_TAG F346C9E0E8052031A3A2891DB3CFFB8EE8137D7B43774AF4C9B74F2167B980BD
'use strict';

class PartCriticalityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    saveOrUpdateRecordPartCriticalityCode(params) {
        return this.dataService.saveOrUpdateFindingCode(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PartCriticalityCodeFormViewService( dataService );
    }
}

PartCriticalityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeFormViewService;
