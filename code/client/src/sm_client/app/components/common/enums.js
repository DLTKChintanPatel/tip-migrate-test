'use strict';
import $log from 'hlog';

class Enums {
    constructor() {
        /**auditProcess*/
        this.AUDIT_RESULT_GRID_CONTAINER = 'gridContainer';
        this.AUDIT_RESULT_GRID_GENERIC_NAME = 'auditresult';
        this.AUDIT_LIST_GRID_CONTAINER = 'gridContainer';
        this.AUDIT_LIST_GRID_GENERIC_NAME = 'auditlist';
        this.AUDIT_PROCESS_CODE_GRID_CONTAINER = 'gridContainer1';
        this.AUDIT_PROCESS_CODE_GRID_GENERIC_NAME = 'auditprocesscodelist';
        this.AUDIT_COMMODITY_CODE_GRID_CONTAINER = 'gridContainer2';
        this.AUDIT_COMMODITY_CODE_GRID_GENERIC_NAME = 'auditcommoditycodelist';
        this.AUDIT_PART_GROUP_GRID_CONTAINER = 'gridContainer3';
        this.AUDIT_PART_GROUP_GRID_GENERIC_NAME = 'auditpartgrouplist';
        this.AUDIT_PART_NUMBER_GRID_CONTAINER = 'gridContainer4';
        this.AUDIT_PART_NUMBER_GRID_GENERIC_NAME = 'auditpartnumberlist';

        /**Supplier Master */
        this.SUPPLIER_RECOVERY_GRID_CONTAINER = 'gridContainer'
        this.SUPPLIER_RECOVERY_GRID_GENERIC_NAME = 'supplierrecovery'
        this.PROCESS_CAPABILITY_GRID_CONTAINER = 'smProcessCapabilityGridContainer';
        this.PROCESS_CAPABILITY_GRID_GENERIC_NAME = 'processcapability';
        this.PROCESS_CODES_SELECT_GRID_CONTAINER = 'processCodesSelectGridContainer';
        this.PROCESS_CODES_SELECT_GRID_GENERIC_NAME = 'processcodeselect';
        this.SUPPLIER_STATUS_GRID_CONTAINER = 'smSupplierStatusGridContainer';
        this.SUPPLIER_STATUS_GRID_GENERIC_NAME = 'supplierstatus';
        this.CORRECTIVE_ACTION_LIST_GENERIC_NAME = 'calist';
        this.NONCONFORMANCE_LIST_GENERIC_NAME = 'nclist';
        this.SOURCE_INSPECTION_LIST_GENERIC_NAME = 'silist';
        this.SOURCE_INSPECTION_RESULT_GENERIC_NAME = 'siresult';
    }
}

export default Enums;