// LINT_TAG EEC0F4209A01E88C6BF8DC41427D3573EFA5CED538A44742BA40EF68308F8067
'use strict';
import $log from 'hlog';

class AuditListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // TODO remove this call
    // getAuditListData() {
    //     let userData = this.dataService.getUser().getUserData();
    //     let request = {
    //         "suppliers":    userData.suppliers,
    //         "businessUnit": userData.businessUnit
    //     };
    //     return this.dataService.getAuditList(request).then(result => result.data);
    // }

    getAuditListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'auditType',
                "caption":   lang.AUDIT_TYPE //'Audit Type'
            },
            {
                "alignment": 'center',
                "dataField": 'amsn',
                "caption":   lang.SEQUENCE_NUMBER //'Sequence Number'
            },
            {
                "alignment": 'center',
                "dataField": 'scheduledDate',
                "dataType":  "date",
                "caption":   lang.DATE_OF_NEXT_AUDIT // 'Date Audit Due'
            },
            {
                "alignment": 'center',
                "dataField": 'dateStarted',
                "dataType":  "date",
                "caption":   lang.DATE_STARTED //'Date Started'
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'auditStatus',
                "caption":   lang.AUDIT_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT,

            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   lang.PROJECT_DESC,

            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE,

            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE,

            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang.PASS_OR_FAIL,

            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption":   lang.COMPLETED_BY,
                // cellTemplate: (container, options) => {
                //     if(options.data.inspBy) {
                //         container.append(`${options.data.inspBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownCompletedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'inspByName',
                "caption":   lang.COMPLETED_BY_NAME,

            },
            {
                "alignment": 'center',
                "dataField": 'assignedTo',
                "caption":   lang.ASSIGNED_TO,
                // cellTemplate: (container, options) => {
                //     if(options.data.assignedTo) {
                //         container.append(`${options.data.assignedTo} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "caption":   lang.ASSIGNED_TO_NAME,

            },
            {
                "alignment": 'center',
                "dataField": 'auditTypeRev',
                "caption":   lang.TYPE_REVISION,

            },
            {
                "alignment": 'center',
                "dataField": 'toBeAudited',
                "caption":   lang.TO_BE_AUDITED,
                // cellTemplate: (container, options) => {
                //     if(options.data.toBeAudited) {
                //         container.append(`${options.data.toBeAudited} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownToBeAudited(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'toBeAuditedName',
                "caption":   lang.TO_BE_AUDITED_NAME,

            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM,

            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME,

            },
            {
                "alignment": 'center',
                "dataField": 'auditPerformedBy',
                "caption":   lang.AUDIT_PERFORMED_BY,
                // cellTemplate: (container, options) => {
                //     if(options.data.auditPerformedBy) {
                //         container.append(`${options.data.auditPerformedBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAuditPerformedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'auditperformedByName',
                "caption":   lang.AUDIT_PERFORMED_BY_NAME,

            },
            {
                "alignment":  'center',
                "dataField":  'summary',
                "encodeHtml": false,
                "caption":    lang.SUMMARY,

            },
            {
                "alignment": 'center',
                "dataField": 'scheduleComments',
                "caption":   lang.SCHEDULE_COMMENTS,

            },
            {
                "alignment":          'center',
                "dataField":          'auditApproved',
                "caption":            this.AUDIT_APPROVED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.auditApproved == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang.APPROVED_BY,
                // cellTemplate: (container, options) => {
                //     if(options.data.whoApproved) {
                //         container.append(`${options.data.whoApproved} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldowmApprovedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "caption":   lang.DATE_APPROVED,
                "dataType":  'date'

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,

            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,

            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE,

            },
            {
                "alignment": 'center',
                "dataField": 'pcntPassed',
                "caption":   lang.PCNT_PASSED,

            },
            {
                "alignment": 'center',
                "dataField": 'totalPassed',
                "caption":   lang.TOTAL_PASSED,

            },
            {
                "alignment": 'center',
                "dataField": 'totalFailed',
                "caption":   lang.TOTAL_FAILED,

            },
            {
                "alignment": 'center',
                "dataField": 'pcntMaxWeighted',
                "caption":   lang.PCNT_MAX_WEIGHTED_SCORE,

            },
            {
                "alignment": 'center',
                "dataField": 'totalScore',
                "caption":   lang.TOTAL_SCORE,

            },
            {
                "alignment": 'center',
                "dataField": 'totalPossible',
                "caption":   lang.TOTAL_POSSIBLE_SCORE,

            },
            {
                "alignment": 'center',
                "dataField": 'totalWeighted',
                "caption":   lang.TOTAL_WEIGHTED_SCORE,

            },
            {
                "alignment": 'center',
                "dataField": 'totalPosWeighted',
                "caption":   lang.TOTAL_POS_WEIGHTED_SCORE,

            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
                // cellTemplate: (container, options) => {
                //     if(options.data.whoModified) {
                //         container.append(`${options.data.whoModified} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "date",
                "caption":   lang.DATE_REVISED

            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new AuditListService(dataService);
    }
}

AuditListService.factory.$inject = [ 'dataService' ];
export default AuditListService;

