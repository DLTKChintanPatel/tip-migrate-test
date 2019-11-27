// LINT_TAG C562705FEBA1D3AAD3E3CA354D44AE0EC581345CBFC1B967DEE027AEFB7A4359
'use strict';

class ManufacturerSiteListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'manufactureSite',
            "caption":   lang.MANUFACTURER_SITE
        },
        {
            "alignment": 'center',
            "dataField": 'manufactureSiteDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang.DATE_REVISED
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ManufacturerSiteListService(dataService);
    }
}

ManufacturerSiteListService.factory.$inject = [ 'dataService' ];
export default ManufacturerSiteListService;
