// LINT_TAG E1275AAE59FC78A432A958B47ECE119D564BF7041EDC733B125632B8A67DEFE9
'use strict';

class dmReleasedDocumentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDmType(params){
        return this.dataService.getDmType(params);
    }

    
    getDMFamilyViewerList(request) {
        return this.dataService.getDMFamilyViewerList(request).then(result => result.data);
    }

    getDmViewerListColumns(lang) {
        return [
            {
                alignment: "center",
                dataField: 'dmsn',
                caption: lang.DM_NUMBER
            },
            {
                alignment: "center",
                dataField: 'dmStatus',
                caption: lang.IDENTIFIER
            },
            {
                alignment: "center",
                dataField: 'docTitle',
                caption: lang.DM_REVISIOM
            },
            {
                alignment: "center",
                dataField: 'filename',
                caption: lang.DOCUMENT,
                cellTemplate: (container, options) => {
                    if(options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownActionBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.dateModified);
                }
            },
            {
                alignment: "center",
                dataField: 'dmReferenceDoc',
                caption: lang.DOCUMENT_SUPERSEDED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: "center",
                dataField: 'revision',
                caption: lang.SUPERSEDES_PREVIOUS,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: "center",
                dataField: 'dmTypeCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: "center",
                dataField: 'dmCategory',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: "center",
                dataField: 'whoResp',
                caption: lang.REFERENCE_DOCUMENT
            },
            {
                alignment: "center",
                dataField: 'docAuthor',
                caption: lang.DOCUMENT_REVISION
            },
            {
                alignment: "center",
                dataField: 'owner',
                caption: lang.DMRSN
            },
            {
                alignment: "center",
                dataField: '', // NEED TO FIND
                caption: lang.NCSN
            },
            {
                alignment: "center",
                dataField: 'dateReleased',
                caption: lang.DOCUMENT_RELEASED
            }
        ];
    }

    getIndentureGridColumns(lang){
        let columns = [
            {
                dataField: "dmsn",
                caption: lang.DOC_NUM,
                alignment: "center",
            },
            {
                dataField: "docRev",
                caption: lang.DM_REVISION,
                alignment: "center",
                "cellTemplate": function ( container, options ) {
                    if ( options.data.docSuperseded == 'T' ) {
                        container.addClass( 'tip-yellow-background' );
                    }else if(options.data.dmStatus == 'OBS'){
                        container.addClass( 'tip-red-background' );
                    } 
                    container[0].innerText = options.data.docRev ? options.data.docRev : "";
                },
            },
            {
                dataField: "dmStatus",
                caption: lang.DOC_STATUS,
                alignment: "center",
            },
            {
                dataField: "docTitle",
                caption: lang.DOC_TITLE,
                alignment: "center",
            },
            {
                dataField: "filename",
                caption: lang.DOCUMENT,
                alignment: "center",
            },
            {
                dataField: "ownedByParent",
                caption: lang.OWNED_BY_PARENT,
                alignment: "center",
            },
            {
                dataField: "docSuperseded",
                caption: lang.DOC_SUPERESED,
                alignment: "center",
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true)? true: false;
                    return cellvalue;
                },
            },
            {
                dataField: "documentRevision",
                caption: lang.DOCUMENT_REVISION,
                alignment: "center",
            },
            {
                dataField: "dmCategory",
                caption: lang.DM_CATEGORY_CODE,
                alignment: "center",
            },
            {
                dataField: "dmTypeCode",
                caption: lang.DM_TYPE_CODE,
                alignment: "center",
            },
            {
                dataField: "dmReferenceDoc",
                caption: lang.REFERENCE_DOCUMENT,
                alignment: "center",
            },
            {
                dataField: "documentIdentifier",
                caption: lang.IDENTIFIER,
                alignment: "center",
            }
        ]
        return columns;
    }

    

    static factory ( dataService ) {
        return new dmReleasedDocumentService( dataService );
    }
}

dmReleasedDocumentService.factory.$inject = [ 'dataService' ];
export default dmReleasedDocumentService;
