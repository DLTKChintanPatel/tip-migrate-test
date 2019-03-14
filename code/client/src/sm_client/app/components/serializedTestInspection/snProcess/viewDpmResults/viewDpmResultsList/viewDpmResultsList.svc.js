// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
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
                dataType: 'date'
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
                    let cellvalue = ( data.appliesTo == 'B') ? this.vari[0].ALL : data.appliesTo == 'I' ? this.vari[0].IP_MODULE : this.vari[0].SN_MODULE;
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'proprietary',
                caption: lang.PROPRIETARY
            },
            {            
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang.COUNTRY_CODE
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new viewDpmResultsListService( dataService );
    }
}

viewDpmResultsListService.factory.$inject = [ 'dataService' ];
export default viewDpmResultsListService;
