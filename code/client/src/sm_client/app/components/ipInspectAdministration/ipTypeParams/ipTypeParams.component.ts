// LINT_TAG 9976562869D6C7B7C7058B171FB239376BE2262FE56149D560DE3656F4E9EC41
'use strict';
// // TODO: Fix hlog import - import $log from "hlog";
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsService } from './ipTypeParams.service';
import { IpTypeParamsDomain } from './ipTypeParams.domain';
import { IpTypeParamsCommonController } from './ipTypeParamsCommonController';
import { IpTypeSaveDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipTypeSaveDeleteRequestDTO.model';
import { IpTypeBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipTypeBaseRequestDTO.model';
import { OperationStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationStatusListRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
@Component({
	selector: 'ip-type-params',
    templateUrl: './ipTypeParams.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipAttachmentBarComponent
    ],    
  })
export class IpTypeParams extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    domain: IpTypeParamsDomain;
    navigationService: NavigationService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(public ipTypeParamsService: IpTypeParamsService, ipTypeParamsDomain: IpTypeParamsDomain, tipSharedService: TipSharedService, private router: Router) {
        super("ipTypeParams", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
        this.domain = ipTypeParamsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.domain.allAttachmentBarSettings = [];
        this.domain.selectedListRow = {};
        this.domain.accessType = this.userData.menuAccessMap?.IPfrmIpType478?.accessType;
        this.domain.onBusinessUnitUpdated(this.userData);

        if ( !this.vari ) {
            this.initLanguage();
        }

        this.domain.messageTypeArray = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];

        this.domain.validateOptions = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'L',
            "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
        }, {
            "id":   'V',
            "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
        }, {
            "id":   'N',
            "name": this.vari[0].N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
        } ];

        this.subscribeToEventQueueService(this.domain, "PREVENT_ADDING_EMPTY_INSPECTION_TYPE", () => {
            this.saveRecord();
        });

        if (this.stateInfoService.getPreviousState().includes("iptypeparams")) {
           this.resetFlags();
        }

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.getOperationStatusList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('app.iptypeparams.iptypeparamsuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService() {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

    isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    // Navigation
    prevRecord () {
        // TODO: Fix hlog usage - $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpTypeParamsRecordIndex > 0 ) {
                this.domain.currentIpTypeParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpTypeParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpTypeParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpTypeParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged || this.isLanguageEdited() ) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.resetFlags();
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            let rowIndex = this.domain.currentGridResults.findIndex(row => row.ipTypePk == this.domain.selectedListRow.ipTypePk);
            if (rowIndex > -1) {
                this.domain.currentGridResults[rowIndex] = this.domain.selectedListRow;
            }
            rowIndex = this.domain.ipTypeParamsGridData.findIndex(row => row.ipTypePk == this.domain.selectedListRow.ipTypePk);
            if (rowIndex > -1) {
                this.domain.ipTypeParamsGridData[rowIndex] = this.domain.selectedListRow;
            }
            this.domain.localizationService?.cancelChanges();
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
            this.domain.dispatchEvent('RECORD_CHANGED_CHILD');
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    deleteWarning() {
        let warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord();
            }
        })
    }

    deleteRecord() {
        if (this.userData.businessUnitObj.ipTypeCodeDefault == this.domain.selectedListRow.typeCode) {
            let warningMessage = this.vari[0].CANNOT_DELETE_THIS_IP_TYPE_AS_IT_IS_BEING_USED_AS_INTERFACE_IP_TYPE_FOR_BUSINESS_UNIT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.saveDataToDb(true);
        }
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService?.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveRecord());
        }
    }

    saveRecord() {
        if (this.domain.selectedListRow.typeCode == null || this.domain.selectedListRow.typeCode.trim() == "") {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_IP_TYPE'), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    // $("#typeCodeFld").focus();
                    this.doFocus("typeCodeFld");
                });
        } else {
            this.domain.useHistory = null;
            this.saveDataToDb(false);
            this.domain.savingRecord = true;
        }
    }

    saveDataToDb (isDeleting: boolean) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.selectedListRow.commentsText = this.domain.selectedListRow.commentsText ? this.domain.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentsText ) : null;
            this.domain.selectedListRow.reportHeaderCommentsText = this.domain.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.reportHeaderCommentsText );
            this.domain.selectedListRow.reportFooterCommentsText = this.domain.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.reportFooterCommentsText );
            if(this.domain.selectedListRow.ipTypeExt?.promptUserForComInpRev === 'F') {
                this.domain.selectedListRow.ipTypeExt.forceReversalComment = 'F';
            }
            let params: IpTypeSaveDeleteRequestDTO = {
                "ipTypeRecord":   this.domain.selectedListRow,
                "businessUnit":   this.domain.selectedListRow.businessUnit,
                "isCreating":     ( this.domain.selectedListRow.ipTypePk != 0 && this.domain.selectedListRow.ipTypePk > 0 ) ? false : true,
                "isUpdating":     !isDeleting && this.domain.selectedListRow.ipTypePk > 0 ? true : false,
                "isDeleting":     isDeleting ? isDeleting : false,
                "isReactivating": this.domain.isReactivating ? true : false,
                "useHistory":     this.domain.useHistory
            };
            this.ipTypeParamsService.saveIpdateDeleteIpType( params ).subscribe( data =>{
                // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
                this.domain.savingRecord = false;
                if ( data.message) {
                    if (data.message != "INACTIVE_IP_TYPE_EXISTS") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                $("#typeCodeFld").focus();
                            });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then((response) => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.domain.useHistory = true;
                                } else {
                                    this.domain.useHistory = false;
                                }
                                this.saveDataToDb(false);
                            });
                    }
                } else {
                    this.updateDmWhereUsedList();
                    if ( params.isUpdating ) {
                        this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] = data.ipTypeRecord;

                        let rowIndex = -1;
                        for (let i = 0; i < this.domain.ipTypeParamsGridData.length; ++i) {
                            if (this.domain.ipTypeParamsGridData[i].typeCode == data.ipTypeRecord.typeCode) {
                                rowIndex = i;
                                break;
                            }
                        }
                        if (rowIndex > -1) {
                            this.domain.ipTypeParamsGridData[rowIndex] = data.ipTypeRecord;
                        }
                    } else if (params.isCreating) {
                        this.domain.ipTypeParamsGridData.push( data.ipTypeRecord );
                        this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.length - 1;
                    } else if (params.isDeleting) {
                        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                            let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                            if ( rowIndex > -1 ) {
                                this.domain.currentGridResults.splice( rowIndex, 1 );
                            }
                        }
                        if (this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0) {
                            let rowIndex = this.domain.ipTypeParamsGridData.indexOf(this.domain.selectedListRow);
                            if (rowIndex > -1) {
                                this.domain.ipTypeParamsGridData.splice(rowIndex, 1);
                            }
                        }
                        this.domain.selectedListRow = {};
                        this.domain.originalRecord = {};
                        this.resetFlags();
                        this.router.navigate([this.navigationService.getRouteForState('app.iptypeparams.iptypeparamslist')]), { queryParams: {},  { "reload": 'app.iptypeparams.iptypeparamslist' } });
                        return;
                    }

                    this.domain.selectedListRow = data.ipTypeRecord;
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
                    this.resetFlags();
                    this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
                    
                    if (params.isUpdating || params.isCreating) {
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                        if (this.tipSharedService.stateInfoService.getCurrentState().includes('iptypeparamsuiconfig')) {
                            if (this.tipSharedService.stateInfoService.getCurrentState().includes('iptypeparamsuiconfig.ipinspectidentuiconfigidentification')) {
                                this.router.navigate([this.navigationService.getRouteForState('app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification')]), { queryParams: {}, { 'reload': 'app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification' }  });
                            } else if (this.tipSharedService.stateInfoService.getCurrentState().includes('iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate')) {
                                this.router.navigate([this.navigationService.getRouteForState('app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate')]), { queryParams: {}, { 'reload': 'app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate' }  });
                            }
                        }
                    }
                }
            });
        });
    }

    createNewRecord() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.selectedListRow = {};
        this.domain.selectedListRow.activateCompReplacement = "F";
        this.domain.selectedListRow.activateFaiButton = "F";
        this.domain.selectedListRow.activateFaiRslt = "F";
        this.domain.selectedListRow.activateSupersededParts = "F";
        this.domain.selectedListRow.activateTimeTrac =  "T";
        this.domain.selectedListRow.addPageFooter =  "F";
        this.domain.selectedListRow.addPageHeader = "F";
        this.domain.selectedListRow.allowCauseCode = 'T';
        this.domain.selectedListRow.allowDefectCode = "T";
        this.domain.selectedListRow.allowModPartRev = "T";
        this.domain.selectedListRow.allowNcWoMrb = "F";
        this.domain.selectedListRow.alwDtEntOnLot = "F";
        this.domain.selectedListRow.alwPfEdAftMeas = "P";
        this.domain.selectedListRow.attachmentGrp = 0;
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.checkForOpenNc = "M";
        this.domain.selectedListRow.checkPartRev = "F";
        this.domain.selectedListRow.commCodeValidate = "F";
        this.domain.selectedListRow.contractValidate = "F";
        this.domain.selectedListRow.createSnTransRecord = "T";
        this.domain.selectedListRow.createTraceableTransRecord = "T";
        this.domain.selectedListRow.createWorkorderTransRecord = "T";
        this.domain.selectedListRow.critInstHeaderToNc = "T";
        this.domain.selectedListRow.critInstToNc = "T";
        this.domain.selectedListRow.critRmrkHeaderToNc = "T";
        this.domain.selectedListRow.critRmrkToNc = "T";
        this.domain.selectedListRow.critAutoSaveFreq = 1;
        this.domain.selectedListRow.country = "USA";
        this.domain.selectedListRow.defaultManProcRefToWo = "F";
        this.domain.selectedListRow.defaultReportLayout = "S";
        this.domain.selectedListRow.defPassCritFaiComplete = "F";
        this.domain.selectedListRow.dfltCritStatusOnPass = "";
        this.domain.selectedListRow.dfltCritStatusOnFail = "";
        this.domain.selectedListRow.dfltNewInspType = "L";
        this.domain.selectedListRow.dispLotNmbrLabl = "F";//
        this.domain.selectedListRow.dispIpNcBthHst = "B";
        this.domain.selectedListRow.editContract = "T";
        this.domain.selectedListRow.editExpirDate = "F";//
        this.domain.selectedListRow.editPn = "T";
        this.domain.selectedListRow.editProject = "T";
        this.domain.selectedListRow.enableConfigUpdate = "T";
        this.domain.selectedListRow.faiProcessType = "S";
        this.domain.selectedListRow.filterOpcodeFindForm = "F";
        this.domain.selectedListRow.firstArticleKeyRel = "O";
        this.domain.selectedListRow.firstReceipt = "F";
        this.domain.selectedListRow.forceFiIfFirst = "F";
        this.domain.selectedListRow.forceWoSn = "T";
        this.domain.selectedListRow.fracasIdValidate = "O";
        this.domain.selectedListRow.frcCmpltLotPop = "F";
        this.domain.selectedListRow.frcDefectCodeFailCrit = "M";
        this.domain.selectedListRow.holdOpenInMrb = "F"; //
        this.domain.selectedListRow.hostOrderNumValidate = "O";
        this.domain.selectedListRow.ipTypePk = 0;
        this.domain.selectedListRow.labelPrompt = "F";
        this.domain.selectedListRow.labelSn = 0;
        this.domain.selectedListRow.locationValidate = "O";
        this.domain.selectedListRow.lockInspectedBy = "F";
        this.domain.selectedListRow.lockManProcRef = "F";
        this.domain.selectedListRow.lockProcessCode = "F";
        this.domain.selectedListRow.lockWorkSupervisorFld = "F";
        this.domain.selectedListRow.manPartNumValidate = "O";
        this.domain.selectedListRow.manProcessRefValidate = "O";
        this.domain.selectedListRow.notifyFai = "T";
        this.domain.selectedListRow.partgroupValidate = "O";
        this.domain.selectedListRow.pcValidate = "O";
        this.domain.selectedListRow.plannerValidate = "O";
        this.domain.selectedListRow.preventCompleteWoNc = "T";
        this.domain.selectedListRow.prmptBfLblPrint = "F";
        this.domain.selectedListRow.productGroupValidate = "O";
        this.domain.selectedListRow.productSubGroupValidate = "O";
        this.domain.selectedListRow.programValidate = "O";
        this.domain.selectedListRow.projectValidate = "O";
        this.domain.selectedListRow.prvntCmpltOnNcr = "T";
        this.domain.selectedListRow.prvntInspCmplt = "T";
        this.domain.selectedListRow.requireSerialMeasurements = "T";
        this.domain.selectedListRow.reqResultText = "N";
        this.domain.selectedListRow.reqPassFail = "M";
        this.domain.selectedListRow.requireStepOrder = "F";
        this.domain.selectedListRow.requireStepOrderSub = "F";
        this.domain.selectedListRow.reqInspectRemarkAttach = "T";
        this.domain.selectedListRow.rnmbrValidate = "N";
        this.domain.selectedListRow.rstatus = "A";
        this.domain.selectedListRow.salesOrdLineNumValidate = "O";
        this.domain.selectedListRow.salesOrdNumValidate = "O";
        this.domain.selectedListRow.saveNumInIpSpc = "F";
        this.domain.selectedListRow.statusRequired = "T";
        this.domain.selectedListRow.specGrpOrd = 1;
        this.domain.selectedListRow.pgrpGrpOrd = 1;
        this.domain.selectedListRow.commGrpOrd = 1;
        this.domain.selectedListRow.processGrpOrd = 1;
        this.domain.selectedListRow.operationGrpOrd = 1;
        this.domain.selectedListRow.supplierPartNumValidate = "O";
        this.domain.selectedListRow.typeCode = null;
        this.domain.selectedListRow.typeLotPopup = "N";
        this.domain.selectedListRow.typeRev = 1;
        this.domain.selectedListRow.useDefectLocRel = "F";
        this.domain.selectedListRow.useDefIfnoCrit = "T";
        this.domain.selectedListRow.useProcessToDefect = "F";
        this.domain.selectedListRow.useProjectToProgram = "F";
        this.domain.selectedListRow.useSerialFromSn = "T";
        this.domain.selectedListRow.usingNcTrace = "T";
        this.domain.selectedListRow.warnIpCantComplete = "T";
        this.domain.selectedListRow.wdsBarCode = "F";
        this.domain.selectedListRow.workSupervisorValidate = "O";
        this.domain.selectedListRow.prevFailCritFaiComplete = "F";
        this.domain.selectedListRow.noCritCmnt1 = "No Inspection Criteria Exists for this Inspection";
        this.domain.selectedListRow.noCritCmnt2 = "Please contact your Supervisor";
        this.domain.selectedListRow.statusRequired = "T";
        this.domain.selectedListRow.critRmrkHeaderToNc = "T";
        this.domain.selectedListRow.gageValidate = "O";
        $( "#ipTypeComments" ).html( "" );
        $( "#reportHeaderComments" ).html( "" );
        $( "#reportFooterComments" ).html( "" );
        this.dataChanged();
        this.router.navigate([this.navigationService.getRouteForState('app.iptypeparams.iptypeparamsactivation')]), { queryParams: {},  { "reload": 'app.iptypeparams.iptypeparamsactivation' } });
    }

    getHistoryList() {
        let params: IpTypeBaseRequestDTO = {
            "businessUnit": this.domain.selectedListRow.businessUnit,
            "typeCode":     this.domain.selectedListRow.typeCode
        };
        this.ipTypeParamsService.getIpTypeHistoryList(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.savedCurrentIpTypeParamsRecordIndex = this.domain.ipTypeParamsGridData.findIndex(ipType => ipType.ipTypePk == this.domain.selectedListRow.ipTypePk);
                this.domain.savedSelectedListRow = lodash.cloneDeep(this.domain.selectedListRow);
                this.domain.savedCurrentGridResults = lodash.cloneDeep(this.domain.ipTypeParamsGridData);
                this.domain.savedIpTypeParamsGridData = lodash.cloneDeep(this.domain.ipTypeParamsGridData);
                this.domain.savedGridSettings = lodash.cloneDeep(this.domain.gridSettings);
                this.domain.showIpTypeHistory = true;
                this.domain.ipTypeParamsGridData = data.types ? data.types : [];
                this.domain.currentGridResults = lodash.cloneDeep(this.domain.ipTypeParamsGridData);
                this.domain.selectedListRow = {};
                this.resetFlags();
                this.router.navigate([this.navigationService.getRouteForState('app.iptypeparams.iptypeparamslist')]), { queryParams: {},  { "reload": 'app.iptypeparams.iptypeparamslist' } });
                setTimeout(() => {
                    this.domain.dispatchEvent('IP_SHOW_HISTORY_CHANGED');
                }, 400);
            }
        });
    }

    getIpTypeList() {
        this.domain.showIpTypeHistory = false;
        this.domain.currentIpTypeParamsRecordIndex = this.domain.savedCurrentIpTypeParamsRecordIndex;
        this.domain.selectedListRow = this.domain.savedSelectedListRow;
        this.domain.currentGridResults = this.domain.savedCurrentGridResults;
        this.domain.ipTypeParamsGridData = this.domain.savedIpTypeParamsGridData;
        this.domain.gridSettings = this.domain.savedGridSettings;
        this.domain.dispatchEvent('IP_SHOW_HISTORY_CHANGED');
    }

    getOperationStatusList() {
        if (!this.domain.criteriaStatusList || this.domain.criteriaStatusList.length == 0) {
            let params: OperationStatusListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.ipTypeParamsService.getOperationStatusList(params).subscribe(data =>{
                if (data.message) {
                    data.message = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.criteriaStatusList = data.statusCodeList ?  data.statusCodeList : [];
                    this.domain.criteriaStatusList.sort();
                }
            });
        }
    }

    showWarningMessage(msg: string) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpTypeParamsRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpTypeParamsRecordIndex < this.domain.currentGridResults.length - 1;
    }

    updateDmWhereUsedList(): void {
        this.domain.allAttachmentBars.forEach(att => {
            att.settings.prevAttachGrp = att.settings.attachmentGrp;
            att.settings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            att.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(this.domain.selectedListRow.typeCode, null, null, "Type Comments", null);
        });
        TipAttachmentBarComponent.updateDmWhereUsedList(this.domain.allAttachmentBars);
    }
}
