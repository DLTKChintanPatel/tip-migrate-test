// LINT_TAG A480F403D7E58325CECAF4D0DC8EDE4BA8460DB5351DF5C7D21AB8149919D402
'use strict';

class ManufacturerSiteListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'manufactureSite',
                caption: lang.MANUFACTURER_SITE
            },
            {
                alignment: 'center',
                dataField: 'manufactureSiteDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new ManufacturerSiteListService(dataService);
    }
}

ManufacturerSiteListService.factory.$inject = ['dataService'];
export default ManufacturerSiteListService;
