import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, ElementRef, signal, computed, effect, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import lodash, { merge } from 'lodash';
import { SaveNotificationTemplateDTO } from 'src/sm_client/app/common/dataservice/dto/saveNotificationTemplateDTO.model';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';
import { GNotificationTemplate } from 'src/sm_client/app/common/dataservice/domain/gNotificationTemplate.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { setHtmlConfigToComponent,getDefaultHtmlEditorConfig, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, makeModalResizableAndDraggable } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';


@Component({
    selector: 'tip-notification-template-find-form',
    templateUrl: './notificationTemplateFindForm.html',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class NotificationTemplateFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() shouldIncludeActionItem: boolean = false;
    @Input() templateDescriptionFromParent: string;
    @Input() moduleType: string;
    @Output() onOkClicked= new EventEmitter<NotificationTemplateFindFormEvent>();
    
    // Signal-based ready state pattern
    private activated = signal<boolean>(false);
    private showRequested = signal<boolean>(false);
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GNotificationTemplate> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild('notificationTemplateFindForm', { static: false }) notificationTemplateFindForm: ElementRef;
    @ViewChild('editTemplateModalFindForm', { static: false }) editTemplateModalFindForm: ElementRef;
    @ViewChild('insertFieldModalFindForm', { static: false }) insertFieldModalFindForm: ElementRef;
    @ViewChild('templateEditorContainerFindForm', { static: false }) templateEditorContainerFindForm: ElementRef;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    currentSelectedTemplate: GNotificationTemplate;
    notificationTemplate: {};
    templateList = signal<GNotificationTemplate[]>([]);
    template: GNotificationTemplate;
    insertFieldList: { displayKey: string; displayValue: string; }[];
    readOnly: boolean;
    recordEdited: boolean;
    newRecord: boolean;
    contentEdited: boolean;
    currentFocusElement: any;
    selectedField: string;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, private cdr: ChangeDetectorRef) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        
        // Effect to handle activation timing
        effect(() => {
            if (this.activated() && this.showRequested()) {
                this.showRequested.set(false);
                this.actualShowModal();
            }
        });
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.currentSelectedTemplate = {};
        this.insertFieldList = this.insertFieldList ? this.insertFieldList : [];
    }

    ngAfterViewInit() {
        makeModalResizableAndDraggable(this.notificationTemplateFindForm.nativeElement);
        makeModalResizableAndDraggable(this.editTemplateModalFindForm.nativeElement);
        this.setEditorConfig()
    }

    notificationTemplateGridClickOK() {
        this.clickCancel();
        this.onOkClicked.emit(this.currentSelectedTemplate);
    }

    notificationTemplateGridClickCancel() {
        this.clickCancel();
        this.clearFields();
    }

    clearFields() {
        this.notificationTemplate = {};
    }

    clickOnTemplate(template) {
        this.currentSelectedTemplate = lodash.cloneDeep(template);
    }

    activate() {
        // Initialize templateList signal if empty
        if (!this.templateList().length) {
            this.templateList.set([]);
        }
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
        } else if (this.moduleType == 'PLAN_APPR_TYPE_MFG' || this.moduleType == 'PLAN_APPR_TYPE_WO') {
            this.readOnly = !this.userData.menuAccessMap["MDfrmPlanningApprovalType953"] || this.userData.menuAccessMap["MDfrmPlanningApprovalType953"].accessType !== 'E';
        } else {
            this.readOnly = false;
        }
        this.currentSelectedTemplate = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.contentEdited = false;
        this.getNotificationTemplates().then(() => {
            this.setEditorConfig();
            if (this.templateList().length > 0) {
                let alreadySelectedTemplate = this.templateDescriptionFromParent ? this.templateList().find(element => element.description === this.templateDescriptionFromParent) : this.templateList()[0];
                if(isNullOrUndefined(alreadySelectedTemplate)) {
                    alreadySelectedTemplate = this.templateList()[0];
                }
                this.clickOnTemplate(alreadySelectedTemplate);
            }
            // Set activated signal when activation is complete
            this.activated.set(true);
        });
    }

    getBUUnspecificBusinessUnit() {
        // hard coded bu of "???" as conditional-format notification template is not bu specific
        return this.moduleType == new Enums().GRID_CONTAINERS_GENERIC_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE ? "???" : this.userData.businessUnit;
    }

    createNewTemplate() {
        this.currentSelectedTemplate = {
            "description":  '',
            "content":      '',
            "subject":      '',
            "fromEmail":    '',
            "moduleType":   this.moduleType,
            "businessUnit": this.getBUUnspecificBusinessUnit()
        };
        setTimeout(() => {
            this.repaint();
            ($(this.editTemplateModalFindForm.nativeElement) as any).modal('show');
        }, 0);
        this.newRecord = true;
        this.recordEdited = true;
        this.contentEdited = true;
    }

    repaint() {
        let instance = this.commentsHtmlEditorComponent.instance;
        instance.repaint();
    }

    copyTemplate() {
        this.currentSelectedTemplate = {
            ...this.currentSelectedTemplate,
            "description":             '',
            "gNotificationTemplatePk": 0,
        };
        this.newRecord = true;
        this.recordEdited = true;
        this.contentEdited = true;
    }

    validateAllFields() {
        let response = true;
        if (isNullOrEmpty(this.currentSelectedTemplate.description)) {
            this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_NOTIFICATION_DESCRIPTION'));
            response = false;
        } else if (isNullOrEmpty(this.currentSelectedTemplate.fromEmail)) {
            if (this.moduleType == 'INTERFACE') {
                this.currentSelectedTemplate.fromEmail = new Enums().GRID_CONTAINERS_GENERIC_NAMES.DEFUALT_FROM_EMAIL;
            } else {
                this.showWarningMessage(this.getVariMessage('PLEASE_ENTER_A_FROM_EMAIL'));
                response = false;
            }
        }
        return response;
    }

    saveEditTemplate() {
        if (this.validateAllFields()) {
            this.saveTemplateInDb(this.currentSelectedTemplate)
                .then((updatedTemplate: any) => {
                    if (this.newRecord) {
                        setTimeout(() => {
                            const currentList = this.templateList();
                            this.templateList.set([...currentList, updatedTemplate]);
                            this.currentSelectedTemplate = lodash.cloneDeep(updatedTemplate);
                        }, 0);
                    } else {
                        const currentList = this.templateList();
                        const updatedList = currentList.map(template => {
                            if (template.description == updatedTemplate.description && template.moduleType == updatedTemplate.moduleType) {
                                return merge(template, updatedTemplate);
                            }
                            return template;
                        });
                        this.templateList.set(updatedList);
                    }
                    this.cancelEditTemplate();
                }).catch(err => {
                    this.showWarningMessage(err);
                });
        }
    }

    insertFieldIntoText() {
        if (this.currentFocusElement == ELEMENT_TYPE.SUBJECT) {
            let instance : any = $('#notificationTemplateSubjectFindForm')[0];

            if (instance.selectionStart || instance.selectionStart == '0') {
                var startPos = instance.selectionStart;
                var endPos = instance.selectionEnd;
                this.currentSelectedTemplate.subject = instance.value.substring(0, startPos) +
                    `<${this.selectedField}>` +
                    instance.value.substring(endPos, instance.value.length);
            }
            this.valueChanged();
        } else {
            let instance = this.commentsHtmlEditorComponent.instance;
            let selectionObj = instance.getSelection();
            if (selectionObj && selectionObj.index != null && this.selectedField != 'CA/PA Description') {
                instance.delete(selectionObj.index, selectionObj.length);
                instance.insertText(selectionObj.index, `<${this.selectedField}>`,"size");
            } else {
                instance.insertText(instance.getLength(), `<${this.selectedField}>`,"size");
            }
            this.contentEdited = true;
            this.valueChanged();
        }
        this.hideInsertFieldModalFindForm();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    cancelEditTemplate() {
        if (this.newRecord) {
            this.currentSelectedTemplate = {};
        } else {
            this.templateList().forEach(row => {
                if (row.description == this.currentSelectedTemplate.description) {
                    this.currentSelectedTemplate = lodash.cloneDeep(this.currentSelectedTemplate);
                }
            });
        }
        this.recordEdited = false;
        this.newRecord = false;
        this.contentEdited = false;
        ($(this.editTemplateModalFindForm.nativeElement) as any).modal('hide');
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        const items : any= this.getToolBarItems();
        editorConfig.toolbar.items = items;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.contentEdited = true;
                    this.valueChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        editorConfig.onFocusIn = (e) => {
            this.currentFocusElement = ELEMENT_TYPE.EDITOR;
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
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
        ($(this.editTemplateModalFindForm.nativeElement) as any).modal('show');
        setTimeout(() => {
            this.currentSelectedTemplate.content = this.currentSelectedTemplate.contentText;
        });
    }

    getVariMessage(keyFori18nTranslation) {
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.lang[translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.lang[translatedi18nPropertyValue];
        }
        return translatedi18nPropertyValue;
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), new Enums().MESSAGE_DIALOG_BOX.OK);
    }

    saveTemplateInDb(template) {
        let params : SaveNotificationTemplateDTO = {
            "template":     lodash.cloneDeep(template),
            "businessUnit": this.getBUUnspecificBusinessUnit()
        };
        if (this.contentEdited) {
            params.contentEdited = true;
            params.content = template.content;
        }
        params.template.content = null;
        return new Promise((resolve, reject) => {
            this.angularDataService.saveNotificationTemplate(params)
                .subscribe(data => {
                    if (data.message) {
                        reject(data.message);
                    } else {
                        resolve(data.template);
                    }
                });
        });
    }

    getNotificationTemplates() {
        return new Promise((resolve) => {
        let params : GetNotificationTemplateRequestDTO = {
            "moduleType":   this.moduleType,
            "businessUnit": this.getBUUnspecificBusinessUnit()
        };
        return this.angularDataService.getNotificationTemplates(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.templateList.set(data.notificationTemplateList ? data.notificationTemplateList : []);
                }
                resolve('');
            });
        });
    }

    trackTabBy(item : GNotificationTemplate) {
		return item.description;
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
                { 'displayKey': 'CORRECT.CA_DATE_REQ', 'displayValue': 'Date Response Due' },
                { 'displayKey': 'CORRECT.CA_EXTENSION', 'displayValue': 'Date Extended' },
                { 'displayKey': 'CORRECT.CUSTOMER_NUMBER', 'displayValue': 'Customer Number' },
                { 'displayKey': 'CORRECT.CUSTOMER_CANUMBER', 'displayValue': 'Customer CA Number' },
                { 'displayKey': 'CORRECT.CA_CONTRACT', 'displayValue': 'Contract' },
                { 'displayKey': 'CORRECT.CA_PRIORITY', 'displayValue': 'Priority' },
                { 'displayKey': 'CORRECT.CA_END_ITEM_SN', 'displayValue': 'CA End Item SN' },
                { 'displayKey': 'CORRECT.CA_DRAW_NUM', 'displayValue': 'Drawing Number' },
                { 'displayKey': 'CORRECT.CA_DRAW_REV', 'displayValue': 'Drawing Revision' },
                { 'displayKey': 'CORRECT.DATE_EFFECTIVENESS_DUE', 'displayValue': 'Date Effectiveness Due' },
                { 'displayKey': 'Task Code', 'displayValue': 'Task Code' },
                { 'displayKey': 'Task Description', 'displayValue': 'Task Description' },
                { 'displayKey': 'CA/PA Description', 'displayValue': 'Corrective Action / Preventive Action Description' },
                { 'displayKey': 'Task Sequence', 'displayValue': 'Task Sequence' },
                { 'displayKey': 'Task Assigned To', 'displayValue': 'Task Assigned To' },
                { 'displayKey': 'Task Assigned to Details', 'displayValue': 'Task Assigned to Details' },
                { 'displayKey': 'CA_TASK_PLAN.DATE_EXTENDED', 'displayValue': 'Task Date Extended' },
                { 'displayKey': 'CA_TASK_PLAN.DATE_ACTION_DUE', 'displayValue': 'Task Date Action Due' },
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
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' },
                { 'displayKey': 'NONCONFORM.CUSTOMER_NUMBER', 'displayValue': 'Customer Number' },
                { 'displayKey': 'NONCONFORM.NC_LOT_QTY', 'displayValue': 'Lot Qty' },
                { 'displayKey': 'NONCONFORM.NC_QTY_INSP', 'displayValue': 'Inspected Quantity' },
                { 'displayKey': 'NONCONFORM.NC_DRAW_NUM', 'displayValue': 'Drawing Number' },
                { 'displayKey': 'NONCONFORM.NC_DRAW_REV', 'displayValue': 'Drawing Revision' },
                { 'displayKey': 'NONCONFORM.NC_FACTORY_CODE', 'displayValue': 'Factory Code' },
                { 'displayKey': 'NONCONFORM.NC_TOOL_NUM', 'displayValue': 'Asset Number' },
                { 'displayKey': 'NONCONFORM.FRACAS_IDENTIFIER', 'displayValue': 'Fracas Identifier' },
                { 'displayKey': 'NONCONFORM.CUSTOMER_NCNUMBER', 'displayValue': 'Customer NC Number' },
                { 'displayKey': 'NONCONFORM.WORK_CENTER', 'displayValue': 'Work Center' },
                { 'displayKey': 'Task Code', 'displayValue': 'Task Code' },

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
                { 'displayKey': 'DM_DOCUMENT.DOC_AUTHOR', 'displayValue': 'Author' },
                { 'displayKey': 'DM_DOCUMENT.WHO_MODIFIED', 'displayValue': 'Revised By' },
                { 'displayKey': 'WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL', 'displayValue': 'Revised By Details' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' },
                { 'displayKey': 'DM_DOCUMENT.CHECKEDOUT_BY', 'displayValue': 'Checked out By' },
                { 'displayKey': 'DM_DOCUMENT.DATE_CHECKEDOUT', 'displayValue': 'Date Checked Out' },
                { 'displayKey': 'DM_DOCUMENT.PROJECT', 'displayValue': 'Project' },
                { 'displayKey': 'DM_DOCUMENT.DM_CATEGORY', 'displayValue': 'DM Category' },
                { 'displayKey': 'DM_DOCUMENT.DEPT_NUMBER', 'displayValue': 'Dept Number' },
                { 'displayKey': 'DM_DOCUMENT.DOCUMENT_IDENTIFIER', 'displayValue': 'Identifier' },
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
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' },
                { 'displayKey': 'CH_IDENTIFICATION.REPORTED_BY_NAME', 'displayValue': 'Reported By Name' },
                { 'displayKey': 'CH_IDENTIFICATION.REPORTED_BY_OCCUP', 'displayValue': 'Reported By Title/Occupation' },
                { 'displayKey': 'CH_IDENTIFICATION.REPORTED_BY_EMAIL', 'displayValue': 'Reported By Email' },
                { 'displayKey': 'CH_IDENTIFICATION.CH_QTY_CH', 'displayValue': 'Complaint Qty' },
                { 'displayKey': 'CH_IDENTIFICATION.CH_LOT_QTY', 'displayValue': 'Lot Qty' },
                { 'displayKey': 'CH_IDENTIFICATION.CH_DATE_AWARE', 'displayValue': 'Date Aware' },
                { 'displayKey': 'CH_IDENTIFICATION.SOURCE_CODE', 'displayValue': 'Source Code' },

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
                { 'displayKey': 'CUSTOMER_NUMBER', 'displayValue': 'Customer Number' },
                { 'displayKey': 'LOCATION_CODE', 'displayValue': 'Location Code' },
                { 'displayKey': 'PART_NUMBER', 'displayValue': 'Part Number' },
                { 'displayKey': 'MODEL_NUMBER', 'displayValue': 'Model Number' },
                { 'displayKey': 'MANUFACTURER_SERIAL_NUMBER', 'displayValue': 'Manufacturer Serial Number' }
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
        if (moduleType == 'INT_WO_ROUTE') {
            return [
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Part Revision', 'displayValue': 'Part Revision' },
                { 'displayKey': 'MRP Revision', 'displayValue': 'MRP Revision' },
                { 'displayKey': 'Alternate', 'displayValue': 'Alternate' },
                { 'displayKey': 'Date Released', 'displayValue': 'Date Released' }
            ];
        }
        if (moduleType == 'APQ') {
            return [
                { 'displayKey': 'APQ Number', 'displayValue': 'APQ Number' },
                { 'displayKey': 'APQ Type', 'displayValue': 'APQ Type' },
                { 'displayKey': 'APQ Status', 'displayValue': 'APQ Status' },
                { 'displayKey': 'Date Created', 'displayValue': 'Date Created' },
                { 'displayKey': 'Supplier Number', 'displayValue': 'Supplier Number' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'PO Number', 'displayValue': 'PO Number' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'Owner', 'displayValue': 'Owner' },
                { 'displayKey': 'Date Due', 'displayValue': 'Date Due' },
                { 'displayKey': 'Date Extended', 'displayValue': 'Date Extended' },
                { 'displayKey': 'Date Modified', 'displayValue': 'Date Modified' },
                { 'displayKey': 'Who Modified', 'displayValue': 'Who Modified' },
                { 'displayKey': 'Who Modified Details', 'displayValue': 'Who Modified Details' },
                { 'displayKey': 'APQ Who Resp', 'displayValue': 'APQ Who Resp' },
                { 'displayKey': 'APQ Who Resp Details', 'displayValue': 'APQ Who Resp Details' },
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'Task Code', 'displayValue': 'Task Code' },
                { 'displayKey': 'Task Description', 'displayValue': 'Task Description' },
                { 'displayKey': 'Task Due Date', 'displayValue': 'Task Due Date' }
            ];
        }
        if (moduleType == 'FME') {
            return [
                { 'displayKey': 'FME Number', 'displayValue': 'FME Number' },
                { 'displayKey': 'FME Type', 'displayValue': 'FME Type' },
                { 'displayKey': 'FME Status', 'displayValue': 'FME Status' },
                { 'displayKey': 'Date Created', 'displayValue': 'Date Created' },
                { 'displayKey': 'Supplier Number', 'displayValue': 'Supplier Number' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'PO Number', 'displayValue': 'PO Number' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'Owner', 'displayValue': 'Owner' },
                { 'displayKey': 'Date Due', 'displayValue': 'Date Due' },
                { 'displayKey': 'Date Extended', 'displayValue': 'Date Extended' },
                { 'displayKey': 'Date Modified', 'displayValue': 'Date Modified' },
                { 'displayKey': 'Who Modified', 'displayValue': 'Who Modified' },
                { 'displayKey': 'Who Modified Details', 'displayValue': 'Who Modified Details' },
                { 'displayKey': 'FME Who Resp', 'displayValue': 'FME Who Resp' },
                { 'displayKey': 'FME Who Resp Details', 'displayValue': 'FME Who Resp Details' },
                { 'displayKey': 'Task Item', 'displayValue': 'Task Item' },
                { 'displayKey': 'Task Functions', 'displayValue': 'Task Functions' },
                { 'displayKey': 'Task Requirements', 'displayValue': 'Task Requirements' },
                { 'displayKey': 'Task Failure Mode', 'displayValue': 'Task Failure Mode' },
                { 'displayKey': 'Task Effects', 'displayValue': 'Task Effects' },
                { 'displayKey': 'Task Severity', 'displayValue': 'Task Severity' },
                { 'displayKey': 'Task Class', 'displayValue': 'Task Class' },
                { 'displayKey': 'Task Causes', 'displayValue': 'Task Causes' },
                { 'displayKey': 'Task Prevention Control', 'displayValue': 'Task Prevention Control' },
                { 'displayKey': 'Task Occurrence', 'displayValue': 'Task Occurrence' },
                { 'displayKey': 'Task Detection Control', 'displayValue': 'Task Detection Control' },
                { 'displayKey': 'Task Detection', 'displayValue': 'Task Detection' },
                { 'displayKey': 'Task CA Required', 'displayValue': 'Task CA Required' },
                { 'displayKey': 'Task CA Number', 'displayValue': 'Task CA Number' },
                { 'displayKey': 'Task CA Status', 'displayValue': 'Task CA Status' },
                { 'displayKey': 'Task RPN', 'displayValue': 'Task RPN' },
                { 'displayKey': 'Task Action', 'displayValue': 'Task Action' },
                { 'displayKey': 'Task Assigned To', 'displayValue': 'Task Assigned To' },
                { 'displayKey': 'Task Assigned To Details', 'displayValue': 'Task Assigned To Details' },
                { 'displayKey': 'Task Due Date', 'displayValue': 'Task Due Date' },
                { 'displayKey': 'Task Date Extended', 'displayValue': 'Task Date Extended' },
                { 'displayKey': 'Task Re-Evaluation Severity', 'displayValue': 'Task Re-Evaluation Severity' },
                { 'displayKey': 'Task Re-Evaluation Occurrence', 'displayValue': 'Task Re-Evaluation Occurrence' },
                { 'displayKey': 'Task Re-Evaluation Detection', 'displayValue': 'Task Re-Evaluation Detection' },
                { 'displayKey': 'Task Next Escalation Due Date', 'displayValue': 'Task Next Escalation Due Date' },
                { 'displayKey': 'Task Last Escalation ID', 'displayValue': 'Task Last Escalation ID' },
                { 'displayKey': 'Task Date Completed', 'displayValue': 'Task Date Completed' },
                { 'displayKey': 'Task Completed By', 'displayValue': 'Task Completed By' },
                { 'displayKey': 'Business Unit', 'displayValue': 'Business Unit' },
                { 'displayKey': 'FME Summary', 'displayValue': 'FME Summary' },
            ];
        }

        if (moduleType == 'CM') {
            return [
                { 'displayKey': 'CM Number', 'displayValue': 'CM Number' },
                { 'displayKey': 'CM Type', 'displayValue': 'CM Type' },
                { 'displayKey': 'CM Status', 'displayValue': 'CM Status' },
                { 'displayKey': 'Date Created', 'displayValue': 'Date Created' },
                { 'displayKey': 'Supplier Number', 'displayValue': 'Supplier Number' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'PO Number', 'displayValue': 'PO Number' },
                { 'displayKey': 'Project', 'displayValue': 'Project' },
                { 'displayKey': 'Owner', 'displayValue': 'Owner' },
                { 'displayKey': 'Date Due', 'displayValue': 'Date Due' },
                { 'displayKey': 'Date Extended', 'displayValue': 'Date Extended' },
                { 'displayKey': 'Date Modified', 'displayValue': 'Date Modified' },
                { 'displayKey': 'Who Modified', 'displayValue': 'Who Modified' },
                { 'displayKey': 'Who Modified Details', 'displayValue': 'Who Modified Details' },
                { 'displayKey': 'CM Who Resp', 'displayValue': 'CM Who Resp' },
                { 'displayKey': 'CM Who Resp Details', 'displayValue': 'CM Who Resp Details' },
                { 'displayKey': 'Record Link', 'displayValue': 'Record Link' },
                { 'displayKey': 'Task Code', 'displayValue': 'Task Code' },
                { 'displayKey': 'Task Description', 'displayValue': 'Task Description' },
                { 'displayKey': 'Task Due Date', 'displayValue': 'Task Due Date' },
                { 'displayKey': 'Business Unit', 'displayValue': 'Business Unit' },
                { 'displayKey': 'CM Summary', 'displayValue': 'CM Summary' }
            ];
        }

        if (moduleType == 'INTERFACE') {
            return [
                { 'displayKey': 'INTERFACE_PROFILE', 'displayValue': 'Interface Profile' },
                { 'displayKey': 'AGENT_NAME', 'displayValue': 'Agent Name' },
                { 'displayKey': 'AGENT_STATUS', 'displayValue': 'Agent Status' },
                { 'displayKey': 'ERROR_CODE', 'displayValue': 'Error Code' },
                { 'displayKey': 'RECORD_STATUS', 'displayValue': 'Record Status' },
                { 'displayKey': 'ERROR_MSG', 'displayValue': 'Error Message' },
                { 'displayKey': 'TRANS_TYPE', 'displayValue': 'Transaction Type' }
            ];
        }

        if (moduleType == 'FM') {
            return [
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Serial Number', 'displayValue': 'Serial Number' },
                { 'displayKey': 'Interval Hours Warn', 'displayValue': 'Interval Hours Warn' },
                { 'displayKey': 'Interval Current Hours', 'displayValue': 'Interval Current Hours' },
                { 'displayKey': 'Life Limit Hours Warn', 'displayValue': 'Life Limit Hours Warn' },
                { 'displayKey': 'Life Limit Hours', 'displayValue': 'Life Limit Hours' },
                { 'displayKey': 'Total Hours', 'displayValue': 'Total Hours' },
                { 'displayKey': 'Interval Use Warn', 'displayValue': 'Interval Use Warn' },
                { 'displayKey': 'Interval Current Use', 'displayValue': 'Interval Current Use' },
                { 'displayKey': 'Life Limit Use Warn', 'displayValue': 'Life Limit Use Warn' },
                { 'displayKey': 'Life Limit Use', 'displayValue': 'Life Limit Use' },
                { 'displayKey': 'Total Use', 'displayValue': 'Total Use' },
                { 'displayKey': 'Segment Name', 'displayValue': 'Segment Name' },
                { 'displayKey': 'Segment Type', 'displayValue': 'Segment Type' },
                { 'displayKey': 'Segment Style', 'displayValue': 'Segment Style' },
                { 'displayKey': 'Segment Interval Hours Warn', 'displayValue': 'Segment Interval Hours Warn' },
                { 'displayKey': 'Segment Interval Current Hours', 'displayValue': 'Segment Interval Current Hours' },
                { 'displayKey': 'Segment Life Limit Hours Warn', 'displayValue': 'Segment Life Limit Hours Warn' },
                { 'displayKey': 'Segment Life Limit Hours', 'displayValue': 'Segment Life Limit Hours' },
                { 'displayKey': 'Segment Total Hours', 'displayValue': 'Segment Total Hours' },
                { 'displayKey': 'Segment Interval Use Warn', 'displayValue': 'Segment Interval Use Warn' },
                { 'displayKey': 'Segment Interval Current Use', 'displayValue': 'Segment Interval Current Use' },
                { 'displayKey': 'Segment Life Limit Use Warn', 'displayValue': 'Segment Life Limit Use Warn' },
                { 'displayKey': 'Segment Life Limit Use', 'displayValue': 'Segment Life Limit Use' },
                { 'displayKey': 'Segment Total Use', 'displayValue': 'Segment Total Use' },
                { 'displayKey': 'Sysdate', 'displayValue': 'Sysdate' },
                { 'displayKey': 'Current User', 'displayValue': 'Current User' }
            ];
        }

        if (moduleType == new Enums().GRID_CONTAINERS_GENERIC_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE) {
            return [
                { 'displayKey': 'Cooler Expiration Date', 'displayValue': 'Cooler Expiration Date' },
                { 'displayKey': 'Inventory Item Number', 'displayValue': 'Inventory Item Number' },
                { 'displayKey': 'Operation Code', 'displayValue': 'Operation Code' },
                { 'displayKey': 'Operation Status', 'displayValue': 'Operation Status' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Remaining Cooler Minutes', 'displayValue': 'Remaining Cooler Minutes' },
                { 'displayKey': 'Room Temperature Expiration Date', 'displayValue': 'Room Temperature Expiration Date' },
                { 'displayKey': 'Shelf Life Expiration Date', 'displayValue': 'Shelf Life Expiration Date' },
                { 'displayKey': 'Step Order', 'displayValue': 'Step Order' },
                { 'displayKey': 'Sub Step Order', 'displayValue': 'Sub Step Order' },
                { 'displayKey': 'Time Lapse Expiration Date', 'displayValue': 'Time Lapse Expiration Date' },
                { 'displayKey': 'Time Lapse Warning', 'displayValue': 'Time Lapse Warning' },
                { 'displayKey': 'Work Center', 'displayValue': 'Work Center' },
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' }
            ];
        }

        if (moduleType == 'RSK') {
            return [
                { 'displayKey': 'RSK Number', 'displayValue': 'RSK Number' },
                { 'displayKey': 'RSK Status', 'displayValue': 'RSK Status' },
                { 'displayKey': 'Business Unit', 'displayValue': 'Business Unit' },
                { 'displayKey': 'Assign To', 'displayValue': 'Assign To' },
                { 'displayKey': 'Assign To Details', 'displayValue': 'Assign To Details' },
                { 'displayKey': 'Date Modified', 'displayValue': 'Date Modified' },
                { 'displayKey': 'Revised By', 'displayValue': 'Revised By' },
                { 'displayKey': 'Revised By Details', 'displayValue': 'Revised By Detail' },
                { 'displayKey': 'WITH_COMMENTS', 'displayValue': 'Comments' },
                { 'displayKey': 'RSK Summary', 'displayValue': 'RSK Summary' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Task Code', 'displayValue': 'Task Code' },
                { 'displayKey': 'Task_Description', 'displayValue': 'Task Description' },
                { 'displayKey': 'RSK Date Due', 'displayValue': 'RSK Date Due' },
                { 'displayKey': 'Task Date Due', 'displayValue': 'Task Date Due' }
            ];
        }

        if (moduleType == 'OPERATION_CODE') {
            let insertFieldList = [
                { 'displayKey': 'Approval Group', 'displayValue': 'Approval Group' },
                { 'displayKey': 'Operation Code', 'displayValue': 'Operation Code' },
                { 'displayKey': 'Operation Status', 'displayValue': 'Operation Status' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Step Order', 'displayValue': 'Step Order' },
                { 'displayKey': 'Sub Step Order', 'displayValue': 'Sub Step Order' },
                { 'displayKey': 'Work Center', 'displayValue': 'Work Center' },
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' }
            ];
            if (this.shouldIncludeActionItem) {
                insertFieldList.unshift({ 'displayKey': 'Action Item #', 'displayValue': 'Action Item #' });
            }

            return insertFieldList;
        }

        if (moduleType == 'SFE') {
            return [
                { 'displayKey': 'Action Item Number', 'displayValue': 'Action Item Number' },
                { 'displayKey': 'Action Item Summary', 'displayValue': 'Action Item Summary' },
                { 'displayKey': 'Action Item Text', 'displayValue': 'Action Item Text' },
                { 'displayKey': 'Operation Code', 'displayValue': 'Operation Code' },
                { 'displayKey': 'Operation Status', 'displayValue': 'Operation Status' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Step Order', 'displayValue': 'Step Order' },
                { 'displayKey': 'Sub Step Order', 'displayValue': 'Sub Step Order' },
                { 'displayKey': 'Work Center', 'displayValue': 'Work Center' },
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' }
            ];
        }

        if (moduleType == 'PLAN_APPR_TYPE_MFG') {
            return [
                { 'displayKey': 'Plan Number', 'displayValue': 'Plan Number' },
                { 'displayKey': 'Plan Revision', 'displayValue': 'Plan Revision' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Part Description', 'displayValue': 'Part Description' },
                { 'displayKey': 'Part Revision', 'displayValue': 'Part Revision' },
                { 'displayKey': 'Business Unit', 'displayValue': 'Business Unit' },
                { 'displayKey': 'Responsible for Approval', 'displayValue': 'Responsible for Approval' },
                { 'displayKey': 'Routing Number', 'displayValue': 'Routing Number' },
                { 'displayKey': 'MRP Revision', 'displayValue': 'MRP Revision' },
                { 'displayKey': 'Alternate', 'displayValue': 'Alternate' },
                { 'displayKey': 'Change Comments', 'displayValue': 'Change Comments' },
                { 'displayKey': 'Planning Approval Type', 'displayValue': 'Planning Approval Type' },
                { 'displayKey': 'Planning Type', 'displayValue': 'Planning Type' },
                { 'displayKey': 'Planner', 'displayValue': 'Planner' },
                { 'displayKey': 'Part Group', 'displayValue': 'Part Group' },
                { 'displayKey': 'Product Group', 'displayValue': 'Product Group' },
                { 'displayKey': 'Commodity Code', 'displayValue': 'Commodity Code' },
                { 'displayKey': 'End Use / Part Model', 'displayValue': 'End Use / Part Model' }
            ];
        }

        if (moduleType == 'PLAN_APPR_TYPE_WO') {
            return [
                { 'displayKey': 'Work Order', 'displayValue': 'Work Order' },
                { 'displayKey': 'Work Order Qty', 'displayValue': 'Work Order Qty' },
                { 'displayKey': 'Change Event Number', 'displayValue': 'Change Event' },
                { 'displayKey': 'Plan Number', 'displayValue': 'Plan Number' },
                { 'displayKey': 'Plan Revision', 'displayValue': 'Plan Revision' },
                { 'displayKey': 'Part Number', 'displayValue': 'Part Number' },
                { 'displayKey': 'Part Description', 'displayValue': 'Part Description' },
                { 'displayKey': 'Part Revision', 'displayValue': 'Part Revision' },
                { 'displayKey': 'Business Unit', 'displayValue': 'Business Unit' },
                { 'displayKey': 'Responsible for Approval', 'displayValue': 'Responsible for Approval' },
                { 'displayKey': 'Routing Number', 'displayValue': 'Routing Number' },
                { 'displayKey': 'MRP Revision', 'displayValue': 'MRP Revision' },
                { 'displayKey': 'Alternate', 'displayValue': 'Alternate' },
                { 'displayKey': 'Change Comments', 'displayValue': 'Change Comments' },
                { 'displayKey': 'Planning Approval Type', 'displayValue': 'Planning Approval Type' },
                { 'displayKey': 'Planning Type', 'displayValue': 'Planning Type' },
                { 'displayKey': 'Planner', 'displayValue': 'Planner' },
                { 'displayKey': 'Part Group', 'displayValue': 'Part Group' },
                { 'displayKey': 'Product Group', 'displayValue': 'Product Group' },
                { 'displayKey': 'Commodity Code', 'displayValue': 'Commodity Code' },
                { 'displayKey': 'End Use / Part Model', 'displayValue': 'End Use / Part Model' }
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
            {
                "widget":  "dxButton",
                "options": {
                    "text":        this.lang.INSERT_FIELD,
                    "stylingMode": "outlined",
                    "onClick":     () => {
                        ($(this.insertFieldModalFindForm.nativeElement) as any).modal('show');
                    }
                }
            }
        ];
    }

    prepareGridInfo() {
		let gridContainer = 'notificationTemplateFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'findFormValue',
                "caption":   this.lang.FIND_FORM_FIELD
            }
        ];

        return columns;
    }

    clickOK() {
        this.onOkClicked.emit(this.currentSelectedTemplate);
        ($(this.notificationTemplateFindForm.nativeElement) as any).modal('hide');
    }

    clickCancel() {
        ($(this.notificationTemplateFindForm.nativeElement) as any).modal('hide');
    }

    showFindForm(multiSelect?: boolean) {
        this.multiSelect = multiSelect ? multiSelect : false;
        if (this.moduleType) {
            this.showRequested.set(true);
            this.activated.set(false); // Reset activation state
            this.activate();
        }
    }
    
    private actualShowModal() {
        ($(this.notificationTemplateFindForm.nativeElement) as any).modal('show');
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    hideInsertFieldModalFindForm(): void {
        hideModal(this.insertFieldModalFindForm.nativeElement);
    }
}

type FindFormDataType = {
    findFormValue?: string;
}

const ELEMENT_TYPE = {
    "EDITOR":  'editor',
    "SUBJECT": 'subject',
};

export type NotificationTemplateFindFormEvent = GNotificationTemplate;