// LINT_TAG D3FD2B9F0F46978EAE375925E84D1DF1B1EDB5D28FD2CD31067C611FD9AAF280
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class AuditProcessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    lockAudit(request) {
        return this.dataService.lockAudit(request).then(result => result.data);
    }

    unlockAudit(request) {
        return this.dataService.unlockAudit(request).then(result => result.data);
    }

    getAMPwadmin() {
        return this.dataService.getAMPwadmin().then(result => result.data);
    }

    deleteAudit(request) {
        return this.dataService.deleteAudit(request).then(result => result.data);
    }

    reactivateAudit(request) {
        return this.dataService.reactivateAudit(request).then(result => result.data);
    }

    getAuditSchedulingTypeSelect(userData) {
        let request = {
            "loginID":      userData.loginId,
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getAuditSchedulingTypeSelect(request).then(result => result.data);
    }

    reverseAudit(request) {
        return this.dataService.reverseAudit(request).then(result => result.data);
    }

    getAmTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'auditTypeCode',
                "caption":   lang.TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AuditProcessService(dataService);
    }
}

AuditProcessService.factory.$inject = [ 'dataService' ];
export default AuditProcessService;
