// LINT_TAG CF3BE3E06F4098E945FEC419D02FC5D402E077810EE91073805C5230F8CAB6B
'use strict';

class dmParentDocumentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    retriveDMDocuments(params){
        return this.dataService.retriveDMDocuments(params);
    }
    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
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
        return new dmParentDocumentService( dataService );
    }
}

dmParentDocumentService.factory.$inject = [ 'dataService' ];
export default dmParentDocumentService;
