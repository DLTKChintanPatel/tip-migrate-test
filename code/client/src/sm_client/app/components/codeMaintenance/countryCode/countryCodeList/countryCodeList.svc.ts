// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';

class CountryCodeListService {
    dataService: any;
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang.COUNTY_CODE
            },
            {
                alignment: 'center',
                dataField: 'countryName',
                caption: lang.COUNTRY_NAME
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModifiedValue',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new CountryCodeListService(dataService);
    }
}

CountryCodeListService.factory.$inject = ['dataService'];
export default CountryCodeListService;
