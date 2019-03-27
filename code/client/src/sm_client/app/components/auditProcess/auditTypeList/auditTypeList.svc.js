// LINT_TAG 24D3D52489F640F14B1CF442537A4333E62696974B18E23921BDF0FFC8C41740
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
                caption: lang.TYPE_DESC, // 'Date Audit Due'
                dataType : 'date'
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


