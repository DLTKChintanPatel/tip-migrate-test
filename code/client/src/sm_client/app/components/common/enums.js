'use strict';
import $log from 'hlog';

class Enums {
    constructor() {
        /**Module Names*/
        this.MODULE_NAME = {};
        this.MODULE_NAME.AM = 'AM';
        this.MODULE_NAME.NC = 'NC';
        this.MODULE_NAME.CA = 'CA';
        this.MODULE_NAME.DM = 'DM';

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
        this.AUDIT_TO_CA_LIST_GRID_CONTAINER = 'auditToCaListGridContainer';
        this.AUDIT_TO_CA_LIST_GRID_GENERIC_NAME = 'auditToCaList';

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
        this.SOURCE_NC_GENERIC_NAME = 'sourcenccriteriaselect';
        this.SUPPLIER_MASTER_QUERY_GENERIC_NAME = 'smquery';
        this.SUPPLIER_MASTER_RATINGHIST_GENERIC_NAME = 'smratehist';
        this.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME = 'smqualanalysis';
        this.SUPPLIER_MASTER_PARTS_STATUS_GENERIC_NAME = 'smpartstatus';
        this.SUPPLIER_MASTER_COMMODITY_GENERIC_NAME = 'smcommodity';
        this.SUPPLIER_MASTER_PART_CERT_GENERIC_NAME = 'smpartcert';
        this.SUPPLIER_MASTER_DOCUMENTS_GENERIC_NAME = 'smdocuments';
        this.SUPPLIER_MASTER_SUBTIERS_GENERIC_NAME = 'smsubtiers';

        this.SUPPLIER_BID_CALCULATOR_GENERIC_NAME = 'supplierbidcalc';
        // PMR ProcessMonthlyResults
        this.SUPPLIER_PMR_DELIVERY_GENERIC_NAME = 'suppmrdelivery';
        this.SUPPLIER_PMR_QUALITY_GENERIC_NAME = 'suppmrquality';
        this.SUPPLIER_PMR_PODELIVERY_GENERIC_NAME = 'suppmrpodelivery';
        this.SUPPLIER_PMR_CORRECTIVE_GENERIC_NAME = 'suppmrcorrect';
        this.SUPPLIER_PMR_NONCOMFORMANCE_GENERIC_NAME = 'suppmnnc';

        this.SUPPLIER_PURCHASE_GRID_GENERIC_NAME = 'suppurchasegrid';
        this.SUPPLIER_PURCHASE_CLAUSE_GENERIC_NAME = 'suppurchaseclause';
        this.SUPPLIER_PURCHASE_RECEIPT_GENERIC_NAME = 'suppurchasereceipts';

        this.SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME = 'supviewmonthlist';
        this.SUPPLIER_VIEWMONTH_BYSUPPLIER_GENERIC_NAME = 'supviewmonthbysupplier';
        this.SUPPLIER_VIEWMONTH_BYPART_GENERIC_NAME = 'supviewmonthbypart';
        this.SUPPLIER_VIEWMONTH_BYCOMMODITY_GENERIC_NAME = 'supviewmonthbycommodity';

        //SFE Grids
        this.SFE_LIST_GENERIC_NAME = "shopfloorexecutionlist";
        this.SFE_OPERATIONS_LIST_GENERIC_NAME = "shopfloorexecutionoperationslist"

        /** Dashboard */
        this.DATAMANAGER_GRID_GENERIC_NAME = 'datamanagergrid';
        this.CHARTWIZARD_GRID_GENERIC_NAME = 'chartwizardgrid';

        this.OperationEnum = {
            STARTS_WITH:1,
            CONTAINS:2,
            IS_NOT_BLANK:3,
            IS_BLANK:4,
            DOES_NOT_CONTAIN:5,
            ENDS_WITH:6,
            DOES_NOT_END_WITH:7,
            EQUALS:8,
            LESS_THAN:9,
            GREATER_THAN:10,
            LESS_THAN_OR_EQUAL:11,
            GREATER_THAN_OR_EQUAL:12,
            NOT_EQUAL:13,
            DATE_BEFORE:14,
            DATE_AFTER:15,
            DATE_IS_ON:16,
            DATE_IS_BETWEEN:17,
            MRP_STATUS_BLANK:18,
            MRP_STATUS_A:19,
            MRP_STATUS_D:20,
            MRP_STATUS_U:21,
            TEXT_EQUALS:22,
            CONTAINED_IN_LIST:23
        };

        this.ColumnEnum = {
            G_VENDOR_V_NAME:1,
            G_VENDOR_V_NUMBER:2,
            G_VENDOR_V_TYPE:3,
            G_VENDOR_SR_CATEGORY:4,
            G_VENDOR_PARENT_V_NUMBER:5,
            G_VENDOR_PARENT_V_NUMBER:6,
            G_VENDOR_SUPPLIER_STATUS:7,
            G_VENDOR_V_STATUS:8,
            SR_P_CODES_PROCESS_CODE:9,
            SR_COMMODITY_STATUS_COMM_REF_NUM:10,
            G_VENDOR_SITES_CITY:11,
            G_VENDOR_SITES_STATE:12,
            G_VENDOR_SITES_ZIP:13,
            SR_PART_NUMBER_STATUS_PART_NUMBER:14,
            G_VENDOR_SITES_ENTID_UN_DUNS:15,
            G_VENDOR_SITES_ENTID_D_CAGE_CODE:16,
            G_VENDOR_BUSINESS_UNIT:17,
            G_VENDOR_SITES_SITE_CODE:18,
            G_VENDOR_SITES_HOST_SITE_ID:19,
            SR_P_CODES_STATUS:20
        };

        /**Module Names*/
        this.ITEM_MASTER_HOLD = {
            CLOSEWORKORDER:0,
            ASSIGNSERIALS:1,
            COMPLETECONFIGURATION:2,
            DEVICEAPPROVAL:3,
            ADDLOWERCONFIGURATION:4,
            INTERNALSERIALS:5,
            SCANTOSTOCK:6,
            TESTINSPECTION:7,
            COMPLETEIPINSPECTION:8,
            COMPLETERIINSPECTION:9,
            GIVEWARNING:10,
            COMPLETESFEOPERATION:11,
            BEGINIPINSPECTION:12,
            BEGINRIINSPECTION:13,
            BEGINSFEOPERATION:14
        };
    }
}

export default Enums;