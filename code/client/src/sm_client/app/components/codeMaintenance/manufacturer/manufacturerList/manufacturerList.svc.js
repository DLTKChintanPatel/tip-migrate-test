// LINT_TAG EF21FF3812442715F777483CDF3EF60B416444371195443B7F58CBAD073F2BB3
'use strict';

class ManufacturerListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'manufacturerDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'add1',
                caption: lang.ADDRESS_1
            },
            {
                alignment: 'center',
                dataField: 'add2',
                caption: lang.ADDRESS_2
            },
            {
                alignment: 'center',
                dataField: 'add3',
                caption: lang.ADDRESS_3
            },
            {
                alignment: 'center',
                dataField: 'add4',
                caption: lang.ADDRESS_4
            },
            {
                alignment: 'center',
                dataField: 'add5',
                caption: lang.ADDRESS_5
            },
            {
                alignment: 'center',
                dataField: 'add6',
                caption: lang.ADDRESS_6
            },
            {
                alignment: 'center',
                dataField: 'city',
                caption: lang.CITY
            },
            {
                alignment: 'center',
                dataField: 'province',
                caption: lang.PROVINCE
            },
            {
                alignment: 'center',
                dataField: 'county',
                caption: lang.COUNTY
            },
            {
                alignment: 'center',
                dataField: 'state',
                caption: lang.STATE
            },
            {
                alignment: 'center',
                dataField: 'zip',
                caption: lang.ZIP_CODE
            },
            {
                alignment: 'center',
                dataField: 'country',
                caption: lang.COUNTRY
            },
            {
                alignment: 'center',
                dataField: 'phone',
                caption: lang.PHONE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'fax',
                caption: lang.FAX_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'enterpriseIdentifier',
                caption: lang.ENTERPRISE_IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'issuingAgencyCode',
                caption: lang.ISSUING_AGENCY_CODE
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
        return new ManufacturerListService(dataService);
    }
}

ManufacturerListService.factory.$inject = ['dataService'];
export default ManufacturerListService;
