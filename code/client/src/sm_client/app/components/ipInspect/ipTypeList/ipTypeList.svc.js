// LINT_TAG 24EB9D4D7527AE6DD8BD2DC1E1933C85985307AF6951B7A5E41BE53562D0A1B0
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


