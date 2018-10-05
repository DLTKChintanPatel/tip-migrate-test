// LINT_TAG C89D9E7B8637E21801ADF90B4AD9632400BB0EA2F688D81287C749AB55AEE0F7
'use strict';

class CountryCodeListService {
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
                caption: lang.DATE_REVISED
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
