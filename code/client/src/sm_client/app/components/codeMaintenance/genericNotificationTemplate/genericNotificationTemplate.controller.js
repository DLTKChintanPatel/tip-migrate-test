// LINT_TAG 165BA32569C2E4EF44E68B54784952AB272B456B78C2D4671AD43C887BA8A0FA
'use strict';
import ComponentController from '../../components.controller';
import { cloneDeep, merge } from 'lodash';

const ELEMENT_TYPE = {
    "EDITOR":  'editor',
    "SUBJECT": 'subject',
};

class genericNotificationTemplateController extends ComponentController {
    constructor(genericNotificationTemplateService, dataService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('genericNotificationTemplate', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.genericNotificationTemplateService = genericNotificationTemplateService;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$onInit = () => {
            this.activate();
        };
    }

    activate() {
        this.templateList = this.templateList ? this.templateList : [];
        this.insertFieldList = this.insertFieldList ? this.insertFieldList : [];
        this.currentSelectedTemplate = {};
        this.editorOptions = this.getEditorConfig();
        this.recordEdited = false;
        this.newRecord = false;
    }

    createNewTemplate() {
        // TODO: may be set module type
        this.currentSelectedTemplate = {
            "description": '',
            "content":     '',
            "subject":     '',
            "fromEmail":   ''
        };
        this.newRecord = true;
        this.recordEdited = true;
        angular.element('#editTemplateModal').modal('show');
    }

    copyTemplate() {
        this.currentSelectedTemplate = {
            ...this.currentSelectedTemplate,
            "description": '',
        };
        this.newRecord = true;
        this.recordEdited = true;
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
                        this.$timeout(()=> {
                            this.templateList.push(updatedTemplate);
                        }, 0);
                    } else {
                        this.templateList.forEach(template => {
                            if (template.description == updatedTemplate.description) {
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
            let instance = $('#notificationTemplateSubject')[0];

            if (instance.selectionStart || instance.selectionStart == '0') {
                var startPos = instance.selectionStart;
                var endPos = instance.selectionEnd;
                instance.value = instance.value.substring(0, startPos) +
                    `<${this.selectedField}>` +
                    instance.value.substring(endPos, instance.value.length);
            } else {
                instance.value += myValue;
            }
            this.valueChanged();
        } else {
            let instance = $('#templateEditorContainer').dxHtmlEditor("instance");
            let selectionObj = instance.getSelection();
            if (selectionObj && selectionObj.index != null) {
                instance.delete(selectionObj.index, selectionObj.length);
                instance.insertText(selectionObj.index, `<${this.selectedField}>`);
            } else {
                instance.insertText(instance.getLength(), `<${this.selectedField}>`);
            }
            this.valueChanged();
        }
    }

    valueChanged() {
        this.recordEdited = true;
    }

    cancelEditTemplate() {
        this.recordEdited = false;
        this.newRecord = false;
        angular.element('#editTemplateModal').modal('hide');
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        const items = this.genericNotificationTemplateService.getToolBarItems();
        items.push({
            "widget":  "dxButton",
            "options": {
                "text":        this.vari[0].INSERT_FIELD,
                "stylingMode": "outlined",
                "onClick":     () => {
                    angular.element('#insertFieldModal').modal('show');
                }
            }
        });
        editorConfig.toolbar.items = items;
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.valueChanged();
                }
            });
            angular.element(`#templateEditorContainer .dx-quill-container`).on('focusin', function () {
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
        angular.element('#editTemplateModal').modal('show');
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    triggerDeleteTemplate(template) {
        this.messageDialogBoxService.show(this.getVariMessage('DO_YOU_WISH_TO_DELETE_THIS_NOTIFICATION_TEMPLATE'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO).then(pressedButton => {
            if (pressedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.checkIfTemplateAlreadyRelated(template)
                    .then(({ alreadyRelated, moduleType, recordType })=> {
                        if (alreadyRelated) {
                            let message = 'THIS_NOTIFICATION_TEMPLATE_IS_USED_IN_THE_FOLLOWING_MODULETYPE_TYPES_RECORDTYPE_CANNOT_DELETE';
                            message = this.getVariMessage(message);
                            message = message.replace('%moduleType%', moduleType);
                            message = message.replace('%recordType%', recordType);
                            this.showWarningMessage(message);
                        } else {
                            this.deleteTemplateFromDb(template)
                                .then(()=> {
                                    // TODO: change it, delete by pk
                                    this.templateList = this.templateList.filter(row => !angular.equals(row, template));
                                }).catch(err => {
                                    this.showWarningMessage(err);
                                });
                        }
                    }).catch(err => {
                        this.showWarningMessage(err);
                    });
            }
        });
    }
}

export default genericNotificationTemplateController;