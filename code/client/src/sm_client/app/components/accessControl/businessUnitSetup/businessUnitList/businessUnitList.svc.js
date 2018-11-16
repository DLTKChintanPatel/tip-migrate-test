// LINT_TAG 9D43C329BE5EF1B7A508451B525947A78B274445AC5AB18493736F71A89B2E5A
'use strict';

class BusinessUnitListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getBusinessUnitListColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'parentBu',
                caption: lang.PARENT_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'businessUnitRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'businessUnitDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'administrator',
                caption: lang.ADMINISTRATOR
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: 'date'
            },
            {
                alignment: 'center',
                dataField: 'buIsMasterBu',
                caption: lang.SET_THIS_BU_AS_MBU,
                dataType: 'boolean',
                "calculateCellValue": function ( data ) {
                     let cellvalue = ( data.buIsMasterBu == 'T' || data.buIsMasterBu == true ) ? true : false;
                     return cellvalue;
                 },
            },
        ];
        return columns;
    }

    getAllBusinessUnitList(){
        return this.dataService.getAllBusinessUnitList().then(result => result.data);
    }

    static factory(dataService) {
        return new BusinessUnitListService(dataService);
    }
}

BusinessUnitListService.factory.$inject = ['dataService'];
export default BusinessUnitListService;