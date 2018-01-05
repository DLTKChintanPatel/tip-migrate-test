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


    static factory(dataService) {
        return new AuditSchedulingListService(dataService);
    }
}

AuditSchedulingListService.factory.$inject = ['dataService'];
export default AuditSchedulingListService;
