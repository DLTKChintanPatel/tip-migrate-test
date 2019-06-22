'use strict';

class IpCommodityToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpCommodityToCommonRelationService( dataService );
    }
}

IpCommodityToCommonRelationService.factory.$inject = [ 'dataService' ];
export default IpCommodityToCommonRelationService;
