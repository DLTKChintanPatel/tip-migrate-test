'use strict';
import $log from 'hlog';

class AuditListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAuditListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier": userData.restrictSupplier,
            "suppliers": userData.suppliers,
            "businessUnit": userData.businessUnit
        }
        return this.dataService.getAuditList(request).then(result => result.data);
    }

    getAuditListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: lang.AUDIT_TYPE //'Audit Type'
            }, 
            {
                alignment: 'center',
                dataField: 'amSn',
                caption: lang.SEQUENCE_NUMBER //'Sequence Number'
            }, 
            {
                alignment: 'center',
                dataField: 'scheduledDate',
                caption: lang.DATE_AUDIT_DUE // 'Date Audit Due'
            }, 
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: lang.DATE_STARTED //'Date Started'
            }, 
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED
            }, 
            {
                alignment: 'center',
                dataField: 'auditStatus',
                caption: lang.AUDIT_STATUS
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER,
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME,
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'passFail',
                caption: lang.PASS_OR_FAIL,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'inspBy',
                caption: lang.COMPLETED_BY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'inspByName',
                caption: lang.COMPLETED_BY_NAME,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'assignedTo',
                caption: lang.ASSIGNED_TO,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'assignedToName',
                caption: lang.ASSIGNED_TO_NAME,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditTypeRev',
                caption: lang.TYPE_REVISION,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'toBeAudited',
                caption: lang.TO_BE_AUDITED,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'toBeAuditedName',
                caption: lang.TO_BE_AUDITED_NAME,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER_NAME,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditPerformedBy',
                caption: lang.AUDIT_PERFORMED_BY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditperformedByName',
                caption: lang.AUDIT_PERFORMED_BY_NAME,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'summary',
                caption: lang.SUMMARY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'scheduleComments',
                caption: lang.SCHEDULE_COMMENTS,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditApproved',
                caption: this.AUDIT_APPROVED,
                visible: false,
                dataType: 'boolean'                
            },
            {
                alignment: 'center',
                dataField: 'whoApproved',
                caption: lang.APPROVED_BY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'dateApproved',
                caption: lang.DATE_APPROVED,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                visible: false,
            },
        ];
        return columns;
    }
    
    static factory(dataService) {
        return new AuditListService(dataService);
    }
}

AuditListService.factory.$inject = ['dataService'];
export default AuditListService;


