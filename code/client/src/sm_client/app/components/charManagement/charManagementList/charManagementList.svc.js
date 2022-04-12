// LINT_TAG EDC3D729768B8ABEF65D3BE0F7BB278A4DF8BA4C61C15ACA141ABAE6028384C1
'use strict';

class CharManagementListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CharManagementListService( dataService );
    }
    getCharManagementActivePartNumRelList( params ) {
        return this.dataService.getCharManagementActivePartNumRelList( params ).then( result => result.data );
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'drawingNo',
                "caption":   lang.DRAWING_NO
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRev',
                "caption":   lang.DRAWING_REV

            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION

            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER

            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER

            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'uomType',
                "caption":   lang.UOM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang.UOM
            },
            {
                "alignment":          'center',
                "dataField":          'isComplete',
                "caption":            lang.STATUS,
                "calculateCellValue": function (data) {
                    let cellvalue;
                    if (data.isComplete === 'T') {
                        cellvalue = 'CMP';
                    } else if (data.isComplete === 'F') {
                        cellvalue = 'WIP';
                    } else {
                        cellvalue = 'NEW';
                    }
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
        ];
        return columns;
    }
}

CharManagementListService.factory.$inject = [ 'dataService' ];

export default CharManagementListService;