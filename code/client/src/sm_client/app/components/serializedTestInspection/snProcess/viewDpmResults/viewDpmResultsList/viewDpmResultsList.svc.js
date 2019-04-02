// LINT_TAG 8F9C069A458D1117DE0E85396FB134AC05C0D5F413B20E0D0EA43FE89BAF306B
'use strict';

class viewDpmResultsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
          
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP,
            },
            {            
                alignment: 'center',
                dataField: 'calcDate',
                caption: lang.CALCULATION_DATE,
            },
            {            
                alignment: 'center',
                dataField: 'opportunityQty',
                caption: lang.OPPORTUNITY_QUANTITY
            },
            {            
                alignment: 'center',
                dataField: 'defectQty',
                caption: lang.DEFECT_QUANTITY
            },
            {            
                alignment: 'center',
                dataField: 'dpm1',
                caption: lang.ONE_POINT_DPM
            },
            {            
                alignment: 'center',
                dataField: 'dpm3',
                caption: lang.THREE_POINT_DPM
            },
            {            
                alignment: 'center',
                dataField: 'appliesTo',
                caption: lang.APPLIES_TO,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesTo == 'B') ? lang.ALL : data.appliesTo == 'I' ? lang.IP_MODULE : lang.SN_MODULE;
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            // {            
            //     alignment: 'center',
            //     dataField: 'proprietary',
            //     caption: lang.PROPRIETARY
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'countryCode',
            //     caption: lang.COUNTRY_CODE
            // }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new viewDpmResultsListService( dataService );
    }
}

viewDpmResultsListService.factory.$inject = [ 'dataService' ];
export default viewDpmResultsListService;
