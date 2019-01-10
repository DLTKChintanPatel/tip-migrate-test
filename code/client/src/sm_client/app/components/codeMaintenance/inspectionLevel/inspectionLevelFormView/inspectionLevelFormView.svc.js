// LINT_TAG C3E7EC44E19A4C850F1204C5C6ABB2CE0D79D3139536481016ABE8C8FDCE36E1
'use strict';

class InspectionLevelFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new InspectionLevelFormViewService( dataService );
    }
}

InspectionLevelFormViewService.factory.$inject = [ 'dataService' ];
export default InspectionLevelFormViewService;
