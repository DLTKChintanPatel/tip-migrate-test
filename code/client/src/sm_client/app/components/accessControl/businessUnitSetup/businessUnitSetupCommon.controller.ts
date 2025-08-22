import BaseComponentController from "../../baseComponent.controller";
import { BusinessUnitSetupService } from "./businessUnitSetup.service";
// TODO: Fix hlog import - import $log from "hlog";
import { BusinessUnitDTOExt, BusinessUnitSetupDomain } from "./businessUnitSetup.domain";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SaveOrUpdateBusinessUnitRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateBusinessUnitRequestDTO.model";
import { GtType } from "src/sm_client/app/common/dataservice/domain/gtType.model";
import { BusinessUnitDTO } from "src/sm_client/app/common/dataservice/dto/businessUnitDTO.model";
import { isNullOrEmptyZeroAsNotNull } from "src/sm_client/app/utils/objectUtils";

export class BusinessUnitSetupCommonController extends BaseComponentController {

    softWarningMessageClickYes: Function;
    softWarningMessageClickNo: Function;
    alreadyEnabledWarehouseItemRel: boolean;
    parentBuList: string[];
    addBusinessUnit: BusinessUnitDTOExt = {};
    createToolSelect: GtType[];
    gridGtContainer: string;
    gridGtConfig: TipGridConfig<any>;
    interfaceTabEnabled: boolean;

    constructor(name: string, public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,public businessUnitSetupService: BusinessUnitSetupService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);

        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.domain.allAttachmentBarComponents = [];
     
