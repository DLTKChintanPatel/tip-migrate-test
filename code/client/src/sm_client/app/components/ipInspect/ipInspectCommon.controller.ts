import lodash from "lodash";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController, { AttachmentModuleName} from "../baseComponent.controller";
import { IpInspectDomain } from "./ipInspect.domain";
import { IpInspectService } from "./ipInspect.service";
import $log from 'hlog';
import {TipQaUiElement} from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {dateToFrmtDateDetailedCorrectHours, frmtDateDetailedToDate, frmtDateToDate} from "../../utils/dateUtils";
import {cancelAttachmentBars} from "../attachmentBar/attachmentBar";
import {openNcWorkflowHoldStatusPrompt} from "../common/ncWorkFlowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller";
import {TipAttachmentSettings} from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {IpTypeParamsDomain} from "../ipInspectAdministration/IpTypeParams/IpTypeParams.domain";
import {isNullOrEmptyString, isNullOrEmptyZeroAsNotNull} from "../../utils/objectUtils";
import {resolve} from "@angular/compiler-cli";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { showModal } from "../../utils/htmlComponentUtils";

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
	constructor(public name: string, public domain: IpInspectDomain, public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService, public ipInspectService: IpInspectService) {
		
			super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.activate();
        // if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
        //     this.scope.$emit('SFE_SPLITTER_LOAD');
        // }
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
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK)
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
                doLogout = false;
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
                doLogout = false;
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

    // user pushed traceability button on create screen
    traceability () {
        this.tipSharedService.rootScope.$broadCast("TRACEABILITY_CLICK");
        showModal(this.domain.ipTraceabilityModal.nativeElement);
    }

    isSerialized () {
        if ( this.domain.locus === 'SFE' ) {
            return this.domain.woInfo && this.domain.woInfo.woSerialCount ? true : false ;
        } else {
            //TODO figure out for standalone
            if (this.domain.unassigned && this.domain.unassigned.length > 0) {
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

    updateCustomElementValidations() {
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key].isCustomElement) {
                    if ( this.name == "ipInspectIdent") {
                        if (this.lookUpUIElementById[key].orignalCanFlowOver != this.lookUpUIElementById[key].canFlowOver) {
                            this.lookUpUIElementById[key].orignalCanFlowOver = this.lookUpUIElementById[key].canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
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

    getIPType ( findType ) {
        for ( let i = 0; i < this.domain.ipTypes.length; i++ ) {
            let ipType = this.domain.ipTypes[i];
            if ( ipType.typeCode === findType ) {
                return ipType;
            }
        }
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
}
