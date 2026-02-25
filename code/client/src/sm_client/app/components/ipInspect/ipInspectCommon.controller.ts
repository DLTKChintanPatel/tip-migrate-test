import $log from 'hlog';
import lodash from 'lodash';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import {IpInspectDomain} from "./ipInspect.domain";
import { IpInspectService } from "./ipInspect.service";
import {TipQaUiElement} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {
    dateToFrmtDateDetailed,
    dateToFrmtDateDetailedWithoutAmPm,
    frmtDateToDate
} from "../../utils/dateUtils";
import {TipAttachmentBarComponent, TipAttachmentSettings} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {IpTypeParamsDomain} from "../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import {
    isNullOrEmpty,
    isNullOrEmptyString,
    isNullOrEmptyZeroAsNotNull,
    isNullOrUndefined,
    objectIsEmpty
} from "src/sm_client/app/utils/objectUtils";
import {hideModal, showModal} from "../../utils/htmlComponentUtils";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {firstValueFrom} from "../../utils/observableUtils";
import {IpFirstReceipt} from "src/sm_client/app/common/dataservice/domain/ipFirstReceipt.model";
import {IpSkipLot} from "src/sm_client/app/common/dataservice/domain/ipSkipLot.model";
import {uiLayoutUtils} from "../../utils/uiLayoutUtils";
import {CustomElementGetRequestDTO} from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { IpCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipCustomDataGetRequestDTO.model";
import { IpCustomData } from "src/sm_client/app/common/dataservice/domain/ipCustomData.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { NcWorkflowHoldStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model";
import { SaveInspectionRowRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveInspectionRowRequestDTO.model";
import { GetGWorkOrderOperationStepsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { IPInspectDetailRequestDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectDetailRequestDTO.model";
import { LocationFactoryRelDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { InspectionSaveCritDTO } from "src/sm_client/app/common/dataservice/dto/inspectionSaveCritDTO.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { ipTypeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/ipTypeFindForm/ipTypeFindForm.component";
import { IpType } from "src/sm_client/app/common/dataservice/domain/ipType.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { fracasIdentifierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.component";
import { LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PartCriticalityFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import { ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { prepareSingularMessage } from "../../utils/tipUtils";
import { populateCustomerName } from "../../utils/customerUtils";
import { IPInspectionResponseDTO } from "../../common/dataservice/dto/iPInspectionResponseDTO.model";

export class IpInspectCommonController extends BaseComponentController {

    //This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
    //Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
    myType: any;
    newRec: any;
    isInitiating: boolean;
    hasCustomElement: boolean;
    validData:boolean;
    customDataDivArray: any[];
    operationFindFormParams: {};
    goingToStateWithoutSaving:string;
    isCustomElementUpdated: boolean;
    focusId: string;
    showIpCreateFormValidateMessage: boolean;
    isFromUIConfig: boolean;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    adminDrawerView: any[];
    standardAuditObjectiveAttachSettings: any;
    findFormLoaded: any = {};
    iptypeSetFlag: boolean;
    createFail: boolean;

    tpTrans: any;
    validatingSKillLevelValueSn:any;
    allCreateAttachmentBarSettings: TipAttachmentSettings[];
    allCreateAttachmentBars: TipAttachmentBarComponent[];
    ipType: any;
    workOrderModified: boolean;
    partNumberModified: boolean;
    clockStatePromise: any;
    //traceable modal
    traceabilityTitle: string;
    createMessage: string;
    ipTraceGridData: any[];
    dateCode: string;
    unassigned: string[];
    lotCode: string;
    heatCode: string;
    createView: TipQaUiElement[];
    traceBySerialGridData: any[];
    customElementData: any;
    preventIpCreationForHoldItemMaster: boolean;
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
    scrapStatusBySerial: string[];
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
    customDataDivArrayforNC: number[];
    customElementsDataforNC: IpCustomData[];
    attachmentGrp: number;
    stepChanged: boolean;
    previousOpCode: string;
    previousTypeCode: string;
    preventIpTypeValiadtion: boolean;
    showLimitedRecord: boolean;
    recordLockIsProcessing: boolean = false;
    isFirstLoadPartNumber: boolean = false;
    loadedPartNumber: string;
    ipCreationResolveFunc: () => void;

    constructor(public name: string, public domain: IpInspectDomain, public ipInspectService: IpInspectService, public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {

		super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        
        this.newRec = {};
        if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
            domain.dispatchEvent('SFE_SPLITTER_LOAD');
        }
	}

    activate () {
        super.activate();
    }

    unlockIP ( cleanup ) {
        if ( this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn ) {
            let params: SaveInspectionRowRequestDTO = {
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit,
                "loginId":      this.userData.loginId,
                "ipsn":       this.domain.inspectDetails.ipRec.ipsn
            };
            this.tipSharedService.angularDataService.unlockIP( params, cleanup ).subscribe();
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
        let item;

        if ( this.myType ) {
            rec.typeRev = this.myType.typeRev;
            //
            // work order
            if (luobj.get("workOrder")) {
                item = luobj.get("workOrder");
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
            if (luobj.get("partNumber")) {
                item = luobj.get("partNumber");
                item.isVisible = true;
                if (luobj.get("partDesc")) {
                    luobj.get("partDesc").isVisible = true;
                }
                if (luobj.get("partRevision")) {
                    luobj.get("partRevision").isVisible = true;
                }
                item.isRequired = false;
                if ( this.myType.pnValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.pnValidate === 'D' ) {
                    item.isVisible = false;
                    if (luobj.get("partDesc")) {
                        luobj.get("partDesc").isVisible = false;
                    }
                    if (luobj.get("partRevision")) {
                        luobj.get("partRevision").isVisible = false;
                    }
                }
                if ( this.myType.editPn === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // operation code
            if (luobj.get("operationCode")) {
                item = luobj.get("operationCode");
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
            if (luobj.get("stepOrder")) {
                item = luobj.get("stepOrder");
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
            if (luobj.get("stepOrderSub")) {
                item = luobj.get("stepOrderSub");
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
            if (luobj.get("factoryCode")) {
                item = luobj.get("factoryCode");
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
            if (luobj.get("warehouse")) {
                item = luobj.get("warehouse");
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
            if (luobj.get("workCenter")) {
                item = luobj.get("workCenter");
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
            if (luobj.get("programCode")) {
                item = luobj.get("programCode");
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
            if (luobj.get("project")) {
                item = luobj.get("project");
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
            if (luobj.get("contract")) {
                item = luobj.get("contract");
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
            if (luobj.get("location")) {
                item = luobj.get("location");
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
            if (luobj.get("partRevision")) {
                item = luobj.get("partRevision");
                if ( this.myType.allowModPartRev === 'T' ) {
                    item.isReadOnly = false;
                    item.isVisible = true;
                } else {
                    item.isReadOnly = true;
                }
            }
            // Host order Number
            if (luobj.get("hostOrderNumber")) {
                item = luobj.get("hostOrderNumber");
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

            // Part Group 
            if (luobj.get("partGroup")) {
                item = luobj.get("partGroup");
                item.isRequired = false;
                item.isVisible = true;
                if(this.myType.partgroupValidate === 'V' ){
                    item.isRequired = true;
                }
                if(this.myType.partgroupValidate === 'D' ){
                    item.isVisible = true;
                }
            }

        }

        if ( this.domain.locus === 'SFE' ) {
            // part number
            if (luobj.get("partNumber")) {
                item = luobj.get("partNumber");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.partNumber ) {
                    item.isReadOnly = false;
                }
            }
            // factory code
            if (luobj.get("factoryCode")) {
                item = luobj.get("factoryCode");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.factoryCode ) {
                    item.isReadOnly = false;
                }
            }
            // warehouse
            if (luobj.get("warehouse")) {
                item = luobj.get("warehouse");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.warehouse ) {
                    item.isReadOnly = false;
                }
            }
            // project
            if (luobj.get("project")) {
                item = luobj.get("project");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.project ) {
                    item.isReadOnly = false;
                }
            }
            // work order
            if (luobj.get("workOrder")) {
                item = luobj.get("workOrder");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.workOrder ) {
                    item.isReadOnly = false;
                }
            }
            // operation code
            if (luobj.get("operationCode")) {
                item = luobj.get("operationCode");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.operationCode ) {
                    item.isReadOnly = false;
                }
            }
            // step order
            if (luobj.get("stepOrder")) {
                item = luobj.get("stepOrder");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.stepOrder ) {
                    item.isReadOnly = false;
                }
            }
            // sub step order
            if (luobj.get("stepOrderSub")) {
                item = luobj.get("stepOrderSub");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.stepOrderSub ) {
                    item.isReadOnly = false;
                }
            }
            // work center
            if (luobj.get("workCenter")) {
                item = luobj.get("workCenter");
                item.isReadOnly = true;
                if ( item.isRequired && !rec.workCenter ) {
                    item.isReadOnly = false;
                }
            }
            // contract
            if (luobj.get("contract")) {
                item = luobj.get("contract");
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
                && (this.domain.externalDomain.sfeViewOnly || (!objectIsEmpty(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord) && this.domain.externalDomain.readonlyOpSteps && this.domain.externalDomain.readonlyGroupOpStep))) && !this.domain.ncHoldStatusWorkflow;
        } else if (this.domain.ncHoldStatusWorkflow) {
            returnVal = false;
        }
        return returnVal;
    }

    checkRecordLockStatus(lockSn) {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther) || this.domain.wasRecordLockedByOther) ? true : false;
        this.domain.lockedByOther = false;
        this.domain.wasRecordLockedByOther = false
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
                    // Issue 2407204: Don't disable fields - optimistic locking handles conflicts on save
                    this.updateLockStatus(0, false);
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
                    if(previouslock) {
                        this.domain.isRecordRefreshing = true;
                        this.domain.dispatchEvent("RECORD_REFRESHED");
                    }
                    this.updateLockStatus(0, false);
                }
                return data;
            }
            return null;
        });
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !objectIsEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }

    subscribeRecordLockUpdate(record) {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (record && record.ipsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("IP" + record.ipsn + this.userData.businessUnit, this);
            }
            this.manageSubscription("IP" + record.ipsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData () {
        let elementIdList = [];
        for (var value of this.lookUpUIElementById.values()) {
            if (value && value.isCustomElement) {
                elementIdList.push(value.elementId as number);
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
                for (let value of this.lookUpUIElementById.values()) {
                    if (value.attachmentBarComponent) {
                        this.domain.allAttachmentBars.push(value.attachmentBarComponent);
                    }
                    if ( dataFromDb[i].elementId == value.elementId ) {
                        switch ( value.elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoText(dataFromDb[i].textMtsn, isFromOtherModule ? moduleName : "IP").then(data => {
                                        let previousMemoText = this.customElementData[ dataFromDb[i].elementId ];
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        value.memoTextOriginal = isFromOtherModule ? lodash.cloneDeep(previousMemoText) : lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                    value.memoTextOriginal = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if (isFromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "IP", this.userData.businessUnit).then(data => {
                                            value.attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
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
                    } else if(typeof value.elementId == "number" && this.customElementData[value.elementId] && !dataFromDb.find(item => item.elementId === value.elementId)) {
                        this.customElementData[value.elementId] = null;
                        if(value.attachmentSettings) {
                            value.attachmentSettings.attachmentGrp = 0;
                        }
                        if(value.elementType == "radiogroup") {
                            this.customElementData[ value.elementId ] = this.lookUpUIElementById.get(value.elementId).defaultSelectedOption;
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
            this.loadedPartNumber = this.domain.inspectDetails.ipRec.partNumber;
        });
    }

    populatePartNumberRelatedFields(itemMasterRec, flowableCustomElements, populateOnlyCustomFields) {
        if (!populateOnlyCustomFields) {
            this.domain.inspectDetails.ipRec.partNumber = itemMasterRec.partNumber;
            this.domain.inspectDetails.ipRec.partDesc = itemMasterRec.partDesc;
            this.domain.inspectDetails.ipRec.partRevision = this.domain.inspectDetails.ipRec.partRevision ? this.domain.inspectDetails.ipRec.partRevision : itemMasterRec.partRevision;
            this.domain.inspectDetails.ipRec.partCriticalityCode = itemMasterRec.partCriticalityCode;
        }
        if (flowableCustomElements && flowableCustomElements.length > 0 && !this.isFirstLoadPartNumber && this.domain.inspectDetails.ipRec.partNumber != this.loadedPartNumber) {
            this.flowItemMasterCustomDataToIpRec(flowableCustomElements);
        }
        this.isFirstLoadPartNumber = false;
    }

    flowItemMasterCustomDataToIpRec(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, "G", true);
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];

        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = (value.elementId) as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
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
            this.ipInspectService.updateRecordsToElementsRelation(params).subscribe(data => {
                let data1 = data;
                let message = data1.message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }
    handleValidationErrors ( message, lookUpValidate?: boolean, isFromIpIdent?: boolean ) {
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
                    this.getLookupObj().get(key).drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = this.getVariMessage(ekey);
                    dkey = this.getLookupObj().get(key).displayLabelID;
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
                this.tipSharedService.messageDialogBoxService.show(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(()=> {
                        this.warningClickOk();
                    });
            } else {
                // If there are Warnings, user must accept them to continue
                if (!lodash.isEqual(this.domain.savedDataWarningMsgs, [] )) {
                    if (lookUpValidate) {
                        this.showNextWarningMessageForLookup(isFromIpIdent);
                    } else {
                        this.showNextWarningMessage();
                    }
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
            TipAttachmentBarComponent.cancelAttachmentBars(this.allCreateAttachmentBars).then(() => {
               hideModal(this.domain.ipCreateModal.nativeElement);
            });
        }
    }
    doFocus () {
        if ( this.domain.focusId ) { //set focus for validation.
            $( '#' + this.domain.focusId ).focus();
            this.domain.focusId = "";
        }
    }
    setIpInspectMessage ( val ) {
        this.domain.ipInspectMessage = val;
    }

    showNextWarningMessageForLookup (isFromIpIdent?: boolean) {
        if ( this.domain.savedDataWarningMsgs.length > 0 ) {
            this.ynSelect = "lookUpWarn";
            this.domain.focusId = this.domain.savedDataWarningMsgs[0][0];
            let notFoundFieldLabels: string[] = [];
            this.domain.savedDataWarningMsgs.forEach(field => {
                let key = field[0];
                let dkey = this.getLookupObj().get(key).displayLabelID;
                if (!dkey) {
                    dkey = key;
                }
                notFoundFieldLabels.push(this.getVariMessage(dkey));
            });
            this.setIpInspectYesNoMessage(prepareSingularMessage(notFoundFieldLabels, this.vari));
            this.tipSharedService.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes(isFromIpIdent);
                } else {
                    this.clickWarningNo();
                }
            });
            return false;
        } else {
            if (isFromIpIdent) {
                this.domain.dispatchEvent('IP_RECORD_SAVE');
            } else {
                this.saveFunc();
            }
            return true;
        }
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj().get(key).displayLabelID;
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
            this.saveFunc();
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

    lockRecord(lockedSn?): Promise<RecordLockStatusDTO> {
        if (lockedSn && this.domain.lockedSn != lockedSn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;            
            return this.lockIpRecord(lockedSn).then((result) => {
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockIpRecord ( lockSn? ): Promise<RecordLockStatusDTO> {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "IP"
            };
            return firstValueFrom(this.ipInspectService.lockRecord(params)).then( result => {
                    if (result && result && result.lockStatus) {
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("IP", lockSn).then(() => {
                                        return result.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        // Issue 2407204: Don't disable fields - optimistic locking handles conflicts on save
                        this.updateLockStatus(0, false);
                    }
                    return result.lockStatus;
                } else {
                    return null;
                }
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

        return firstValueFrom(this.ipInspectService.updateRecordLockWithNewSession(params)).then(data => {
            if (data && data) {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    setIpInspectYesNoMessage ( val ) {
        this.domain.ipInspectYesNoMessage = val;
    }

    getInspectionData () {
        const hasIdentifier = this.domain.ipsn != null || (this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk);
        if (hasIdentifier) {
            let params: IPInspectDetailRequestDTO = {
                "lockRecord": this.canEditIP(),
                "businessUnit": this.userData.businessUnit,
                "restrictAttachmentLoading": true
            };
            if (this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk) {
                params.ipRecordPk = this.domain.ipSelectRow.ipRecordPk;
            } else {
                params.ipsn = this.domain.ipsn;
            }
            return this.getIPInspectDTO(params).then(data => {
                if ( data.message ) {
                    this.setIpInspectMessage( this.getVariMessage( data.message ) );
                    this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(()=> {
                            this.warningClickOk();
                        });
                } else {
                    this.domain.inspectDetails = data;

                    // Load attachments asynchronously in background (non-blocking)
                    this.loadAttachmentsInBackground();

                    if (params.ipRecordPk == null) {
                        this.domain.ipSelectRow = lodash.cloneDeep(this.domain.inspectDetails.ipRec);
                    }
                    this.domain.inspectDetails.ipRec.orderDate = lodash.get( this.domain.inspectDetails.ipRec,"orderDate",null) != null ? frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate).toString(): null;
                    this.domain.inspectDetails.ipRec.dueDate = lodash.get( this.domain.inspectDetails.ipRec,"dueDate",null) != null ? frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate).toString(): null;
                    this.domain.inspectDetails.ipRec.eventScope = "ipInspectIdent";
                    this.domain.origDetails  = lodash.cloneDeep( this.domain.inspectDetails);
                    this.domain.ipDto = this.domain.inspectDetails;
                    this.domain.ipDtoOrig = this.domain.origDetails;
                    this.domain.setFlagChange( false );

                    // Set domain.stepQty from inspectDetails for validation purposes
                    if (this.domain.inspectDetails.stepQty) {
                        this.domain.stepQty = this.domain.inspectDetails.stepQty;
                    }
                }
                return Promise.resolve([]);
            });
        } else {
            return Promise.resolve([]);
        }
    }

    checkNcWorkFlowValidation() {
        this.domain.ncHoldStatusWorkflow = false;
        return this.checkSerialsForNcHoldStatusWorkflow(this.domain.inspectDetails.ipRec, this.domain.inspectDetails.serialList);
    }

    checkSerialsForNcHoldStatusWorkflow(ipRec, serialList) {
        if (!serialList || serialList.length == 0) {
            return Promise.resolve([]);
        }
        let params: NcWorkflowHoldStatusRequestDTO = {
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

    getIPInspectDTO (params: IPInspectDetailRequestDTO) {
        return firstValueFrom(this.ipInspectService.getIpInspectionDetails( params )).then( data => data );
    }

    loadAttachmentsInBackground() {
        // Load attachments in background
        if (this.domain.inspectDetails.specificCriteriaDTOList &&
            this.domain.inspectDetails.specificCriteriaDTOList.length > 0) {

            this.loadAttachmentsAsync(this.domain.inspectDetails).then(response => {
                if (response && response.specificCriteriaDTOList) {
                    // Build a map of attachments by composite key
                    const attachmentMap = new Map();
                    response.specificCriteriaDTOList.forEach(c => {
                        const key = `${c.pk}_${c.critSN}_${c.critType}`;
                        attachmentMap.set(key, c.attachment);
                    });

                    // Update attachments in inspectDetails by looping through original list
                    this.domain.inspectDetails.specificCriteriaDTOList.forEach(c => {
                        const key = `${c.pk}_${c.critSN}_${c.critType}`;
                        if (attachmentMap.has(key)) {
                            c.attachment = attachmentMap.get(key);
                        }
                    });
                }
            }).catch(error => {
                console.error('Error loading attachments:', error);
            });
        }
    }

    loadAttachmentsAsync (inspectDetails: IPInspectionResponseDTO) {
        return firstValueFrom(this.ipInspectService.loadIpAttachments( inspectDetails )).then( data => data );
    }

    cleanup ( eventType?, transitionInfo? ) {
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
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage),
                        this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.changeState();
                            }
                        });
                        doLogout = false;
                        break;
                    }
                }
                super.cleanup();
                let goingTo = transitionInfo.goingToState;
                if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0) {
                    if(!this.domain.wasRecordLockedByOther) {
                        this.domain.wasRecordLockedByOther = this.domain.lockedByOther;
                    }
                    this.unlockIP( false );
                    //this.domain.lockedByOther = false;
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

    changeState () {
        this.domain.setFlagChange( false );
        if ( this.goingToStateWithoutSaving ) {
            this.navigate([this.goingToStateWithoutSaving]);
        }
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
                this.ipInspectService.saveCustomElementDataForIp(params).subscribe(data => {
                    data = data;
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
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: any = {};
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch ( this.lookUpUIElementById.get(data.elementId).elementType ) {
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
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm( this.customElementData[key], true ) : null;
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
    requireTextValidation(ipType: IpType, rows: InspectionSaveCritDTO[]) {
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

    navigateToIdentTab (isInitiating?: boolean) {
        let params = { isInitiating: isInitiating};
        if ( this.domain.locus === 'SFE' ) {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectident'], params);
        } else {
            this.navigate(['/app/ipinspect/ipinspectident'], params);
        }
    }

    traceability () {
        // this.tipSharedService.rootScope.$broadCast("TRACEABILITY_CLICK");
        this.domain.dispatchEvent("TRACEABILITY_CLICK");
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
            let dataGrid = this.domain.ipTraceGrid.getGridInstance();
            dataGrid.refresh();
        }
    }

    saveTraceable () {
        this.domain.ipTraceGrid.getGridInstance().saveEditData().then(() => {
            let qtySum = 0;
            for (let item of this.ipTraceGridData) {
                qtySum = parseFloat(qtySum.toString()) + parseFloat(item.quantity);
            }
            if ( this.domain.locus == 'SFE' ) {
                if (qtySum > this.domain.stepQty) {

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
            hideModal(this.domain.ipTraceabilityModal.nativeElement);
            if (this.workOrderLotInteg) {
                this.workOrderLotInteg = false;
                this.saveNewIpRecord();
            }
        });
    }

    saveNewIpRecord () {
        if (this.newRec.autoCreateIp || this.localCreateValidate()) {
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
        for ( let key of this.lookUpCreateElementById.keys() ) {
            let item = this.lookUpCreateElementById.get(key);
            if ( item.isRequired === true && item.dataSource && !item.dataSource[item.bindValue] ) {
                list.push(this.vari[0][item.displayLabelID]);
                item.drawRedBorder = true;
            } else {
                item.drawRedBorder = false;
            }
        }

        if ( list.length ) {
            let message = this.vari[0].PLEASE_ENTER_VALID_FIELDS_BEFORE_CONTINUING.replace( "%1%", list.join(', ') );
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        let typeObj = this.getIPType( this.newRec.typeCode );

        if ( this.isSerialized() && this.domain.ipDto.serialList.length < 1 && typeObj && typeObj.forceWoSn == 'T') {
            this.tipSharedService.messageDialogBoxService.show("SELECT_AT_LEAST_ONE_SN", this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        // Validate inspection quantity does not exceed work order quantity
        if (this.newRec && this.newRec.lotQty && this.newRec.workOrder) {
            let inspectionQty = this.newRec.lotQty;
            let workOrderQty = this.domain.stepQty;

            // Try to get work order quantity from multiple sources
            if (!workOrderQty && this.domain.woInfo && this.domain.woInfo.orderQty) {
                workOrderQty = this.domain.woInfo.orderQty;
            }

            if (!workOrderQty && this.domain.externalDomain &&
                this.domain.externalDomain.currentOperationInfo &&
                this.domain.externalDomain.currentOperationInfo.woOperationStepRecord) {
                workOrderQty = this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepQty;
            }

            // If we have work order quantity, validate inspection quantity doesn't exceed it
            if (workOrderQty && inspectionQty > workOrderQty) {
                // Bug 2559320: Use language variable for translator support
                // Check if language variable exists, otherwise use fallback
                let warningMessage = this.vari[0].IP_INSP_QTY_EXCEEDS_WO_QTY
                    ? this.vari[0].IP_INSP_QTY_EXCEEDS_WO_QTY.replace("%1%", inspectionQty.toString()).replace("%2%", workOrderQty.toString())
                    : `Inspection quantity (${inspectionQty}) exceeds the work order quantity (${workOrderQty}). Please adjust the inspection quantity before proceeding.`;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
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
        this.loadNcIpHistoryData(this.showLimitedRecord, self);
    }
    loadNcIpHistoryData(showLimitedRecord, self) {
        let promises = [];
        this.ipInspectGridData = [];
        this.ncGridData = [];
        let ncStatus = null;
        let serialList = this.domain.inspectDetails.serialList?.map(item => item.serialNum);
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
            });
            promises.push(prom);
        }
        if ( this.displayNCList ) {
            let prom = firstValueFrom(this.ipInspectService.getNCListForPartNumber( partNumber, showLimitedRecord, ncStatus, serialList)).then( data => {
                this.ncGridData = data.nonconformanceList;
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
            let base = this.domain.locus === 'SFE' ? '/app/shopfloorexecution/sfeipinspect/sfe' : '/app/ipinspect/';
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
                this.navigate([dest]);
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
                "caption":   lang.NC_NUMBER,
                "cellTemplate": "navigateToLinkedDocTemplate"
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
        };
        return gridConfig;
    }
    continueSaveNewIpRecord () {
        TipAttachmentBarComponent.saveAttachmentBars(this.allCreateAttachmentBars).then(() => {
            if (!this.myType) { // for auto creation
                this.showMessageBox("ENTER_VALID_IP_TYPE", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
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
            if (this.newRec.autoCreateIp || this.localCreateValidate()) {
                this.domain.isSkipDone = this.domain.ipSetup.skipactive == 'F' ? true : this.domain.isSkipDone;
                if (this.domain.isSkipDone) {
                    if (this.domain.ipDto.ipRec.typeCode) {
                        this.angularDataService.addMRUEntry('ipTypeMRU', this.domain.ipDto.ipRec.typeCode);
                    }
                    this.createIpRecord( this.domain.ipDto ).then( data =>{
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
                                this.handleValidationErrors( data.message, true );
                            }
                        } else {
                            this.domain.ipDto.userAcceptedWarnings = [];
                            hideModal(this.domain.ipCreateModal.nativeElement);
                            this.domain.isGridUninitializedAfterRecordCreation = true;
                            if(!isNullOrEmpty(this.domain.ipDto.ipSkipLotRecord)) {
                                this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                            }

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
                                        this.domain.inspectDetails = {};
                                        this.navigateToIdentTab();
                                    } else {
                                        // problem with adding data, should never happen
                                        this.ipInspectMessage = "Problem with setting record after create. Please requery.";
                                        this.tipSharedService.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }

                                    if ( this.domain.externalDomain ) {
                                        this.tipSharedService.appDomain.dispatchEvent('IP_INSP_CREATED_UPDATE_OP_STATUS');
                                    }
                                });
                            }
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

    clickWarningYes (isFromIpIdent?: boolean) {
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
            case "lookUpWarn":
                this.domain.savedDataWarningMsgs.forEach(field => {
                    this.domain.ipDto.userAcceptedWarnings.push(field[0]);
                });
                this.domain.savedDataWarningMsgs = [];
                this.showNextWarningMessageForLookup(isFromIpIdent);
                break;
            default: {
                var self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex(  ( element ) => {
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

    getIpInspectYesNoMessage () {
        return this.domain.ipInspectYesNoMessage;
    }

    createIpRecord ( params ) {
        return firstValueFrom(this.ipInspectService.createIpRecord( params )).then( result => result );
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
    getIPType(findType: string): IpType {
        return this.domain.ipTypes.find(ipType => ipType.typeCode === findType);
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
        let dataGrid = this.domain.ipTraceGrid.getGridInstance();
        this.ipTraceGridData.push( {} );
        dataGrid.refresh();
        setTimeout(() => {
            const newRowIndex = this.ipTraceGridData.length - 1;
            dataGrid.selectRowsByIndexes([newRowIndex]);
            dataGrid.option('focusedRowIndex', newRowIndex);
            dataGrid.focus(dataGrid.getCellElement(newRowIndex, 0));
        }, 100);
    }

    removeTraceRow () {
        let dataGrid = this.domain.ipTraceGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let idx = this.ipTraceGridData.findIndex( function ( tran ) {
            return tran === selectedRows[0];
        } );
        this.ipTraceGridData.splice( idx, 1 );
        dataGrid.refresh();
    }

    getClockState () {
        this.clockStatePromise = this.ipInspectService.getSfeClockState().subscribe( data => {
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
                if (self.lookUpUIElementById.get(key).isCustomElement) {
                    if ( self.name == "ipInspectIdent") {
                        if (self.lookUpUIElementById.get(key).orignalCanFlowOver != self.lookUpUIElementById.get(key).canFlowOver) {
                            self.lookUpUIElementById.get(key).orignalCanFlowOver = self.lookUpUIElementById.get(key).canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    typeCodeShift(): void {
        if (this.preventIpTypeValiadtion || 
            (lodash.size(this.newRec.typeCode) && this.newRec.typeCode == this.previousTypeCode)) {
            return;
        }
        this.myType = this.getIPType(this.newRec.typeCode);
        if (!this.myType) {
            this.showMessageBox("ENTER_VALID_IP_TYPE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#typeCode').trigger('focus');
            });
        } else {
            this.loadCreateUILayout();
        }
    }

    loadCreateUILayout(from?: string): Promise<LoadLayoutResponseDTO> {
        this.previousTypeCode = this.newRec.typeCode;
        this.myType = this.getIPType( this.newRec.typeCode );
        this.createUiFields();
        if (!lodash.size(this.myType)) {
            this.finalizeCreateUILayout(from);
            return Promise.resolve({} as LoadLayoutResponseDTO);
        }
        let tcode = this.myType.typeCode;
        let typeRev = this.myType.typeRev;

            let loadCustomElementPromise = this.loadCustomElementsCreate();
            return Promise.all([ loadCustomElementPromise ]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   'ipInspectCreateUi',
                "typeCode":     tcode,
                "typeRev": 		   typeRev,
                "businessUnit": this.userData.businessUnit
            };

            return super.loadUILayout( params ).then( result => {
                if ( result && lodash.isString( result.layoutObject ) ) {
                    let uiLayoutObj = JSON.parse( result.layoutObject );
                    if ( uiLayoutObj ) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.createView, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.createView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.createView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.finalizeCreateUILayout(from);
                return result;
            } );
        });
    }

    finalizeCreateUILayout(from: string): void {
        let combinedArrayOfAllSection = [ this.createView ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.lookUpCreateElementById = this.lookUpUIElementById;
        this.assignCreateDataSources(this.createView);
        this.setConditionalAttributes(this.newRec, this.lookUpUIElementById);
        this.setConditionalValues();
        this.allCreateAttachmentBarSettings = this.getAllCreateAttachmentBarSettings();
        this.allCreateAttachmentBars = this.getAllCreateAttachmentBarComponents();
        if (from != "faiCheckAdjust") {
            this.faiCheckAdjust();
        }
    }
    createUiFields () {
        this.createView = [
            {
                "id":               "typeCode",
                "elementType":      this.isInitiating ? "input" : "searchableinput",
                "displayLabelID":   "IP_TYPE",
                "isVisible":        true,
                "isReadOnly":       this.isInitiating ? true : false,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       this.newRec,
                "bindValue":        "typeCode",
                "optionValues":     "ipTypeMRUValues",
                "ngBlurEvent":      this.typeCodeShift.bind(this),
                "ngEnterEvent":     this.typeCodeShift.bind(this),
                "ngMouseDownEvent": this.ipTypeEllipsisClicked.bind(this),
            },
            {
                "id":             "lotQty",
                "elementType":    "number",
                "displayLabelID": "INSPQTY",
                "isVisible":      true,
                "isReadOnly":     this.domain.locus == "SFE" ? this.isSerialized() : false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "lotQty",
                "numMinValue":    1,
                "numMaxValue":    9999999999
            },
            {
                "id":                "iptype",
                "elementType":       "dropdownOper",
                "displayLabelID":    "DEFAULT_INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "iptype",
                "dropdownselection": "enumTypes",
                "ngChangeEvent": this.iptypeChange.bind(this),
            },
            {
                "id":             "hostOrderNumber",
                "elementType":    "input",
                "displayLabelID": "HOST_ORDER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "hostOrderNumber",
                "maxlength":      130
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "workOrder",
                "ngClickEvent":  this.openWorkOrderFind.bind(this),
                "maxlength":     50,
                "ngChangeEvent": this.workOrderChanged.bind(this),
                "ngBlurEvent":   this.getWorkOrderData.bind(this)
            },
            {
                "id":             "partNumber",
                "elementType":    "searchableinput",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  this.preventIpCreationForHoldItemMaster,
                "dataSource":     this.newRec,
                "bindValue":      "partNumber",
                "ngClickEvent":   this.openPartFind.bind(this),
                "ngChangeEvent":  this.partNumberChanged.bind(this),
                "ngBlurEvent":    this.partSubLoad.bind(this),
                "maxlength":      50
            },
            {
                "id":             "partDesc",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "partDesc",
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "partRevision",
                "maxlength":      20
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "operationCode",
                "ngBlurEvent":   this.getOperationCodeData.bind(this),
                "ngClickEvent":  this.openOperationCodeFindForm.bind(this),
                "maxlength":     15
            },
            {
                "id":                "stepOrder",
                "elementType":       "searchablenumber",
                "displayLabelID":    "STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "stepOrder",
                "ngClickEvent":  this.openStepSubStepFindForm.bind(this),
                "ngChangeEvent": this.operationStepChanged.bind(this),
                "ngBlurEvent":   this.opStepBlurred.bind(this),
                "maxlength":     10
            },
            {
                "id":                "stepOrderSub",
                "elementType":       "searchablenumber",
                "displayLabelID":    "SUB_STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "stepOrderSub",
                "ngClickEvent":  this.openStepSubStepFindForm.bind(this),
                "ngChangeEvent": this.operationStepChanged.bind(this),
                "ngBlurEvent":   this.opStepBlurred.bind(this),
                "maxlength":     10
            },
            {
                "id":               "project",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROJECT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "project",
                "ngClickEvent": this.openProjectFind.bind(this),
                "ngBlurEvent":  this.getProjectData.bind(this),
                "maxlength":        50
            },
            {
                "id":               "contract",
                "elementType":      "searchableinput",
                "displayLabelID":   "CONTRACT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "contract",
                "ngClickEvent": this.openContractFind.bind(this),
                "maxlength":        130
            },
            {
                "id":               "workCenter",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_CENTER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "workCenter",
                "ngClickEvent": this.openWorkCenterFind.bind(this),
                "maxlength":        30
            },
            {
                "id":               "location",
                "elementType":      "searchableinput",
                "displayLabelID":   "LOCATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "location",
                "ngClickEvent": this.openLocationFind.bind(this),
                "ngBlurEvent":  this.locationCodeOrFactoryCodeChanged.bind(this),
                "maxlength":        60
            },
            {
                "id":             "drawingRev",
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "drawingRev",
                "maxlength":      10
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "factoryCode",
                "ngClickEvent": this.openFactoryFind.bind(this),
                "ngBlurEvent":  this.locationCodeOrFactoryCodeChanged.bind(this),
                "maxlength":        10
            },
            {
                "id":               "programCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROGRAM_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "programCode",
                "ngClickEvent": this.openProgramFind.bind(this),
                "maxlength":        20
            },
            {
                "id":               "warehouse",
                "elementType":      "searchableinput",
                "displayLabelID":   "WAREHOUSE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":   this.newRec,
                "bindValue":        "warehouse",
                "ngClickEvent": this.openWarehouseFind.bind(this),
                "maxlength":        8
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "reinspect",
                "ngChangeEvent": this.reinspectChanged.bind(this)
            },
            {
                "id":             "salesOrderNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_NUM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "salesOrderNumber",
                "maxlength":      20
            },
            {
                "id":             "salesOrderLineNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_LINE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "salesOrderLineNumber",
                "maxlength":      10
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "partGroup",
                "ngClickEvent":  this.openPartGroupFind.bind(this),

            }];
        this.adminDrawerView = [
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "ipsn",
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "inspStatus",

            },
            {
                "id":             "partCriticalityCode",
                "maxlength":      15,
                "elementType":    "searchableinput",
                "displayLabelID": "PART_CRITICALITY",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "partCriticalityCode",
                "ngClickEvent":   this.openPartCriticalityFindForm.bind(this)
            },
            {
                "id":                "commRefNum",
                "maxlength":         81,
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "commRefNum",
                "ngClickEvent":  this.openCommodityFind.bind(this),

            },
            {
                "id":             "productGroup",
                "elementType":    "searchableinput",
                "displayLabelID": "PRODUCT_GROUP",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "productGroup",
                "ngClickEvent":   this.openProdGroupFind.bind(this),
                "maxlength":         16
            },
            {
                "id":             "productSubgroup",
                "maxlength":      10,
                "elementType":    "searchableinput",
                "displayLabelID": "PRODUCT_SUB_GROUP",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "productSubgroup",
                "ngClickEvent":   this.openProdSubGroupFind.bind(this),
            
            },
            {
                "id":                "currentOperation",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "currentOperation",

            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "currentOperDesc",

            },
            {
                "id":                "drawingNumber",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "drawingNumber",

            },
            {
                "id":             "customerNumber",
                "maxlength":      30,
                "elementType":    "searchableinput",
                "displayLabelID": "CUSTOMER_NUM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "customerNumber",
                "ngClickEvent":   this.openCustomerFind.bind(this),
                "ngBlurEvent":    () => populateCustomerName(this.newRec, this.angularDataService),
            
            },
            {
                "id":               "customerName",
                "maxlength":        80,
                "elementType":      "mixedcasesearchableinputnouserentry",
                "displayLabelID":   "CUSTOMER_NAME",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.newRec, 
                "bindValue":        "customerName",
                "ngClickEvent":     this.openCustomerFind.bind(this),
            
            },
            {
                "id":             "fracasIdentifier",
                "maxlength":      15,
                "elementType":    "searchableinput",
                "displayLabelID": "FRACAS_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "fracasIdentifier",
                "ngClickEvent":  this.openFracasIdentifierFindForm.bind(this)
            },
            {
                "id":             "partPlanner",
                "maxlength":      12,
                "elementType":    "searchableinput",
                "displayLabelID": "PLANNER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":   false,
                "dataSource":     this.newRec,
                "bindValue":      "partPlanner",
                "ngClickEvent":   this.findPlanner.bind(this),
            },
            {
                "id":                "orderDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "orderDate",

            },
            {
                "id":                "dueDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "dueDate",

            },
            {
                "id":                      "dateInsp",
                "elementType":             "input",
                "displayLabelID":          "DATE_INSPECTION_STARTED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.newRec,
                "bindValue":               "dateInsp",

                "isLockIconVisible":       !(this.ipTypeParamsDomain && this.ipTypeParamsDomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                  "startedBy",
                "elementType":         "input",
                "displayLabelID":      "STARTED_BY",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          this.newRec,
                "bindValue":           "startedBy",
                "isDrilldown":         true,
                "drilldownClickEvent": this.drilldownStartedBy.bind(this)
            },
            {
                "id":                  "workSupervisor",
                "maxlength":           8,
                "elementType":         "searchableinput",
                "displayLabelID":      "WORK_SUPERVISOR",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          this.newRec,
                "bindValue":           "workSupervisor",
                "ngClickEvent":        this.findSuper.bind(this),
                "isDrilldown":         true,
                "drilldownClickEvent": this.drilldownWorkSupervisor.bind(this),
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.newRec,
                "bindValue":         "mfgProcessRef",

            },
            {
                "id":             "mfgPartNumber",
                "maxlength":      50,
                "elementType":    "searchableinput",
                "displayLabelID": "MFG_PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "mfgPartNumber",
                "ngClickEvent":   this.openMfgPartFindForm.bind(this)
            },
            {
                "id":             "supplierPartNumber",
                "maxlength":      50,
                "elementType":    "searchableinput",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.newRec,
                "bindValue":      "supplierPartNumber",
                "ngClickEvent":   this.openSupPartFindForm.bind(this)
            },
            {
                "id":             "projectDesc",
                "elementType":    "input",
                "displayLabelID": "PROJECT_DESC",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.newRec,
                "bindValue":      "projectDesc",
                "maxlength":      60,
                "helpdoc_key":    "PROJECT_DESC"
            }];
        //this.viewlooker = this.createView;
    }

    loadCustomElementsCreate ( ) {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : 0,
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   'ipInspectIdent'
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.ipInspectService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.getVariMessage(message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        this.customDataDivArray = [];
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.adminDrawerView.push(data.elements[i]);
                            this.customDataDivArray.push(data.elements[i].elementId);
                        }
                    }
                }
                return Promise.resolve([]);
            });
        } else {
            return Promise.resolve([]);
        }
    }

    assignCreateDataSources ( createView ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( createView );
    }

    async faiCheckAdjust() {
        let ipType = this.getIPType( this.newRec.typeCode );
        if ( ipType && ipType.firstReceipt && ipType.firstReceipt == 'T' && (this.domain.operation ? this.domain.operation.useForFaiProcessing === 'T' : true )) {
            if ( !ipType ) {
                return;
            }
            this.myType = ipType;

            // get fai ip records if any
            let ipparam = {
                "partNumber":    this.newRec.partNumber,
                "partRevision":  this.newRec.partRevision,
                "operationCode": this.newRec.operationCode,
                "businessUnit":  this.userData.businessUnit,
                "typeCode":      this.newRec.typeCode
            };
            if (ipparam.partNumber) {
                let data = await firstValueFrom(this.ipInspectService.findFaiIpRecords( ipparam ));
                this.faiRecs = data.faiDetailList ? data.faiDetailList : [];
                let fai_complete = false;
                let fai_reinspect = false;
                for ( let i = 0; i < this.faiRecs.length; i++ ) {
                    if ( this.faiRecs[i].faiComplete === 'T' &&  this.faiRecs[i].forceFiOnNextR === 'F') {
                        fai_complete = true;
                    } else if (this.faiRecs[i].faiComplete === 'T' &&  this.faiRecs[i].forceFiOnNextR === 'T') {
                        fai_reinspect = true;
                    }
                }
                if ( ipType.firstReceipt === 'T' && !fai_complete ) {
                    this.newRec.iptype = 'F';
                    this.iptypeSetFlag = true;
                }
                if ( ipType.forceFiIfFirst === 'T' && !fai_complete ) {
                    this.newRec.enumTypes = [ { "id": 'F', "name": this.vari[0].INSP_FIRST_ARTICLE, "group": 1 } ];
                    this.newRec.iptype = 'F';
                } else {
                    this.newRec.enumTypes = this.domain.defaultIptype;
                }
                this.newRec.enumTypes.sort();
                if (this.domain.locus == "SFE") {
                    await this.loadCreateUILayout ("faiCheckAdjust");
                    this.headerText();
                    showModal(this.domain.ipCreateModal.nativeElement);
                }

                if ( this.faiRecs.length > 0 && !fai_complete && !fai_reinspect ) {
                    let msg = this.vari[0].FAI_ON_FILE;
                    this.setIpInspectYesNoMessage( msg );
                    this.ynSelect = "faiNotComplete";
                    await this.tipSharedService.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.clickWarningYes();
                        } else {
                            this.clickWarningNo();
                        }
                    });
                }
                if ((this.faiRecs.length == 0 || (this.faiRecs.length > 0 && fai_reinspect))  && this.newRec.iptype == 'F' && !fai_complete) {
                    //also update if reinspect
                    this.banner = "** " + this.vari[0].FAI_REQUIRED + " **";
                }
            }
        } else {
            this.newRec.enumTypes = this.domain.defaultIptype;
            this.newRec.enumTypes.sort();
            this.iptypeSetFlag = false;
            this.domain.ipDto.faiIpsn = null;
            if (this.domain.locus == "SFE") {
                await this.loadCreateUILayout ("faiCheckAdjust");
                this.headerText();
                showModal(this.domain.ipCreateModal.nativeElement);
            }
        }
    }

    prepareElementToDisplay( elementToView, isFieldReadOnly = false ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.dataSourceName = 'customElementData';
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEventName = "dataModified";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if ( elementToView.defaultSelectedOption ) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if ( elementToView.maxLimitTc ) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = ( ) => {
                this[elementToView.ngChangeEventName]( );
            };
        }
    }

    getAllCreateAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.createView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    getAllCreateAttachmentBarComponents() {
        return uiLayoutUtils.getAllAttachmentBarComponents(this.domain.createElementComponentList);
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    iptypeChange () {
        this.headerText();
        if ( this.iptypeSetFlag && this.newRec.iptype != 'F' ) {
            this.domain.ipDto.faiIpsn = null;
        }
    }

    reinspectChanged () {
        // if ( this.domain.ipDto.serialList.length > 0 ) {
        //     this.domain.ipDto.serialList = [];
        // }
        // let self = this;
        // this.getSerialNums().then( () => {
        //     this.setTpTrans ( "ipCreate" );
        //     this.serialNum();
        // } );
    }

    openPartFind () {
        this.domain.partNumberFindForm.loadComponent().then(element => {
            this.findFormLoaded.partNumber = true;
            element.showFindForm(true);
        });
    }

    partNumberFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.partNumber = rowData[0].partNumber;
            this.newRec.partDesc = rowData[0].partDesc;
            this.isPreventCreatingIpForHeldPart().then(preventCreatingIP => {
                this.setFlagOfIpCreationValidation(!preventCreatingIP);
            });
            this.partNumberModified = true;
            this.getPartNumberData().then( () => {
                this.newRec.partRevision = this.getPartRevForIp() ? this.getPartRevForIp() : this.domain.part.partRevision;
            });
            this.autoFillProcessCodes();
        }
    }

    setFlagOfIpCreationValidation(isValid) {
        if (isValid) {
            this.preventIpCreationForHoldItemMaster = false;
            this.showIpCreateFormValidateMessage = false;
            this.createMessage = null;
            if (this.lookUpCreateElementById && this.lookUpCreateElementById['partNumber']) {
                this.lookUpCreateElementById['partNumber'].drawRedBorder = false;
            }
            setTimeout(() => {}, 0);
        } else {
            this.preventIpCreationForHoldItemMaster = true;
            this.showIpCreateFormValidateMessage = true;
            this.createMessage = this.getVariMessage("PART_NUMBER_ON_HOLD").replace("%1%", this.newRec.partNumber);
            if (this.lookUpCreateElementById && this.lookUpCreateElementById['partNumber']) {
                this.lookUpCreateElementById['partNumber'].drawRedBorder = true;
            }
            setTimeout(() => {}, 0);
        }
    }

    async getPartNumberData() {
        if (this.newRec.partNumber && this.domain.locus != "SFE" && this.partNumberModified) {
            let params = {
                "partNumber":                  this.newRec.partNumber,
                "businessUnit":                this.userData.businessUnit,
                "fetchFlowableCustomElements": true
            };
           let data = await firstValueFrom(this.ipInspectService.getItemMaster(params));
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.part = null;
            } else {
                this.partNumberModified = false;
                this.domain.part = data.itemMaster;
                if (this.newRec) {
                    this.setItemMasterRelatedFieldsInCreateIpModal(this.domain.part);
                    // Flow over custom element data from item master using existing method
                    if (data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                        this.flowItemMasterCustomDataToIpRec(data.flowableCustomElements);
                    }
                    //Needs to be checked on part number changed and op changed.
                    await this.faiCheckAdjust();
                }
            }
        }
    }
    setItemMasterRelatedFieldsInCreateIpModal(itemMasterRecord) {
        this.newRec.partDesc = itemMasterRecord ? itemMasterRecord.partDesc : null;
        this.newRec.partRevision = this.getPartRevForIp() ? this.getPartRevForIp() : (itemMasterRecord ? itemMasterRecord.partRevision : null);
        this.newRec.commRefNum = itemMasterRecord ? itemMasterRecord.commRefNum : null;
        this.newRec.drawingNumber = itemMasterRecord ? itemMasterRecord.drawingNumber : null;
        this.newRec.factoryCode = itemMasterRecord ? itemMasterRecord.factoryCode : null;
        this.newRec.partGroup = itemMasterRecord ? itemMasterRecord.partGroup : null;
        this.newRec.productGroup = itemMasterRecord ? itemMasterRecord.prodGroup : null;
        this.newRec.productSubgroup = itemMasterRecord ? itemMasterRecord.productSubgroup : null;
        this.newRec.partCriticalityCode = itemMasterRecord ? itemMasterRecord.partCriticalityCode : null;
        this.locationCodeOrFactoryCodeChanged();
    }
    clearProcessCodeListExceptBySteps() {
        this.inspectionProcessCodeGridData = this.inspectionProcessCodeGridData.filter(record => this.domain.processCodeByOperationStep.processCode == record.processCode);
    }

    autoFillProcessCodes() {
        this.clearProcessCodeListExceptBySteps();
        if (!isNullOrEmpty(this.newRec.operationCode) && !isNullOrEmpty(this.newRec.partNumber)) {
            let ipType = this.getIPType(this.newRec.typeCode);
            if (this.newRec.partNumber && this.newRec.operationCode) {
                let params = {
                    "partNumber":    this.newRec.partNumber,
                    "operationCode": this.newRec.operationCode,
                    "businessUnit":  this.userData.businessUnit
                };
                this.ipInspectService.getAutoFillingInspectionProcessCodes(params).subscribe(data =>{
                    if (data.message) {
                        this.setIpInspectMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.processCodeList && data.processCodeList.length > 0) {
                            data.processCodeList.forEach(record => {
                                record.ipsn = 0;
                                record.ipRecordToProcPk = 0;
                                record.canDelete = ipType.lockProcessCode == "T" ? true : false;
                                this.inspectionProcessCodeGridData.push(record);
                            });
                        }
                    }
                });
            }
        }
    }

    openFactoryFind () {
        this.domain.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("IP", false, this.myType.useLocationFactoryRel == "T" ? this.newRec.location : null);
        });
    }

    factoryFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.factoryCode = rowData[0].factoryCode;
        }
    }

    openLocationFind () {
        let params = {
            moduleType: 'IP',
            contract: this.newRec.contract? this.newRec.contract: null
        };

        this.domain.locationFindForm.loadComponent().then(element => {
            element.showFindForm(params);
        });
    }

    locationFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.location = rowData[0].locateCode;
            this.locationCodeOrFactoryCodeChanged();
        }
    }

    openWarehouseFind() {
        this.domain.warehouseFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openPartGroupFind() {
        this.domain.partGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openCommodityFind() {
        this.domain.commodityFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    warehouseFindFormGridClickOK(rowData) {
        if (rowData) {
            this.newRec.warehouse = rowData[0].warehouse;
        }
    }

    partGroupFindFormGridClickOK(rowData) {
        if (rowData) {
            this.newRec.partGroup = rowData[0].partGroup;
        }
    }

    commodityFindFormGridClickOK(rowData) {
        if (rowData) {
            this.newRec.commRefNum = rowData[0].commRefNum;
        }
    }

    openProjectFind () {
        let params = {
            programCode: this.newRec.programCode
        };
        this.domain.projectFindFormComponent.loadComponent().then(element => {
            element.showFindForm(params, false);
        });
    }

    projectFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.project = rowData[0].project;
            this.newRec.projectDesc = rowData[0].projectDesc;
            this.newRec.contract = rowData[0].contract;
            this.newRec.priority = rowData[0].priorityRating;
        }
    }

    openWorkOrderFind () {
        this.domain.workOrderFindForm.loadComponent().then(element => {
            //TODO Migration: work order find form need to be fixed.
            element.showFindForm();
        });
    }

    selectWorkOrderFind ( rowData ) {
        // Handle both single object (from WorkOrderFindFormEvent) and array
        if (rowData) {
            let workOrderData = Array.isArray(rowData) ? rowData[0] : rowData;
            if (workOrderData) {
                this.newRec.workOrder = workOrderData.workOrder;
                this.setWorkOrderRelatedData(workOrderData);
                $('#operationCode').focus();
            }
        }
    }

    getSerialNumbersData(): Promise<void> {
        return this.getSerialNums().then( () => {
            if ( !this.newRec.autoCreateIp ) {
                if ( this.domain.unassigned.length == 1 ) {
                    this.domain.assigned.push( this.domain.unassigned.pop() );
                    this.setTpTrans( "ipCreate" );
                    this.twoPaneDone();
                }

                if ( !this.domain.ipInspectListGridData || this.domain.ipInspectListGridData.length < 1 ) {
                    this.setTpTrans ( "ipCreate" );
                }
            } else {
                this.domain.ipDto.serialList = [];
                if (this.newRec.serialList && this.newRec.serialList.length) {
                    this.newRec.serialList.forEach(serial => {
                        let obj = {
                            "serialNum": serial,
                            "quantity":  1,
                            "lotCode":   this.newRec.lotNumber
                        };
                        this.domain.ipDto.serialList.push( obj );
                    });
                } else if (this.domain.unassigned && this.domain.unassigned.length) {
                    for ( let i = 0 ; i < this.domain.unassigned.length ; i++ ) {
                        let obj = {
                            "serialNum": this.domain.unassigned[i],
                            "quantity":  1,
                            "lotCode":   this.newRec.lotNumber
                        };
                        this.domain.ipDto.serialList.push( obj );
                    }
                    this.newRec.lotQty = this.domain.unassigned.length;
                }
                this.checkSaveRecord();
            }
        } );
    }
    checkSaveRecord() {
        this.checkSerialsForNcHoldStatusWorkflow(this.domain.ipDto.ipRec, this.domain.ipDto.serialList).then(() => {
            this.workOrderLotInteg = false;
            //check part hold sfe only atm
            if (this.domain.locus == "SFE") {
                if (this.newRec && this.domain.externalDomain?.selectedWorkOrderData?.partIsOnHold == 'T') {
                    this.domain.itemMasterControlForm.loadComponent().then(element => {
                        element.getItemMasterHold(this.newRec.partNumber, null, true);
                    })
                } else {
                    this.checkForWorkOrderLotCodeIntegration();
                }
            } else {
                this.checkForWorkOrderLotCodeIntegration();
            }
        });
    }

    checkForWorkOrderLotCodeIntegration() {
        if (!isNullOrEmpty(this.newRec.workOrder)  && !isNullOrEmpty(this.newRec.lotCode) && this.domain.part?.traceByLotCode == 'T') {
            let element = {
                "lotCode":  this.newRec.lotCode,
                "quantity": this.newRec.lotQty
            };
            this.ipTraceGridData = [];
            if (this.domain.ipDto.serialList && this.domain.ipDto.serialList.length > 0) {
                this.domain.ipDto.serialList.forEach(serialRow => {
                    serialRow.lotCode = element.lotCode;
                    this.ipTraceGridData.push(serialRow);
                });
            } else {
                this.ipTraceGridData.push(element);
            }
            this.saveTraceable();
            this.workOrderLotInteg = true;
            this.traceability();
        } else {
            if (this.domain.locus == "SFE") {
                this.saveNewIpRecord();
            } else {
                this.saveNewIpRecord();
            }
        }
        this.previousOpCode = null;
    }

    twoPaneDone () {
        // TODO?
        switch ( this.getTpTrans() ) {
            case "ipCreate":
            default:
                this.selectedSerialNumberListUpdate();
                break;
        }
        this.setTpTrans( "" );
    }
    selectedSerialNumberListUpdate () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.newRec.partNumber,
            "serialList":   this.domain.assigned,
        };

        this.ipInspectService.getSerialDispositionFail( params ).subscribe( data => {
            if ( data.serialList && data.serialList.length > 0 ) {
                let str = this.vari[0].NO_USE_SERIALS;
                this.setIpInspectMessage( str.replace( "%1%", data.serialList ) );
                this.createFail = true;
                this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                    this.warningClickOk();
                    if (this.ipCreationResolveFunc) {
                        this.ipCreationResolveFunc();
                    }
                });
            } else {
                this.domain.ipDto.serialList = [];
                for ( let i = 0 ; i < this.domain.assigned.length ; i++ ) {
                    let obj = {
                        "serialNum": this.domain.assigned[i],
                        "quantity":  1
                    };
                    this.domain.ipDto.serialList.push( obj );
                }
                this.newRec.lotQty = this.domain.assigned.length;
                if (this.ipCreationResolveFunc) {
                    this.ipCreationResolveFunc();
                }
            }
        } );
    }

    getTpTrans () {
        return this.tpTrans;
    }
    setTpTrans ( val ) {
        this.tpTrans = val;
    }
    async getSerialNums() {

        if (this.domain.assigned && this.domain.assigned.length > 0) {
            return;
        }
        this.domain.unassigned = [];
        this.domain.assigned = [];

        //get serial numbers

        let params = {
            "workOrder":     this.newRec.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "partNumber":    this.newRec.partNumber,
            "operationCode": this.newRec.operationCode,
            "stepOrder":     this.newRec.stepOrder,
            "stepOrderSub":  this.newRec.stepOrderSub,
            "reinspect":     this.newRec.reinspect,
            "isFromSFE":     this.domain.locus == "SFE"
        };

        let data = await firstValueFrom(this.ipInspectService.getWorkOrderSerialList( params ));
        if ( data.message ) {
            if (this.newRec.workOrder) {
                await this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.scrapStatusBySerial = this.getScrappedSerial(data.serialList);
            this.domain.unassigned = Object.keys(data.serialList);
        }
    }

    getScrappedSerial(serialList): string[] {
        let scrappedSerialList = [];
        for(let key in serialList) {
            if(serialList[key] === true) {
                scrappedSerialList.push(key);
            } 
        }

           return scrappedSerialList;
    }

    async setWorkOrderRelatedData(woRec) {
        this.newRec.partNumber = woRec.partNumber;
        this.newRec.partRevision = woRec.partRevision;
        if ( this.newRec && (this.newRec.lotQty == 0 || this.newRec.lotQty == null) ) {
            this.newRec.lotQty = woRec.orderQty;
        } else if (this.newRec && this.newRec.lotQty && woRec.orderQty && this.newRec.lotQty > woRec.orderQty) {
            this.newRec.lotQty = woRec.orderQty;
        }
        this.newRec.project = woRec.project;
        this.newRec.lotCode = woRec.lotCode;
        this.newRec.warehouse = woRec.warehouse;
        this.newRec.contract = woRec.contract;

        // Store work order quantity for validation
        if (!this.domain.woInfo) {
            this.domain.woInfo = {};
        }
        this.domain.woInfo.orderQty = woRec.orderQty;
        this.domain.stepQty = woRec.orderQty;

        this.populateStepSubStep();
        let preventCreatingIP = await this.isPreventCreatingIpForHeldPart();
        this.setFlagOfIpCreationValidation(!preventCreatingIP);
        this.partNumberModified = true;
        this.getPartNumberData().then( () => {
            this.newRec.partDesc = this.domain.part.partDesc;
            if (!this.newRec.partRevision) {
                this.newRec.partRevision = this.domain.part.partRevision;
            }
        });
    }

    openOperationFind () {
        this.operationFindFormParams = {
            appliesTo: ["APPLIES_TO_IP"],
            filterOpcodeFindForm: this.myType?.filterOpcodeFindForm === 'T'? 'T': null,
            workOrder: this.newRec.workOrder
        };

        setTimeout(() => {
            this.domain.operationFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }, 0);
    }

    selectOperationFind ( rowData ) {
        if (rowData && rowData.length > 0) {
            if (rowData[0].appliesToIp == 'T') {
                this.newRec.operationCode = rowData[0].operationCode;
                this.newRec.stepOrder = null;
                this.newRec.stepOrderSub = null;
                this.autoFillProcessCodes();
                this.populateStepSubStep();
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_IP'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    openWorkCenterFind () {
        this.domain.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    workCenterFindFormGridClickOK ( rowData: WorkCenterFindFormEvent ) {
        if (rowData && rowData.length > 0) {
            this.newRec.workCenter = rowData[0].workCenter;
        }
    }

    openProgramFind () {
        this.domain.programFindForm.loadComponent().then(element => {
            let findFormParams = {
                "moduleType":           "IP",
                "contract":             this.newRec.contract,
                "project":              this.newRec.project,
            };
            element.showFindForm(findFormParams);
        });
    }

    programFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.programCode = rowData[0].programCode;
        }
    }

    openContractFind () {
        this.domain.contractFindForm.loadComponent().then(element => {
            element.showFindForm(true);
        });
    }

    contractFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.contract = rowData[0].contract;
            this.newRec.project = rowData[0].project;
        }
    }

    async isPreventCreatingIpForHeldPart() {
        let holdItemMasterData = await this.getItemMasterHoldData(this.newRec.partNumber, this.userData.businessUnit);
        return !isNullOrUndefined(holdItemMasterData)
            && holdItemMasterData.partIsOnHold == 'T'
            && holdItemMasterData.holdBeginInspect == 'T';
    }

    async getItemMasterHoldData(partNumber, businessUnit) {
        let params = {
            "businessUnit": businessUnit,
            "partNumber":   partNumber
        };
        let data = await firstValueFrom(this.ipInspectService.getItemMasterHoldList(params));
        if (data.message) {
            await this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            return null;
        } else {
            return data.gItemMasterHoldList ? data.gItemMasterHoldList[0] : null;
        }
    }

    workOrderChanged() {
        if (this.domain.locus != "SFE") {
            this.workOrderModified = true;
        }
    }

    populateStepSubStep() {
        if (this.newRec && !isNullOrEmpty(this.newRec.workOrder) && !isNullOrEmpty(this.newRec.operationCode)) {
            this.getWoOpStep().then(() => {
                this.getSerialNumbersData();
            });
        }
    }

    async operationStepChanged() {
        this.stepChanged = true;
        if (!(isNullOrEmpty(this.newRec.workOrder) || isNullOrEmpty(this.newRec.operationCode)
            || isNullOrEmpty(this.newRec.stepOrder) || isNullOrEmpty(this.newRec.stepOrderSub))) {
            if (objectIsEmpty(this.domain.processCodeByOperationStep) ||
                !(this.domain.processCodeByOperationStep.workOrder == this.newRec.workOrder
                    && this.domain.processCodeByOperationStep.operationCode == this.newRec.operationCode
                    && this.domain.processCodeByOperationStep.stepOrder == this.newRec.stepOrder
                    && this.domain.processCodeByOperationStep.stepOrderSub == this.newRec.stepOrderSub)) {
                this.removeProcessCodeByPriorStep();

                let params = {
                    "workOrder":     this.newRec.workOrder,
                    "operationCode": this.newRec.operationCode,
                    "stepOrder":     this.newRec.stepOrder,
                    "stepOrderSub":  this.newRec.stepOrderSub,
                    "businessUnit":  this.userData.businessUnit
                };
                let data = await firstValueFrom(this.ipInspectService.getProcessCodeByOperationStep(params));
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    await this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.processCode) {
                    // params.processCode = data.processCode.processCode; //TODO: check use
                    this.domain.processCodeByOperationStep = params;
                    this.domain.processCodeByOperationStep.processCode = data.processCode.processCode;
                    this.addProcessCodesToInspectionProcessCode([ data.processCode ]);
                }
            }
        } else {
            this.removeProcessCodeByPriorStep();
        }
    }

    removeProcessCodeByPriorStep() {
        if (!objectIsEmpty(this.domain.processCodeByOperationStep)) {
            this.inspectionProcessCodeGridData = this.inspectionProcessCodeGridData.filter(record => this.domain.processCodeByOperationStep.processCode != record.processCode);
            this.domain.processCodeByOperationStep = null;
        }
    }

    addProcessCodesToInspectionProcessCode ( selectedProcessCodeRows ) {
        if ( selectedProcessCodeRows ) {
            let isProcessCodeExist = false;
            let duplicateProcessCode = "";
            parentLoop: for ( let j = 0;j < selectedProcessCodeRows.length;j++ ) {
                for ( let i = 0;i < this.inspectionProcessCodeGridData.length; i++ ) {
                    if ( selectedProcessCodeRows[j].processCode == this.inspectionProcessCodeGridData[i].processCode ) {
                        isProcessCodeExist = true;
                        duplicateProcessCode = selectedProcessCodeRows[j].processCode;
                        break parentLoop;
                    }
                }
            }

            if ( isProcessCodeExist ) {
                this.showMessageBox("DUPLICATE_PROCESS_CODE", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                for ( let i = 0;i < selectedProcessCodeRows.length;i++ ) {
                    let element = {
                        "ipsn":             0,
                        "processCode":      selectedProcessCodeRows[i].processCode,
                        "businessUnit":     this.userData.businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "ipRecordToProcPk": 0,
                        "processDesc":      selectedProcessCodeRows[i].processDesc,
                        "processSpec":      selectedProcessCodeRows[i].processSpec,
                        "customerApproval": selectedProcessCodeRows[i].customerApproval,
                        "specialProcess":   selectedProcessCodeRows[i].specialProcess,
                        "canDelete":        true
                    };
                    this.inspectionProcessCodeGridData.push( element );
                }
            }
        }
    }

    getIpInspectMessage () {
        return this.domain.ipInspectMessage;
    }
    getWorkOrderData() {
        let ipType = this.getIPType(this.newRec.typeCode);
        if (this.domain.locus != "SFE") {
            if (this.newRec.workOrder && this.workOrderModified) {
                let params = {
                    "workOrder":    this.newRec.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.ipInspectService.getWorkOrder(params).subscribe(data =>{
                    if (data.message) {
                        this.traceBySerialGridData = [];
                        if (ipType.woValidate == "V" || ipType.woValidate == "N") {
                            this.setIpInspectMessage( this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                            this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(()=> {
                                    this.warningClickOk();
                                });
                        }
                    } else {
                        this.traceBySerialGridData = [];
                        if (data.workOrder) {
                            this.setWorkOrderRelatedData(data.workOrder);
                            this.workOrderModified = false;
                           
                        }
                    }
                });
            }
        }
    }

    async partSubLoad() {
        if(!this.partNumberModified) {
            return;
        }
        let preventCreatingIP = await this.isPreventCreatingIpForHeldPart();
        if (!preventCreatingIP) {
            this.newRec.partDesc = null;
            this.newRec.partRevision = this.getPartRevForIp();
            this.autoFillProcessCodes();
            this.getPartNumberData();
            this.setFlagOfIpCreationValidation(true);
        } else {
            this.setFlagOfIpCreationValidation(false);
        }
    }

    getOperationCodeData() {
        let opProm;
        if(!lodash.isNil(this.previousOpCode) && this.previousOpCode === this.newRec.operationCode) {
            return;
        } else {
            this.previousOpCode = this.newRec.operationCode;
        }
        if ( this.newRec.operationCode && this.domain.locus != "SFE" ) {
            this.newRec.stepOrder = null;
            this.newRec.stepOrderSub = null;
            let oparm = {
                "operation":    this.newRec.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            opProm = firstValueFrom(this.ipInspectService.getOperation ( oparm )).then( data => {
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        setTimeout(() => {
                            $('#operationCode').focus();
                        }, 100);
                    });
                } else {
                    if (data.appliesToIp == 'T') {
                        this.autoFillProcessCodes();
                        this.populateStepSubStep();
                    } else {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_IP'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                            setTimeout(() => {
                                $('#operationCode').focus();
                            }, 100);
                        });
                    }
                }
            } );
        } else {
            this.clearProcessCodeListExceptBySteps();
        }

        if ( opProm ) {
            opProm.then ( data => {
                this.faiCheckAdjust();
            } );
        } else {
            this.faiCheckAdjust();
        }
    }

    openOperationCodeFindForm() {
        if ((this.myType && this.myType.filterOpcodeFindForm === 'T') && !isNullOrEmpty(this.newRec.workOrder)) {
            this.openStepOrderFindForm(true);
        } else {
            this.openOperationFind();
        }
    }

    openStepOrderFindForm(stepOrderFromOpCodeField?) {
        let apliesToFilter =  {
            "appliesToIp": stepOrderFromOpCodeField && this.myType && this.myType.filterOpcodeFindForm === 'T' ? 'T' : 'F'
        };
        let workOrder = this.newRec.workOrder;
        let operationCode = stepOrderFromOpCodeField ? null :  this.newRec.operationCode;

        setTimeout(() => {
            this.domain.stepOrderFindForm.loadComponent().then(element => {
                this.findFormLoaded.stepOrder = true;
                element.showFindForm(workOrder, operationCode, apliesToFilter);
            });
        }, 0);
    }

    operationCodeChanged() {
        this.populateStepSubStep();
    }

    openStepSubStepFindForm() {
        if (isNullOrEmpty(this.newRec) || isNullOrEmpty(this.newRec.workOrder)) {
            let warningMessage = this.getVariMessage('INVALID_OPERATION_ROUTING_COMBINATION');
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.openStepOrderFindForm();
        }
    }

    getProjectData() {
        if (!isNullOrEmpty(this.domain.inspectDetails.ipRec.project)) {
            let params = {
                "project":      this.domain.inspectDetails.ipRec.project,
                "businessUnit": this.userData.businessUnit
            };
            this.ipInspectService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.inspectDetails.ipRec.contract = projectList[0].contract;
                        }
                        this.domain.inspectDetails.ipRec.priority = projectList[0].priorityRating;
                        this.domain.inspectDetails.ipRec.projectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.inspectDetails.ipRec.priority = '';
                        this.domain.inspectDetails.ipRec.projectDesc = '';
                        this.domain.inspectDetails.ipRec.contract = '';
                    }
                }
            });
        }
    }
    onNotificationArrived(data) {
        // Issue 2407204: Optimistic Locking - Disable pessimistic lock UI notifications
        // if ( data.isLocked && data.lockedBy != this.userData.loginId) {
        //     this.setScreenViewOnly(true);
        //     let message = this.generateRecordLockInfoMessage(data);
        //     this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
        //     this.domain.lockedByOther = true;
        //     this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
        //     });
        // } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
        //     this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
        //     this.handleRecordLockForSameUserOnNotificationArrived(data, "IP", {
        //         "showPromptIfLockedInOtherSession": true,
        //         "messageDialogBoxService":          this.tipSharedService.messageDialogBoxService,
        //         "handleLockInOtherSession": () => {
        //             this.setScreenViewOnly(true);
        //             this.updateLockStatus(0, true);
        //         },
        //         "onClickOkInPrompt": () => this.clearRecordChanged()
        //     });
        // }
    }

    getNcRecordInfoAndNavigate ( ncNumber, businessUnit, loginId, ncsn ) {
        let reqParams = {
            "ncnumber":       ncNumber,
            "loginId":        loginId,
            "businessUnit":   businessUnit,
            "ncsn":           ncsn ? ncsn : 0,
            "siteCode":       null,
            "supplierNumber": null,
            "securityGroups": this.userData.securityGroups
        };
        this.ipInspectService.getNcRecord( reqParams )
            .subscribe( data => {
                if ( data.message ) {
                    this.setIpInspectMessage( data.message );
                    this.tipSharedService.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(()=> {
                        this.warningClickOk();
                    });
                } else {
                    this.navigateToCreate( data );
                }
            } );
    }

    clearRecordChanged() {
        this.isInitiating = false;
    }

    navigateToCreate ( ncData ) {
        let params = {
            "ncData": ncData ,
            "stateToReturn": null
        };
        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution")) {
            this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy'], params);
            // this.tipSharedService.rootScope.$broadCast('UPDATE_STEP_NC_STATUS');
            this.domain.dispatchEvent('UPDATE_STEP_NC_STATUS');
        } else {
            params.stateToReturn = this.tipSharedService.stateInfoService.stateInfo.currentState;
            this.navigate(['/app/nonconformance/ncdiscrepancy'], params);
        }
    }

    createNewNCFromIP ( ncNumber, inspectionData, nonconformanceListDto, selectedNcType, acceptedAllWarnings? ) {
        this.loadCustomElementsforNC().then(() => {
            this.loadCustomElementsDataforNC().then(() => {
                this.saveCustomElementsAttachment().then(() => {
                    this.domain.newNcFromIP = [ ncNumber, inspectionData, nonconformanceListDto, selectedNcType ];
                    let ncQtyNc = 0;
                    let ncLotQty = 0;
                    let ncInspQty = 0;
                    if (nonconformanceListDto.traceableElements && nonconformanceListDto.traceableElements.length > 0) {
                        for (let element of nonconformanceListDto.traceableElements) {
                            ncQtyNc = ncQtyNc + element.quantity;
                        }
                    } else {
                        ncQtyNc = nonconformanceListDto.ncQty;
                    }
                    ncInspQty = nonconformanceListDto.inspectionQty;
                    ncLotQty = nonconformanceListDto.lotQty;
                    let ncRecordParams = {
                        "loginId":                 this.userData.loginId,
                        "isLotControlled":         nonconformanceListDto.lotControlled,
                        "isNcCreating":            true,
                        "isNcUpdating":            false,
                        "userAcceptedAllWarnings": (acceptedAllWarnings ? true : false),
                        "isSerialized":            nonconformanceListDto.isSerialized,
                        "businessUnit":            inspectionData.ipRec.businessUnit,
                        "ncsn":                    0,
                        "nonconformance":          {
                            "ncType":               selectedNcType.typeCode,
                            "typeRev":              selectedNcType.typeRev,
                            "ncStatus":             'NEW',
                            "businessUnit":         inspectionData.ipRec.businessUnit,
                            "ncNcnumber":           '', //This is valid only if NC is created from NC
                            "ncRecNum":             '',
                            "ncPn":                 inspectionData.ipRec.partNumber ? inspectionData.ipRec.partNumber : '',
                            "ncPnRev":              inspectionData.ipRec.partRevision ? inspectionData.ipRec.partRevision : '',
                            "partDescription":      inspectionData.ipRec.partDesc ? inspectionData.ipRec.partDesc : '',
                            "ncSupplier":           inspectionData.ipRec.supplier ? inspectionData.ipRec.supplier : '',
                            "siteCode":             '',
                            "workOrder":            inspectionData.ipRec.workOrder ? inspectionData.ipRec.workOrder : '',
                            "ncCommodity":          inspectionData.ipRec.commRefNum ? inspectionData.ipRec.commRefNum  : '',
                            "ncContract":           inspectionData.ipRec.contract ? inspectionData.ipRec.contract : '',
                            "ncModelNumber":        '',
                            "ncProject":            inspectionData.ipRec.project ? inspectionData.ipRec.project : '',
                            "ncPo":                 '',
                            "ncQtyNc":              ncQtyNc,
                            "ncLotQty":             ncLotQty,
                            "ncQtyInsp":            ncInspQty,
                            "ncLn":                 0, //PO Line Number
                            "releaseNum":           0,
                            "mslLevel":             '',
                            "ncPartCriticality":    inspectionData.ipRec.partCriticalityCode ? inspectionData.ipRec.partCriticalityCode : '',
                            "ncPriority":           '',
                            "modLinkFrom":          "IP",
                            "modLinkSn":            inspectionData.ipRec.ipsn,
                            "ncWhoResp":            this.userData.loginId,
                            "ncLocation":           inspectionData.ipRec.location ? inspectionData.ipRec.location : '',
                            "ncFactoryCode":        inspectionData.ipRec.factoryCode ? inspectionData.ipRec.factoryCode : '',
                            "fracasIdentifier":     inspectionData.ipRec.fracasIdentifier ? inspectionData.ipRec.fracasIdentifier : '',
                            "ncProgramcode":        nonconformanceListDto.programCode ? nonconformanceListDto.programCode : '',
                            "ncSummary":            '',
                            "ncBuyer":              '',
                            "ncSupPn":              inspectionData.ipRec.supplierPartNumber ? inspectionData.ipRec.supplierPartNumber : '',
                            "mfgPartNumber":        inspectionData.ipRec.mfgPartNumber ? inspectionData.ipRec.mfgPartNumber : '',
                            "ncDrawNum":            inspectionData.ipRec.drawingNumber ? inspectionData.ipRec.drawingNumber : '',
                            "ncDrawRev":            inspectionData.ipRec.drawingRev ? inspectionData.ipRec.drawingRev : '',
                            "workCenter":           inspectionData.ipRec.workCenter ? inspectionData.ipRec.workCenter : '',
                            "planner":              inspectionData.ipRec.partPlanner ? inspectionData.ipRec.partPlanner : '',
                            "lotNumber":            '',
                            "productGroup":         inspectionData.ipRec.productGroup ? inspectionData.ipRec.productGroup : '',
                            "productSubgroup":      inspectionData.ipRec.productSubgroup ? inspectionData.ipRec.productSubgroup : '',
                            "customerNumber":       inspectionData.ipRec.customerNumber ? inspectionData.ipRec.customerNumber : '',
                            "salesOrderNumber":     inspectionData.ipRec.salesOrderNumber ? inspectionData.ipRec.salesOrderNumber : '',
                            "salesOrderLineNumber": inspectionData.ipRec.salesOrderLineNumber ? inspectionData.ipRec.salesOrderLineNumber : '',
                            "workSupervisor":       inspectionData.ipRec.workSupervisor ? inspectionData.ipRec.workSupervisor : '',
                            "operationCode":        inspectionData.ipRec.operationCode ? inspectionData.ipRec.operationCode : '',
                            "stepOrder":            inspectionData.ipRec.stepOrder,
                            "stepOrderSub":         inspectionData.ipRec.stepOrderSub,
                            "ncToolNum":            '',
                            "gtCommRefNum":         '',
                            "ncToolDesc":           ''
                        },
                        "serialMaster":                               nonconformanceListDto.traceableElements,
                        "customElementsData":                         [],
                        "fromModuleName":                             "IP",
                        "hasFlowOverData":                            true,
                        "defects":                                    nonconformanceListDto.defects,
                        "isFromSFE":                                  true,
                        "isIPReinspect":                              (inspectionData.ipRec.reinspect == "T" ? true : false),
                        "preventPopulatingFactoryCodeFromPartNumber": true,
                    };
                    if (this.customElementsDataforNC && this.customElementsDataforNC.length > 0) {
                        ncRecordParams.customElementsData = this.customElementsDataforNC;
                    }

                    let ncDataInfo = {
                        "ncRecordParams":              ncRecordParams,
                        "parentLines":                 "",
                        "selectedLetters":             "",
                        "letterFieldName":             "",
                        "selectLinesNotSerialNumbers": false,
                        "selectedFailedCriteria":      "",
                        "parentRecord":                "",
                        "transactionList":             nonconformanceListDto.transactionList
                    };
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution")) {
                        setTimeout(() => {
                            this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencidentification'], { "ncType": selectedNcType, "stateToReturn": this.tipSharedService.stateInfoService.stateInfo.currentState, "fromModule": "IP", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
                        }, 0);
                    } else {
                        setTimeout(() => {
                            this.navigate(['/app/nonconformance/ncidentification'], { "ncType": selectedNcType, "stateToReturn": this.tipSharedService.stateInfoService.stateInfo.currentState, "fromModule": "IP", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
                        }, 0);
                    }
                });
            });
        });
    }

    loadCustomElementsforNC () {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : 0,
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   "ipInspectIdent"
        };
        // this.customDataCaptureView = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.ipInspectService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (!message) {
                    this.customDataDivArrayforNC = [];
                    if (data.elements && data.elements.length > 0) {
                        for (let i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].canFlowOver == "T") {
                                this.customDataDivArrayforNC.push(data.elements[i].elementId);
                            }
                        }
                    }
                }
                return Promise.resolve([]);
            });
        } else {
            return Promise.resolve([]);
        }
    }

    loadCustomElementsDataforNC() {
        // this.ipInspectIdent = {};
        //No need to call if there are no custom elements in screen
        this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn;
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn
            && this.customDataDivArrayforNC && this.customDataDivArrayforNC.length > 0) {
            let params: IpCustomDataGetRequestDTO = {
                "elementId":    this.customDataDivArrayforNC,
                "ipsn":         this.domain.inspectDetails.ipRec.ipsn,
                // "screenName":   "ipInspectIdent",
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
            };
            return firstValueFrom(this.ipInspectService.getSavedCustomElementDataForIp(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.getVariMessage(message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.customElementsDataforNC = data.customElementsData;
                    }
                }
                return Promise.resolve([]);
            });
        } else {
            return Promise.resolve([]);
        }
    }

    saveCustomElementsAttachment() {
        if (this.customElementsDataforNC && this.customElementsDataforNC.length > 0) {
            let processPromiseList = [];
            for (let index = 0; index < this.customElementsDataforNC.length; index++) {
                this.attachmentGrp = 0;
                if (this.customElementsDataforNC[index].attachmentGrp > 0) {
                    let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsDataforNC[index], "IP").then(()=>{
                        this.customElementsDataforNC[index].attachmentGrp = this.attachmentGrp;
                    });
                    processPromiseList.push(promise);
                }
            }

            return Promise.all(processPromiseList).then(()=>{
                return Promise.resolve([]);
            });
        } else {
            return Promise.resolve([]);
        }
    }

    copyAttachmentGrpFrmCustomData (element, moduleType) {
        let customDataFromAttachSettings  = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
        let customDataToAttachSettings = {
            "moduleType":    "NC",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "NC";
        customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

        let responsePromise = Promise.resolve();
        if ( customDataFromAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = customDataFromAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = customDataFromAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = customDataFromAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = customDataToAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = customDataToAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = customDataToAttachSettings.attachmentGrp;

            responsePromise = firstValueFrom(this.ipInspectService.copyAttachments( copyAttachmentsDTO ))
                .then( data => {
                    this.attachmentGrp = data;
                } );
        }
        return responsePromise;
    }

    updateNC ( defects, traceableElements, nonconformanceListDto, ncStatus, ncNumber, businessUnit, loginId, ipsn, inspectionData, selectedNcType ) {
        if ( ncStatus == "NEW" ) {
            //if we are updating a status NEW NC, there is no need to reverse, just add the new defects and serials and open the NC Create screen
            this.ipInspectService.appendToNonconformance( ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, inspectionData.ipRec.operationCode, inspectionData.ipRec.stepOrder, inspectionData.ipRec.stepOrderSub ).subscribe( response =>{
                if ( response ) {
                    this.getNcRecordInfoAndNavigate( ncNumber, businessUnit, loginId, nonconformanceListDto.ncsn );
                    // this.navigateToCreate(null, nonconformanceListDto, null, inspectionData, selectedNcType);
                }
            } );
        } else {
            //if we are updating a non-NEW NC, we need to reverse the NC to status NEW, then add the new defects and serial, then opent the NC Create screen
            this.ipInspectService.reverseNonconformance( ncNumber, businessUnit, loginId ).subscribe( response =>{
                if ( response ) {
                    this.ipInspectService.appendToNonconformance( ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, inspectionData.ipRec.operationCode, inspectionData.ipRec.stepOrder, inspectionData.ipRec.stepOrderSub ).subscribe( response2 =>{
                        this.getNcRecordInfoAndNavigate( ncNumber, businessUnit, loginId, nonconformanceListDto.ncsn );
                        // this.navigateToCreate(null, nonconformanceListDto, null, inspectionData, selectedNcType);
                    } );
                }
            } );
        }
    }

    opStepBlurred() {
        if (this.stepChanged) {
            this.getWoOpStep();
            this.stepChanged = false;
        }
    }

    getWoOpStep() {
        let params: GetGWorkOrderOperationStepsListRequestDTO = {
            "workOrder":     this.newRec.workOrder,
            "operationCode": this.newRec.operationCode,
            "stepOrder":     this.newRec.stepOrder,
            "stepOrderSub":  this.newRec.stepOrderSub,
            "businessUnit":  this.userData.businessUnit
        };
        return firstValueFrom(this.ipInspectService.getWorkOrderOperationStepsListFindForm(params)).then(data => {
            if (data) {
                if ( data.operationCode != null && data.operationCode !== "") {
                    this.newRec.operationCode = data.operationCode;
                }
                if ( data.stepOrder != 0 ) {
                    this.newRec.stepOrder = data.stepOrder;
                }
                if ( data.stepOrderSub != 0 ) {
                    this.newRec.stepOrderSub = data.stepOrderSub;
                }
                if ( this.newRec && (this.newRec.lotQty == 0 || this.newRec.lotQty == null) ) {
                    this.newRec.lotQty = data.stepQty ? data.stepQty : this.newRec.lotQty;
                } else if (this.newRec && this.newRec.lotQty && data.stepQty && (this.newRec.lotQty > data.stepQty)) {
                    this.newRec.lotQty = data.stepQty;
                }
                // Store the work order step quantity for validation
                if (data.stepQty) {
                    this.setStepQty(data.stepQty);
                }
                this.operationStepChanged();
                this.stepChanged = false;
            }
        });
    }

    setStepQty(stepQty: number) {
        this.domain.stepQty = stepQty ? stepQty : this.domain.woInfo ? this.domain.woInfo.orderQty : null;
    }

    locationCodeOrFactoryCodeChanged(): void {
        this.isValidFactoryAgainstLocation(this.newRec.factoryCode, this.newRec.location).then(valid => {
            if (!valid) {
                this.newRec.factoryCode = "";
            }
        });
    }

    isValidFactoryAgainstLocation(factoryCode: string, locateCode: string): Promise<boolean> {
        return new Promise((resolve, reject) => {
            if (this.myType?.useLocationFactoryRel == "T" && lodash.size(factoryCode) && lodash.size(locateCode)) {
                let params: LocationCodeListRequestDTO = {
                    locateCode:     locateCode,
                    businessUnit:   this.userData.businessUnit
                }
                this.ipInspectService.getLocationFactoryRelList(params).subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        reject(false);
                    } else {
                        let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList ?? [];
                        let exist: boolean = relations.some(rel => rel.factoryCode == factoryCode);
                        if (!exist) {
                            this.showMessageBox("FACTORY_INVALID_AGAINST_LOCATION", this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        } else {
                            resolve(true);
                        }
                    }
                });
            } else {
                resolve(true)
            }
        });
    }

    showMessageBox(msg: string, modalMode: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), modalMode);
    }

    setMeasurementFailed(inpectionCriteriaList: InspectionSaveCritDTO[]): void {
        for (let row of inpectionCriteriaList) {
            if (row.measurementType == "V") {
                if ((row.measure != null || row.dataCollection || row.dateCapture) && this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.toleranceType, row.validateAlphanumVal, row.alphaNumericTarget, row.dataCollection, row.dateCapture)) {
                    row.isMeasurementFailed = false;
                } else if (row.measure != null || (row.validateAlphanumVal == 'T' && row.dataCollection)) {
                    row.isMeasurementFailed = true;
                }
            }
        }
    }

    isMeasurementPass(measure: number, specMin: number, specMax: number, toleranceType: string, validateAlphanumVal: string, alphaNumericTarget: string, dataCollection: string, dateCapture: Date): boolean {
        let measurementPass = true;
        if (toleranceType == null) toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M": // Strict
                measurementPass = ((specMin <= measure) && (measure <= specMax)); // || (measure == target);
                break;
            case "N": //Min only
                measurementPass = (measure >= specMin); // || (measure == target);
                break;
            case "X": //Max only
                measurementPass = (measure <= specMax); // || (measure == target);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            case "A":
                if (validateAlphanumVal == 'T') {
                    if (alphaNumericTarget) {
                        measurementPass = dataCollection === alphaNumericTarget;
                    } else {
                        measurementPass = true;
                    }
                } else {
                    measurementPass = dataCollection ? true : false;
                }
                break;
            case "K":
                measurementPass = dateCapture ? true : false;
                break;
            default:
                // TODO: Fix hlog usage - $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    valChanged(): void {
        this.domain.setFlagChange( true );
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.lockedSn != this.domain.inspectDetails.ipRec.ipsn) {
            this.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
        }
    }

    openPartCriticalityFindForm(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.partCriticalityCodeFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    partCriticalityFindFormGridClickOK(selectedRows: PartCriticalityFindFormEvent): void {
        if (selectedRows && selectedRows[0].partCriticalityCode) {
            if (this.domain.eventScope == "ipCreateModal") {
                this.newRec.partCriticalityCode = selectedRows[0].partCriticalityCode;;
            } else {
                this.domain.inspectDetails.ipRec.partCriticalityCode = selectedRows[0].partCriticalityCode;;
                this.valChanged();
            }
        }
    }

    openProdGroupFind(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.productGroupFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    productGroupFindFormGridClickOK(selectedRows: ProductGroupFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.eventScope == "ipCreateModal") {
                this.newRec.productGroup = selectedRows[0].productGroup;;
            } else {
                this.domain.inspectDetails.ipRec.productGroup = selectedRows[0].productGroup;;
                this.valChanged();
            }
        }
    }

    openProdSubGroupFind(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.productSubGroupFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    productSubGroupFindFormGridClickOK(selectedRows: ProductSubGroupFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.eventScope == "ipCreateModal") {
                this.newRec.productSubgroup = selectedRows[0].productSubgroup;;
            } else {
                this.domain.inspectDetails.ipRec.productSubgroup = selectedRows[0].productSubgroup;;
                this.valChanged();
            }
        }
    }

    openCustomerFind(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.customerFindForm.loadComponent().then(element => {
            element.showFindForm("IP", false);
        });
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.eventScope == "ipCreateModal") {
                this.newRec.customerNumber = selectedRows[0].customer;
                this.newRec.customerName = selectedRows[0].customerName;
            } else {
                this.domain.inspectDetails.ipRec.customerNumber = selectedRows[0].customer;
                this.domain.inspectDetails.ipRec.customerName = selectedRows[0].customerName;
                this.valChanged();
            }
        }
    }

    openFracasIdentifierFindForm(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.fracasIndentifierFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    fracasIdentifierFindFormGridClickOK(selectedRows: fracasIdentifierFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].fracasIdentifier) {
            if (this.domain.eventScope == "ipCreateModal") {
                this.newRec.fracasIdentifier = selectedRows[0].fracasIdentifier;;
            } else {
                this.domain.inspectDetails.ipRec.fracasIdentifier = selectedRows[0].fracasIdentifier;;
                this.valChanged();
            }
        }
    }

    findPlanner(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.focusId = 'partPlanner';
        this.domain.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    findSuper(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.focusId = 'workSupervisor';
        this.domain.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.eventScope == "ipCreateModal") {
                this.newRec[this.domain.focusId] = selectedRows[0].loginId;;
            } else {
                this.domain.inspectDetails.ipRec[this.domain.focusId] = selectedRows[0].loginId;;
                this.valChanged();
            }
        }
    }

    openSupPartFindForm(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.focusId = 'supplierPartNumber';
        this.domain.alternatePartFindForm.loadComponent().then(element => {
            element.showFindForm(false, this.domain.eventScope == "ipCreateModal" ? 
                                        this.newRec.partNumber : 
                                        this.domain.inspectDetails.ipRec.partNumber);
        });
    }

    openMfgPartFindForm(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.focusId = 'mfgPartNumber';
        this.domain.alternatePartFindForm.loadComponent().then(element => {
            element.showFindForm(false, this.domain.eventScope == "ipCreateModal" ? 
                                        this.newRec.partNumber : 
                                        this.domain.inspectDetails.ipRec.partNumber);
        });
    }

    alternatePartGridClickOK(selectedRows: AlternatePartFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            if (selectedRows[0][this.domain.focusId]) {
                if (this.domain.eventScope == "ipCreateModal") {
                    this.newRec[this.domain.focusId] = selectedRows[0][this.domain.focusId];
                } else {
                    this.domain.inspectDetails.ipRec[this.domain.focusId] = selectedRows[0][this.domain.focusId];
                    this.valChanged();
                }
            }
        }
    }

    drilldownStartedBy(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.infoDrillDown.loadComponent().then(element => {
            element.showInfoDrilldown(this.vari[0].STARTED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.eventScope == "ipCreateModal" ? 
                                this.newRec.startedBy : 
                                this.domain.inspectDetails.ipRec.startedBy,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    drilldownWorkSupervisor(event?: Event, element?: TipQaUiElement): void {
        this.domain.eventScope = lodash.get(element, "dataSource.eventScope", null);
        this.domain.infoDrillDown.loadComponent().then(element => {
            element.showInfoDrilldown(this.vari[0].WORK_SUPERVISOR, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.eventScope == "ipCreateModal" ? 
                                this.newRec.workSupervisor : 
                                this.domain.inspectDetails.ipRec.workSupervisor,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    ipTypeEllipsisClicked(event: MouseEvent): void {
        if (event.button === 0) {
            this.openIpTypeFind();
        }
    }

    openIpTypeFind(): void {
        this.preventIpTypeValiadtion = true;
        this.domain.ipTypeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    ipTypeFindFormGridClickOK(rowData: ipTypeFindFormEvent): void {
        this.preventIpTypeValiadtion = false;
        if (rowData && rowData.length > 0) {
            this.newRec.typeCode = rowData[0].typeCode;
            this.typeCodeShift();
        }
    }

    ipTypeFindFormGridClickCancel(): void {
        this.preventIpTypeValiadtion = false;
        $('#typeCode').trigger('focus');
    }

    partNumberChanged() {
        this.partNumberModified = true;
    }

    getPartRevForIp(): string {
        return lodash.get(this.newRec, "partRevision", null);
    } 

    override hasUnsavedChanges(): boolean {
        $log.info("IP hasUnsavedChanges called - flagChange:", this.domain.getFlagChange());

        // Check if flagChange is set (indicates unsaved changes)
        if (this.domain.getFlagChange()) {
            $log.info("IP has unsaved changes - flagChange is true");
            return true;
        }

        // Check if inspection details have been modified
        if (this.domain.inspectDetails && this.domain.origDetails) {
            const hasDataChanges = !lodash.isEqual(this.domain.inspectDetails, this.domain.origDetails);
            $log.info("IP data comparison - hasDataChanges:", hasDataChanges);
            if (hasDataChanges) {
                $log.info("IP form has unsaved changes detected via data comparison");
                return true;
            }
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking IP records on confirmed exit");
        if (this.domain.inspectDetails?.ipRec?.ipsn && this.domain.lockedSn !== 0) {
            this.unlockIP(true);
        }
    }
}
