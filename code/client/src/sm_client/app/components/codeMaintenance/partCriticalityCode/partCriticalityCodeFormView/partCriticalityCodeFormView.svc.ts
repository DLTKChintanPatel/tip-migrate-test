// LINT_TAG 348CEF8E118589B46FD97994EA9879725F9852748AFDEC3DE0C2A0E71350D466
'use strict';

class PartCriticalityCodeFormViewService {
    dataService: any;
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    saveOrUpdatePartCriticality(params) {
        return this.dataService.saveOrUpdatePartCriticality(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new PartCriticalityCodeFormViewService( dataService );
    }
}

PartCriticalityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeFormViewService;
