'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class HeaderService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getPartInfo(params){
        if (this.partNumber == "")
            return;
        //sends a part number,
        // recieves if valid, and if valid gets part number description and commodity code
        return {"partNumber": params.partNumber, "partNumberDescription" : "This is a test.", "commodityCode": "some code"}
        return this.dataService.getPartInfo(params).then(result => result.data);
    }  

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new HeaderService(dataService);
    }
}

HeaderService.factory.$inject = ['dataService'];
export default HeaderService;
