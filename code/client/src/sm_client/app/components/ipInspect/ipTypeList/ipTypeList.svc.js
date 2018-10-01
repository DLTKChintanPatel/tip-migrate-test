// LINT_TAG 7478DA1055007024F9EC7C4AFB004B888D8A209C2D27E4E001C22F12EEB60DDC
'use strict';
import $log from 'hlog';

class IpTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpTypeList() {
        return this.dataService.getIPTypeList().then(result => result.data);
    }

    getIpTypeListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'typeCode',
               caption: lang.IP_TYPE
           }, 
           {
               alignment: 'center',
               dataField: 'typeDesc',
               caption: lang.TYPE_DESC
           }, 
           {
               alignment: 'center',
               dataField: 'typeRev',
               caption: lang.TYPE_REVISION
           }
       ];
       return columns;
   }
    
    static factory(dataService) {
        return new IpTypeListService(dataService);
    }
}

IpTypeListService.factory.$inject = ['dataService'];
export default IpTypeListService;


