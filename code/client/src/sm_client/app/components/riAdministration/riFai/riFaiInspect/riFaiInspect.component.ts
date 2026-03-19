import { RiFaiCommonController } from '../riFaiCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RiFaiInspectService } from './riFaiInspect.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiFaiDomain } from '../riFai.domain';
import { RiFaiService } from '../riFai.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { RiFaiSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiSaveUpdateDTO.model';
import * as lodash from 'lodash';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RiFirstArticleTransact } from 'src/sm_client/app/common/dataservice/domain/riFirstArticleTransact.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GetTotalNcQtyForLinkedNCRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'ri-fai-inspect',
	templateUrl: './riFaiInspect.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipTrueFalseValueDirective
    ]
})
export class RiFaiInspect extends RiFaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riFaiTraceListGridName: GRID_CONTAINERS_GENERIC_NAMES;
    userCanEdit: boolean;
    userViewOnly: boolean;
    turnOffComplete: boolean;
    opCodeRequired: boolean;
    faiScopeAttachSettings: any;
    noReview: boolean;
    focusId: string;
    validData: boolean;
    savedDataWarningMsgs: string[][];
    goingToStateWithoutSaving: string;
    isReviewed: boolean;
    linkedNCExist: boolean;
    gridHelper: GridHelper;
    @ViewChild("faiScopeTextContainer") faiScopeTextContainer: DxHtmlEditorComponent;
    @ViewChild('riFaiTraceListGrid') riFaiTraceListDataGrid: GridComponent;
    @ViewChild("faiScopeAttachment") faiScopeAttachmentComponent: TipAttachmentBarComponent;
    riFaiTraceListGridConfig: TipGridConfig<RiFirstArticleTransact>;

    constructor(private riFaiInspectService: RiFaiInspectService, domain: RiFaiDomain, tipSharedService: TipSharedService, riFaiService: RiFaiService, router: Router) {
        super( 'riFaiInspect', domain, tipSharedService, riFaiService, router);

    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_LIST_GRID_CONTAINER;
        this.riFaiTraceListGridName = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_LIST_GRID_GENERIC_NAME;
        if ( this.domain.isNewRecord ) {
            this.userCanEdit = this.domain.userCanEdit;
        } else {
            this.userCanEdit = this.domain.getUserCanEdit();
        }
        this.userViewOnly = !this.userCanEdit;
        this.turnOffComplete = this.domain.riPwAdmin.allowCheckFaiRecComplete != 'T' ? true : false;
        this.opCodeRequired = this.domain.opCodeRequired;
        this.setSelections();
        this.subscribeToEventQueueService(this.domain, 'FAI_RECORD_CHANGED',  () => {
            this.changeSelectedRow();
        } );
        
        this.subscribeToEventQueueService(this.domain, 'FAI_NEW_RECORD', () => {
            this.newRecord();
        } );
        
        this.subscribeToEventQueueService(this.domain, 'FAI_SAVE_RECORD', () => {
            this.saveRecord();
        } );
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.riFaiTraceListGridName, this.riFaiTraceListDataGrid.getGridInstance());
        this.activate();
        this.setEditorConfig();
    }

    activate(): void {
        this.riFaiTraceListGridConfig = this.getListGridConfig();
        if ( this.domain.isNewRecord ) {
            this.newRecord();
        } else {
            this.initAttachmentBars();
            this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
            this.getFaiScope();
        }
    }

    getListGridConfig(): TipGridConfig<RiFirstArticleTransact> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riFaiInspectService.getFaiTraceListColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.paging = {
            "enabled":  false,
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            //var dataGrid = getGridInstance( this.gridContainer );
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getFaiScope(): void {
        if ( this.domain.currentRecord.faiScopeMtsn && this.domain.currentRecord.faiScopeMtsn > 0 && !this.domain.currentRecord.faiScope ) {
            let params: MemoRequestDTO = {};
            params.moduleType = "RI";
            params.rStatus = "A";
            params.mtsn = this.domain.currentRecord.faiScopeMtsn;
            params.businessUnit = this.domain.currentRecord.businessUnit;

            this.riFaiInspectService.getMemoText( params ).subscribe( data => {
                // TODO: Fix hlog usage - $log.info( "getMemoText: ", data );
                if ( data.message ) {
                    this.showOkWarningMessage(data.message);
                } else {
                    this.domain.currentRecord.faiScope = data.text;
                    this.domain.selectedRow.faiScope = data.text;
                }
            } );
        }
    }

    newRecord(): void {
        this.domain.setCurrentRecordToNew();
        this.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.initAttachmentBars();
        this.domain.setCurrentModified();
    }

    initAttachmentBars(): void {
        this.faiScopeAttachSettings = {
            "isViewOnly":          this.userViewOnly,
            "moduleType":          "RI",
            "canInsertAttachment": !this.userViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.faiScopeAttachSettings );
        this.domain.allAttachmentBarComponents = [ this.faiScopeAttachmentComponent ];
    }

    setSelections(): void {
        this.domain.currentRecord.partTypeChoice = [ { "id": 'D', "name": this.lang().DETAIL }, { "id": 'A', "name": this.lang().ASSEMBLY } ];
        this.domain.currentRecord.faiTypeChoice = [ { "id": 'P', "name": this.lang().PARTIAL }, { "id": 'F', "name": this.lang().FULL } ];
    }

    changeSelectedRow(): void {
        this.setCurrentRecordFromSelected();
        this.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.getFaiScope();
        this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
        setTimeout( () => {
            this.domain.currentModified = false;
            this.domain.isNewRecord = false;
        }, 250);
    }

    saveFaiScopeAttachments( attachmentGrp ): void {
        // TODO: Fix hlog usage - $log.info( "saveFaiScopeAttachments: ", attachmentGrp );
        this.domain.currentRecord.faiScopeAttachGrp = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
        this.valChanged();
    }

    completeChanged () {
        if ( !this.domain.currentRecord.completedBy && this.domain.currentRecord.faiComplete == 'T' ) {
            this.domain.currentRecord.completedBy = this.userData.loginId;
        }
        if (this.domain.currentRecord.faiComplete == 'F') {
            this.domain.currentRecord.completedBy = null;
            this.domain.currentRecord.dateCompleted = null;
            this.domain.currentRecord.reviewedBy = null;
            this.domain.currentRecord.reviewDate = null;
        }
        this.valChanged();
    }

    valChanged(): void {
        this.domain.setCurrentModified();
    }

    async saveRecord(): Promise<void> {
        // validate required fields
        if ( this.validateRecord() ) {
            this.linkedNCExist = false;
            if ( this.domain.currentRecord.faiComplete == 'T' && !isNullOrUndefined(this.domain.currentRecord.risn)) {
                await this.getLinkedNCCount().then(() => {});
            }

            if (this.linkedNCExist) {
                return;
            }

            // TODO: Fix hlog usage - $log.info( "saveRecord" );

            if (this.domain.isNewRecord && this.domain.currentRecord.partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.domain.currentRecord.partNumber);
            }
            if (this.domain.isNewRecord && this.domain.currentRecord.vnumber) {
                this.angularDataService.addMRUEntry('supplierMRU', this.domain.currentRecord.vnumber);
            }

            let param: RiFaiSaveUpdateDTO = lodash.cloneDeep(this.domain.currentRecord);
            //Convert date object into mm/dd/yyyy format
            param.dateCompleted = dateToFrmtDate( this.domain.currentRecord.dateCompleted );
            param.dateModified = dateToFrmtDate( this.domain.currentRecord.dateModified );
            param.firstDate = dateToFrmtDate( this.domain.currentRecord.firstDate );
            param.reviewDate = dateToFrmtDate( this.domain.currentRecord.reviewDate );
            if (this.domain.currentRecord.faiComplete == "true" || this.domain.currentRecord.faiComplete == 'T') {
                param.faiComplete = 'T';
            } else {
                param.faiComplete = 'F';
            }
            // save
            if ( this.domain.isNewRecord ) {
                // new record
                this.riFaiInspectService.riFaiSaveUpdate( param ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        this.updateDmWhereUsedList();
                        this.domain.riFaiListData.push( data );
                        this.domain.riFaiListIdx = -1;
                        this.domain.isNewRecord = false;
                        this.domain.currentModified = false;
                        this.domain.selectedRow = data;
                        this.domain.selectedRow.faiScope = this.domain.currentRecord.faiScope;
                        this.setCurrentRecordFromSelected();
                    }
                } );
            } else {
                // existing record
                if ( this.domain.currentRecord.faiScope != this.domain.selectedRow.faiScope ) {
                    this.domain.currentRecord.isFaiScopeTextRevised = 'T';
                    param.isFaiScopeTextRevised = 'T';
                }
                this.riFaiInspectService.riFaiSaveUpdate( param ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        this.updateDmWhereUsedList();
                        // copy to selectedRow
                        if ( data.riFirstArticlePk ) {
                            let idx: number = this.domain.riFaiListData.findIndex( function ( element ) {
                                return element.riFirstArticlePk == data.riFirstArticlePk;
                            });
                            if ( idx > -1 ) {
                                this.domain.riFaiListData[idx] = lodash.cloneDeep(data);
                            }
                        }
                        this.domain.currentGridResults[this.domain.riFaiListIdx] = lodash.cloneDeep(data);
                        this.domain.selectedRow = lodash.cloneDeep(data);
                        this.domain.currentRecord = lodash.cloneDeep(data);;
                        this.changeSelectedRow();
                    }
                } );
            }
            this.domain.currentRecord.dateCompleted = frmtDateToDate( this.domain.currentRecord.dateCompleted );
            this.domain.currentRecord.dateModified = frmtDateToDate( this.domain.currentRecord.dateModified );
            this.domain.currentRecord.firstDate = frmtDateToDate( this.domain.currentRecord.firstDate );
            this.domain.currentRecord.reviewDate = frmtDateToDate( this.domain.currentRecord.reviewDate );
        }
    }

    validateRecord(): boolean {
        // TODO: Fix hlog usage - $log.info( "validateRecord" );
        let res = true;
        this.warningMessage = null;
        if ( !this.domain.currentRecord.partNumber ) {
            this.warningMessage = this.lang().PARTNUM_REQUIRED;
            this.focusId = "partNumber";
        }
        if ( !this.domain.currentRecord.faiType ) {
            this.warningMessage = this.lang().FAITYPE_REQUIRED;
            this.focusId = "faiType";
        }
        if ( !this.domain.currentRecord.partType ) {
            this.warningMessage = this.lang().PARTTYPE_REQUIRED;
            this.focusId = "partType";
        }
        if ( this.opCodeRequired && !this.domain.currentRecord.operationCode ) {
            this.warningMessage = this.lang().WARNING_ENTER_VALID_OPERATION_CODE;
            this.focusId = "operationCode";
        }
        if ( !this.domain.currentRecord.reason ) {
            this.warningMessage = this.lang().PLEASE_ENTER_A_REASON_FOR_FULL_PARTIAL_FAI_BEFORE_CONTINUING;
            this.focusId = "reason";
        }
        if ( this.domain.currentRecord.forceFiOnNextR == 'T' && !this.domain.currentRecord.reasonForReactivation ) {
            this.warningMessage = this.lang().ENTER_REASON_FOR_REACTIVATION;
            this.focusId = "reasonForReactivation";
        }

        if(this.warningMessage) {
            res = false;
            this.showOkWarningMessage(this.warningMessage).then(() => {
                if(this.focusId) {
                    this.doFocus(this.focusId);
                }
            })
        }
        return res;
    }

    getLinkedNCCount (): Promise<void> {
        let params: GetTotalNcQtyForLinkedNCRequestDTO = {
            "modLinkFrom":  "RI",
            "modLinkSN":    this.domain.currentRecord.risn,
            "businessUnit": this.domain.currentRecord.businessUnit
        };
        return firstValueFrom(this.riFaiInspectService.getLinkedNCCount( params )).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if( data.linkedNcCount > 0 ){
                    this. linkedNCExist = true;
                    this.warningMessage =this.lang().FAI_NC_ASSOCIATION;
                    this.focusId = "faiComplete";
                    this.showOkWarningMessage(this.warningMessage).then(() => {
                        this.doFocus(this.focusId);
                    }) 
                }
            }
        } );
    }

    handleValidationErrors( message: string ): void {
        let errors: any;
        let isJson: boolean = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage = this.getVariMessage(message);
            this.showOkWarningMessage(this.warningMessage).then(() => {
                if(this.focusId) {
                    this.doFocus(this.focusId);
                }
            })
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];

            let str: string = "";
            let errorMsg: string = "";
            let ekey: string = "";

            Object.keys( errors ).forEach( key => {
                let valType: string = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    ekey = errors[key][1];
                    str = this.lang()[ekey];
                    errorMsg += ( str.replace( "%1%", this.lang()[key] ) + '\n' );
                    if ( this.focusId == "" ) {
                        this.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair: string[] = [ key, ekey ];
                    this.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.showOkWarningMessage(this.warningMessage).then(() => {
                    if(this.focusId) {
                        this.doFocus(this.focusId);
                    }
                })
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.savedDataWarningMsgs.length > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage(): boolean {
        if ( this.savedDataWarningMsgs.length ) {
            let key: string = this.savedDataWarningMsgs[0][0];
            let ekey: string = this.savedDataWarningMsgs[0][1];
            this.focusId = key;
            let createWarningMessage = this.getVariMessage(ekey);
            this.warningMessage = createWarningMessage.replace( "%1%", this.getVariMessage(key) );
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if(res == MESSAGE_DIALOG_BOX.YES) {
                    let index: number = this.savedDataWarningMsgs.findIndex( element => {
                        return element[0] == this.focusId;
                    } );
                    if ( index > -1 ) {
                        this.savedDataWarningMsgs.splice( index, 1 );
                    }
                    this.showNextWarningMessage();
                } else{
                    this.doFocus(this.focusId);
                }
            })
            return false;
        } else {
            this.saveRecord();
            return true;
        }
    }

    doReview(): void {
        // TODO: Fix hlog usage - $log.info( "doReview" );
        let warningMessage: string;
        if ( this.domain.currentRecord.reviewedBy ) {
            warningMessage = this.lang().FAI_UNREVIEW_QUESTION;
        } else {
            warningMessage = this.lang().FAI_REVIEW_QUESTION;
        }
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    if (warningMessage === this.lang().FAI_UNREVIEW_QUESTION ) {
                        this.clearReview();
                    } else {
                        if (this.domain.currentRecord.completedBy == this.userData.loginId) {
                            this.warningMessage = this.lang().AS9102_REVISION_C_SAME_REVIEWER_WARNING_MESSAGE;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.setReview();
                        }
                    }
                }
            });
    }

    clearReview(): void {
        this.domain.currentRecord.reviewedBy = null;
        this.domain.currentRecord.reviewDate = null;
        this.valChanged();
    }

    setReview(): void {
        this.domain.currentRecord.reviewedBy = this.userData.loginId;
        this.riFaiInspectService.getCurrentDBTime().subscribe( result => {
            this.domain.currentRecord.reviewDate = dateToFrmtDateYyyyMmDd( result.currentDate );
            this.valChanged();
        } );
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.valChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.faiScopeTextContainer, editorConfig);
    }

    changeState(): void {
        this.domain.currentModified = false;
        this.domain.dispatchEvent('FAI_RECORD_CHANGED');
        if ( this.goingToStateWithoutSaving ) {
            this.navigate([this.goingToStateWithoutSaving]);
        }
    }

    updateDmWhereUsedList(): void {
        const settings = this.faiScopeAttachmentComponent.settings();
        this.faiScopeAttachSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.domain.currentRecord.faiScopeAttachGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.currentRecord.partNumber,
                null, "Scope of First Article Inspection", this.domain.currentRecord.risn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.faiScopeAttachSettings],
            this.faiScopeAttachmentComponent.attachmentService,
            this.faiScopeAttachmentComponent.lang()
        );
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.currentModified) {
                    this.goingToStateWithoutSaving = transitionInfo.goingToState;
                    this.warningMessage = this.lang().WARN_ON_NAVIGATION;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.YESNO)
                    .then(res => {
                        if(res == MESSAGE_DIALOG_BOX.YES) {
                            this.changeState();
                        }
                    })
                    return false;
                }
            }
            break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export
