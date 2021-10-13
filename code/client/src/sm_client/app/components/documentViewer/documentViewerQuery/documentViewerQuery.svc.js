// LINT_TAG 511DE6DD7BE9895BB1A9C0B6F1F40C0A67CCAA4762F5B09F836A21074BE5B988
'use strict';

class documentViewerQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    retriveDMDocuments(params) {
        return this.dataService.retriveDMDocuments(params);
    }

    getAllBusinessUnitList() {
        return this.dataService.getAllBusinessUnitList().then(data=>data);
    }

    getBusinessUnitListGridColumns(lang) {
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'businessUnit',
                "caption":         lang.BUSINESS_UNIT,
                "allowReordering": false
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnitDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'buIsMasterBu',
                "caption":            lang.MASTER_BUSINESS_UNIT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.buIsMasterBu == 'T' || data.buIsMasterBu == true) ? true : false;
                    return cellvalue;
                },
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new documentViewerQueryService( dataService );
    }
}

documentViewerQueryService.factory.$inject = [ 'dataService' ];
export default documentViewerQueryService;
