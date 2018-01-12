'use strict';
import $log from 'hlog';

class AuditSchedulingListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAuditSchedulingTypeSelect(){
        let userData = this.dataService.getUser().getUserData();
            let request = {
                "loginID": userData.loginId,
                "businessUnit": userData.businessUnit
            }
        return this.dataService.getAuditSchedulingTypeSelect(request).then(result => result.data);
    }

    getAuditScheduleListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditStatus',
                caption: lang.AUDIT_STATUS
            },
            {
                alignment: 'center',
                dataField: 'sequenceNumber',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: lang.AUDIT_TYPE
            },
        ];
        return columns;
    }

    getAmTypeListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'auditTypeCode',
               caption: lang.TYPE_CODE
           }, 
           {
               alignment: 'center',
               dataField: 'typeRev',
               caption: lang.REVISION
           },
           {
               alignment: 'center',
               dataField: 'typeOrder',
               caption: lang.DISPLAY_ORDER
           },
           {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            } ,
       ];
       return columns;
   }


    static factory(dataService) {
        return new AuditSchedulingListService(dataService);
    }
}

AuditSchedulingListService.factory.$inject = ['dataService'];
export default AuditSchedulingListService;
