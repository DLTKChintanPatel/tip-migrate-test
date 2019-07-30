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

    clickOnTemplate(template) {
        this.currentSelectedTemplate = cloneDeep(template);
    }

    activate() {
        this.templateList = this.templateList ? this.templateList : [];
        this.insertFieldList = this.genericNotificationTemplateService.getInsertFieldList(this.moduleType);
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
            angular.element('#editTemplateModal').modal('show');
        }, 0);
        this.newRecord = true;
        this.recordEdited = true;
        this.contentEdited = true;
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
                        this.$timeout(()=> {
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
            let instance = $('#notificationTemplateSubject')[0];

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
            let instance = $('#templateEditorContainer').dxHtmlEditor("instance");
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

    repaint() {
        const instance = $('#templateEditorContainer').dxHtmlEditor("instance");
        instance.repaint();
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
                    self.contentEdited = true;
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
        this.contentEdited = false;
        angular.element('#editTemplateModal').modal('show');
        this.getMemoText(this.currentSelectedTemplate.contentMtsn)
            .then(memoHtml => {
                this.$timeout(()=> {
                    this.currentSelectedTemplate.content = memoHtml;
                });
            });
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    triggerDeleteTemplate(template) {
        this.messageDialogBoxService.show(this.getVariMessage('DO_YOU_WISH_TO_DELETE_THIS_NOTIFICATION_TEMPLATE'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO).then(pressedButton => {
            if (pressedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTemplateFromDb(template)
                    .then(() => {
                        this.$timeout(()=>{
                            this.templateList = this.templateList.filter(row =>
                                !(row.description == template.description
                                    && row.moduleType == template.moduleType));
                        }, 0);
                    }).catch(err => {
                        this.showWarningMessage(err);
                    });
            }
        });
    }

    deleteTemplateFromDb(template) {
        if (!template.gNotificationTemplatePk) {
            return Promise.resolve();
        } else {
            let params = {
                "template":     template,
                "businessUnit": this.userData.businessUnit
            };
            return new Promise((resolve, reject) => {
                this.dataService.deleteNotificationTemplate(params)
                    .then(result =>  result.data)
                    .then(data => {
                        if (data.message) {
                            let message = this.getVariMessage(data.message);
                            message = message.replace('%moduleType%', data.moduleType);
                            message = message.replace('%recordType%', data.recordType);
                            reject(message);
                        } else {
                            resolve();
                        }
                    });
            });
        }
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
        params.template.content = '';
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

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.currentSelectedTemplate) {
                let memoTextRequestDTO = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.currentSelectedTemplate.businessUnit
                };
                if (memoTextRequestDTO.mtsn != null && memoTextRequestDTO.mtsn != 0) {
                    this.genericNotificationTemplateService.getMemoText(memoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }
}

export default genericNotificationTemplateController;