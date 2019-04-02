// LINT_TAG 410FBF32F805A6A12B2C444E90CD465F25C8472DFFC535EE8977B22A6F6F37CC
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
                dataType : 'date',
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
