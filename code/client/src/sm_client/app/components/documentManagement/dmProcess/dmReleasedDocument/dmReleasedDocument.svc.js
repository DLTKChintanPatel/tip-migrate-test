// LINT_TAG 38C8FF7AE7C83679B2579D2E9442E9F90D3A5FCE99C42D9FAF25A9412EBC8550
'use strict';

class dmReleasedDocumentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getDmType(params) {
        return this.dataService.getDmType(params);
    }


    getDMFamilyViewerList(request) {
        return this.dataService.getDMFamilyViewerList(request).then(result => result.data);
    }

    getIndentureGridColumns(lang) {
        let columns = [
            {
                dataField: "dmsn",
                caption: lang.DM_NUMBER,
                alignment: "center",
            },
            {
                dataField: "documentIdentifier",
                caption: lang.IDENTIFIER,
                alignment: "center",
            },
            {
                dataField: "docRev",
                caption: lang.DM_REVISION,
                alignment: "center",
                "cellTemplate": function (container, options) {
                    if (options.data.docSuperseded == 'T') {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.dmStatus == 'OBS') {
                        container.addClass('tip-red-background');
                    }
                    container[0].innerText = options.data.docRev ? options.data.docRev : "";
                },
            },
            {
                dataField: "filename",
                caption: lang.DOCUMENT,
                alignment: "center",
            },
            {
                alignment: "center",
                dataField: 'dateReleased',
                caption: lang.DOCUMENT_RELEASED
            },
            {
                dataField: "docSuperseded",
                caption: lang.DOC_SUPERESED,
                alignment: "center",
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                dataField: "revSupersedesPreRev",
                caption: lang.SUPERSEDES_PREVIOUS,
                alignment: "center",
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.revSupersedesPreRev == 'T' || data.revSupersedesPreRev == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                dataField: "factoryCode",
                caption: lang.FACTORY_CODE,
                alignment: "center",
            },
            {
                alignment: "center",
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {
                dataField: "dmReferenceDoc",
                caption: lang.REFERENCE_DOCUMENT,
                alignment: "center",
            },
            {
                dataField: "documentRevision",
                caption: lang.DOCUMENT_REVISION,
                alignment: "center",
            },
            {
                alignment: "center",
                dataField: 'dmrsn',
                caption: lang.DMRSN
            },
            {
                alignment: "center",
                dataField: 'ncsn',
                caption: lang.NCSN
            },
            {
                dataField: "documentStoredAs",
                caption: lang.DOCUMENT_RELEASED,
                alignment: "center",
            }
        ]
        return columns;
    }



    static factory(dataService) {
        return new dmReleasedDocumentService(dataService);
    }
}

dmReleasedDocumentService.factory.$inject = ['dataService'];
export default dmReleasedDocumentService;
