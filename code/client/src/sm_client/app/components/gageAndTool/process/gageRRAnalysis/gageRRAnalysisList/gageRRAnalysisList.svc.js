// LINT_TAG AD9D0C0524CAFA2389366D220DFE46F111CF05E619E01A2B19F84DE7B6C397F5
'use strict';

class gageRRAnalysisListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER
            },          
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER,
            },
            {            
                alignment: 'center',
                dataField: 'characteristics',
                caption: lang.CHARACTERISTICS
            },
            {            
                alignment: 'center',
                dataField: 'nominal',
                caption: lang.NOMINAL
            },
            {            
                alignment: 'center',
                dataField: 'toolNum',
                caption: lang.GAGE_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'toolFamily',
                caption: lang.TOOL_FAMILY
            },
            {            
                alignment: 'center',
                dataField: 'tolerancePlus',
                caption: lang.TOL_PLUS
            },
            {            
                alignment: 'center',
                dataField: 'toleranceMinus',
                caption: lang.TOL_MINUS
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE,
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {            
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.PERFORMED_BY
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new gageRRAnalysisListService( dataService );
    }
}

gageRRAnalysisListService.factory.$inject = [ 'dataService' ];
export default gageRRAnalysisListService;
