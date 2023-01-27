import lodash from "lodash";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController, { AttachmentModuleName} from "../baseComponent.controller";
import {IpInspectDomain} from "./ipInspect.domain";
import { IpInspectService } from "./ipInspect.service";
import $log from 'hlog';
import {TipQaUiElement} from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {
    dateToFrmtDateDetailedCorrectHours,
    frmtDateDetailedToDate,
    frmtDateToDate,
    frmtDateToDateWithoutTime
} from "../../utils/dateUtils";
import {cancelAttachmentBars, saveAttachmentBars} from "../attachmentBar/attachmentBar";
import {openNcWorkflowHoldStatusPrompt} from "../common/ncWorkFlowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller";
import {TipAttachmentSettings} from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {IpTypeParamsDomain} from "../ipInspectAdministration/IpTypeParams/IpTypeParams.domain";
import {isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull} from "../../utils/objectUtils";
import {resolve} from "@angular/compiler-cli";
import {hideModal, showModal} from "../../utils/htmlComponentUtils";
import {ElementRef, ViewChild} from "@angular/core";
import {getGridInstance, GridComponent} from "../tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "../tipBasicComponents/grid/grid.types";
import {firstValueFrom} from "../../utils/observableUtils";
import {IpFirstReceipt} from "../../common/dataservice/domain/ipFirstReceipt.model";
import {IpSkipLot} from "../../common/dataservice/domain/ipSkipLot.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";

export class IpInspectCommonController extends BaseComponentController {
    
