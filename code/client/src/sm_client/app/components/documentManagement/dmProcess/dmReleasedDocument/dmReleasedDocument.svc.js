// LINT_TAG F82FF496C5630B9C4AA38554DD5A09E9FA218F7910802CC01986BF54ECE34CB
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

    getDMFamilyViewerListAll(request) {
        return this.dataService.getDMFamilyViewerListAll(request).then(result => result.data);
    }

    getIndentureGridColumns(lang, self) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'parentId',
                "caption":      lang.DOWNLOAD,
                "cellTemplate": (container) => {
                    container.append(self.$compile(`<i class="glyphicon glyphicon-download-alt show-pointer"></i>`)(self.$scope));
                }
            },
            {
                "dataField": "dmsn",
                "dataType":  'number',
                "caption":   lang.DM_NUMBER,
                "alignment": "center",
            },
            {
                "dataField": "documentIdentifier",
                "dataType":  'string',
                "caption":   lang.IDENTIFIER,
                "alignment": "center",
            },
            {
                "dataField":    "docRev",
                "dataType":     'string',
                "caption":      lang.DM_REVISION,
                "alignment":    "center",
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
                "dataField": "filename",
                "dataType":  'string',
                "caption":   lang.DOCUMENT,
                "alignment": "center",
            },
            {
                "alignment": "center",
                "dataType":  'string',
                "dataField": 'dateReleased',
                "caption":   lang.DOCUMENT_RELEASED
            },
            {
                "dataField":          "docSuperseded",
                "caption":            lang.DOC_SUPERESED,
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "dataField":          "revSupersedesPreRev",
                "caption":            lang.SUPERSEDES_PREVIOUS,
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.revSupersedesPreRev == 'T' || data.revSupersedesPreRev == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "dataField": "factoryCode",
                "dataType":  'string',
                "caption":   lang.FACTORY_CODE,
                "alignment": "center",
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "dataType":  'string',
                "caption":   lang.LOCATION_CODE
            },
            {
                "dataField": "dmReferenceDoc",
                "dataType":  'string',
                "caption":   lang.REFERENCE_DOCUMENT,
                "alignment": "center",
            },
            {
                "dataField": "documentRevision",
                "dataType":  'string',
                "caption":   lang.DOCUMENT_REVISION,
                "alignment": "center",
            },
            {
                "alignment": "center",
                "dataType":  'number',
                "dataField": 'dmrsn',
                "caption":   lang.DMRSN
            },
            {
                "alignment": "center",
                "dataType":  'number',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "dataField": "documentStoredAs",
                "dataType":  'string',
                "caption":   lang.DOCUMENT_RELEASED,
                "alignment": "center",
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new dmReleasedDocumentService(dataService);
    }
}

dmReleasedDocumentService.factory.$inject = [ 'dataService' ];
export default dmReleasedDocumentService;
