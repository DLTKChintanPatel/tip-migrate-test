// LINT_TAG FA4DC4C9014ADE18056C528B447A7BB19306659DF7A459294BC8E6FC2FF87036
'use strict';

class IpMasterRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpMasterRelationService( dataService );
    }

    getPartInformationforCurrentBU(params) {
        return this.dataService.getPartNumberList( params ).then(result => result.data);
    }

    deleteOrReactiveIpMasterRecord(params) {
        return this.dataService.deleteOrReactiveIpMasterRecord( params ).then(result => result);
    }
}

IpMasterRelationService.factory.$inject = [ 'dataService' ];
export default IpMasterRelationService;
