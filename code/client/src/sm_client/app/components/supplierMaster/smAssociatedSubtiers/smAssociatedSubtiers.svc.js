// LINT_TAG CCA182FFCA4E683487FD87B798463CA456A5FE47C71F22E1F3DCECF25D41EE35
'use strict';
import $log from 'hlog';

class smAssociatedSubtiersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier":       userData.restrictSupplier,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups
        };
        return this.dataService.getSMList(request).then(result => result.data);
    }

    getSmTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getSmTypeList(request).then(result => result.data);
    }

    getSmData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "smsn":         data.smsn,
            "typeRev":      data.typeRev,
            "smType":       data.smType
        };
        return this.dataService.getSmRecord(request).then(result => result.data);
    }

    validateSupplier(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SM_SUPPLIER_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'tier',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.TIER
            },
            {
                "alignment": 'center',
                "dataField": 'subTierType',
                "caption":   lang.SM_SUBTIER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "caption":   lang.SM_SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'MRPStatus',
                "caption":   lang.SM_MRP_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'parentNumber',
                "caption":   lang.SM_PARENT_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang.SR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'busCode',
                "caption":   lang.SM_BUSINESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "caption":   lang.SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY
            },
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang.SUPPLIER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "caption":   lang.SUPPLIER_TYPE
            }

        ];
        return columns;
    }

    getSmTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.SM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.SM_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'smTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smAssociatedSubtiersService(dataService);
    }
}

smAssociatedSubtiersService.factory.$inject = [ 'dataService' ];
export default smAssociatedSubtiersService;
