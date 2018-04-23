'use strict';
import $log from 'hlog';

class sfeIPInspectListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIPInspectionListing(parms) {
        return this.dataService.getIPInspectList(parms).then(result => result.data);
    }

    getIPInspectListColumns(lang) {
        return [
            {
                alignment: "center",
                dataField: 'serialNum',
                caption: lang.SERIAL_NUMBER
            }
        ];
    }
    
    static factory(dataService) {
        return new sfeIPInspectListService(dataService);
    }
}

sfeIPInspectListService.factory.$inject = ['dataService'];
export default sfeIPInspectListService;
