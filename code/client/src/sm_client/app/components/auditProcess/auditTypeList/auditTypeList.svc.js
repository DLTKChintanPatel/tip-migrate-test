// LINT_TAG 78E3D2A67522F95AAF8AD01462A413B8D5DDCC0F811BAC4F69F51758BFE98B2C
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


