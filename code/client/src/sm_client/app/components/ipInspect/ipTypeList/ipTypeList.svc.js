// LINT_TAG CD614D2CFFBCAAEFE098A3CC5D4B666B541A2B6BCF46436CED86E348EBF8B6CF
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


