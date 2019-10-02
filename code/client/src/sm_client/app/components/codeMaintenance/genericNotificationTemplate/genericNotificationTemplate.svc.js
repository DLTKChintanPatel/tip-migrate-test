// LINT_TAG 84955A39F17C7D140C3C8D8FF59EDA03BC3F7F7C5460593AD37623DF8EBE7C5C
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
                'Record Link',
                'CA Number',
                'CA Type',
                'CA Status',
                'Date Created',
                'Supplier Number',
                'Supplier Name',
                'Part Number',
                'Work Order',
                'PO Number',
                'Project',
            ];
        }
        if (moduleType == 'NC') {
            return [
                'Record Link',
                'NC Number',
                'NC Type',
                'NC Status',
                'Date Created',
                'Supplier Number',
                'Supplier Name',
                'Part Number',
                'Work Order',
                'Receiver Number',
                'PO Number',
                'Project',
            ];
        } else if (moduleType == 'DM') {
            return [
                'Record Link',
                'DM Number',
                'DM Type',
                'DM Status',
                'DM Title'
            ];
        }
        if (moduleType == 'CH') {
            return [
                'Record Link',
                'CH Number',
                'CH Type',
                'CH Status',
                'Date Created',
                'Customer Number',
                'Customer Name',
                'Part Number',
                'RMA Number',
            ];
        }
        if (moduleType == 'TCM') {
            return [
                'Work Order',
                'Project',
                'Planning Group',
                'Subinventory',
                'Lot Code',
                'Total Required Quantity',
                'Issued Quantity'
            ];
        }
        if (moduleType == 'AM') {
            return [
                'Record Link',
                'Audit Type',
                'Date Due',
                'Assigned To',
                'To Be Audited',
                'Project',
                'Customer',
                'Supplier Name',
                'FRACAS Identifier',
                'Summary',
                'Sequence Number',
                'Audit Due Date',
                'Audit Status'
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
