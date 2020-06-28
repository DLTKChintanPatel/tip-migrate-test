// LINT_TAG 1A50290B7B65AE6119BFC833E099335578AE0ABB5F29EAC3AC08B084F067799C
'use strict';
import moment from 'moment'

class EndUsePartModelListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang.END_USE_PART_MODEL
            },
            {
                "alignment": 'center',
                "dataField": 'modelDesc',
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
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED,
                customizeText: (cellInfo) => {
                    if(cellInfo.value) {
                        return moment(cellInfo.value, 'MM/DD/YYYY HH:mm:ss').format('MM/DD/YYYY hh:mm:ss a');
                    }
                    return cellInfo.value;
                }
            },

        ];
        return columns;
    }

    static factory(dataService) {
        return new EndUsePartModelListService(dataService);
    }
}

EndUsePartModelListService.factory.$inject = [ 'dataService' ];
export default EndUsePartModelListService;
