// LINT_TAG FBFD8F1C602BAE4F7578DD9C30D4E9C08E2F08CF2BAD367D176529CABF46D2B8
'use strict';
import $log from 'hlog';

class dmListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "dataType":  'number',
                "caption":   lang.DM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'documentIdentifier',
                "dataType":  'string',
                "caption":   lang.IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "dataType":  'string',
                "caption":   lang.DM_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'parentDocument',
                "dataType":  'string',
                "caption":   lang.PARENT_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'dmStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'whoResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "dataType":  'string',
                "caption":   lang.TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'docAuthor',
                "dataType":  'string',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "dataType":  'string',
                "caption":   lang.OWNER
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "dataType":  'string',
                "caption":   lang.DM_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "dataType":  'string',
                "caption":   lang.DM_TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'deptNumber',
                "dataType":  'string',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'checkedoutBy',
                "dataType":  'string',
                "caption":   lang.CHECKED_OUT_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateCheckedin',
                "dataType":  'date',
                "caption":   lang.DATE_CHECKED_IN
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "dataType":  'string',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "dataType":  'string',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "dataType":  'string',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'documentRevision',
                "dataType":  'string',
                "caption":   lang.DOCUMENT_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'docSuperseded',
                "dataType":  'string',
                "caption":   lang.DOCUMENT_SUPERSEDED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'docReviewDate',
                "dataType":  'date',
                "caption":   lang.DOCUMENT_REVIEW_DATE
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.OWNED_BY_PARENT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'parentDocument',
            //     dataType:  'string',
            //     caption: lang.PARENT_DM_NUMBER
            // },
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
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESCALATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang.RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "dataType":  'number',
                "caption":   lang.PO_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreate',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "dataType":  'string',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "dataType":  'string',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "dataType":  'string',
                "caption":   lang.PROJECT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "dataType":  'string',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            // {
            //     alignment: 'center',
            //     dataField: 'releaseNum',
            //     caption: lang.DOCUMENT_RELEASED
            // },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "dataType":  'string',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "dataType":  'string',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'detailTaskPlanReq',
                "dataType":  'string',
                "caption":   lang.TASK_PLAN_REQUIRED
            }
        ];
        return columns;
    }

    static factory(dataService, $compile, $scope) {
        return new dmListService(dataService, $compile, $scope);
    }
}

dmListService.factory.$inject = [ 'dataService' ];
export default dmListService;
