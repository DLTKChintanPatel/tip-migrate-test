// LINT_TAG 437F8DBB99AC270C93C50F5D2D9F6A7BB57E9BE038E1C761A469AB4D0C58FBF5
'use strict';

class InventoryStatusListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'title',
                "caption":   'Inventory Status'
            },
            {
                "alignment": 'center',
                "dataField": 'desc',
                "caption":   'Description'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   'Revised By'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedAt',
                "caption":   'Date Reviesed'
            },
            {
                "alignment": 'center',
                "dataField": 'status',
                "caption":   'Status Type'
            },
            {
                "alignment":          'center',
                "dataField":          'alwTransAllocLabWorkOnly',
                "caption":            lang.ALLOW_TRANSACTION_ALLOCATION_FOR_LAB_WORK_ONLY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.alwTransAllocLabWorkOnly == "T" || data.alwTransAllocLabWorkOnly == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'preventUseExpiredMaterial',
                "caption":            lang.PREVENT_USE_OF_EXPIRED_MATERIAL,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventUseExpiredMaterial == "T" || data.preventUseExpiredMaterial == true) ? true : false;
                    return cellvalue;
                }
            },

        ];
        return columns;
    }

    getInventoryStatusListData(params) {
        return this.dataService.getAllInventoryStatusData(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new InventoryStatusListService( dataService );
    }
}

InventoryStatusListService.factory.$inject = [ 'dataService' ];
export default InventoryStatusListService;
