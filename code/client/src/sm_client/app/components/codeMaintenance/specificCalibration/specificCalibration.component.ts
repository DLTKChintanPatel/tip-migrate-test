// LINT_TAG 6C705CFD5B3FE5C0ECB272D53A77C37B7F0546EB86DFB9E3D71E2CC5E687BB32
'use strict';
import $log from 'hlog';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openSpecificCalibrationCopyWizard } from './specificCalibrationCopyWizardModal/specificCalibrationCopyWizardModal.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SpecificCalibrationCommonController } from './specificCalibrationCommon.controller';
import { SpecificCalibrationService } from './specificCalibration.service';
import { SpecificCalibrationDomain } from './specificCalibration.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import lodash from 'lodash';
import { MessageDialogBoxAngular } from '../../messageDialogBoxAngular/messageDialogBoxAngular.component';
import { MessageDialogBoxAngularService } from '../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { StateTransitionInfo } from '../../baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';

@Component({
    selector: 'specific-calibration',
    templateUrl: './specificCalibration.html'
})

export class SpecificCalibrationComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxAngularService;
    warningYesNoMessage: string;
    focusId: string;
    yesAction: any;/* TODO: type check */
    saveFunc: any;/* TODO: type check */
    validData: boolean;
    lookupObj: any;
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    constructor ( public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain,
        public tipSharedService: TipSharedService) {
        super( 'specificCalibration', specificCalibrationService, domain, tipSharedService );

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.requiredToolsList = [];
        this.domain.requiredToolChanged = false;
        this.domain.saveDisable = false;
        this.domain.allowCopyHeader = false;
        this.domain.allowCopyWizardInCurrentScreen = true;
        this.domain.allAttachmentBarSettings = [];
        if (!lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477) && !lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType)) {
            this.domain.accessType = this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType;
        }
        if ( !this.vari ) {
            this.initLanguage();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    showWarningMessage(msg: string, decision: any): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    isSaveDisabled (): boolean {
        let mySaveDisabled: boolean = this.domain.saveDataDisable || this.domain.requiredToolChanged;
        $log.info('mySaveDisabled', mySaveDisabled);
        return mySaveDisabled;
    }

    setRecord ( record: any/* , scope */ ): void {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        if (this.domain.accessType == 'E') {
            this.domain.deleteDisable = false;
            this.domain.createNewDisable = false;
        }
        this.domain.toolNum = record ? record.toolNum : '';
        //this.domain.createNewDisable = false;
        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
        // this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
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
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    updateHeaderInfo ( critRecord?: any/* TODO: type check */ ): void {
        this.domain.headerData.critCode = critRecord ? critRecord.critCode : "";
        this.domain.headerData.critStatus /* TODO: update header type. find model class with this property */ = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
    }

    checkIfUnsavedDataAvailable (): boolean {
        // this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        this.domain.dispatchEvent('UPDATE_DOMAIN_OBJ');
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
            // angular.element( "#specificCalibrationParentWarningModal" ).modal( "show" );
            showModal('#specificCalibrationParentWarningModal');
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord (): void {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 && this.domain.currentCritRecordIndex > 0 ) {
                this.domain.currentCritRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]/* , this.Scope */ );
            }
        }
    }

    nextRecord (): void {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 && this.domain.currentCritRecordIndex < lodash.size(this.domain.currentGridResults) - 1 ) {
                this.domain.currentCritRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]/* , this.Scope */ );
            }
        }
    }

    firstRecord (): void {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 ) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]/* , this.Scope */ );
            }
        }
    }

    lastRecord (): void {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( lodash.size(this.domain.currentGridResults) > 1 ) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex]/* , this.Scope */ );
            }
        }
    }

    copyHeader(): void {
        this.domain.doCopyHeader = true;
        this.createNewCrit();
    }

    createNewCrit (): void {
        this.domain.doCreateNew = true;
        // this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
        this.domain.dispatchEvent('CREATE_NEW_CRIT');
        // this.$state.go('app.specificcalibration.specificcalibrationdetail');
        this.uiRouter.stateService.go('app.specificcalibration.specificcalibrationdetail');
    }

    deleteRecord (): void {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && this.domain.selectedListRow ) {
            this.warningYesNoMessage = this.getVariMessage('DELETE_RECORD_CONFIRM');
            // angular.element( '#specificCalibrationYesNoParentWarningModal' ).modal( 'show' );
            showModal('#specificCalibrationYesNoParentWarningModal');
        }
    }

    deleteDataFromDb (): void {
        if ( !this.domain.deleteDisable && !this.domain.recordCreationInProcess && !lodash.isEmpty(this.domain.selectedListRow) ) {
            let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
                "critSn":       this.domain.selectedListRow.critSn,
                "critCode":     this.domain.selectedListRow.critCode,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.specificCalibrationService.deleteSpecificCalibration( params ).subscribe( data => {
                if ( !lodash.isEmpty(data.message) ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.focusId = null;
                    // angular.element( '#specificCalibrationParentWarningModal' ).modal( 'show' );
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
                    // this.$state.go( 'app.specificcalibration.specificcalibrationlist' );
                    this.uiRouter.stateService.go('app.specificcalibration.specificcalibrationlist');
                }
            } );
        }
    }

    cancelRecordChanges (): void {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.updateButtons();
            this.updateTextRevision();
            // this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
            this.domain.dispatchEvent('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    copyCommonCriterion ( commonCriterion: any/* TODO: type check */ ): any/* TODO: type check */ {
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
                        // angular.element( "#specificCalibrationParentWarningModal" ).modal( "show" );
                        showModal('#specificCalibrationParentWarningModal');
                        return;
                    }
                    if (!this.domain.modifiedCritRecord.toolNum || this.domain.modifiedCritRecord.toolNum.trim() == '' ) {
                        this.warningMessage = this.getVariMessage('TOOL_NUM_REQUIRED');
                        // angular.element( "#specificCalibrationParentWarningModal" ).modal( "show" );
                        showModal('#specificCalibrationParentWarningModal');
                        return;
                    }
                }
                this.domain.userAcceptedWarnings = [];
                this.saveDataToDb();
            }
        });
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged: any, objToBeMergedWith: any ): any {/* TODO: type check */
        $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( key => {
            if (key != "critCode") {
                objToBeMergedWith[key] = objToBeMerged[key];
            }
        } );
        return objToBeMergedWith;
    }

    saveDataToDb (useHist?: any/* TODO: type check */): void {
        $log.info( "saveDataToDb" );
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
        //this.specificCalibrationService.SaveOrUpdateSpecificCalibration( params ).then( data =>{
        this.specificCalibrationService.SaveOrUpdateSpecificCalibration( params ).subscribe( data =>{
            $log.info( "saveDataToDb result: ", data );
            if ( !lodash.isEmpty(data.message) ) {
                if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                    this.warningMessage = this.vari[0][data.message];
                    // angular.element( "#specificCalibrationParentWarningModal" ).modal( "show" );
                    showModal('#specificCalibrationParentWarningModal');
                } else if ( data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.vari[0][data.message];
                    // angular.element( "#specificCalibrationParentWarningModal" ).modal( "show" );
                    showModal('#specificCalibrationParentWarningModal');
                } else if ( data.message == "USE_COMM_HISTORY" ) {
                    this.warningYesNoMessage = this.vari[0].USE_COMM_HISTORY;
                    // angular.element( '#specificCalibrationYesNoParentWarningModal' ).modal( 'show' );
                    showModal('#specificCalibrationYesNoParentWarningModal');
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.message );
                }
            } else {
                // this.domain.modifiedCritRecord = null;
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
                this.setRecord( data.gtCalCriteria/* , this.Scope */ );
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
        let errors: any;
        let isJson: boolean = true;
        let self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage = this.getVariMessage( message );
            // angular.element( '#specificCalibrationParentWarningModal' ).modal( 'show' );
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
                    str = self.vari[0][ekey];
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
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                // angular.element( '#specificCalibrationParentWarningModal' ).modal( 'show' );
                showModal('#specificCalibrationParentWarningModal');
            } else {
                // If there are Warnings, user must accept them to continue
                if ( !lodash.isEmpty(this.domain.savedDataWarningMsgs)/* TODO: is it a 2D array? */ ) {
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
            let createWarningMessage = this.vari[0][ekey];
            this.warningYesNoMessage = createWarningMessage.replace( "%1%", this.vari[0][dkey] );
            // angular.element( '#specificCalibrationYesNoParentWarningModal' ).modal( 'show' );
            showModal('#specificCalibrationYesNoParentWarningModal');
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveFunc();
            return true;
        }
    }

    doFocus (): void {
        if ( this.domain.focusId ) { //set focus for validation.
            $( '#' + this.domain.focusId ).focus();
            this.domain.focusId = "";
        }
    }

    // checkIfHeaderValuesEmpty () {
    //     $log.info( "checkIfHeaderValuesEmpty" );
    //     if ( !this.domain.headerData || this.isEmptyOrNull( this.domain.headerData.critCode ) ) {
    //         return true;
    //     }
    //     return false;
    // }

    isEmptyOrNull ( fieldValue: string ): boolean {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    checkGoingToStateToSaveModifiedData (transitionInfo: StateTransitionInfo): boolean {
        let goingToState: string = transitionInfo.goingToState;/* TODO: replace getGoingToState() */
        if ( goingToState == "app.specificcalibration.specificcalibrationdetail"
            || goingToState == "app.specificcalibration.specificcalibrationreview" ) {
            return false;
        }
        return true;
    }

    openAssetFindForm(): void {
        if (this.domain.recordCreationInProcess) {
            showModal('#assetNumberQuery');
            let gtData: any = {
                "gtype":         this.userData.gtData.gtype,
                "stockRoom":     this.userData.gtData.stockRoom,
                "stockRoomList": this.userData.gtData.stockRoomList,
                "readOnly":      true
            };
            // openAssetNumberFindForm(this, false, gtData, null);
            this.assetNumberFindFormComponent.loadComponent().then(component => {
                component.showFindForm(false, gtData, null);
            })
        }
    }

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType): void {
        // angular.element('#assetNumberQuery').modal('hide');
        hideModal('#assetNumberQuery');
        if (lodash.size(response.selectedRows) > 0) {
            this.domain.toolNum = response.selectedRows[0].toolNum;
        }
    }

    canOpenCopyWizard(): boolean {
        return this.domain.accessType == 'E' &&
            this.domain.allowCopyWizardInCurrentScreen &&
            this.domain.criteriaGridData &&
            this.domain.criteriaGridData.length &&
            !this.domain.createNewDisable &&
            !this.objectIsEmpty(this.domain.selectedListRow);
    }

    openCopyWizard(): void {
        openSpecificCalibrationCopyWizard(this);
    }
}
