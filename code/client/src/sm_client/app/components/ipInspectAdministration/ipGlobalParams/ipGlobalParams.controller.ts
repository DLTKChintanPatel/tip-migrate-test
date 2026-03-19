import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpGlobalParamsDomain } from "./ipGlobalParams.domain";
import { IpGlobalParamsService } from "./ipGlobalParams.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { GSamplePlans } from "src/sm_client/app/common/dataservice/domain/gSamplePlans.model";
import { GSampleLevels } from "src/sm_client/app/common/dataservice/domain/gSampleLevels.model";
import { GAutoLevel } from "src/sm_client/app/common/dataservice/domain/gAutoLevel.model";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { DefaultListsForCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model";
import { GetAQLListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model";
import { IpSetupUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipSetupUpdateRequestDTO.model";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

export class IpGlobalParamsController extends BaseComponentController {

    domain: IpGlobalParamsDomain;
    ipGlobalParamsService: IpGlobalParamsService;
    hasSavedAttachmentBars: boolean;
    methodList: GSamplePlans[]
    levelList: GSampleLevels[]
    classCodeList: GClassCode[];
    autoLevelList: GAutoLevel[];

    constructor(name: string, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService | null, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.domain = domain;
        this.ipGlobalParamsService = ipGlobalParamsService;

        this.initiate();

    }

    initiate() {
        this.domain.allAttachmentBarComponents = [];
        this.hasSavedAttachmentBars = false;
        if (!this.domain.isAqlListDataLoaded) {
            this.getAqlSampleListByPlanCode();
        }
        this.loadDefaultListsData();
    }

    getAqlSampleListByPlanCode () {

        let dataLoaded : boolean = true;

        if ( this.domain.selectedListRow && this.domain.selectedListRow.sampMthdDflt && this.domain.selectedListRow.businessUnit ) {
            let params: GetAQLListRequestDTO = {
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "planCode":     this.domain.selectedListRow.sampMthdDflt
            };
            this.domain.isAqlListDataLoaded = true;
            firstValueFrom(this.ipGlobalParamsService.getAqlSampleList( params )).then( data =>{
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    dataLoaded = false;
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.domain.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.domain.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                 }
                
            } );
        }  

        return dataLoaded == true ? Promise.resolve() : Promise.reject();
    }

    loadDefaultListsData () {
        let dataLoaded: boolean = true;
        if (!this.domain.isDefaultListsLoaded) {
            this.domain.classCodeElementArrayList = [];
            this.classCodeList = [];
            this.methodList = [];
            this.domain.methodElementArrayList = [];
            this.levelList = [];
            this.domain.inspectionLevelList = [];
            this.autoLevelList = [];
            this.domain.autoLevelElementArrayList = [];
            let params: DefaultListsForCriteriaRequestDTO = {
                "appliesToModule":     "IP"
            };
            firstValueFrom(this.ipGlobalParamsService.getDescriptionListsData(params)).then( data =>{
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    dataLoaded = false;
                } else {
                    this.domain.isDefaultListsLoaded = true;
                    this.classCodeList = data.classCodeList;
                    this.methodList = data.methodList;
                    this.levelList = data.inspectionLevelList;
                    this.autoLevelList = data.autoInspectionList;

                    this.generateElementArrayFromObjects( this.classCodeList, this.domain.classCodeElementArrayList, "classification" );
                    this.generateElementArrayFromObjects( this.methodList, this.domain.methodElementArrayList, "planCode" );
                    this.generateElementArrayFromObjects( this.levelList, this.domain.inspectionLevelList, "inspectionLevel" );
                    this.generateElementArrayFromObjects( this.autoLevelList, this.domain.autoLevelElementArrayList, "autoLevel" );
                }
                
            } );
        } 

        return dataLoaded == true ? Promise.resolve() : Promise.reject();
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted?: any[], resultElementArrayList?: any[], fieldName?: string ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
            resultElementArrayList.sort();
        }
    }

    // Navigation
    prevRecord () {
        // TODO: Fix hlog usage - $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex > 0 ) {
                this.domain.currentIpGlobalParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    allowPrev() {
        return !this.domain.dataChanged && this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpGlobalParamsRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.dataChanged && this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpGlobalParamsRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            let warningMessage = this.lang().SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            return true;
        }
        return false;
    }

    setRecord ( record?: IpSetup ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.screenEditable = false;
        this.getAqlSampleListByPlanCode();
        this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dataChanged = false;
            this.domain.saveDataDisable = true;
            this.domain.screenEditable = false;
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    createNewRevision() {
        if (this.domain.selectedListRow.isActive != 'T') {
            let warningYesNoMessage =  this.lang().PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMS_TO_MATCH_SETTINGS_OF_THE_HIGHLIGHTED_REVISION;
            this.tipSharedService.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if(res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.enableScreens();
                }
            })
        } else {
            this.enableScreens();
        }
    }

    enableScreens() {
        this.domain.originalRecord = (this.domain.selectedListRow) ? lodash.cloneDeep(this.domain.selectedListRow) : null;
        this.dataChanged();
        this.domain.screenEditable = true;
        this.domain.dispatchEvent( 'NAV_TO_ACTIVATION' );
        this.domain.dispatchEvent( 'INITIATE_NEW_RECORD' );
    }

    saveRecord() {
        if (this.isNullOrEmpty(this.domain.selectedListRow.dfltKeyValue)) {
            let warningMessage = this.getVariMessage("SUBSTITUTE_VALUE_TO_BE_USED_WHEN_PART_NUMBER_OPERATION_CODE_PROCESS_CODE_NULL_CAN_NOT_BE_BLANK");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes("/app/ipglobalparams/ipglobalparamsvalidation")) {
                this.navigate(["/app/ipglobalparams/ipglobalparamsvalidation"]);
            }
            return;
        }
        let warningYesNoMessage =  this.lang().DO_YOU_WISH_TO_IMPLEMENT_THESE_CHANGES_TO_IP_SETUP;
        this.tipSharedService.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if(res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.saveDataToDb();
            } 
        })
    }

    saveDataToDb () {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
            this.domain.selectedListRow.commentText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentText );
            let params: IpSetupUpdateRequestDTO = {
                "ipSetup":      this.domain.selectedListRow,
                "businessUnit": this.domain.selectedListRow.businessUnit,
            };
            this.ipGlobalParamsService.saveUpdateIpSetupRecord( params ).subscribe( data =>{
                // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
                if ( data.message && data.message != "NO_MODIFICATION_MADE" ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                } else {
                    if (data.message == "NO_MODIFICATION_MADE") {
                        this.cancelEdit();
                    } else {
                        this.updateDmWhereUsedList();
                        this.domain.originalRecord.isActive = 'F';
                        this.domain.globalParamsGridData.unshift( data.ipSetup );
                        let index = this.domain.globalParamsGridData.findIndex(row => row.ipSetupPk == this.domain.selectedListRow.ipSetupPk && row.businessUnit == this.domain.selectedListRow.businessUnit);
                        if (index !== -1) {
                            this.domain.globalParamsGridData[index] = lodash.cloneDeep(this.domain.originalRecord);
                        }
                        this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] = lodash.cloneDeep(this.domain.originalRecord);
                        this.domain.currentGridResults.unshift(data.ipSetup);
                        this.domain.currentIpGlobalParamsRecordIndex = 0;
                        this.domain.selectedListRow.isActive = "F";
                        this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
                    }
                }
            } );
        });
    }

    removeHeadAndBodyTagsFromHTML ( memoText?: string ) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp,
                    attachmentGrp: this.domain.selectedListRow.attachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData("IP Global", null, null, "Global Comments", null)
                };
            });

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }
}