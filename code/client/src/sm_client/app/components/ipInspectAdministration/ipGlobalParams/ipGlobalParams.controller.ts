import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpGlobalParamsDomain } from "./ipGlobalParams.domain";
import { IpGlobalParamsService } from "./ipGlobalParams.service";
import $log from 'hlog';
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { GSamplePlans } from "src/sm_client/app/common/dataservice/domain/GSamplePlans.model";
import { GSampleLevels } from "src/sm_client/app/common/dataservice/domain/GSampleLevels.model";
import { GAutoLevel } from "src/sm_client/app/common/dataservice/domain/gAutoLevel.model";




export class IpGlobalParamsController extends BaseComponentController {

    domain: IpGlobalParamsDomain;
    ipGlobalParamsService: IpGlobalParamsService;
    hasSavedAttachmentBars: boolean;
    methodList: GSamplePlans[]
    levelList: GSampleLevels[]
    classCodeList: GClassCode[];
    autoLevelList: GAutoLevel[];


    constructor(name: string, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService | null ) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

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

        if ( this.domain.selectedListRow && this.domain.selectedListRow.sampMthdDflt && this.domain.selectedListRow.businessUnit ) {
            let params = {
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "planCode":     this.domain.selectedListRow.sampMthdDflt
            };
            this.domain.isAqlListDataLoaded = true;
            return firstValueFrom(this.ipGlobalParamsService.getAqlSampleList( params )).then( data =>{
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    return Promise.reject();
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
                    return Promise.resolve();
                 }
                
            } );
        }
    }

    loadDefaultListsData () {
        if (!this.domain.isDefaultListsLoaded) {
            this.domain.classCodeElementArrayList = [];
            this.classCodeList = [];
            this.methodList = [];
            this.domain.methodElementArrayList = [];
            this.levelList = [];
            this.domain.inspectionLevelList = [];
            this.autoLevelList = [];
            this.domain.autoLevelElementArrayList = [];
            let params = {
                "appliesToModule":     "IP"
            };
            return firstValueFrom(this.ipGlobalParamsService.getDescriptionListsData(params)).then( data =>{
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    return Promise.reject();
                } else {
                    this.domain.isDefaultListsLoaded = true;
                    this.classCodeList = data.classCodeList;
                    this.methodList = data.methodList;
                    this.levelList = data.inspectionLevelList;
                    // this.autoLevelList = lodash.cloneDeep(data.data.autoInspectionList.filter(level => level.sampleType == 'AUTO'));
                    this.autoLevelList = data.autoInspectionList;

                    this.generateElementArrayFromObjects( this.classCodeList, this.domain.classCodeElementArrayList, "classification" );
                    this.generateElementArrayFromObjects( this.methodList, this.domain.methodElementArrayList, "planCode" );
                    this.generateElementArrayFromObjects( this.levelList, this.domain.inspectionLevelList, "inspectionLevel" );
                    this.generateElementArrayFromObjects( this.autoLevelList, this.domain.autoLevelElementArrayList, "autoLevel" );
                    return Promise.resolve();
                }
                
            } );
        }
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
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex > 0 ) {
                this.domain.currentIpGlobalParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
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
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        // this.domain.selectedListRow.aqlDflt = parseFloat(this.domain.selectedListRow.aqlDflt.toString());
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
            let warningYesNoMessage =  this.vari[0].PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMS_TO_MATCH_SETTINGS_OF_THE_HIGHLIGHTED_REVISION;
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
            if (!this.tipSharedService.uiRouter.stateProvider.state.name.includes("app.ipglobalparams.ipglobalparamsvalidation")) {
                this.tipSharedService.uiRouter.stateService.go("app.ipglobalparams.ipglobalparamsvalidation");
            } 
            return;
        }
        let warningYesNoMessage =  this.vari[0].DO_YOU_WISH_TO_IMPLEMENT_THESE_CHANGES_TO_IP_SETUP;
        this.tipSharedService.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if(res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.saveDataToDb();
            } 
        })
    }

    saveDataToDb () {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            $log.info( "saveDataToDb" );
            this.domain.selectedListRow.commentText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentText );
            // this.domain.selectedListRow.aqlDflt = parseFloat(this.domain.selectedListRow.aqlDflt.toString());
            let params = {
                "ipSetup":      this.domain.selectedListRow,
                "businessUnit": this.domain.selectedListRow.businessUnit,
            //     "isCreating":           ( this.domain.selectedListRow.ipSetupPk != 0 && this.domain.selectedListRow.ipSetupPk > 0 ) ? false : true,
            //     "isUpdating":            this.domain.selectedListRow.ipSetupPk > 0 ? true : false,
            };
            this.ipGlobalParamsService.saveUpdateIpSetupRecord( params ).subscribe( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.message && data.message != "NO_MODIFICATION_MADE" ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                } else {
                    if (data.message == "NO_MODIFICATION_MADE") {
                        this.cancelEdit();
                    } else {
                        //data.data.ipSetup.aqlDflt = `${data.data.ipSetup.aqlDflt}`;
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

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }


}