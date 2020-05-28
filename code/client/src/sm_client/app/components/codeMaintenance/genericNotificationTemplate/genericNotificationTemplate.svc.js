// LINT_TAG EB51FDDFCD6FF4D765D147D53001D9FA5EEC93A575CFBCB776D67CAB6E8A3769
'use strict';

class genericNotificationTemplateService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getInsertFieldList(moduleType) {
        if (moduleType == 'CA') {
            return [
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'CA Number', 'displayValue': 'CA Number' },
                { 'displayKey': 'CA Type', 'displayValue': 'CA Type' },
                { 'displayKey': 'CA Status', 'displayValue': 'CA Status' },
                { 'displayKey': 'Date Created', 'displayValue': 'Date Created' },
                { 'displayKey': 'Supplier Number', 'displayValue': 'Supplier Number' },
                { 'displayKey': 'Supplier Name', 'displayValue': 'Supplier Name' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' },
                { 'displayKey': 'PO Number', 'displayValue': 'PO Number' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'CORRECT.CA_WHO_RESP', 'displayValue': 'Assign To' },
                { 'displayKey': 'AC_IDS.FIRSTNAME, LASTNAME, EMAIL', 'displayValue': 'Assign To Details' },
                { 'displayKey': 'CORRECT.DATE_MODIFIED', 'displayValue': 'Date Modified' },
                { 'displayKey': 'CORRECT.BUSINESS_UNIT', 'displayValue': 'Business Unit' },
                { 'displayKey': 'CORRECT.CA_SUMMARY', 'displayValue': 'CA Summary' },
                { 'displayKey': 'CORRECT.WHO_MODIFIED', 'displayValue': 'Revised By' },
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Revised By Details' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' },
                { 'displayKey': 'CORRECT.DATE_RESPONSE_DUE', 'displayValue': 'Date Response Due' },
                { 'displayKey': 'CORRECT.DATE_EXTENDED', 'displayValue': 'Date Extended' },
                { 'displayKey': 'CORRECT.DATE_ACTION_DUE', 'displayValue': 'Date Action Due' }
            ];
        }
        if (moduleType == 'NC') {
            return [
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'NC Number', 'displayValue': 'NC Number' },
                { 'displayKey': 'NC Type', 'displayValue': 'NC Type' },
                { 'displayKey': 'NC Status', 'displayValue': 'NC Status' },
                { 'displayKey': 'Date Created', 'displayValue': 'Date Created' },
                { 'displayKey': 'Supplier Number', 'displayValue': 'Supplier Number' },
                { 'displayKey': 'Supplier Name', 'displayValue': 'Supplier Name' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' },
                { 'displayKey': 'Receiver Number', 'displayValue': 'Receiver Number' },
                { 'displayKey': 'PO Number', 'displayValue': 'PO Number' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'NC_QTY_NC', 'displayValue': 'Nonconforming Quantity' },
                { 'displayKey': 'NONCONFORM.NC_WHO_RESP', 'displayValue': 'Assign To' },
                { 'displayKey': 'NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Assign To Details' },
                { 'displayKey': 'NONCONFORM.DATE_MODIFIED', 'displayValue': 'Date Modified' },
                { 'displayKey': 'NONCONFORM.BUSINESS_UNIT', 'displayValue': 'Business Unit' },
                { 'displayKey': 'NONCONFORM.NC_SUMMARY', 'displayValue': 'NC Summary' },
                { 'displayKey': 'NONCONFORM.WHO_MODIFIED', 'displayValue': 'Revised By' },
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Revised By Details' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' }
            ];
        } else if (moduleType == 'DM') {
            return [
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'DM Number', 'displayValue': 'DM Number' },
                { 'displayKey': 'DM Type', 'displayValue': 'DM Type' },
                { 'displayKey': 'DM Status', 'displayValue': 'DM Status' },
                { 'displayKey': 'DM Title', 'displayValue': 'DM Title' },
                { 'displayKey': 'DM_DOCUMENT.DMSN', 'displayValue': 'Document SN' },
                { 'displayKey': 'DM_DOCUMENT.WHO_RESP', 'displayValue': 'Assign To' },
                { 'displayKey': 'DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Assign To Details' },
                { 'displayKey': 'DM_DOCUMENT.DATE_MODIFIED', 'displayValue': 'Date Modified' },
                { 'displayKey': 'DM_DOCUMENT.BUSINESS_UNIT', 'displayValue': 'Business Unit' },
                { 'displayKey': 'DM_DOCUMENT.OWNER', 'displayValue': 'Owner' },
                { 'displayKey': 'DM_OWNER.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Owner Details' },
                { 'displayKey': 'DM_DOCUMENT.WHO_MODIFIED', 'displayValue': 'Revised By' },
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Revised By Details' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' }
            ];
        }
        if (moduleType == 'CH') {
            return [
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'CH Number', 'displayValue': 'CH Number' },
                { 'displayKey': 'CH Type', 'displayValue': 'CH Type' },
                { 'displayKey': 'CH Status', 'displayValue': 'CH Status' },
                { 'displayKey': 'Date Created', 'displayValue': 'Date Created' },
                { 'displayKey': 'Customer Number', 'displayValue': 'Customer Number' },
                { 'displayKey': 'Customer Name', 'displayValue': 'Customer Name' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'RMA Number', 'displayValue': 'RMA Number' },
                { 'displayKey': 'CH_IDENTIFICATION.CH_WHO_RESP', 'displayValue': 'Assign To' },
                { 'displayKey': 'AC_IDS.FIRSTNAME, LASTNAME, EMAIL', 'displayValue': 'Assign To Details' },
                { 'displayKey': 'CH_IDENTIFICATION.BUSINESS_UNIT', 'displayValue': 'Business Unit' },
                { 'displayKey': 'CH_IDENTIFICATION.DATE_MODIFIED', 'displayValue': 'Date Modified' },
                { 'displayKey': 'CH_IDENTIFICATION.CH_SUMMARY', 'displayValue': 'CH Summary' },
                { 'displayKey': 'CH_IDENTIFICATION.WHO_MODIFIED', 'displayValue': 'Revised By' },
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Revised By Details' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' }
            ];
        }
        if (moduleType == 'TCM') {
            return [
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'Planning Group', 'displayValue': 'Planning Group' },
                { 'displayKey': 'Subinventory', 'displayValue': 'Subinventory' },
                { 'displayKey': 'Lot Code', 'displayValue': 'Lot Code' },
                { 'displayKey': 'Total Required Quantity', 'displayValue': 'Total Required Quantity' },
                { 'displayKey': 'Issued Quantity', 'displayValue': 'Issued Quantity' },
                { 'displayKey': 'Component', 'displayValue': 'Component' }
            ];
        }
        if (moduleType == 'AM') {
            return [
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'Audit Type', 'displayValue': 'Audit Type' },
                { 'displayKey': 'Date Due', 'displayValue': 'Date Due' },
                { 'displayKey': 'Assigned To', 'displayValue': 'Assigned To' },
                { 'displayKey': 'ASSIGNED_TO.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Assigned To Details' },
                { 'displayKey': 'To Be Audited', 'displayValue': 'To Be Audited' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'Customer', 'displayValue': 'Customer' },
                { 'displayKey': 'Supplier Name', 'displayValue': 'Supplier Name' },
                { 'displayKey': 'FRACAS Identifier', 'displayValue': 'FRACAS Identifier' },
                { 'displayKey': 'Summary', 'displayValue': 'Summary' },
                { 'displayKey': 'Sequence Number', 'displayValue': 'Sequence Number' },
                { 'displayKey': 'Audit Due Date', 'displayValue': 'Audit Due Date' },
                { 'displayKey': 'Audit Status', 'displayValue': 'Audit Status' },
                { 'displayKey': 'AM_RECORD.WHO_MODIFIED', 'displayValue': 'Revised By' },
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Revised By Details' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' }
            ];
        }
        if (moduleType == 'GT') {
            return [
                { 'displayKey': 'ASSET_NUMBER', 'displayValue': 'Asset Number' },
                { 'displayKey': 'GT_TYPE', 'displayValue': 'Asset Type' },
                { 'displayKey': 'STOCK_ROOM', 'displayValue': 'Stock Room Location' },
                { 'displayKey': 'CALIBRATION_DUE_DATE', 'displayValue': 'Calibration Due' },
                { 'displayKey': 'TRANSACTION_DUE_DATE', 'displayValue': 'Transaction Due' },
                { 'displayKey': 'PM_DUE_DATE', 'displayValue': 'Preventive Maintenance Due' },
                { 'displayKey': 'CHECKED_OUT_BY', 'displayValue': 'Checked Out By' },
                { 'displayKey': 'CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Checked Out By Details' },
                { 'displayKey': 'CUSTOMER_NUMBER', 'displayValue': 'Customer Number' }
            ];
        }
        
        if (moduleType == 'SN') {
            return [
                { 'displayKey': 'Upper Level', 'displayValue': 'Upper Level' },
                { 'displayKey': 'Added Data', 'displayValue': 'Added Data' },
                { 'displayKey': 'Removed Data', 'displayValue': 'Removed Data' },
                { 'displayKey': 'Sysdate', 'displayValue': 'Sysdate' },
                { 'displayKey': 'Current User', 'displayValue': 'Current User' }
            ];
        }
        return [];
    }

    getToolBarItems () {
        return [
            "undo",
            "redo",
            "separator", {
                "formatName":   "size",
                "formatValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ]
            }, {
                "formatName":   "font",
                "formatValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
            },
            "separator",
            "bold",
            "italic",
            "strike",
            "underline",
            "separator",
            "alignLeft",
            "alignCenter",
            "alignRight",
            "alignJustify",
            "separator", {
                "formatName":   "header",
                "formatValues": [ 1, 2, 3, 4, 5, false ]
            },
            "separator",
            "orderedList",
            "bulletList",
            "separator",
            "color",
            // "background",
            "separator",
            // "link",
            // "image",
            "separator",
            "clear",
        ];
    }

    static factory (dataService) {
        return new genericNotificationTemplateService(dataService);
    }
}

genericNotificationTemplateService.factory.$inject = [ 'dataService' ];
export default genericNotificationTemplateService;
