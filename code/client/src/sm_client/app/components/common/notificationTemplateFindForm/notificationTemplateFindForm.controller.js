// LINT_TAG 6C64177A6964EC092F132D2A76A7A38A16A7CE6A41F8F6992EF2CCB8A234231A
'use strict';
import {
    cloneDeep,
    merge
} from 'lodash';
import Enums from '../enums';

const ELEMENT_TYPE = {
    "EDITOR":  'editor',
    "SUBJECT": 'subject',
};

var parentScope = {};
var currentScope = {};

class NotificationTemplateFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout, messageDialogBoxService) {
        this.name = 'notificationTemplateFindForm';
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        currentScope = this;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.enums = new Enums();
        this.initialize();
    }

    initialize() {
        this.moduleType = '';
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    notificationTemplateGridClickOK() {
        parentScope.notificationTemplateGridClickOK(this.currentSelectedTemplate);
    }

    notificationTemplateGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.moduleType = '';
        this.notificationTemplate = {};
    }

    clickOnTemplate(template) {
        this.currentSelectedTemplate = cloneDeep(template);
    }

    activate() {
        this.templateList = this.templateList ? this.templateList : [];
        this.insertFieldList = this.getInsertFieldList(this.moduleType);
        if (this.moduleType == 'CA') {
            this.readOnly = !this.userData.menuAccessMap["CAfrmNotificationTemplate416"] || this.userData.menuAccessMap["CAfrmNotificationTemplate416"].accessType !== 'E';
        }
        if (this.moduleType == 'NC') {
            this.readOnly = !this.userData.menuAccessMap["NCfrmNotificationTemplate372"] || this.userData.menuAccessMap["NCfrmNotificationTemplate372"].accessType !== 'E';
        } else if (this.moduleType == 'DM') {
            this.readOnly = !this.userData.menuAccessMap["DMfrmNotificationTemplate651"] || this.userData.menuAccessMap["DMfrmNotificationTemplate651"].accessType !== 'E';
        } else if (this.moduleType == 'CH') {
            this.readOnly = !this.userData.menuAccessMap["CHfrmNotificationTemplate506"] || this.userData.menuAccessMap["CHfrmNotificationTemplate506"].accessType !== 'E';
        } else if (this.moduleType == 'TCM') {
            this.readOnly = !this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"] || this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"].accessType !== 'E';
        } else if (this.moduleType == 'AM') {
            this.readOnly = !this.userData.menuAccessMap["AMfrmNotificationTemplate472"] || this.userData.menuAccessMap["AMfrmNotificationTemplate472"].accessType !== 'E';
        }
        this.currentSelectedTemplate = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.contentEdited = false;
        this.getNotificationTemplates().then(() => {
            this.editorOptions = this.getEditorConfig();
        });
    }

    createNewTemplate() {
        this.currentSelectedTemplate = {
            "description":  '',
            "content":      '',
            "subject":      '',
            "fromEmail":    '',
            "moduleType":   this.moduleType,
            "businessUnit": this.userData.businessUnit
        };
        this.$timeout(() => {
            this.repaint();
            angular.element('#editTemplateModalFindForm').modal('show');
        }, 0);
        this.newRecord = true;
        this.recordEdited = true;
        this.contentEdited = true;
    }

    repaint() {
        const instance = $('#templateEditorContainerFindForm').dxHtmlEditor("instance");
        instance.repaint();
    }

    copyTemplate() {
        this.currentSelectedTemplate = {
            ...this.currentSelectedTemplate,
            "description":             '',
            "contentMtsn":             0,
            "gNotificationTemplatePk": 0,
        };
        this.newRecord = true;
        this.recordEdited = true;
        this.contentEdited = true;
    }

    validateAllFields() {
        let response = true;
        if (this.isNullOrEmpty(this.currentSelectedTemplate.description)) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_NOTIFICATION_DESCRIPTION'));
            response = false;
        } else if (this.isNullOrEmpty(this.currentSelectedTemplate.fromEmail)) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_A_FROM_EMAIL'));
            response = false;
        }
        return response;
    }

    saveEditTemplate() {
        if (this.validateAllFields()) {
            this.saveTemplateInDb(this.currentSelectedTemplate)
                .then((updatedTemplate) => {
                    if (this.newRecord) {
                        this.$timeout(() => {
                            this.templateList.push(updatedTemplate);
                            this.currentSelectedTemplate = cloneDeep(updatedTemplate);
                        }, 0);
                    } else {
                        this.templateList.forEach(template => {
                            if (template.description == updatedTemplate.description && template.moduleType == updatedTemplate.moduleType) {
                                merge(template, updatedTemplate);
                            }
                        });
                    }
                    this.cancelEditTemplate();
                }).catch(err => {
                    this.showWarningMessage(err);
                });
        }
    }

    insertFieldIntoText() {
        if (this.currentFocusElement == ELEMENT_TYPE.SUBJECT) {
            let instance = $('#notificationTemplateSubjectFindForm')[0];

            if (instance.selectionStart || instance.selectionStart == '0') {
                var startPos = instance.selectionStart;
                var endPos = instance.selectionEnd;
                this.currentSelectedTemplate.subject = instance.value.substring(0, startPos) +
                    `<${this.selectedField}>` +
                    instance.value.substring(endPos, instance.value.length);
            } else {
                this.currentSelectedTemplate.subject += myValue;
            }
            this.valueChanged();
        } else {
            let instance = $('#templateEditorContainerFindForm').dxHtmlEditor("instance");
            let selectionObj = instance.getSelection();
            if (selectionObj && selectionObj.index != null) {
                instance.delete(selectionObj.index, selectionObj.length);
                instance.insertText(selectionObj.index, `<${this.selectedField}>`);
            } else {
                instance.insertText(instance.getLength(), `<${this.selectedField}>`);
            }
            this.contentEdited = true;
            this.valueChanged();
        }
    }

    valueChanged() {
        this.recordEdited = true;
    }

    cancelEditTemplate() {
        if (this.newRecord) {
            this.currentSelectedTemplate = {};
        } else {
            this.templateList.forEach(row => {
                if (row.description == this.currentSelectedTemplate.description) {
                    this.currentSelectedTemplate = cloneDeep(this.currentSelectedTemplate);
                }
            });
        }
        this.recordEdited = false;
        this.newRecord = false;
        this.contentEdited = false;
        angular.element('#editTemplateModalFindForm').modal('hide');
    }

    getEditorConfig() {
        const self = this;
        const editorConfig = {
            "toolbar": {}
        };
        const items = this.getToolBarItems();
        items.push({
            "widget":  "dxButton",
            "options": {
                "text":        this.vari[0].INSERT_FIELD,
                "stylingMode": "outlined",
                "onClick":     () => {
                    angular.element('#insertFieldModalFindForm').modal('show');
                }
            }
        });
        editorConfig.valueType = 'html';
        editorConfig.toolbar.items = items;
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.contentEdited = true;
                    self.valueChanged();
                }
            });
            angular.element(`#templateEditorContainerFindForm .dx-quill-container`).on('focusin', function () {
                self.currentFocusElement = ELEMENT_TYPE.EDITOR;
            });
        };
        editorConfig.width = '100%';
        editorConfig.bindingOptions = {
            "value":    'vm.currentSelectedTemplate.content',
            "readOnly": 'vm.readOnly',
            "disabled": 'vm.readOnly'
        };
        return editorConfig;
    }

    subjectFocused() {
        this.currentFocusElement = ELEMENT_TYPE.SUBJECT;
    }

    editTemplate(template) {
        this.currentSelectedTemplate = cloneDeep(template);
        this.selectedField = '';
        this.newRecord = false;
        this.recordEdited = false;
        this.contentEdited = false;
        angular.element('#editTemplateModalFindForm').modal('show');
        this.$timeout(() => {
            this.currentSelectedTemplate.content = this.currentSelectedTemplate.contentText;
        });
    }

    getVariMessage(keyFori18nTranslation) {
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
        }
        return translatedi18nPropertyValue;
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    saveTemplateInDb(template) {
        let params = {
            "template":     cloneDeep(template),
            "businessUnit": this.userData.businessUnit
        };
        if (this.contentEdited) {
            params.contentEdited = true;
            params.content = template.content;
        }
        params.template.content = null;
        return new Promise((resolve, reject) => {
            this.dataService.saveNotificationTemplate(params)
                .then(result => result.data)
                .then(data => {
                    if (data.message) {
                        reject(data.message);
                    } else {
                        resolve(data.template);
                    }
                });
        });
    }

    getNotificationTemplates() {
        let params = {
            "moduleType":   this.moduleType,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getNotificationTemplates(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                }
            });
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
                'Issued Quantity',
                'Component'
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
        if (moduleType == 'SN') {
            return [
                'Upper Level',
                'Added Data',
                'Removed Data',
                'Sysdate',
                'Current User'
            ];
        }
        if (moduleType == 'INT_WO_ROUTE') {
            return [
                'Work Order',
                'Part Number',
                'Part Revision',
                'MRP Revision',
                'Alternate',
                'Date Released'
            ];
        }

        return [];
    }

    getToolBarItems() {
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
}

export function openNotificationTemplateFindForm(pageScope, moduleType) {
    if (moduleType) {
        currentScope.moduleType = moduleType;
        parentScope = pageScope;
        currentScope.activate();
        angular.element('#notificationTemplateFindForm').modal('show');
    }
}

export default NotificationTemplateFindFormController;
