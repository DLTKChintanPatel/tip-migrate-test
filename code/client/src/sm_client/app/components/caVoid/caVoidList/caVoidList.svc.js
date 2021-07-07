// LINT_TAG EE167F36755C03A86EFD77035FD4E6BAA50E8111EDBC59FC4FDDF86018E0D5BE
'use strict';

class CaVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'casn',
                "caption":   lang.CASN,
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CANUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caNcnumber',
                "caption":   lang.NCNUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'caSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'caSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'caWhoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'caPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'deptName',
                "caption":   lang.ASSIGNEE_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'partStdCost',
                "caption":   lang.PART_STANDARD_COST
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyNc',
                "caption":   lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'center',
                "dataField": 'caLotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyInsp',
                "caption":   lang.QUANTITY_INSPECTED
            },
            {
                "alignment": 'center',
                "dataField": 'caDateCreat',
                "caption":   lang.DATE_CREATED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'caPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caLn',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignemnt": 'center',
                "dataField": 'caInspector',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caDrawNum',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caDrawRev',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'customerDueDate',
                "caption":   lang.DATE_RESPONSE_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'caDateEff',
                "caption":   lang.DATE_EFFECTIVE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "caption":   lang.DATE_ACTION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'caBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'caCommodity',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caContract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'caPriority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'caActionBy',
                "caption":   lang.ACTION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectivity',
                "caption":   lang.EFFECTIVITY
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectUnit',
                "caption":   lang.UNIT_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectQty',
                "caption":   lang.QUANTITY_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caReinOh',
                "caption":   lang.REINSPECT_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'caReinAcc',
                "caption":   lang.REINSPECT_ACCEPTABLE
            },
            {
                "alignment": 'center',
                "dataField": 'caReinDiscr',
                "caption":   lang.REINSPECT_DISCREPANT
            },
            {
                "alignment":          'center',
                "dataField":          'caFlwOk',
                "caption":            lang.VERIFIED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.caFlwOk == 'T' || data.caFlwOk == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwDate',
                "caption":   lang.DATE_VERIFIED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwWho',
                "caption":   lang.VERIFIED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                "caption":   lang.DATE_EXTENDED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'caFactoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caLocation',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caPnRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caProgramcode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "caption":   lang.LINKED_MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'modLinkSn',
                "caption":   lang.LINKED_SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CaVoidListService( dataService );
    }
}

CaVoidListService.factory.$inject = [ 'dataService' ];
export default CaVoidListService;
