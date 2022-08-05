import { Component, ElementRef, Input, OnDestroy, OnInit, Output, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { DxHtmlEditorComponent } from "devextreme-angular";
import lodash, { merge } from "lodash";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { GNotificationTemplate } from "src/sm_client/app/common/dataservice/domain/gNotificationTemplate.model";
import { GetNotificationTemplateRequestDTO } from "src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model";
import { SaveNotificationTemplateDTO } from "src/sm_client/app/common/dataservice/dto/saveNotificationTemplateDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import BaseComponentController from "../../baseComponent.controller";
import { GenericNotificationTemplateService } from "./genericNotificationTemplate.service";

const ELEMENT_TYPE = {
    "EDITOR":  'editor',
    "SUBJECT": 'subject',
};


interface ModGNotificationTemplate extends GNotificationTemplate {
    contentMtsn?: number;
    email?: string;
}

@Component({
	selector: 'generic-notification-template',
	templateUrl: './genericNotificationTemplate.html'
})
export class GenericNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy  {

    @Input() moduleType: string;
    @Input() readOnly: boolean;

    currentSelectedTemplate: ModGNotificationTemplate;
    templateList: ModGNotificationTemplate[];
    insertFieldList: any[];
    recordEdited: boolean;
    newRecord: boolean;
    contentEdited: boolean;
    editorOptions: any;
    currentFocusElement: any;
    selectedField: string;
    template: ModGNotificationTemplate;
    notificationTemplate: ModGNotificationTemplate;
    myValue: number;
    memoLoading: boolean;

    @ViewChild("templateEditorContainer") templateEditor: DxHtmlEditorComponent;
    @ViewChild("editTemplateModal", { static: false }) editTemplateModal: ElementRef;
    @ViewChild("intertFieldModal", { static: false }) insertFieldModal: ElementRef;

    constructor(public dataService: DataService,public genericNotificationTemplateService: GenericNotificationTemplateService,public uiRouter: UIRouter,public tipSharedService: TipSharedService) {
        super('genericNotificationTemplate', dataService, uiRouter, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clickOnTemplate(template) {
        this.repaint();
        this.currentSelectedTemplate = lodash.cloneDeep(template);
    }

    activate() {
        this.templateList = this.templateList ? this.templateList : [];
        this.insertFieldList = this.genericNotificationTemplateService.getInsertFieldList(this.moduleType);
        this.currentSelectedTemplate = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.contentEdited = false;
        this.getNotificationTemplates().then(() => {
            this.editorOptions = this.setEditorConfig();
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
        setTimeout(() => {
            this.repaint();
            ($(this.editTemplateModal.nativeElement) as any).modal('show');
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

    validateEmail(email: string) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    validateAllFields() {
        let response = true;
        if (isNullOrEmpty(this.currentSelectedTemplate.description)) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_NOTIFICATION_DESCRIPTION'));
            response = false;
        } else if (isNullOrEmpty(this.currentSelectedTemplate.fromEmail)) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_A_FROM_EMAIL'));
            response = false;
        }
        return response;
    }

    saveEditTemplate() {
        if (this.validateAllFields()) {
            this.saveTemplateInDb(this.currentSelectedTemplate)
                .then((updatedTemplate: any) => {
                    if (this.newRecord) {
                        setTimeout(()=> {
                            this.templateList.push(updatedTemplate);
                            this.currentSelectedTemplate = lodash.cloneDeep(updatedTemplate);
                        }, 0);
                    } else {
                        this.templateList.forEach(template => {
                            if (template.description == updatedTemplate.description && template.moduleType == updatedTemplate.moduleType) {
                                lodash.merge(template, updatedTemplate);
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
            let instance : any = $('#notificationTemplateSubject')[0];

            if (instance.selectionStart || instance.selectionStart == '0') {
                let startPos = instance.selectionStart;
                let endPos = instance.selectionEnd;
                this.currentSelectedTemplate.subject = instance.value.substring(0, startPos) +
                    `<${this.selectedField}>` +
                    instance.value.substring(endPos, instance.value.length);
            } else {
                this.currentSelectedTemplate.subject += this.myValue;
            }
            this.valueChanged();
        } else {
            let instance : any = this.templateEditor.instance;;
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
        const instance = this.templateEditor.instance;
        instance.repaint();
    }

    cancelEditTemplate() {
        if (this.newRecord) {
            this.currentSelectedTemplate = {};
        } else {
            this.templateList.forEach(row => {
                if (row.description == this.currentSelectedTemplate.description) {
                    this.currentSelectedTemplate = lodash.cloneDeep(this.currentSelectedTemplate);
                }
            });
        }
        this.recordEdited = false;
        this.newRecord = false;
        this.contentEdited = false;
        ($(this.editTemplateModal.nativeElement) as any).modal('hide');

    }

    // getEditorConfig() {

    //     let editorConfig = getDefaultHtmlEditorConfig();
    //     const items : any[] = this.genericNotificationTemplateService.getToolBarItems();
    //     items.push({
    //         "widget":  "dxButton",
    //         "options": {
    //             "text":        this.vari[0].INSERT_FIELD,
    //             "stylingMode": "outlined",
    //             "onClick":     () => {
    //                 // angular.element('#insertFieldModal').modal('show');
    //             }
    //         }
    //     });
    //     editorConfig.toolbar.items = items;
    //     editorConfig.height = 350;
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstance = instance.getQuillInstance();
    //         quillInstance.on('text-change', function (delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 this.contentEdited = true;
    //                 this.valueChanged();
    //             }
    //         });
    //         angular.element(`#templateEditorContainer .dx-quill-container`).on('focusin', function () {
    //             this.currentFocusElement = ELEMENT_TYPE.EDITOR;
    //         });
    //     };
    //     editorConfig.width = '100%';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.currentSelectedTemplate.content',
    //         "readOnly": 'vm.readOnly',
    //         "disabled": 'vm.readOnly'
    //     };
    //     return editorConfig;
    // }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.width = '100%';
        const items : any[] = this.genericNotificationTemplateService.getToolBarItems();
        items.push({
            "widget":  "dxButton",
            "options": {
                "text":        this.vari[0].INSERT_FIELD,
                "stylingMode": "outlined",
                "onClick":     () => {
                    ($(this.insertFieldModal.nativeElement) as any).modal('show');
                }
            }
        });
    
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.contentEdited = true;
                        this.valueChanged();
                    }
                }
            });
        }

        editorConfig.onFocusIn = (e) => {
            this.currentFocusElement = ELEMENT_TYPE.EDITOR;
        }

        setHtmlConfigToComponent(this.templateEditor, editorConfig);
    }


    subjectFocused() {
        this.currentFocusElement = ELEMENT_TYPE.SUBJECT;
    }

    editTemplate(template) {
        this.currentSelectedTemplate = lodash.cloneDeep(template);
        this.selectedField = '';
        this.newRecord = false;
        this.recordEdited = false;
        this.contentEdited = false;
        ($(this.editTemplateModal.nativeElement) as any).modal('show');
        setTimeout(()=> {
            this.currentSelectedTemplate.content = this.currentSelectedTemplate.contentText;
        });
    }

    showWarningMessage(message: string) {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    triggerDeleteTemplate(template ) {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('DO_YOU_WISH_TO_DELETE_THIS_NOTIFICATION_TEMPLATE'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO).then(pressedButton => {
            if (pressedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTemplateFromDb(template)
                    .then(() => {
                        setTimeout(()=>{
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

    deleteTemplateFromDb(template: ModGNotificationTemplate) {
        if (!template.gNotificationTemplatePk) {
            return Promise.resolve();
        } else {
            let params = {
                "template":     { ...template, "content": null },
                "businessUnit": this.userData.businessUnit
            };
           return firstValueFrom(this.genericNotificationTemplateService.deleteNotificationTemplate(params))
            .then((data) => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    message = message.replace('%moduleType%', data.moduleType);
                    message = message.replace('%recordType%', data.recordType);
                    return Promise.reject(message);
                } else {
                    return Promise.resolve();
                }
            });
        }
    }

    saveTemplateInDb(template: ModGNotificationTemplate) {
        let params : SaveNotificationTemplateDTO = {
            "template": {
                ...template,
            },
            "businessUnit": this.userData.businessUnit
        };
        if (this.contentEdited) {
        params['contentEdited'] = true;
        params['content'] = template.content;
        }
        params.template.content = null;
        return firstValueFrom(this.genericNotificationTemplateService.saveNotificationTemplate(params))
                .then(data => {
                    if (data.message) {
                       return Promise.reject(data.message);
                    } else {
                       return Promise.resolve(data.template);
                    }
                });
    }

    getNotificationTemplates() {
        let params : GetNotificationTemplateRequestDTO = {
            "moduleType":   this.moduleType,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.genericNotificationTemplateService.getNotificationTemplates(params))
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                }
            });
    }
}