        super.activate();
        this.loadAllTimeZoneList();
        this.getServerInfo();
        this.interfaceTabEnabled = this.userData.menuAccessMap.ACtsAcBumInterface487 && this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'N';
        this.domain.sfeActionItemEmailTemplate = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_ACTION_ITEM_EMAIL_TEMPLATE;
    }

    prevRecord() {
        if (this.domain.showBuHistory && this.domain.businessUnitList &&
                this.domain.businessUnitList.length > 1 && this.domain.currentGridPointer > 0) {
            this.domain.currentGridPointer--;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1 && this.domain.currentGridPointer > 0) {
            this.domain.currentGridPointer--;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    nextRecord() {
        if (this.domain.showBuHistory && this.domain.businessUnitList && this.domain.businessUnitList.length > 1
                && this.domain.currentGridPointer < this.domain.businessUnitList.length - 1) {
            this.domain.currentGridPointer++;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1 && this.domain.currentGridPointer < this.domain.navigateList.length - 1) {
            this.domain.currentGridPointer++;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    firstRecord() {
      
        if (this.domain.showBuHistory && this.domain.businessUnitList && this.domain.businessUnitList.length > 1) {
            this.domain.currentGridPointer = 0;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1) {
            this.domain.currentGridPointer = 0;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    lastRecord() {
      
        if (this.domain.showBuHistory && this.domain.businessUnitList && this.domain.businessUnitList.length > 1) {
            this.domain.currentGridPointer = this.domain.businessUnitList.length - 1;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.businessUnitList[this.domain.currentGridPointer]);
        } else if (this.domain.navigateList && this.domain.navigateList.length > 1) {
            this.domain.currentGridPointer = this.domain.navigateList.length - 1;
            this.domain.setCurrentIndex(this.domain.currentGridPointer);
            this.setRecord(this.domain.navigateList[this.domain.currentGridPointer]);
        }
    }

    setRecord(record: BusinessUnitDTOExt) {
        this.domain.setCurrentRecord(record);
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.saveDataDisable = true;
        this.domain.edited = false;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentGridPointer > 0 ) ? true : false;
    }

    allowNext () {
        if (this.domain.showBuHistory) {
            return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentGridPointer < ( this.domain.businessUnitList.length - 1 ) ) ? true : false;
        }
        return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentGridPointer < ( this.domain.navigateList.length - 1 ) ) ? true : false;
    }

    toggleSfeAutoPrompt() {
        if (this.domain.currentBuRecord.gBusinessUnitExt.sfeClockOnAutoPrompt === 'F') {
            this.domain.toggledAutoClock = true;
        } else {
            this.domain.toggledAutoPrompt = false;
        }
        this.dataModified();
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.resetBuObj();
            this.domain.dispatchEvent('CANCEL_DATA');
        });
    }

    deleteBuConfirm() {
        let warningYesNoMessage = this.vari[0].CONFIRM_BU_DELETE;
        this.softWarningMessageClickYes = this.deleteRecord;
        this.softWarningMessageClickNo = null;
        this.tipSharedService.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if(res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.softWarningMessageClickYes();
            } 
        }); 
    
    }

    deleteRecord() {
        let buObjReq = lodash.cloneDeep(this.domain.currentBuRecord);
        if (buObjReq.reportHeaderImage) {
            delete buObjReq.reportHeaderImage;
        }
        let params: SaveOrUpdateBusinessUnitRequestDTO = {
            "businessUnitObj": buObjReq,
            "isCreating":      false,
            "isUpdating":      false,
            "isDeleting":      true
        };

        this.businessUnitSetupService.saveOrUpdateBusinessUnit(params).subscribe(data =>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.domain.businessUnitList = [];
                this.domain.businessUnitList.splice(this.domain.currentRecordIndex, 1);
                if (this.domain.isARootBU(this.domain.currentBuRecord)) {
                    this.domain.navigateList.splice(this.domain.currentGridPointer, 1);
                }
                if (this.domain.navigateList && this.domain.navigateList.length > 0) {
                    this.domain.currentBuRecord = this.domain.navigateList[0];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentGridPointer = 0;
                } else {
                    this.domain.currentBuRecord = {};
                }
                this.tipSharedService.navigationService.goToState( 'app.accesscontrol.businessunitsetup.businessunitlist', {}, { "reload": 'app.accesscontrol.businessunitsetup.businessunitlist' } );
            }
        });
    }

    autoClockOnPromptBeforeSave() {
        if (this.domain.currentBuRecord.gBusinessUnitExt.sfeClockOnAutoPrompt == 'F' && this.domain.toggledAutoClock) {
            this.warningMessage = this.vari[0].SFE_AUTO_CLOCK_DISABLED;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveData();
                } else {
                    this.domain.currentBuRecord.gBusinessUnitExt.sfeClockOnAutoPrompt = 'T';
                    setTimeout(() => {
                        $('#sfeClockOnAutoPrompt').focus();
                    }, 300);
                }
            });
            this.domain.toggledAutoClock = false;
        } else {
            this.saveData();
        }
    }

    // save data
    saveData() {
        if (!this.validateBURecordBeforeSave()) {
            return;
        }

        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let buObjReq: any = lodash.cloneDeep(this.domain.currentBuRecord);
            if (!buObjReq.gbusinessUnitPk) {
                buObjReq.gbusinessUnitPk = 0;
            }
            this.setCommentTextInReqObj(buObjReq);

            let tempReportHeaderImage;
            if (buObjReq.reportHeaderImage) {
                tempReportHeaderImage = lodash.cloneDeep(buObjReq.reportHeaderImage);
                delete buObjReq.reportHeaderImage;
            }

            if (buObjReq.timeZoneInfo) {
                buObjReq.gBusinessUnitExt = buObjReq.gBusinessUnitExt || {};
                buObjReq.gBusinessUnitExt.timeZoneId = buObjReq.timeZoneInfo.zoneId;
            }

            let params: SaveOrUpdateBusinessUnitRequestDTO = {
                "businessUnitObj":      buObjReq,
                "isCreating":           buObjReq.gbusinessUnitPk ? false : true,
                "isUpdating":           buObjReq.gbusinessUnitPk ? true : false,
                "isDeleting":           false,
                "strReportHeaderImage": tempReportHeaderImage ? tempReportHeaderImage : null,
                "gtType":               this.domain.newGtType,
                "gtTypeBusUnit":        this.domain.newGtTypeBusUnit
                // useHistory:         this.useHistory
            };

            this.businessUnitSetupService.saveOrUpdateBusinessUnit(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.businessUnitObj) {
                        // this.useHistory = false
                        this.domain.currentBuRecord = data.businessUnitObj;
                        this.domain.currentBuRecord.reportHeaderImage = data.businessUnitResponseObj.reportHeaderImage;
                        this.domain.currentBuRecord.isCommentRevised = "F";
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentBuRecord);
                        this.domain.currentBuRecord.commentText = "";
                        this.domain.originalNcType = lodash.cloneDeep(this.domain.currentBuRecord);
                        if ( !params.isCreating ) {
                            this.domain.businessUnitList[this.domain.currentRecordIndex] = data.businessUnitObj;
                            if (this.domain.isARootBU(data.businessUnitObj)) {
                                this.domain.updateNavigateListRecord(data.businessUnitObj);
                            }
                        } else {
                            this.domain.businessUnitList.push( data.businessUnitObj );
                            this.domain.currentRecordIndex = this.domain.businessUnitList.length - 1;
                            if (this.domain.isARootBU(data.businessUnitObj)) {
                                this.domain.navigateList.push( data.businessUnitObj);
                                this.domain.currentGridPointer = this.domain.navigateList.length - 1;
                            }
                        }
                        if (this.domain.isControlInspectionsAtMbuModified && this.domain.currentBuRecord.buIsMasterBu == "T") {
                            let childBuList = this.domain.businessUnitList.filter(bu => bu.parentBu == this.domain.currentBuRecord.businessUnit);
                            childBuList.forEach(bu => {
                                bu.controlInspectionsAtMbu = this.domain.currentBuRecord.controlInspectionsAtMbu;
                            });
                            this.domain.isControlInspectionsAtMbuModified = false;
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.newRec = false;
                        this.domain.newGtType = null;
                        this.domain.newGtTypeBusUnit = null;
                        this.alreadyEnabledWarehouseItemRel = this.domain.currentBuRecord.enableWarehouseItemRel === 'T';
                        this.domain.dispatchEvent('RECORD_SAVED');
                    }
                }
            });
        });
    }

    setCommentTextInReqObj(buObjReq: BusinessUnitDTOExt) {
        buObjReq.isCommentRevised = this.domain.currentBuRecord.isCommentRevised;
        if (this.domain.currentBuRecord && this.domain.currentBuRecord.isCommentRevised == "T") {
            buObjReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentBuRecord.commentText);
        }
    }

    createTrigger() {
        this.parentBuList = [];
        for (var i = 0; i < this.domain.businessUnitList.length; i++) {
            if (this.domain.businessUnitList[i].buIsMasterBu == "T") {
                this.parentBuList.push(this.domain.businessUnitList[i].businessUnit);
            }
        }
        this.domain.newGtType = null;
        this.domain.newGtTypeBusUnit = null;
        this.addBusinessUnit = {};
        this.addBusinessUnit.buType = "CHILD";
       
        this.addBusinessUnit.parentBu = "";
        this.addBusinessUnit.whoModified = this.userData.loginId;
        this.addBusinessUnit.timeZoneInfo =  this.domain.allTimeZoneList.find(timezone =>
            timezone.zoneId === this.domain.currentServerTimeZone);
        let currentDate = dateToFrmtDate(new Date());
        this.addBusinessUnit.dateRevised = currentDate;
        showModal("#buCreateModal");
    }

    updateCreateModel() {
       
        this.addBusinessUnit.parentBu = "";
    }

    validateCreateBu() {
        if (this.addBusinessUnit.businessUnit != null && this.addBusinessUnit.businessUnit != "") {
            if (this.addBusinessUnit.buType == "CHILD" && this.addBusinessUnit.parentBu == "") {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_BUSINESS_UNIT_BEFORE_CONTINUING;
                this.tipSharedService.messageDialogBoxService.show(warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.addBusinessUnit.buType != "MASTER") {
                hideModal("#buCreateModal");
                this.selectToolType();
            } else {
                hideModal("#buCreateModal");
                this.createBusinessUnit();
            }
        } else {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_BUSINESS_UNIT_BEFORE_CONTINUING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectToolType() {
        this.createToolSelect = [];

        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
        };

        this.businessUnitSetupService.getToolForBuCreate(params).subscribe(data =>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.createToolSelect = data.toolType;
                this.gridGtContainer = "gridGtContainer";
                this.gridGtConfig = this.getGtGridConfigs();
                showModal("#gtSelectModal");
            }
        });
    }

    createBusinessUnit() {  
        this.tipSharedService.navigationService.goToState('app.accesscontrol.businessunitsetup.businessunitactivation').then(()=>{
            this.domain.createNewRecord(this.addBusinessUnit);  
        });
       
    }

    getGtGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridGtContainer); //Load default config from Grid Component
        gridConfig.columns = this.businessUnitSetupService.getGtGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.columnMinWidth = 200; 
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            //var keys = e.component.getSelectedRowKeys();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            this.addBusinessUnit.gtType = e.selectedRowsData[0].gtype;
            this.addBusinessUnit.gtTypeBusUnit = e.selectedRowsData[0].businessUnit;
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    removeHeadAndBodyTagsFromHTML ( memoText: string ) {
        if (memoText) {
            let htmlText = memoText;
            // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        } else {
            return memoText;
        }
    }

    // BU History
    getBusinessUnitHistoryList() {
        let params: BaseRequestDTO = {
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        this.businessUnitSetupService.getBusinessUnitHistory(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.businessUnitList) {
                    this.domain.businessUnitList = data.businessUnitList;
                    this.domain.showBuHistory = true;
                    this.domain.currentBuMaxRev = this.domain.businessUnitList[0].businessUnitRev;
                } else {
                    this.domain.businessUnitList = [];
                }
                this.tipSharedService.navigationService.goToState( 'app.accesscontrol.businessunitsetup.businessunitlist', {}, { "reload": 'app.accesscontrol.businessunitsetup.businessunitlist' } );
            }
        });
    }

    getBusinessUnitList() {
        this.businessUnitSetupService.getAllBusinessUnitList().subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.businessUnitList) {
                    this.domain.businessUnitList = data.businessUnitList;
                    this.domain.showBuHistory = false;
                } else {
                    this.domain.businessUnitList = [];

                }
                this.tipSharedService.navigationService.goToState( 'app.accesscontrol.businessunitsetup.businessunitlist', {}, { "reload": 'app.accesscontrol.businessunitsetup.businessunitlist' } );
            }
        });
    }

    changeState(event: any) {
        if (!this.domain.saveDataDisable) {
            event.preventDefault();
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    loadAllTimeZoneList() {
        if (this.domain.allTimeZoneList && this.domain.allTimeZoneList.length === 0) {
            this.businessUnitSetupService.getAllTimeZoneList()
                .subscribe(data => {
                    if (data.message) {
                        console.log("error");
                        return;
                    }
                    this.domain.allTimeZoneList = data.timeZoneList;
                    this.domain.currentServerTimeZone = data.currentServerTimeZone;
                });
        }
    }

    getServerInfo() {
        this.businessUnitSetupService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.domain.agentServers = data.agentServers;
                this.domain.agentServers.sort();
            }
        });
    }

    isGet() {
        return !this.domain.saveDataDisable || this.domain.createNewDisable || this.domain.screenIsViewOnly || this.domain.accessType != 'E';
    }

    validateBURecordBeforeSave(): boolean {
        let validationMessage: string; 
        if (!this.domain.currentBuRecord.businessUnit || (this.domain.newRec && this.domain.currentBuRecord.businessUnit.length < 3)) {
            validationMessage = this.vari[0].PLEASE_ENTER_VALID_BUSINESS_UNIT;
        } else if(this.domain.currentBuRecord.activateSnSpecialChars == 'T' && isNullOrEmptyZeroAsNotNull(this.domain.currentBuRecord.specialCharacters)) {
            validationMessage = this.vari[0].PLEASE_ENTER_ONE_OR_MORE_COMMA_DELIMITED_SPECIAL_CHARACTERS_BEFORE_CONTINUING;
        } else {
            return true;
        }

        this.tipSharedService.messageDialogBoxService.show(validationMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        return false;
    }

}