// LINT_TAG 74456581964B6378D46E4387F8E50F9E66AB0564E2A056B6B1846A1AC2FFA710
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
                "caption":   lang.ASSET_NUMBER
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
