// LINT_TAG 4C995FBB14305C71CC79E6F3EC9C585831C4F6B756ACDB98E42F0FD3236F2F67
'use strict';

class gageRRListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'characteristics',
                "caption":   lang.CHARACTERISTICS
            },
            {
                "alignment": 'center',
                "dataField": 'nominal',
                "caption":   lang.NOMINAL
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.GAGE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.TOOL_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'tolerancePlus',
                "caption":   lang.TOL_PLUS
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMinus',
                "caption":   lang.TOL_MINUS
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE,
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.PERFORMED_BY
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new gageRRListService( dataService );
    }
}

gageRRListService.factory.$inject = [ 'dataService' ];
export default gageRRListService;
