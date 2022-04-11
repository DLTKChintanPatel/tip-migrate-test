// LINT_TAG FA306C0FD1CE8956309AB8986C16C47FA75BF911D6D2EA02F369F45F9315E03F
'use strict';
import $log from 'hlog';

class smAssociatedDocumentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier":       userData.restrictSupplier,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups
        };
        //   return this.dataService.getSMList(request).then(result => result.data);
    }

    getSmData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "smsn":         data.smsn,
            "typeRev":      data.typeRev,
            "smType":       data.smType
        };
        return this.dataService.getSmRecord(request).then(result => result.data);
    }

    getDmTypeList(request) {
        return this.dataService.getDmTypeList(request).then(result => result.data);
    }

    getDmType(request) {
        return this.dataService.getDmType(request).then(result => result.data);
    }

    getListGridColumns(lang, $compile, $scope) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   lang.DM_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'filename',
                "allowEditing": false,
                "caption":      lang.DOCUMENT,
                "cellTemplate": (container, options) => {
                    if (options.data.filename && options.data.dmStatus == 'REL') {
                        container.append(`${options.data.filename} `);
                        container.append($compile(`<i class="glyphicon glyphicon-download-alt show-pointer" ng-click="vm.showDocumentByRowIndex(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'docTitle',
                "allowEditing": false,
                "caption":      lang.TITLE
            },
            {
                "alignment":    'center',
                "dataField":    'docRev',
                "allowEditing": false,
                "caption":      lang.DOC_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'dmStatus',
                "allowEditing": false,
                "caption":      lang.DM_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'dmTypeCode',
                "allowEditing": false,
                "caption":      lang.DM_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'dmCategory',
                "allowEditing": false,
                "caption":      lang.CATEGORY
            },
            {
                "alignment":    'center',
                "dataField":    'deptNumber',
                "allowEditing": false,
                "caption":      lang.DEPARTMENT
            },
            {
                "alignment":    'center',
                "dataField":    'docAuthor',
                "allowEditing": false,
                "caption":      lang.AUTHOR
            },
            {
                "alignment":    'center',
                "dataField":    'owner',
                "allowEditing": false,
                "caption":      lang.OWNER
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'docReviewDate',
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang.DATE_PERIODIC_REVIEW_DUE
            },
            {
                "alignment":    'center',
                "dataField":    'poNumber',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang.PO_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'releaseNum',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang.RELEASE_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'poLine',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang.PO_LINE_NUMBER
            }

        ];
        return columns;
    }

    getDocumentsSubmittalListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                // cellTemplate: (container, options) => {
                //     if(options.data.businessUnit) {
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   lang.TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'documentIdentifier',
                "caption":   lang.IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'documentRevision',
                "caption":   lang.DOCUMENT_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   lang.REFERENCE_DOCUMENT
            }

        ];
        return columns;
    }

    static factory(dataService) {
        return new smAssociatedDocumentsService(dataService);
    }
}

smAssociatedDocumentsService.factory.$inject = [ 'dataService' ];
export default smAssociatedDocumentsService;
