// LINT_TAG F2BE3C0A85D675A6A3DD41595F2D3AF7D551AF91AC38450B2F069BB5643A1D9C
'use strict';

class SpecificCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getRequiredToolsGridList(params) {
    //     return this.dataService.getIpCriteriaReqToolList(params).then(result => result.data);
    // }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SpecificCriteriaService( dataService );
    }
}

SpecificCriteriaService.factory.$inject = [ 'dataService' ];
export default SpecificCriteriaService;
