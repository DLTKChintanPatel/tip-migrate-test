// LINT_TAG FBF3D38D5E91E4400449B19582FAAC1B78DF13BC0C9197C05AA3E054B4BB01E0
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
