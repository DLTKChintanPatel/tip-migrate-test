// LINT_TAG FCF3B216FEA1E7A0C4C6B820923395CAD96F829150B23188EC5A80FD69DF2CA7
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


