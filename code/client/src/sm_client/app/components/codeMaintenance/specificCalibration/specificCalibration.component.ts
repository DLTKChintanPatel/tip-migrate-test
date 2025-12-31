'use strict';
import { RouterModule, Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpecificCalibrationCommonController } from './specificCalibrationCommon.controller';
import { SpecificCalibrationService } from './specificCalibration.service';
import { GtCalCriteriaExt, GtCalCriteriaSpecificCalibrationRequestDTOExt, SpecificCalibrationDomain } from './specificCalibration.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { StateTransitionInfo } from '../../baseComponent.controller';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { openSpecificCalibrationCopyWizard } from './specificCalibrationCopyWizardModal/specificCalibrationCopyWizardModal.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'specific-calibration',
    templateUrl: './specificCalibration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        AssetNumberFindFormComponent,
        CapitalizeDirective
    ]
})
export class SpecificCalibrationComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxService;
    warningYesNoMessage: string;
    focusId: string;
    yesAction: any;
    saveFunc: any;
    validData: boolean;
    lookupObj: any;
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.domain.assetNumberFindFormComponent.componentSetter(element);
    }

    constructor ( public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain,
        public tipSharedService: TipSharedService, router: Router) {
        super( 'specificCalibration', specificCalibrationService, domain, tipSharedService, router );

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.requiredToolsList = [];
        this.domain.requiredToolChanged = false;
        this.domain.saveDisable = false;
        this.domain.queryData.active = true;
        this.domain.queryActiveRecords = true;
        if (!lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477) && !lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType)) {
            this.domain.accessType = this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType;
        }

        this.subscribeToEventQueueService(this.domain, 'ASSET_NUMBER_FIND_FORM_GRID_CLICK_OK', (event: any) => {
            if(this.domain.assetNumberFindFormOpenedFrom == "parent") {
                let response: AssetNumberFindFormResponseType = event.payload.response;
                if (lodash.size(response.selectedRows) > 0) {
                    this.domain.toolNum = response.selectedRows[0].toolNum;
                }
            }
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    isSaveDisabled (): boolean {
        let mySaveDisabled: boolean = this.domain.saveDataDisable || this.domain.requiredToolChanged;
        // TODO: Fix hlog usage - $log.info('mySaveDisabled', mySaveDisabled);
        return mySaveDisabled;
    }

    setRecord ( record: GtCalCriteriaExt ): void {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        if (this.domain.accessType == 'E') {
            this.domain.deleteDisable = false;
            this.domain.createNewDisable = false;
        }
        this.domain.toolNum = record ? record.toolNum : '';
        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
        this.domain.dispatchEvent('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
    }

    updateTextRevision (): void {
        if ( this.domain.selectedListRow ) {
            this.domain.selectedListRow.isReviewTextRevised = 'F';
            this.domain.selectedListRow.isInstTextRevised = 'F';
        }
    }

    dataChangedParentClass (): void {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.updateButtons();
    }

    removeHeadAndBodyTagsFromHTML ( memoText: string ): string {
        if (isNullOrEmptyZeroAsNotNull(memoText)) {
            return null;
        }
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    checkIfUnsavedDataAvailable (): boolean {
        this.domain.dispatchEvent('UPDATE_DOMAIN_OBJ');
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
            showModal('#specificCalibrationParentWarningModal');
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord (): void {
        // TODO: Fix hlog usage - $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 && this.domain.currentCritRecordIndex > 0 ) {
                this.domain.currentCritRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    nextRecord (): void {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 && this.domain.currentCritRecordIndex < lodash.size(this.domain.currentGridResults) - 1 ) {
                this.domain.currentCritRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    firstRecord (): void {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 ) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    lastRecord (): void {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 ) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    copyHeader(): void {
        this.domain.doCopyHeader = true;
        this.createNewCrit();
    }

    createNewCrit (): void {
        this.domain.doCreateNew = true;
        this.domain.dispatchEvent('CREATE_NEW_CRIT');
        this.navigate(['/app/specificcalibration/specificcalibrationdetail']);
    }

    deleteRecord (): void {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            this.warningYesNoMessage = this.getVariMessage('DELETE_RECORD_CONFIRM');
            showModal('#specificCalibrationYesNoParentWarningModal');
        }
    }

    reactivateSelectedRecord(): void {
        this.warningYesNoMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE").replace("%1%", this.getVariMessage("SPECIFIC_CALIBRATION"));
        showModal("#specificCalibrationYesNoParentWarningModal");
    }

    deleteDataFromDb (reactivate?: boolean): void {
        if ( (!this.domain.deleteDisable || !this.domain.queryData.active) && !this.domain.recordCreationInProcess && !lodash.isEmpty(this.domain.selectedListRow) ) {
            let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
                "critSn":       this.domain.selectedListRow.critSn,
                "critCode":     this.domain.selectedListRow.critCode,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "active":       reactivate
            };
            this.specificCalibrationService.deleteSpecificCalibration( params ).subscribe( data => {
                if ( !lodash.isEmpty(data.message) ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.focusId = null;
                    showModal('#specificCalibrationParentWarningModal');
                } else {
                    if ( lodash.size(this.domain.criteriaGridData) > 0 ) {
                        let rowIndex: number = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            this.domain.criteriaGridData.splice( rowIndex, 1 );
                        }
                    }
                    if ( lodash.size(this.domain.currentGridResults) > 0 ) {
                        let rowIndex: number = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            this.domain.currentGridResults.splice( rowIndex, 1 );
                        }
                    }
                    this.domain.selectedListRow = null;
                    this.domain.modifiedCritRecord = null;
                    this.updateHeaderInfo();
                    console.log( "GOING TO LIST!" );
                    this.navigate(['/app/specificcalibration/specificcalibrationlist']);
                }
            } );
        }
    }

    cancelRecordChanges (): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.updateButtons();
            this.updateTextRevision();
            this.domain.dispatchEvent('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    // Didn't find any usage of this method.
    copyCommonCriterion ( commonCriterion: any ): any {
        let newCommonCriterion = {};
        for ( let key in commonCriterion ) {
            newCommonCriterion[key] = commonCriterion[key];
        }
        return newCommonCriterion;
    }

    clickWarningOk (): void {
        if ( this.focusId ) {
            $('#' + this.focusId).trigger('focus');;
            this.focusId = null;
        }
    }

    clickWarningYes (): void {
        if ( this.yesAction ) {
            let yesAction = this.yesAction;
            this.yesAction = null;
            yesAction();
        }
    }

    clickWarningNo (): void {
        this.yesAction = null;
    }

    saveRecord (): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
            if ( this.domain.modifiedCritRecord ) {
                this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.instText );
                this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.reviewText );
                if ( this.domain.recordCreationInProcess ) {
                    this.mergeHeaderInfoToDataToBeSaved( this.domain.headerData, this.domain.modifiedCritRecord );
                    if ( !this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '') {
                        this.warningMessage = this.getVariMessage('ENTER_CRIT_CODE_BEFORE_CONTINUING');
                        showModal('#specificCalibrationParentWarningModal');
                        return;
                    }
                    if (!this.domain.modifiedCritRecord.toolNum || this.domain.modifiedCritRecord.toolNum.trim() == '' ) {
                        this.warningMessage = this.getVariMessage('TOOL_NUM_REQUIRED');
                        showModal('#specificCalibrationParentWarningModal');
                        return;
                    }
                }
                this.domain.userAcceptedWarnings = [];
                this.saveDataToDb();
            }
        });
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged: GtCalCriteriaExt, objToBeMergedWith: GtCalCriteriaSpecificCalibrationRequestDTOExt ): GtCalCriteriaSpecificCalibrationRequestDTOExt {
        // TODO: Fix hlog usage - $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( key => {
            if (key != "critCode") {
                objToBeMergedWith[key] = objToBeMerged[key];
            }
        } );
        return objToBeMergedWith;
    }

    saveDataToDb (useHist?: string): void {
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = lodash.cloneDeep(this.domain.modifiedCritRecord);
        if (params.critSn == 0) {
            params.isNew = true;
        } else {
            params.isNew = false;
        }
        if (useHist) {
            params.useHist = useHist;
        }
        params.requiredToolsList = this.domain.requiredToolsList;
        this.specificCalibrationService.SaveOrUpdateSpecificCalibration( params ).subscribe( data =>{
            // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
            if ( !lodash.isEmpty(data.message) ) {
                if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                    this.warningMessage = this.lang()[data.message];
                    showModal('#specificCalibrationParentWarningModal');
                } else if ( data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.lang()[data.message];
                    showModal('#specificCalibrationParentWarningModal');
                } else if ( data.message == "USE_COMM_HISTORY" ) {
                    this.warningYesNoMessage = this.lang().USE_COMM_HISTORY;
                    showModal('#specificCalibrationYesNoParentWarningModal');
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.message );
                }
            } else {
                this.updateDmWhereUsedList();
                if ( !params.isNew ) {
                    let index: number = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                    if ( index != -1 ) {
                        this.domain.criteriaGridData[index] = data.gtCalCriteria;
                    }
                    this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.gtCalCriteria;
                } else {
                    this.domain.criteriaGridData.push( data.gtCalCriteria );
                    this.domain.currentGridResults.push( data.gtCalCriteria );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                }
                this.setRecord( data.gtCalCriteria);
            }
        } );
    }

    preventWarningMessageClickOk (): void {
        switch ( this.warningMessage ) {
            case this.getVariMessage('ENTER_CRIT_CODE_BEFORE_CONTINUING'):
                setTimeout( "$( '#critCode' ).trigger('focus')", 10 );
                break;
            default:
                break;
        }
    }

    softWarningMessageClickYes (): void {
        switch ( this.warningYesNoMessage ) {
            case this.getVariMessage('NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION'):
                this.saveDataToDb();
                break;
            case this.getVariMessage('DELETE_RECORD_CONFIRM'):
                this.deleteDataFromDb();
                break;
            case this.getVariMessage('USE_COMM_HISTORY'):
                this.saveDataToDb("T");
                break;
            case this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE").replace("%1%", this.getVariMessage("SPECIFIC_CALIBRATION")):
                this.deleteDataFromDb(true);
                break;
            default: {
                let self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex( element => {
                    return element[0] == self.domain.focusId;
                } );

                if ( index > -1 ) {
                    this.domain.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
    }

    softWarningMessageClickNo (): void {
        switch ( this.warningYesNoMessage ) {
            case this.getVariMessage('NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION'):
                break;
            case this.getVariMessage('USE_COMM_HISTORY'):
                this.saveDataToDb("F");
                break;
            default:
                this.doFocus();
                break;
        }
    }

    checkIfHeaderValuesEmpty (): boolean {
        if ( lodash.isEmpty(this.domain.headerData) || ( this.isEmptyOrNull( this.domain.headerData.critCode ) ) ) {
            return true;
        }
        return false;
    }

    handleValidationErrors ( message: string ): void {
        let errors: any = null;
        let isJson: boolean = true;
        let self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage = this.getVariMessage( message );
            showModal('#specificCalibrationParentWarningModal');
        } else {
            this.warningMessage = '' ;
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];

            let str: string = "";
            let errorMsg: string = "";
            let ekey: string = "";
            let dkey: string = "";

            Object.keys( errors ).forEach( key => {
                let valType: string = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    self.validData = false;
                    //
                    ekey = errors[key][1];
                    str = self.lang()[ekey];
                    dkey = self.lookupObj[key];
                    errorMsg += ( str.replace( "%1%", self.getVariMessage(dkey) ) + '\n' );
                    if ( self.domain.focusId == "" ) {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                this.domain.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                showModal('#specificCalibrationParentWarningModal');
            } else {
                // If there are Warnings, user must accept them to continue
                if ( !lodash.isEmpty(this.domain.savedDataWarningMsgs)) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage (): boolean {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId = key;
            let createWarningMessage = this.lang()[ekey];
            this.warningYesNoMessage = createWarningMessage.replace( "%1%", this.lang()[dkey] );
            showModal('#specificCalibrationYesNoParentWarningModal');
            return false;
        } else {
            // TODO: Fix hlog usage - $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveFunc();
            return true;
        }
    }

    doFocus (): void {
        if ( this.domain.focusId ) { //set focus for validation.
            $( '#' + this.domain.focusId ).trigger('focus');
            this.domain.focusId = "";
        }
    }

    isEmptyOrNull ( fieldValue: string ): boolean {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    checkGoingToStateToSaveModifiedData (transitionInfo: StateTransitionInfo): boolean {
        let goingToState: string = transitionInfo.goingToState;
        if ( goingToState == "/app/specificcalibration/specificcalibrationdetail"
            || goingToState == "/app/specificcalibration/specificcalibrationreview" ) {
            return false;
        }
        return true;
    }

    openAssetFindForm(): void {
        this.domain.assetNumberFindFormOpenedFrom = "parent";
        if (this.domain.recordCreationInProcess) {
            let gtData: any = {
                "gtype":         this.userData.gtData.gtype,
                "stockRoom":     this.userData.gtData.stockRoom,
                "stockRoomList": this.userData.gtData.stockRoomList,
                "readOnly":      true
            };
            this.domain.assetNumberFindFormComponent.loadComponent().then(component => {
                component.showFindForm(false, gtData, null);
            })
        }
    }

    canOpenCopyWizard(): boolean {
        return this.domain.accessType == 'E' &&
            this.domain.allowCopyWizardInCurrentScreen &&
            !lodash.isEmpty(this.domain.criteriaGridData) &&
            lodash.size(this.domain.criteriaGridData) > 0 &&
            !this.domain.createNewDisable &&
            !lodash.isEmpty(this.domain.selectedListRow);
    }

    openCopyWizard(): void {
        openSpecificCalibrationCopyWizard(this);
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.domain.instructionsAttachmentComponent, this.domain.dmTemplateAttachmentComponent];

        const instructionsCurrentSettings = this.domain.instructionsAttachmentComponent.settings();
        const dmTemplateCurrentSettings = this.domain.dmTemplateAttachmentComponent.settings();

        this.domain.instructionsAttachSettings = {
            ...instructionsCurrentSettings,
            prevAttachGrp: instructionsCurrentSettings.attachmentGrp,
            attachmentGrp: this.domain.modifiedCritRecord.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.domain.modifiedCritRecord.critCode, "Criteria Instructions", null)
        };

        this.domain.dmTemplateAttachSettings = {
            ...dmTemplateCurrentSettings,
            prevAttachGrp: dmTemplateCurrentSettings.attachmentGrp,
            attachmentGrp: this.domain.modifiedCritRecord.attachmentGrpTemplate,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.domain.modifiedCritRecord.critCode, "DM Template Toolbar", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.domain.instructionsAttachSettings, this.domain.dmTemplateAttachSettings],
            dmAttachmentBarComponents[0].attachmentService,
            dmAttachmentBarComponents[0].lang()
        );
    }

    isReactiveDisable(): boolean {
        return this.domain.accessType != "E" || ( this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit ) || listNullOrEmpty(this.domain.currentGridResults);
    }
}
