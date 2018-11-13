// LINT_TAG F1A7587B970612436BA8B54EE542D70F086DB9220B6AC547AC76A029E9B2C8BA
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
                caption: lang.DATE_REVISED,
                dataType: 'date'
            },
            {
                alignment: 'center',
                dataField: 'buIsMasterBu',
                caption: lang.MASTER_BUSINESS_UNIT,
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