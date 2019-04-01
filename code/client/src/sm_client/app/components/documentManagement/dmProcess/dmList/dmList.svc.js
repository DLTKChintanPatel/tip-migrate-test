// LINT_TAG 6E078A5EA248F61C49329B48D78FD72B5AE915B461B29D359E0FE4D3BCF39E0E
'use strict';
import $log from 'hlog';

class dmListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'dmsn',
                caption: lang.DM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'documentIdentifier',
                caption: lang.IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.DM_REVISION
            },
            {
                alignment: 'center',
                dataField: 'parentDocument',
                caption: lang.PARENT_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'dmStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang.ASSIGNED_TO
            },
            {
                alignment: 'center',
                dataField: 'docTitle',
                caption: lang.TITLE
            },
            {
                alignment: 'center',
                dataField: 'docAuthor',
                caption: lang.AUTHOR
            },
            {
                alignment: 'center',
                dataField: 'owner',
                caption: lang.OWNER
            },
            {
                alignment: 'center',
                dataField: 'dmCategory',
                caption: lang.DM_CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.DM_TYPE_CODE
            },
            {
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'checkedoutBy',
                caption: lang.CHECKED_OUT_BY
            },
            {
                alignment: 'center',
                dataField: 'dateCheckedin',
                dataType : 'date',
                caption: lang.DATE_CHECKED_IN
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'dmReferenceDoc',
                caption: lang.REFERENCE_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'documentRevision',
                caption: lang.DOCUMENT_REVISION
            },
            {
                alignment: 'center',
                dataField: 'docSuperseded',
                caption: lang.DOCUMENT_SUPERSEDED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'docReviewDate',
                caption: lang.DOCUMENT_REVIEW_DATE
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.OWNED_BY_PARENT
            // },
            {
                alignment: 'center',
                dataField: 'parentDocument',
                caption: lang.PARENT_DM_NUMBER
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.PARENT_DM_REVISION
            // },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.MODULE_CODE
            // },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.SEQUENCE_NUMBER
            // },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                dataType : 'date',
                caption: lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_ESCALATION_ID
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poLine',
                caption: lang.PO_LINE
            },
            {
                alignment: 'center',
                dataField: 'dateCreate',
                dataType : 'date',
                caption: lang.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY_RATING
            },
            {
                alignment: 'center',
                dataField: 'dateReleased',
                dataType : 'date',
                caption: lang.DATE_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.DOCUMENT_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'productGroup',
                caption: lang.PRODUCT_GROUP
            },
            {
                alignment: 'center',
                dataField: 'productSubgroup',
                caption: lang.PRODUCT_SUB_GROUP
            },
            {
                alignment: 'center',
                dataField: 'fracasIdentifier',
                caption: lang.FRACAS_IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'detailTaskPlanReq',
                caption: lang.TASK_PLAN_REQUIRED
            }
        ];
        return columns;
    }

    static factory(dataService, $compile, $scope) {
        return new dmListService(dataService, $compile, $scope);
    }
}

dmListService.factory.$inject = ['dataService'];
export default dmListService;
