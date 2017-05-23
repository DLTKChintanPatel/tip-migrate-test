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
            "businessUnit": userData.businessUnit
        }
        return this.dataService.getAuditList(request).then(result => result.data);
    }

    getAuditListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: 'Audit Type'
            }, 
            {
                alignment: 'center',
                dataField: 'amSn',
                caption: 'Sequence Number'
            }, 
            {
                alignment: 'center',
                dataField: 'scheduledDate',
                caption: 'Date Audit Due'
            }, 
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: 'Date Started'
            }, 
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed'
            }, 
            {
                alignment: 'center',
                dataField: 'auditStatus',
                caption: 'Audit Status'
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: 'Supplier',
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: 'Supplier Name',
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: 'Site Code',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: 'Project',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: 'Location Code',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'passFail',
                caption: 'Pass or Fail',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'inspBy',
                caption: 'Completed By',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'inspByName',
                caption: 'Completed By Name',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'assignedTo',
                caption: 'Assigned To',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'assignedToName',
                caption: 'Assigned To Name',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditTypeRev',
                caption: 'Type Revision',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'toBeAudited',
                caption: 'To Be Audited',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'toBeAuditedName',
                caption: 'To Be Audited Name',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: 'Customer',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: 'Customer Name',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditPerformedBy',
                caption: 'Audit Performed By',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditperformedByName',
                caption: 'Audit Performed By Name',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'summary',
                caption: 'Summary',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'scheduleComments',
                caption: 'Schedule Comments',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'auditApproved',
                caption: 'Audit Approved',
                visible: false,
                dataType: 'boolean'                
            },
            {
                alignment: 'center',
                dataField: 'whoApproved',
                caption: 'Approved By',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'dateApproved',
                caption: 'Date Approved',
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit',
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