    //This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
    //Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
    myType: any;
    newRec: any;
    isInitiating: boolean;
    hasCustomElement: boolean;
    validData:boolean;
    customElementData: any[];
    customDataDivArray: any[];
    goingToStateWithoutSaving:string;
    isCustomElementUpdated: boolean;
    focusId: string;
    isFromUIConfig: boolean;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    adminDrawerView: any[];
    standardAuditObjectiveAttachSettings: any;
    findFormLoaded: any;
    createFail: boolean;
    validatingSKillLevelValueSn:any;
    allCreateAttachmentBarSettings: TipAttachmentSettings[];
    ipType: any;
    clockStatePromise: any;
    //traceable modal
    traceabilityTitle: string;
    ipTraceGridData: any[];
    dateCode: string;
    unassigned: string[];
    lotCode: string;
    heatCode: string;
    ipTraceGridContainer: string;
    workOrderLotInteg: boolean;
    displayIPInspectList: boolean;
    displayNCList: boolean;
    savingNewIpRecord: boolean;
    lookUpCreateElementById: any;
    ncGridConfig: TipGridConfig<any>;
    ipInspectGridConfig: TipGridConfig<any>;
    ipTraceGridConfig: TipGridConfig<any>;
    ncGridContainer: string;
    ncGridData: any[];
    ipInspectGridData: any[];
    inspectionProcessCodeGridData: any[];
    ipInspectGridContainer: string;
    saveFunc: Function;
    ipInspectMessage: string;
    ynSelect: string;
    faiRecs: IpFirstReceipt[];
    banner: string;
    ipSkipLotRecord: IpSkipLot;
    ipSkipLotRecordActual: IpSkipLot;
    constructor(public name: string, public domain: IpInspectDomain, public ipInspectService: IpInspectService, 
        public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService) {

		super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.activate();
        if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
            tipSharedService.rootScope.$broadCast('SFE_SPLITTER_LOAD');
        }
	}


    activate () {
        $log.info( "IpInspectStateController activate" );
        super.activate();
    }

    unlockIP ( cleanup ) {
        if ( this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn ) {
            let params = {
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       this.domain.inspectDetails.ipRec.ipsn,
                "moduleCode":   "IP"
            };
            this.dataService.unlockIP( params, cleanup );
            this.updateLockStatus(0, false);
        }
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorIP && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
    }

    setConditionalAttributes ( rec, luobj ) {
        $log.info( "setConditionalAttributes", this.myType );
        let item;

        if ( this.myType ) {
            rec.typeRev = this.myType.typeRev;
            //
            // work order
            if (luobj.workOrder) {
                item = luobj.workOrder;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.woValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.woValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // part number
            if (luobj.partNumber) {
                item = luobj.partNumber;
                item.isVisible = true;
                if (luobj.partDesc) {
                    luobj.partDesc.isVisible = true;
                }
                if (luobj.partRevision) {
                    luobj.partRevision.isVisible = true;
                }
                item.isRequired = false;
                if ( this.myType.pnValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.pnValidate === 'D' ) {
                    item.isVisible = false;
                    if (luobj.partDesc) {
                        luobj.partDesc.isVisible = false;
                    }
                    if (luobj.partRevision) {
                        luobj.partRevision.isVisible = false;
                    }
                }
                if ( this.myType.editPn === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // operation code
            if (luobj.operationCode) {
                item = luobj.operationCode;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.operationValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.operationValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // step order
            if (luobj.stepOrder) {
                item = luobj.stepOrder;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.operationValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.requireStepOrder === 'T' ) {
                    item.isRequired = true;
                    item.isVisible = true;
                }
            }
            // sub step order
            if (luobj.stepOrderSub) {
                item = luobj.stepOrderSub;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.operationValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.requireStepOrderSub === 'T' ) {
                    item.isRequired = true;
                    item.isVisible = true;
                }
            }
            // factoryCode
            if (luobj.factoryCode) {
                item = luobj.factoryCode;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.factoryValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.factoryValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // warehouse
            if (luobj.warehouse) {
                item = luobj.warehouse;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.warehouseValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.warehouseValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // work center
            if (luobj.workCenter) {
                item = luobj.workCenter;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.wcValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.wcValidate === 'V' ) {
                    item.isRequired = true;
                }
            }
            // program
            if (luobj.programCode) {
                item = luobj.programCode;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.programValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.programValidate === 'V' ) {
                    item.isRequired = true;
                }
            }
            // project
            if (luobj.project) {
                item = luobj.project;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.projectValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.projectValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.editProject === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // contract
            if (luobj.contract) {
                item = luobj.contract;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.contractValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.contractValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.editContract === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // location
            if (luobj.location) {
                item = luobj.location;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.locationValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.locationValidate === 'V' ) {
                    item.isRequired = true;
                }
            }
            // part revision
            if (luobj.partRevision) {
                item = luobj.partRevision;
                if ( this.myType.allowModPartRev === 'T' ) {
                    item.isReadOnly = false;
                    item.isVisible = true;
                } else {
                    item.isReadOnly = true;
                }
            }
            // Host order Number
            if (luobj.hostOrderNumber) {
                item = luobj.hostOrderNumber;
                if ( this.myType.hostOrderNumValidate === 'D' ) {
                    item.isReadOnly = true;
                    item.isVisible = false;
                } else {
                    item.isReadOnly = false;
                    item.isVisible = true;
                }
            }

            // Inspection Type
            if ( this.myType.dfltNewInspType && !this.newRec.iptype) {
                this.newRec.iptype = this.myType.dfltNewInspType;
            }
        }

        if ( this.domain.locus === 'SFE' ) {
            // part number
            if (luobj.partNumber) {
                item = luobj.partNumber;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.partNumber ) {
                    item.isReadOnly = false;
                }
            }
            // factory code
            if (luobj.factoryCode) {
                item = luobj.factoryCode;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.factoryCode ) {
                    item.isReadOnly = false;
                }
            }
            // warehouse
            if (luobj.warehouse) {
                item = luobj.warehouse;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.warehouse ) {
                    item.isReadOnly = false;
                }
            }
            // project
            if (luobj.project) {
                item = luobj.project;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.project ) {
                    item.isReadOnly = false;
                }
            }
            // work order
            if (luobj.workOrder) {
                item = luobj.workOrder;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.workOrder ) {
                    item.isReadOnly = false;
                }
            }
            // operation code
            if (luobj.operationCode) {
                item = luobj.operationCode;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.operationCode ) {
                    item.isReadOnly = false;
                }
            }
            // step order
            if (luobj.stepOrder) {
                item = luobj.stepOrder;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.stepOrder ) {
                    item.isReadOnly = false;
                }
            }
            // sub step order
            if (luobj.stepOrderSub) {
                item = luobj.stepOrderSub;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.stepOrderSub ) {
                    item.isReadOnly = false;
                }
            }
            // work center
            if (luobj.workCenter) {
                item = luobj.workCenter;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.workCenter ) {
                    item.isReadOnly = false;
                }
            }
            // contract
            if (luobj.contract) {
                item = luobj.contract;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.contract ) {
                    item.isReadOnly = false;
                }
            }
        }
    }

    canEditIP () {
        let returnVal = true;
        if (this.domain.lockedByOther) {
            returnVal = false;
        } else if ( this.domain.IPAccess != 'E' ) {
            returnVal = false;
        } else if ( this.domain.locus === 'SFE' ) {
            returnVal = this.domain.sfePwAdmin.shopFloorInspection === 'T' && !(this.domain.externalDomain
                && (this.domain.externalDomain.sfeViewOnly || (!this.objectIsEmpty(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord) && this.domain.externalDomain.readonlyOpSteps && this.domain.externalDomain.readonlyGroupOpStep))) && !this.domain.ncHoldStatusWorkflow;
        } else if (this.domain.ncHoldStatusWorkflow) {
            returnVal = false;
        }
        return returnVal;
    }

    checkRecordLockStatus(lockSn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "IP"
        };
        return firstValueFrom(this.ipInspectService.recordLockStatus(params)).then( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("IP", lockSn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return data;
            }
            return null;
        });
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !this.objectIsNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailedCorrectHours(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }

    subscribeRecordLockUpdate(record) {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (record && record.ipsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("IP" + record.ipsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("IP" + record.ipsn + this.userData.businessUnit, this);
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData () {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( var key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }
        let ipsn = null;
        let businessUnit = null;
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn) {
            ipsn = this.domain.inspectDetails.ipRec.ipsn;
            businessUnit = this.domain.inspectDetails.ipRec.businessUnit;
        }

        if (ipsn != null && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "ipsn":         ipsn,
                "screenName":   this.name,
                "businessUnit": businessUnit
            };
            return this.ipInspectService.getSavedCustomElementDataForIp( params ).subscribe( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.getVariMessage(message);
                    // this.displayErrorMessage( this.warningMessage );
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.customElementsData && data.customElementsData.length > 0) {
                        this.assignCustomDataToElement( data.customElementsData, "",false );
                    } else {
                        //no custom element has been recorded yet, try to flow over data to matching segmetns from item master
                        this.loadPartNumberDetails();
                    }
                }
            } );
        }
    }
    
    assignCustomDataToElement ( dataFromDb, moduleName, isFromOtherModule ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoText(dataFromDb[i].textMtsn, isFromOtherModule ? moduleName : "IP").then(data => {
                                        let previousMemoText = this.customElementData[ dataFromDb[i].elementId ];
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = isFromOtherModule ? lodash.cloneDeep(previousMemoText) : lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if (isFromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "IP", this.userData.businessUnit).then(data => {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }



    loadPartNumberDetails(populateOnlyCustomFields?) {
        let params = {
            "partNumber":                  this.domain.inspectDetails.ipRec.partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        this.ipInspectService.getItemMaster(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.itemMaster) {
                this.populatePartNumberRelatedFields(data.itemMaster, data.flowableCustomElements, populateOnlyCustomFields);
            }
        });
    }

    populatePartNumberRelatedFields(itemMasterRec, flowableCustomElements, populateOnlyCustomFields) {
        if (!populateOnlyCustomFields) {
            this.domain.inspectDetails.ipRec.partNumber = itemMasterRec.partNumber;
            this.domain.inspectDetails.ipRec.partDesc = itemMasterRec.partDesc;
            this.domain.inspectDetails.ipRec.partRevision = itemMasterRec.partRevision;
            this.domain.inspectDetails.ipRec.partCriticalityCode = itemMasterRec.partCriticalityCode;
        }
        if (flowableCustomElements && flowableCustomElements.length > 0) {
            this.flowItemMasterCustomDataToIpRec(flowableCustomElements);
        }
    }

    flowItemMasterCustomDataToIpRec(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, "G", true);
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec: any = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.ipTypeParamsDomain.selectedListRow.ipTypeKey,
                "moduleRev":         this.ipTypeParamsDomain.selectedListRow.typeRev,
                "moduleName":        "IP",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.dataService.updateRecordsToElementsRelation(params).then(data => {
                let data1 = data.data;
                let message = data1.message;
                if (message) {
                    //this.tipSharedService.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }
    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            if ( this.vari[0][message] ) {
                this.setIpInspectMessage( this.vari[0][message] );
            } else {
                this.setIpInspectMessage( message );
            }
            this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
        } else {
            this.setIpInspectMessage( '' );
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.ipDto.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    this.getLookupObj()[key].drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = this.getVariMessage(ekey);
                    dkey = this.getLookupObj()[key].displayLabelID;
                    if (!dkey) {
                        dkey = key;
                    }
                    errorMsg += ( str.replace( "%1%", this.getVariMessage(dkey) ) + '\n' );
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
                this.setIpInspectMessage( errorMsg );
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(()=> {
                        this.warningClickOk();
                    });
            } else {
                // If there are Warnings, user must accept them to continue
                if (!lodash.isEqual(this.domain.savedDataWarningMsgs, [] )) {
                    this.showNextWarningMessage();
                }
            }
        }
    }
    getLookupObj () {
        return this.domain.lookupObj;
    }
    warningClickOk () {
        this.doFocus();
        if ( this.createFail ) {
            cancelAttachmentBars(this.allCreateAttachmentBarSettings).then(() => {
               // angular.element( "#ipCreateModal" ).modal( "hide" );
            });
        }
    }
    doFocus () {
        if ( this.domain.focusId ) { //set focus for validation.
            //this.scope.$broadcast('IP_FOCUS',this.domain.focusId);
            $( '#' + this.domain.focusId ).focus();
            this.domain.focusId = "";
        }
    }
    setIpInspectMessage ( val ) {
        this.domain.ipInspectMessage = val;
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj()[key].displayLabelID;
            if (!dkey) {
                dkey = key;
            }

            this.domain.focusId = key;
            let createWarningMessage = this.getVariMessage(ekey);
            createWarningMessage = createWarningMessage.replace( "%1%", this.getVariMessage(dkey) );
            this.setIpInspectYesNoMessage( createWarningMessage );
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.YESNO);
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            // to do(arman)
            //this.saveFunc();
            return true;
        }
    }

    setIpDto ( val ) {
        this.domain.ipDto = val;
    }

    setLookupObj ( val ) {
        this.domain.lookupObj = val;
    }

    ipDataWasSaved () {
        if ( this.domain.externalDomain ) {
            this.domain.externalDomain.refreshData = true;
        }
    }

    lockRecord ( lockSn ) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "IP"
            };
            return this.dataService.lockRecord(params).then( result => {
                if (result && result.data && result.data.lockStatus) {
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("IP", lockSn).then(() => {
                                        return result.data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }
                    return result.data.lockStatus;
                }
                return null;
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return this.dataService.updateRecordLockWithNewSession(params).then(data => {
            if (data && data.data) {
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.recordLock) {
                    this.updateLockStatus(data.data.recordLock.lockSn, false);
                }
            }
        });
    }

    setIpInspectYesNoMessage ( val ) {
        this.domain.ipInspectYesNoMessage = val;
    }

    getInspectionData () {
        let promise = null;
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk ) {
            let params = {
                "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
                "lockRecord": this.canEditIP()
            };
            var self = this;
            promise = this.getIPInspectDTO( params ).then( data => {
                $log.info( "getInspectionData: ", data );
                if ( data.message ) {
                    this.setIpInspectMessage( this.getVariMessage( data.message ) );
                    this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(()=> {
                            this.warningClickOk();
                        });
                } else {
                    this.domain.inspectDetails = data;
                    this.domain.inspectDetails.ipRec.orderDate = frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate).toString();
                    this.domain.inspectDetails.ipRec.dueDate = frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate).toString();
                    this.domain.origDetails  = lodash.cloneDeep( this.domain.inspectDetails);
                    this.domain.ipDto = this.domain.inspectDetails;
                    this.domain.ipDtoOrig = this.domain.origDetails;
                    this.domain.setFlagChange( false );
                    // setTimeout(() => {
                    //     this.scope.$apply();
                    // });
                }
            } );
        }
        return promise;
    }

    checkNcWorkFlowValidation() {
        this.domain.ncHoldStatusWorkflow = false;
        return this.checkSerialsForNcHoldStatusWorkflow(this.domain.inspectDetails.ipRec, this.domain.inspectDetails.serialList);
    }
    
    checkSerialsForNcHoldStatusWorkflow(ipRec, serialList) {
        if (!serialList || serialList.length == 0) {
            Promise.resolve([]);
        }
        let params = {
            "workOrder":     ipRec.workOrder,
            "operationCode": ipRec.operationCode,
            "stepOrder":     ipRec.stepOrder,
            "stepOrderSub":  ipRec.stepOrderSub,
            "serialList":    serialList.map(item => item.serialNum),
            "moduleType":    "IP",
            "businessUnit":  this.userData.businessUnit
        };
        this.findFormLoaded.ncWorkflow = true;
        return this.domain.ncWorkFlowStatus.loadComponent().then(element => {
            return element.openNcWorkflowHoldStatusPrompt(params);
        })
    }

    getIPInspectDTO ( params ) {
        return this.dataService.getIpInspectionDetails( params ).then( data => data.data );
    }

    cleanup ( eventType?, transitionInfo? ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                if ( transitionInfo ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() ) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        transitionInfo.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                        doLogout = false;
                        break;
                    }
                }
                super.cleanup();
                //let goingTo = super.getGoingToState();
                let goingTo = transitionInfo.goingToState;
                $log.info( "goingtostate=", goingTo );
                if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0) {
                    this.unlockIP( false );
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("IP" + this.domain.inspectDetails.ipRec.ipsn + this.userData.businessUnit, this);
                }
                break;
            }
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                this.unlockIP( true );
                if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0) {
                    this.notificationService.unsubscribe("IP" + this.domain.inspectDetails.ipRec.ipsn + this.userData.businessUnit, this);
                }
                break;
        }
        return doLogout;
    }

    saveCustomElementsData (ipsn) {
        let dataToSave = this.createCustomElemenetDataDto();
        return new Promise((resolve, reject) => {
            if ((this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn) || ipsn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "ipsn":               ipsn ? ipsn : this.domain.inspectDetails.ipRec.ipsn,
                    "screenName":         'ipInspectIdent'
                };
                this.dataService.saveCustomElementDataForIp(params).then(data => {
                    data = data.data;
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        //this.displayErrorMessage(this.warningMessage);
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            //TODO: Time duration element for IP
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3') && this.lookUpUIElementById[key]) {
                    let data: any = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    setHasChanged () {
        this.setFlagChange( true );
    }
    setFlagChange ( newVal ) {
        this.domain.setFlagChange( newVal );
    }

    convertToProperDecimalValue( value, precision) {
        /**
         Sometimes Decimal Sum produces invalid result in JavaScript.
         For Example : .1 + .2 = .300000000000004.
         To Avoid this type of problem this function will shape the Decimal value.
         */
        if (isNullOrEmptyZeroAsNotNull(value)) {
            return 0;
        }
        value = Number(value);
        return Number(value.toFixed(precision));
    }
    requireTextValidation(ipType, rows) {
        //Require Text to be entered in results feild
        return new Promise(( resolve, reject ) => {
            let failedCriterias = "";

            for (let i = 0; i < rows.length; i++) {
                if ( isNullOrEmptyString(rows[i].result) ) {
                    failedCriterias = isNullOrEmptyString(failedCriterias) ? failedCriterias + rows[i].critCode : failedCriterias + ", " + rows[i].critCode;
                }
            }

            if (ipType.reqResultText == "M" && !isNullOrEmptyString(failedCriterias)) {
                let message = this.vari[0].RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace( "%1%", failedCriterias );
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        resolve( true );
                    } else {
                        reject( "" );
                    }
                });
            } else if (ipType.reqResultText == "P" && !isNullOrEmptyString(failedCriterias)) {
                let message = this.vari[0].ENTER_RESULT_TEXT_FOR_CRITERIA.replace( "%1%", failedCriterias );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    navigateToIdentTab () {
        let params = {};
        if ( this.domain.locus === 'SFE' ) {
            this.uiRouter.stateService.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectident', params );
        } else {
            this.uiRouter.stateService.go( 'app.ipinspect.ipinspectident', params );
        }
    }

    traceability () {
        this.tipSharedService.rootScope.$broadCast("TRACEABILITY_CLICK");
        showModal(this.domain.ipTraceabilityModal.nativeElement);
    }

    isSerialized () {
        if ( this.domain.locus === 'SFE' ) {
            return this.domain.woInfo && this.domain.woInfo.woSerialCount ? true : false ;
        } else {
            //TODO figure out for standalone
            if (this.unassigned && this.unassigned.length > 0) {
                return true;
            }
            if (this.domain.ipDto && this.domain.ipDto.serialList && this.domain.ipDto.serialList.length > 0) {
                for (let i = 0; i < this.domain.ipDto.serialList.length; i++) {
                    let item = this.domain.ipDto.serialList[i];
                    if (item.serialNum) {
                        return true;
                    } else {
                        return false;
                    }
                }
            }
            return false;
        }
    }
    defaultTraceable () {
        if ( this.ipTraceGridData ) {
            for ( let i = 0; i < this.ipTraceGridData.length; i++ ) {
                if ( this.dateCode ) {
                    this.ipTraceGridData[i].dateCode = this.dateCode.toUpperCase();
                } else {
                    delete this.ipTraceGridData[i].dateCode;
                }
                if ( this.lotCode ) {
                    this.ipTraceGridData[i].lotCode = this.lotCode.toUpperCase();
                } else {
                    delete this.ipTraceGridData[i].lotCode;
                }
                if ( this.heatCode ) {
                    this.ipTraceGridData[i].heatCode = this.heatCode.toUpperCase();
                } else {
                    delete this.ipTraceGridData[i].heatCode;
                }
            }
            this.dateCode = null;
            this.lotCode = null;
            this.heatCode = null;
            $log.info( "defaultTraceable: ", this.ipTraceGridData );
            let dataGrid = getGridInstance( this.ipTraceGridContainer );
            dataGrid.refresh();
        }
    }

    saveTraceable () {
        getGridInstance(this.ipTraceGridContainer).saveEditData().then(() => {
            let qtySum = 0;
            for (let item of this.ipTraceGridData) {
                qtySum = parseFloat(qtySum.toString()) + parseFloat(item.quantity);
            }
            if ( this.domain.locus == 'SFE' ) {
                if (qtySum > this.domain.woInfo.orderQty) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SUM_OF_QTY_LESS_OR_EQUAL_WO'), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            } else {
                if (qtySum > this.newRec.lotQty) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SUM_OF_QTY_LESS_OR_EQUAL_LOT_WITH_QTYS').replace('%1%', qtySum.toString()).replace('%2%', this.newRec.lotQty), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }

            //TWJ-4371: if only one lot code entered and qty is empty, then quantity should default to lot quantity
            if (this.ipTraceGridData.length == 1 && isNullOrEmpty(this.ipTraceGridData[0].quantity) && !this.isSerialized()) {
                this.ipTraceGridData[0].quantity = this.newRec.lotQty;
            }

            this.domain.ipDto.serialList = [];
            this.domain.ipDto.serialList = lodash.cloneDeep( this.ipTraceGridData );
            this.domain.ipDto.serialList.forEach( function(elem) {
                if ( elem.dateCode ) {
                    elem.dateCode = elem.dateCode.toUpperCase();
                }
                if ( elem.heatCode ) {
                    elem.heatCode = elem.heatCode.toUpperCase();
                }
                if ( elem.lotCode ) {
                    elem.lotCode = elem.lotCode.toUpperCase();
                }
            } );
            if ( this.isSerialized() ) {
                this.newRec.lotQty = this.domain.ipDto.serialList.length;
            }
            $log.info( "serialList: ", this.domain.ipDto.serialList );
            hideModal(this.domain.ipTraceabilityModal.nativeElement);
            if (this.workOrderLotInteg) {
                this.workOrderLotInteg = false;
                this.saveNewIpRecord();
            }
        });
    }

    saveNewIpRecord () {
        if ( this.localCreateValidate() ) {
            this.checkHistoryModal(this.newRec);
            if ( (this.displayIPInspectList || this.displayNCList) && !this.newRec.autoCreateIp) {
                this.savingNewIpRecord = true;
                this.openIpNcHistory(this);
            } else {
                this.continueSaveNewIpRecord();
            }
        }
    }

    localCreateValidate () {
        let list = [];
        for ( let key in this.lookUpCreateElementById ) {
            let item = this.lookUpCreateElementById[key];
            if ( item.isRequired === true && item.dataSource && !item.dataSource[item.bindValue] ) {
                list.push(this.vari[0][item.displayLabelID]);
                item.drawRedBorder = true;
            } else {
                item.drawRedBorder = false;
            }
        }

        if ( list.length ) {
            let message =  this.vari[0].MISSING + ": " + list.join(', ');
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        let typeObj = this.getIPType( this.newRec.typeCode );

        if ( this.isSerialized() && this.domain.ipDto.serialList.length < 1 && typeObj && typeObj.forceWoSn == 'T') {
            this.tipSharedService.messageDialogBoxService.show("SELECT_AT_LEAST_ONE_SN", this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    checkHistoryModal (record) {
        this.displayIPInspectList = false;
        this.displayNCList = false;
        if (record && record.typeCode) {
            let ipType = this.getIPType(record.typeCode);
            if (ipType) {
                if (ipType.dispIpNcBthHst === "I") {
                    this.displayIPInspectList = true;
                    this.displayNCList = false;
                } else if (ipType.dispIpNcBthHst === "C") {
                    this.displayIPInspectList = false;
                    this.displayNCList = true;
                } else if (ipType.dispIpNcBthHst == "B") {
                    this.displayIPInspectList = true;
                    this.displayNCList = true;
                } else {
                    this.displayIPInspectList = false;
                    this.displayNCList = false;
                }
            }
        }
    }

    openIpNcHistory(self) {
        if (this.savingNewIpRecord && this.newRec) {
            this.checkHistoryModal(this.newRec);
        } else {
            this.checkHistoryModal(this.domain.ipSelectRow);
        }
        this.ipInspectGridConfig = this.getIpGridConfig( this.getIPInspectGridColumns( this.vari[0] ) );
        this.ncGridConfig = this.getNcGridConfig( this.getNCGridColumns( this.vari[0] ) );
        this.loadNcIpHistoryData(true, self);
    }
    loadNcIpHistoryData(showLimitedRecord, self) {
        let promises = [];
        this.ipInspectGridData = [];
        this.ncGridData = [];
        let ncStatus = showLimitedRecord ? null : 'CLS';
        let partNumber = null;
        if (this.newRec && this.newRec.partNumber) {
            partNumber = this.newRec.partNumber;
        } else if (this.domain.woInfo?.partNumber) {
            partNumber = this.domain.woInfo.partNumber;
        }  else if (this.domain.ipSelectRow?.partNumber) {
            partNumber = this.domain.ipSelectRow.partNumber;
        }

        if (!partNumber) {
            partNumber = "N/A";
        }
        if ( this.displayIPInspectList ) {
            let prom = firstValueFrom(this.ipInspectService.getIPInspectListForPartNumber(partNumber)).then(data => {
                this.ipInspectGridData = data.records;
                $log.info("ipInspectGridData", this.ipInspectGridData);
            });
            promises.push(prom);
        }
        if ( this.displayNCList ) {
            let prom = firstValueFrom(this.ipInspectService.getNCListForPartNumber( partNumber, showLimitedRecord, ncStatus )).then( data => {
                this.ncGridData = data.nonconformanceList;
                $log.info("ncGridData", this.ncGridData);
            });
            promises.push(prom);
        }
        Promise.all(promises).then( () => {
            if ( this.displayIPInspectList || this.displayNCList ) {
                showModal(this.domain.historyModal.nativeElement);
            } else {
                this.navigateToTab();
            }
        });
    }
    navigateToTab () {
        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("ipinspectlist")) {
            this.domain.setIsStateFromIpUIConfig( false );
            let ipType = null;
            if ( this.domain.ipSelectRow && this.domain.ipSelectRow.typeCode ) {
                ipType = this.getIPType( this.domain.ipSelectRow.typeCode );
            } else if ( this.newRec && this.newRec.typeCode ) {
                ipType = this.getIPType( this.newRec.typeCode );
            }
            // navigate to either app.shopfloorexecution.sfeipinspect.sfeipinspectident or app.ipinspect.ipinspectident
            let base = this.domain.locus === 'SFE' ? 'app.shopfloorexecution.sfeipinspect.sfe' : 'app.ipinspect.';
            let dest;
            if ( ipType && ipType.dispIpNcBthHst ) {
                switch ( ipType.dispIpNcBthHst ) {
                    case 'N':
                        dest = base + 'ipinspectident';
                        break;
                    case 'I':
                    case 'C':
                    case 'B':
                        dest = base + 'ipinspectident';
                        break;
                    default:
                        break;
                }
                this.uiRouter.stateService.go( dest );
            }
        }
    }
    getNcGridConfig ( columns ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncGridContainer);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
        };
        return gridConfig;
    }
    getIPInspectGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'iptype',
                "caption":   lang.INSPECTION_TYPE
            },
            {
                "alignment": 'left',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'left',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'left',
                "dataField": 'dateInsp',
                "dataType":  'date',
                "caption":   lang.DATE_INSPECTION_STARTED
            },
            {
                "alignment": 'left',
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": 'left',
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": 'left',
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": 'left',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'left',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'left',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'left',
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_INSP_COMPLETED
            }
        ];
        return columns;
    }

    getNCGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'typeCode',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'left',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'left',
                "dataField": 'ncQtyNc',
                "caption":   lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'left',
                "dataField": 'ncStatus',
                "caption":   lang.NC_STATUS
            },
            {
                "alignment": 'left',
                "dataField": 'ncSummary',
                "caption":   lang.NC_SUMMARY
            },
            {
                "alignment": 'left',
                "dataField": 'ncDateCreat',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'left',
                "dataField": 'typeRev',
                "caption":   lang.PO_NUMBER
            }
        ];
        return columns;
    }

    getIpGridConfig ( columns ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipInspectGridContainer);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
        };
        return gridConfig;
    }
    continueSaveNewIpRecord () {
        saveAttachmentBars(this.allCreateAttachmentBarSettings).then(() => {
            var self = this;
            let processCodeList = [];
            for ( let i = 0;i < this.inspectionProcessCodeGridData.length; i++ ) {
                if (this.inspectionProcessCodeGridData[i]) {
                    processCodeList.push( this.inspectionProcessCodeGridData[i].processCode );
                }
            }
            this.setConditionalValues();
            if (this.domain.ipDto.ipRec.autoCreateIp) {
                this.domain.ipDto.processCodeList = this.domain.ipDto.ipRec.processCodes;
            } else {
                this.domain.ipDto.processCodeList = processCodeList;
            }
            this.domain.ipDto.isFromSfe = this.domain.locus == 'SFE' ? true : false;
            this.domain.ipDto.isInitiating = this.isInitiating;
            this.domain.ipDto.ipRec.typeRev = this.domain.ipDto.ipRec.typeRev ? this.domain.ipDto.ipRec.typeRev : this.myType.typeRev;//for auto creation
            this.domain.ipDto.autoCreateIp = this.domain.ipDto.ipRec.autoCreateIp;//for auto creation
            this.saveFunc = this.continueSaveNewIpRecord;
            if ( this.localCreateValidate() ) {
                this.domain.isSkipDone = this.domain.ipSetup.skipactive == 'F' ? true : this.domain.isSkipDone;
                if (this.domain.isSkipDone) {
                    this.createIpRecord( this.domain.ipDto ).then( data =>{
                        $log.info( "saveNewIpRecord: ", data );
                        if ( data.message ) {
                            if ( data.message == "EXISTING_IP_AVAILABLE_TO_OPEN" ) {
                                //AutoCreation of IP from external system
                                this.domain.ipSelectRow = data.ipRec;
                                this.navigateToTab();
                            } else if ( data.message == "DUPLICATE_WARNING" ) {
                                if ( data.duplicateWarning.duplicateWarning == "NO_REMAINING_QTY_TO_INSPECT" ) {
                                    this.ipInspectMessage = this.vari[0].NO_REMAINING_QTY_TO_INSPECT.replace( "%1%", this.newRec.operationCode );
                                    this.tipSharedService.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else if ( data.duplicateWarning.duplicateWarning == "SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION" ) {
                                    this.ipInspectMessage = this.vari[0].SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION.replace( "%1%", data.duplicateWarning.reinspectionWarnData );
                                    this.tipSharedService.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else if ( data.duplicateWarning.duplicateWarning == "IP_DUPLICATE_NON_REINSPECT" ) {
                                    this.ipInspectMessage = this.vari[0].IP_DUPLICATE_NON_REINSPECT.replace( "%1%", data.duplicateWarning.reinspectionWarnData );
                                    this.tipSharedService.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    let warningMessage = this.getVariMessage(data.duplicateWarning.duplicateWarning);
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else if (data.message == "TRACEABLE_WARNING") {
                                let ipType = this.getIPType( this.newRec.typeCode );
                                let validationType = "P";
                                if (ipType.ipTypeExt) {
                                    validationType = ipType.ipTypeExt.invokeTraceabilityControlIp;
                                }
                                if (validationType == "P") {
                                    let warningMessage = data.traceableWarningMessage;
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.setIpInspectYesNoMessage(data.traceableWarningMessage);
                                    this.ynSelect = "traceableWarn";
                                    this.tipSharedService.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.clickWarningYes();
                                        } else {
                                            this.clickWarningNo();
                                        }
                                    });
                                }
                            } else {
                                this.setLookupObj( this.lookUpCreateElementById );
                                this.handleValidationErrors( data.message );
                            }
                        } else {
                            this.domain.ipDto.userAcceptedWarnings = [];
                            hideModal(this.domain.ipCreateModal.nativeElement);

                            if (data.ipRec) {
                                if (this.domain.externalDomain) {
                                    this.domain.externalDomain.disableReverseFunction = true;
                                }
                                this.domain.isSkipDone = false;
                                this.saveCustomElementsData(data.ipRec.ipsn).then(() => {
                                    let idx = -1;
                                    if (this.domain.ipDto.isInitiating) {
                                        this.domain.ipDto.isInitiating = false;

                                        for ( let i = 0;i < this.domain.currentIpGridResults.length;i++ ) {
                                            if ( this.domain.currentIpGridResults[i].ipsn == data.ipRec.ipsn ) {
                                                idx = i;
                                                break;
                                            }
                                        }
                                        this.domain.currentIpRecordIndex = idx < 0 ? 0 : idx;
                                        this.domain.currentIpGridResults[this.domain.currentIpRecordIndex] = data.ipRec;
                                        this.domain.ipSelectRow =  this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
                                        this.domain.dispatchEvent( 'IP_RECORD_CHANGED' );
                                    } else if ( data.ipRec ) {
                                        this.domain.ipInspectListGridData.push( data.ipRec );
                                        this.domain.currentIpGridResults.push( data.ipRec );

                                        for ( let i = 0;i < this.domain.currentIpGridResults.length;i++ ) {
                                            if ( this.domain.currentIpGridResults[i].ipsn == data.ipRec.ipsn ) {
                                                idx = i;
                                                break;
                                            }
                                        }
                                        this.domain.currentIpRecordIndex = idx < 0 ? 0 : idx;
                                        this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
                                        this.domain.dispatchEvent( 'IP_RECORD_CHANGED' );
                                    }

                                    if ( idx >= 0 ) {
                                        this.domain.inspectDetails = null;
                                        this.navigateToIdentTab();
                                    } else {
                                        // problem with adding data, should never happen
                                        this.ipInspectMessage = "Problem with setting record after create. Please requery.";
                                        this.tipSharedService.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }

                                    if ( this.domain.externalDomain ) {
                                        this.tipSharedService.rootScope.$broadCast('IP_INSP_CREATED_UPDATE_OP_STATUS');
                                    }
                                });
                            }
                            //TODO
                            //this.ipDataWasSaved();
                            //this.navigateToListTab();
                        }
                    } );
                } else {
                    this.doSkipLot();
                }
            }
        });
    }

    warnRecordChange ( yn ) {
        this.setIpInspectYesNoMessage( this.vari[0].WARN_ON_NAVIGATION );
        this.ynSelect = yn;
        this.tipSharedService.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickWarningYes();
            } else {
                this.clickWarningNo();
            }
        });
    }

    doRecordChange () {
        this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
        this.domain.dispatchEvent('IP_RECORD_CHANGED');
    }

    firstIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "firstIP" );
        } else {
            this.domain.currentIpRecordIndex = 0;
            this.doRecordChange();
        }
    }

    prevIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "prevIP" );
        } else {
            this.domain.currentIpRecordIndex--;
            this.doRecordChange();
        }
    }

    nextIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "nextIP" );
        } else {
            this.domain.currentIpRecordIndex++;
            this.doRecordChange();
        }
    }

    lastIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "lastIP" );
        } else {
            this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.length - 1;
            this.doRecordChange();
        }
    }

    clickWarningYes () {
        switch ( this.ynSelect ) {
            case "firstIP":
                this.domain.setFlagChange( false );
                this.firstIP();
                break;
            case "prevIP":
                this.domain.setFlagChange( false );
                this.prevIP();
                break;
            case "nextIP":
                this.domain.setFlagChange( false );
                this.nextIP();
                break;
            case "lastIP":
                this.domain.setFlagChange( false );
                this.lastIP();
                break;
            case "faiNotComplete":
                this.domain.ipDto.faiIpsn = this.faiRecs[0].ipsn;
                this.newRec.iptype = 'F';
                this.headerText ();
                break;
            case "traceableWarn":
                this.domain.ipDto.userAcceptedWarnings.push("TRACEABLE_WARNING");
                this.continueSaveNewIpRecord();
                break;
            default: {
                var self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == this.domain.focusId;
                } );

                if ( index > -1 ) {
                    this.domain.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.ipDto.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
        this.ynSelect = "";
    }

    headerText () {
        $log.info( "headerText", this.newRec.iptype );
        switch ( this.newRec.iptype ) {
            case 'F':
                this.banner = "** " + this.vari[0].FAI_REQUIRED + " **";
                break;
            case 'L':
                this.banner = "** " + this.vari[0].STAND_LOT_INSPECT + " **";
                break;
            case 'R':
                this.banner = "** " + this.vari[0].REWORK_INSPECT + " **";
                break;
            case 'E':
                this.banner = "** " + this.vari[0].ENGINEER_INSPECT + " **";
                break;
            default:
                this.banner = "";
        }
        $log.info( "headerText", this.banner );
    }
    clickWarningNo () {
        switch ( this.ynSelect ) {
            case "faiNotComplete":
                this.domain.ipDto.faiIpsn = null;
                break;
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    // warningClickOk () {
    //     this.doFocus();
    //     if ( this.createFail ) {
    //         cancelAttachmentBars(this.allCreateAttachmentBarSettings).then(() => {
    //             hideModal(this.ipCreateModal.nativeElement);
    //         });
    //     }
    // }

    getIpInspectYesNoMessage () {
        return this.domain.ipInspectYesNoMessage;
    }

    createIpRecord ( params ) {
        return this.dataService.createIpRecord( params ).then( result => result.data );
    }
    setConditionalValues () {
        this.myType = this.getIPType( this.newRec.typeCode );

        if ( this.newRec.mfgProcessRef == null ||  this.newRec.mfgProcessRef == "") {
            if ( this.myType && this.myType.defaultManProcRefToWo === 'T' ) {
                this.newRec.mfgProcessRef = this.newRec.workOrder;
            } else {
                this.newRec.mfgProcessRef = "";
            }
        }
    }
    getIPType ( findType ) {
        for ( let i = 0; i < this.domain.ipTypes.length; i++ ) {
            let ipType = this.domain.ipTypes[i];
            if ( ipType.typeCode === findType ) {
                return ipType;
            }
        }
    }

    doSkipLot() {
        this.ipSkipLotRecord = {};
        let params = {
            "partGroup":     this.domain.ipDto.ipRec.partGroup,
            "partNumber":    this.domain.ipDto.ipRec.partNumber,
            "partRevision":  this.domain.ipDto.ipRec.partRevision,
            "operationCode": this.domain.ipDto.ipRec.operationCode,
            "businessUnit":  this.userData.businessUnit
        };
        this.ipInspectService.ipCheckSkipLotRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.ipSkipLotRecord) {
                    this.ipSkipLotRecord = data.ipSkipLotRecord;
                    this.ipSkipLotRecordActual = lodash.cloneDeep(data.ipSkipLotRecord);
                    this.ipSkipLotRecord.lastSkipDate = frmtDateToDateWithoutTime(this.ipSkipLotRecord.lastSkipDate);
                    this.ipSkipLotRecord.lastInspection = frmtDateToDateWithoutTime(this.ipSkipLotRecord.lastInspection);
                    showModal(this.domain.ipSkipLotModal.nativeElement);
                } else {
                    this.domain.isSkipDone = true;
                    this.continueSaveNewIpRecord();
                }
            }
        });
    }

    cancelTraceable() {
        this.ipTraceGridData = lodash.cloneDeep( this.domain.ipDto.serialList );
        if (this.workOrderLotInteg) {
            this.workOrderLotInteg = false;
            this.saveNewIpRecord();
        }
    }

    addTraceRow () {
        let dataGrid = getGridInstance( this.ipTraceGridContainer );
        this.ipTraceGridData.push( {} );
        dataGrid.refresh();
    }

    removeTraceRow () {
        let dataGrid = getGridInstance( this.ipTraceGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        let idx = this.ipTraceGridData.findIndex( function ( tran ) {
            return tran === selectedRows[0];
        } );
        this.ipTraceGridData.splice( idx, 1 );
        dataGrid.refresh();
    }

    getClockState () {
        this.clockStatePromise = this.ipInspectService.getSfeClockState().subscribe( data => {
            $log.info( 'getClockState: ', data );
            if ( data.message ) {
                let ipInspectMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        } );
    }

    updateCustomElementValidations(self) {
        if (self.lookUpUIElementById) {
            for (var key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if ( self.name == "ipInspectIdent") {
                        if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                            self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }


}
