import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmCommonCriteriaFormViewService } from './amCommonCriteriaFormView.service';
import { AmCommonCriteriaDomain } from '../amCommonCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate} from 'src/sm_client/app/utils/dateUtils';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { AmCommCrit, ExtendedAmCommCrit } from 'src/sm_client/app/common/dataservice/domain/amCommCrit.model';
import { TipAuditTrailComponent } from '../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AmCommonCriteriaHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amCommonCriteriaHistRequestDTO.model';
import { AuditCommonCriteriaUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditCommonCriteriaUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { CommonCriteriaValidationInterface } from 'src/sm_client/app/interfaces/commonCriteriaValidation.interface';
import { AmCommonCriteriaCommonController } from '../amCommonCriteriaCommon.controller';
import { AmCommonCriteriaService } from '../amCommonCriteria.service';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'am-common-criteria-form-view',
    templateUrl: './amCommonCriteriaFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipAttachmentBarComponent,
    GridComponent,
    DxHtmlEditorModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule
  ]
})
export class AmCommonCriteriaFormView extends AmCommonCriteriaCommonController implements OnInit, OnDestroy, CommonCriteriaValidationInterface<ExtendedAmCommCrit> {
    amCommonCriteriaFormViewService: AmCommonCriteriaFormViewService;
    angularDataService: AngularDataService;
    domain: AmCommonCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: ExtendedAmCommCrit;
    readOnly: boolean;
    skillLevelDesc: string;
    skillLevelList: GInspSkillLevel[];
    expanded: boolean;
    edInstance: any;
    dmTemplateAttachmentSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    auditTextAttachSettings: TipAttachmentSettings;
    memoLoading: boolean = false;
    skillLevelElementArrayList: string[];
    isToolNumberDisable: boolean;
    critDate: string;
    validData: boolean;
    lookupObj: any;
    gridInfo: GridInfo<AmCommCrit> = {};
    auditMemoText: string;
    allAttachment: TipAttachmentBarComponent[];
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(TipAuditTrailComponent) auditTrailComponent: TipAuditTrailComponent;
    @ViewChild("dmAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("auditTrailAttachment") auditTextAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("auditCommentsHtmlEditor") auditCommentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild('auditTrailModal', { static: false }) auditTrailElement: ElementRef;
    @ViewChild('historyGrid') historyGrid: GridComponent;
    constructor(amCommonCriteriaFormViewService: AmCommonCriteriaFormViewService, angularDataService: AngularDataService,
        amCommonCriteriaDomain: AmCommonCriteriaDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, amCommonCrteriaService: AmCommonCriteriaService, router: Router) {
        super("amCommonCriteriaFormView", angularDataService, navigationService, amCommonCriteriaDomain, tipSharedService, amCommonCrteriaService, router);
        this.amCommonCriteriaFormViewService = amCommonCriteriaFormViewService;
        this.domain = amCommonCriteriaDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.setMemoAndAttachment();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars(this.allAttachment)
             .then(() => {
                this.setMemoAndAttachment();
             });
        });
    }
    ngAfterViewInit(): void {  
        this.setEditorConfig();
        this.setAuditEditorConfig();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'amCommCriteriaHistoryGridContainer',
            "gridConfig":       this.getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.amCommonCriteriaFormViewService.getGridColumns(this.lang())),
            "gridData":         []
        }
    }
    getDefaultFindFormGridConfig(gridContainer: string, columns: TipGridColumn[], multiSelect?: boolean) {
        let gridConfig = GridComponent.getGridDefaultConfig(gridContainer);   
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": multiSelect ? 'multiple' : 'single'
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let rowdata = e.component.getSelectedRowsData()[0];
                if (rowdata) {
                    this.loadAuditInstructionMemoText(rowdata);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadAuditInstructionMemoText(e.data);
            }
        };
        return gridConfig;
    }
    removeHeadAndBodyTagsFromHTML ( memoText: string ) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }
    saveRecord () {
        if ( this.domain.isRecordEdited() ) {
            this.record.instText = this.removeHeadAndBodyTagsFromHTML( this.record.instText );
            this.record.reviewText = this.removeHeadAndBodyTagsFromHTML( this.record.reviewText );
            if ( this.domain.isNewRecord() ) {
                if ( !this.record.critCode || this.record.critCode.trim() == '' ) {
                    let warningMessage = this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                     return;
                }
            }
            this.domain.userAcceptedWarnings = [];
            this.saveData();
        }
    }
    saveData() {    
        TipAttachmentBarComponent.saveAttachmentBars(this.allAttachment).then(() => {
            // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
            let params: AuditCommonCriteriaUpdateRequestDTO = {
                "auditCommonCriteria": this.record,
                "businessUnit":        this.userData.businessUnit,
                "memoText":            this.domain.memoText,
                "memoTextEdited":      this.domain.memoTextEdited,
                "isDeleting":          false,
                "histReactivate":      this.domain.histReactivate
            };
            this.amCommonCriteriaFormViewService.saveAmCommonCriteria( params ).subscribe( data =>{
                // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                        let warningMessage = this.lang()[data.message];
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else if ( data.message == "AM_CRIT_NOT_FOUND" ) {
                        let warningMessage = this.lang()[data.message];
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else if (data.message == "USE_AM_COMM_HISTORY") {
                        let warningYesNoMessage = this.lang()[data.message];
                        this.messageDialogBoxService.show(warningYesNoMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if(response == MESSAGE_DIALOG_BOX.YES) {
                                //todo
                            }
                        })
                     } else {
                        this.handleValidationErrors( data.message );
                    }
                } else {
                    this.updateDmWhereUsedList();
                    this.record = lodash.cloneDeep(data.auditCommonCriteria);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                    this.domain.clearFlags();
                }
            } );
        });
    }
    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            let warningMessage = this.getVariMessage( message );
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '' ;
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];
            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";
            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    //
                    ekey = errors[key][1];
                    str = this.lang()[ekey];
                    dkey = this.lookupObj[key];
                    errorMsg += ( str.replace( "%1%", this.lang()[dkey] ) + '\n' );
                    if ( this.domain.focusId == "" ) {
                        this.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.domain.savedDataWarningMsgs.push( pair );
                }
            } );
            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                let warningMessage = errorMsg;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.domain.savedDataWarningMsgs.length > 0 ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }
    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];
            this.domain.focusId = key;
            let createWarningMessage = this.lang()[ekey];
            let warningYesNoMessage = createWarningMessage.replace( "%1%", this.lang()[dkey] );
            this.messageDialogBoxService.show(warningYesNoMessage, MESSAGE_DIALOG_BOX.YESNO);
            return false;
        } else {
            // TODO: Fix hlog usage - $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveData();
            return true;
        }
    }
    filterBy(record: ExtendedAmCommCrit, item: ExtendedAmCommCrit) {
        return item.critSn == record.critSn;
    }
    loadDescriptionListsData () {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        return new Promise<boolean>((resolve) => {
            this.amCommonCriteriaFormViewService.getAmCriteriaDropDownInfo().subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else {
                    this.skillLevelList = data.skillLevelList;
                    this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                    this.skillLevelElementArrayList.sort();
                    resolve(true);
                }
            } );
        })
    }
    generateElementArrayFromObjects ( objectArrayToBeConverted: GInspSkillLevel[], resultElementArrayList: string[] , fieldName: string ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
        }
    }
    setMemoAndAttachment() {
        this.loadInstructionMemoText();
        this.getAttachmentSettings();
    }
    getAttachmentSettings() {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          this.readOnly,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(this.record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(this.record, 'attachmentGrpTemplate', 0),
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        };
        this.instructionAttachSettings = {
            "isViewOnly":          this.readOnly,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        lodash.get(this.record, 'businessUnit', ''),
            "attachmentGrp":       lodash.get(this.record, 'attachmentGrp', 0),
            "viewingDoc":          false,
            "excludeDocRev":       true
        };
        this.auditTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };
        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.auditTextAttachSettings);
        this.allAttachment = [this.dmTemplateAttachmentBar, this.instructionAttachmentBar, this.auditTextAttachmentBar];
    }
    dmTemplateAttachmentSaveEvent ( attachmentGrp: number ) {
        this.record.attachmentGrpTemplate = attachmentGrp;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }
    instAttachmentSaveEvent ( attachmentGrp: number ) {
        this.record.attachmentGrp = attachmentGrp;
        this.codeMaintenanceFormViewComponent.valueChanged();``
    }
    skillLevelChanged (val: string) {
        this.record.skillLevel = val;
        this.populateDescriptionField(this.skillLevelList );
        this.codeMaintenanceFormViewComponent.valueChanged();
    }
    loadInstructionMemoText () {
        // crit instruction
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         this.record.instMtsn,
            "businessUnit": this.record.businessUnit
        };
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            this.amCommonCriteriaFormViewService.getMemoText( memoTextReqDto )
               .subscribe( data => {
                   // TODO: Fix hlog usage - $log.info("getMemoText results: ", data);
                   if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                       this.setCommentsElement(data.memoHtml);
                   } else {
                       this.setCommentsElement("");
                   }
               });
       } else {
            this.setCommentsElement("");
       }
    }
    loadAuditInstructionMemoText (rowData: AmCommCrit) {
        let memoTextReqDto: MemoRequestDTO ={
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.auditTextAttachSettings.businessUnit = rowData.businessUnit;
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.amCommonCriteriaFormViewService.getMemoText( memoTextReqDto )
                .subscribe( data => {
                    this.setAuditCommentsElement(data.memoHtml);
                } );
        } else {
            this.setAuditCommentsElement("");
        }
    }
    setCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.domain.memoText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }
    setAuditCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.auditMemoText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }
    convertToDecimalPlaces ( fieldValue: any ) {
        if ( fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && fieldValue !== '' && this.record.minimumDecimalPrecision != null && this.record.minimumDecimalPrecision > 0 ) {
            return parseFloat( fieldValue ).toFixed( this.record.minimumDecimalPrecision );
        }
        return fieldValue;
    }
    populateDescriptionField ( listOfObjects: GInspSkillLevel[] ) {
        let val = lodash.find(listOfObjects, {skillLevel: this.record.skillLevel});
        // TODO: Fix hlog usage - $log.info( "populateDescriptionField: ", val );
        this.skillLevelDesc = val ?  val.skillDesc : "";
    }
    getFieldValue ( fieldName, value, indexField, listOfObjects ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( function ( item ) {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        // TODO: Fix hlog usage - $log.info( "getFieldValue: ", val );
        return val;
    }
    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.edInstance.option('height', '1000px');
        } else {
            this.edInstance.option('height', '150px');
        }
    }
    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            this.edInstance = e.component;
            let quillInstane = this.edInstance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.commentsUpdated();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
    setAuditEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {}
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.auditCommentsHtmlEditorComponent, editorConfig);
    }
    commentsUpdated() {
        this.domain.memoTextEdited = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }
    openAmCommonCriteriaHistory () {
        this.gridInfo.gridData = [];
        if ( this.record && this.record.critCode ) {
            let params: AmCommonCriteriaHistRequestDTO = {
                "critSn":       this.record.critSn,
                "businessUnit": this.record.businessUnit
            };
            this.amCommonCriteriaFormViewService.getAmCommonCriteriaHistory( params ).subscribe( data =>{
                if ( data.message ) {
                  this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX);
                } else {
                    this.auditMemoText = "";
                    this.prepareGridInfo();
                    this.gridInfo.gridData = data.auditCommonCriteriaList;
                    // Refresh after modal animation so the DxDataGrid instance is fully initialized on first load.
                    $(this.auditTrailElement.nativeElement).one('shown.bs.modal', () => {
                        this.historyGrid?.getGridInstance()?.refresh();
                    });
                    ($(this.auditTrailElement.nativeElement) as any).modal('show');
                }
            } );
        }
	}
    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
    recordChanged(record: ExtendedAmCommCrit) {
        this.record = record;
        this.loadDescriptionListsData().then((resolve: boolean) => {
            if(resolve) {
                this.critDate = dateToFrmtDate( this.record.critDate );
                this.record.minScore = this.convertToDecimalPlaces( this.record.minScore );
                this.record.maxScore = this.convertToDecimalPlaces( this.record.maxScore );
                this.populateDescriptionField( this.skillLevelList );
                this.domain.critCode = this.record.critCode;      
                this.readOnly = this.isScreenReadonly(record);
                this.setMemoAndAttachment(); 
            }
        })
    }
    isScreenReadonly(record: ExtendedAmCommCrit): boolean {
        return this.domain.isNewRecord() ? false 
                : (this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) 
                || record.businessUnit != this.userData.businessUnit || record.rstatus == 'I');
    }
    updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionAttachmentBar.settings();
        const dmTemplateSettings = this.dmTemplateAttachmentBar.settings();
        this.instructionAttachSettings = {
            ...instructionSettings,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.record.critCode, "Criteria Instructions", null),
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrp
        };
        this.dmTemplateAttachmentSettings = {
            ...dmTemplateSettings,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.record.critCode, "Criteria DM Template", null),
            prevAttachGrp: dmTemplateSettings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrpTemplate
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.instructionAttachSettings, this.dmTemplateAttachmentSettings],
            this.instructionAttachmentBar.attachmentService,
            this.instructionAttachmentBar.lang()
        );
    }
    onCriteriaCodeInserted(): void {
        if(!isObjectNullOrEmpty(this.record.critCode)) {
            this.validateAndUpdateCommonCriteria(this);
        }
    }
    getCriteriaDetails(): Promise<ExtendedAmCommCrit> {
        this.domain.queryData.critCode = this.record.critCode;
        return this.getCommonCriteriaList(true).then(critList => {
            if(listNullOrEmpty(critList)) {
                return null;
            } else {
                return critList[0];
            }
        })
    }
    overWriteDataWithHistory(historyData: ExtendedAmCommCrit): void {
        this.recordChanged(historyData);
    }
    setReactivationFlag(flag: boolean): void {
        this.domain.histReactivate = flag ? 'T' : 'F';
    }
    isRecordActive(record: ExtendedAmCommCrit): boolean {
        return record.rstatus === 'A';
    }
}
interface GridInfo<TRowData>  {
    gridConfig?: TipGridConfig<TRowData>;
    gridContainer?: string;
    gridData?: TRowData[];
}// Missing CommonModule export
