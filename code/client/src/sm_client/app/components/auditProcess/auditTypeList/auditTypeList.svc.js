// LINT_TAG 5EC262063CF128A1F67BE7640FBDBE24EEB497BF4B5AAF2BB332245CB257F4C
'use strict';
import $log from 'hlog';

class AuditTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAuditTypeListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        }
        return this.dataService.getAuditTypeList(request).then(result => result.data);
    }

    getAuditTypeListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditTypeCode',
                caption: lang.AUDIT_TYPE //'Audit Type'
            }, 
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption: lang.TYPE_REVISION //'Sequence Number'
            }, 
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.TYPE_DESC // 'Date Audit Due'
            }
        ];
        return columns;
    }
    
    static factory(dataService) {
        return new AuditTypeListService(dataService);
    }
}

AuditTypeListService.factory.$inject = ['dataService'];
export default AuditTypeListService;


