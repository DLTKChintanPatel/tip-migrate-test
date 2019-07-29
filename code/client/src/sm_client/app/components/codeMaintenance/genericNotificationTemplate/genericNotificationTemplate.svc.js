// LINT_TAG F12CC70F9E949D4877C6D4B5CEF1BAECCAD95D4DF0B6DF81EEF1AF2F2F47E2D3
'use strict';

class genericNotificationTemplateService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getInsertFieldList(moduleType) {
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