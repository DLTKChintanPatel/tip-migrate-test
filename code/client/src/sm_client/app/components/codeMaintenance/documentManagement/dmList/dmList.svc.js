// LINT_TAG 4E8C401DF69067F97E6F5AA32B4293C60DA114E3943934E1FBD0F7FD54D0CEA8
'use strict';
import $log from 'hlog';

class dmListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // TODO Remove
    getNcListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            suppliers: userData.suppliers,
            businessUnit: userData.businessUnit,
            securityGroups: userData.securityGroups,
        }
        return this.dataService.getNcList(request).then(result => result.data);
    }

    getNcTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            businessUnit: userData.businessUnit,
            modLinkFrom: 'NC'
        }
        return this.dataService.getNcTypeList(request).then(result => result.data);
    }


    getNcData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            businessUnit: userData.businessUnit,
            ncsn: data.ncsn,
            ncnumber: data.ncNumber,
            securityGroups: userData.securityGroups,
            siteCode: userData.restrictSupplierSite,
            supplierNumber: userData.restrictSupplier,
            isNcViewOnly: data.isNcViewOnly
        }
        return this.dataService.getNcRecord(request).then(result => result.data);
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
                dataField: 'docRev',
                caption: lang.DM_REVISION
            },
            {
                alignment: 'center',
                dataField: 'parentDocument',
                caption: lang.PARENT_DOC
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
                dataField: 'dateCheckedout',
                dataType: "date",
                caption: lang.DATE_CHECKED_OUT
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
                caption: lang.DOC_SUPERESED,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'docReviewDate',
                caption: lang.DOC_REVIEW_DATE
            },
            {
                alignment: 'center',
                dataField: 'ownedByParent',
                caption: lang.OWNED_BY_PARENT
            },
            {
                alignment: 'center',
                dataField: 'parentDmsn',
                caption: lang.PARENT_DM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'parentDocRev',
                caption: lang.PARENT_DM_REVISION
            },
            {
                alignment: 'center',
                dataField: 'docLinkFrom',
                caption: lang.MODULE_CODE
            },
            {
                alignment: 'center',
                dataField: 'docLinkSn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                dataType: "date",
                caption: lang.DATE_NEXT_ESC_DUE
            },
            {
                alignment: 'center',
                dataField: 'escsn',
                caption: lang.LAST_ESC_ID
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUM
            },
            {
                alignment: 'center',
                dataField: 'poLine',
                caption: lang.PO_LINE
            },
            {
                alignment: 'center',
                dataField: 'dateCreate',
                dataType: "date",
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
                dataType: "date",
                caption: lang.DATE_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'documentStoredAs',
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
                caption: lang.PROD_SUB_GROUP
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
                caption: lang.TASK_PLAN_REQ
            }
        ];
        return columns;
    }

    getNcTypeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'typeCode',
                caption: lang.NC_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.NC_TYPE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeSrClass',
                caption: lang.TYPE_CLASSIFICATION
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
