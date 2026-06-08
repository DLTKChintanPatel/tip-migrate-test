import lodash from 'lodash';
import $log from 'hlog';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { AmRecordAndDescriptionDTOModified, AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from '../../utils/dateUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { AuditListResultDTO } from 'src/sm_client/app/common/dataservice/dto/auditListResultDTO.model';
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { ElementSpecificDataDTO } from 'src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { AmTypeDomain } from '../auditAdministration/amType/amType.domain';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { AmCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amCustomDataGetRequestDTO.model';
import { AmCustomData } from 'src/sm_client/app/common/dataservice/domain/amCustomData.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { EnableCustomDataCaptureRequestDTO } from 'src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { AmCustomDataSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amCustomDataSaveRequestDTO.model';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { RecordLockStatusDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model';
import { PopupAdditionalParamsType } from 'src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component';
import { AmRecord } from 'src/sm_client/app/common/dataservice/domain/amRecord.model';

export class AuditProcessCommonController extends BaseComponentController {
    isAmSchedulingDisabled: boolean;
    customElementData = signal<any>({});
    refreshDataSource = signal<number>(0);
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    adminDrawerView = signal<TipQaUiElement[]>([]);
    isFromAmUIConfig: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    amTypeDomain: AmTypeDomain;
    zoomMemoForm = signal<TipZoomMemoFormComponent>(null);
    zoomElement = signal<TipQaUiElement>(null);
    recordLockIsProcessing: boolean;

    constructor(public name: string, public auditProcessService: AuditProcessService, public domain: AuditProcessDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        if (this.userData.menuAccessMap.AMfrmAmType472 && this.userData.menuAccessMap.AMfrmAmType472.accessType) {
            this.domain.userHasViewAccessAmType.set(this.userData.menuAccessMap.AMfrmAmType472.accessType == 'E' ? true : false);
        } else {
            this.domain.userHasViewAccessAmType.set(true);
        }
        this.recordLockIsProcessing = false;
    }

    setPwadmin() {
        if (objectIsEmpty(this.domain.amPwadmin)) {
            return firstValueFrom(this.auditProcessService.getAMPwadmin()).then(data => {
                // TODO: Fix hlog usage - $log.info('get AMPWADMIN: ', data);
                if (data.message) {
                    this.navigate(['/error'], { "data": data.message});
                } else {
                    this.domain.setAmPwadmin(data.pwadmin);
                    this.isAmSchedulingDisabled = true;
                    if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") {
                        this.isAmSchedulingDisabled = false;
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    setHeaderInfo(rowData: AuditListResultDTO) {
        if (rowData) {
            this.domain.sequenceNumber.set(rowData.amsn);
            this.domain.revision.set(rowData.revision);
            this.domain.auditType.set(rowData.auditType);
            this.domain.auditStatus.set(rowData.auditStatus);
            this.domain.businessUnit.set(rowData.businessUnit);
            this.domain.assignedTo.set(rowData.assignedTo);
            this.domain.dateAuditDue.set(dateToFrmtDate(rowData.scheduledDate));
        }
    }

    clearHeaderInfo() {
        this.domain.sequenceNumber.set(null);
        this.domain.revision.set(null);
        this.domain.auditType.set("");
        this.domain.auditStatus.set("");
        this.domain.businessUnit.set("");
        this.domain.assignedTo.set("");
        this.domain.dateAuditDue.set("");
    }

    navigateToIdentification(params) {
        this.navigate(['/app/auditprocess/auditidentification'], params);
    }

    setRecord(record) {
        this.setHeaderInfo(record);
        this.domain.setSelectedListRow(record);
        this.domain.setAuditIdentificationParams(record);
        this.domain.setAuditResultsParams("");
    }

    lockAuditRecord(amsn: number): Promise<RecordLockStatusDTO> {
        if (this.domain.lockedSn() != this.domain.amRecord.amsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockAudit(amsn).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockAudit(lockSn: number) {
        if (lockSn) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "AM"
            };
            return firstValueFrom(this.auditProcessService.lockRecord(params)).then( result => {
                if ( result && result.lockStatus) {
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage.set(this.generateRecordLockInfoMessage(result.lockStatus));
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("AM", lockSn).then(() => {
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
                        this.updateLockStatus(0, true);
                    }

                    return result.lockStatus;
                }
                return null;
            });
        }
    }

    subscribeRecordLockUpdate(record: AmRecordAndDescriptionDTOModified) {
        if (this.notificationService) {
            if (record && record.amsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("AM" + record.amsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("AM" + record.amsn + this.userData.businessUnit, this);
        }
    }

    canEditThisRecord(record: AmRecordAndDescriptionDTOModified) {
        let setup = this.domain.amPwadmin;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.amsn && setup.alwAssignedToEditOnly == 'T' && currentLoginId != record.assignedTo);
    }

    loadFracasIdentifier() {
        let params: BaseRequestDTO = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList.length <= 0) {
            return this.auditProcessService.getFracasIdentifierList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.fracasIdentifierList = data.fracasIdentifierStringList;
                }
            });
        }
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage.set(lodash.cloneDeep(message));
            this.domain.lockedByOther.set(true);
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage.set(this.generateRecordLockInfoMessage(data));
            this.handleRecordLockForSameUserOnNotificationArrived(data, "AM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.tipSharedService.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        } else {
            this.domain.lockedByOther.set(false);
        }
    }

    clearRecordChanged() {
        this.domain.recordChanged.set(false);
    }

    protected isSegmentLabelEditAllowed(): boolean {
        return this.isFromAmUIConfig;
    }

    /**
     * Resets segmentLabelEditEnabled on all elements in the given views.
     * Called after processUILayoutString() because mergeUiLayout() may restore
     * a stale segmentLabelEditEnabled:true from saved layout JSON.
     */
    protected resetSegmentLabelEditEnabled(views: TipQaUiElement[][]): void {
        const allowed = this.isSegmentLabelEditAllowed();
        views.forEach(view => {
            if (view) {
                view.forEach(element => {
                    if (element.isCustomElement) {
                        element.segmentLabelEditEnabled = allowed;
                        if (!allowed) {
                            element.onSegmentLabelEdit = undefined;
                        }
                    }
                });
            }
        });
    }

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "AM"
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent): void {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true, true);
                    this.adminDrawerView.update(view => [...view, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.amTypeDomain.recordEdited = true;
                    this.amTypeDomain.saveDataDisable = false;
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements(): Promise<void> {
        let auditType = this.domain.getAmType();
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     auditType.amTypeKey,
            "moduleRev":    auditType.typeRev,
            "moduleSn":     this.domain.amRecord ? this.domain.amRecord.amsn : 0,
            "businessUnit": this.domain.amRecord ? this.domain.amRecord.businessUnit : "",
            "moduleName":   "AM",
            "screenName":   this.name
        };
        this.customElementData.set({});
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.auditProcessService.getAllCustomElements(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            let index = this.adminDrawerView().findIndex(element => element.id === data.elements[i].elementId);
                            if (index === -1) {
                                this.adminDrawerView.update(view => [...view, data.elements[i]]);
                            }
                            this.prepareElementToDisplay(data.elements[i], this.tipSharedService.stateInfoService.getCurrentState().includes('amtypeuiconfig'), index === -1);
                        }
                        this.refreshDataSource.update(v => v + 1);
                    }
                }
            });
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(element: CustomElementDTO, isFieldsReadOnly: boolean, isAdminDrawerElement: boolean) {
        const elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldsReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.updateAmType(this);
            };
        }

        if (this.name == "auditIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }

        if (this.isFromAmUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateAmType(this);
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }

        if (this.name == "auditIdentification") {
            elementToView.isFlowOverIconVisible = true;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (let key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSource = this.customElementData();
        elementToView.ngChangeEvent = this.dataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData.update(data => ({...data, [elementToView.bindValue]: elementToView.defaultSelectedOption}));
        } else {
            this.customElementData.update(data => ({...data, [elementToView.bindValue]: null}));
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea' || elementToView.elementType === 'attachmentbarWithTextareaAndButton') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldsReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
        if(isFieldsReadOnly){
            uiLayoutUtils.updateVlidationIconAndFlowOverIconStatus(elementToView, isAdminDrawerElement);
        }
        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    getAttachmentSettings(isFieldsReadOnly: boolean) {
        let attachmentSetting = {
            "isViewOnly":          isFieldsReadOnly,
            "moduleType":          "AM",
            "canInsertAttachment": isFieldsReadOnly,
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

    /**Get custom element data from DB */
    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }

        if (this.domain.amRecord && this.domain.amRecord.amsn && elementIdList.length > 0) {
            let params: AmCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "amsn":         this.domain.amRecord.amsn,
                "screenName":   this.name,
                "businessUnit": this.domain.amRecord.businessUnit
            };
            return this.auditProcessService.getSavedCustomElementDataForAm(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
                this.refreshDataSource.update(v => v + 1);
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: AmCustomData[]) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for (let value of this.lookUpUIElementById.values()) {
                    if ( dataFromDb[i].elementId == value.elementId ) {
                        // The customElementData.update() calls below create a new object via spread, but the
                        // template binds to element.dataSource[key] (a stale reference captured in
                        // prepareElementToDisplay). Mutate dataSource in-place so the loaded value displays.
                        const writeToDataSource = (key: string | number, val: any) => {
                            if (value.dataSource) {
                                value.dataSource[key] = val;
                            }
                        };
                        switch ( value.elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: dataFromDb[i].textValue}));
                                writeToDataSource(dataFromDb[i].elementId, dataFromDb[i].textValue);
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                            case 'attachmentbarWithTextareaAndButton':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData.update(customData => ({...customData, [dataFromDb[i].elementId]: data.text}));
                                        value.memoTextOriginal = lodash.cloneDeep(this.customElementData()[dataFromDb[i].elementId]);
                                        writeToDataSource(dataFromDb[i].elementId, data.text);
                                        // Fire a second refresh AFTER the mutation so tip-qa-ui re-renders with
                                        // the correct value (the first refreshDataSource.update at the end of the
                                        // subscribe callback fires before this async .then() resolves).
                                        this.refreshDataSource.update(v => v + 1);
                                    });
                                } else {
                                    this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: ""}));
                                    writeToDataSource(dataFromDb[i].elementId, "");
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: dataFromDb[i].numberValue}));
                                writeToDataSource(dataFromDb[i].elementId, dataFromDb[i].numberValue);
                                break;
                            case 'date':
                            case 'datetime':
                                const dateVal = frmtDateToDate( dataFromDb[i].dateValue );
                                this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: dateVal}));
                                writeToDataSource(dataFromDb[i].elementId, dateVal);
                                break;
                            case 'timeControlled':
                                const elapsed = dataFromDb[i].elapsedTime;
                                const startVal = frmtDateToDate( dataFromDb[i].startTime, true );
                                const endVal = frmtDateToDate( dataFromDb[i].endTime, true );
                                this.customElementData.update(data => ({
                                    ...data,
                                    [dataFromDb[i].elementId]: elapsed,
                                    [dataFromDb[i].elementId + 'ev2']: startVal,
                                    [dataFromDb[i].elementId + 'ev3']: endVal
                                }));
                                writeToDataSource(dataFromDb[i].elementId, elapsed);
                                writeToDataSource(dataFromDb[i].elementId + 'ev2', startVal);
                                writeToDataSource(dataFromDb[i].elementId + 'ev3', endVal);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number) {
        let chParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'AM',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.auditProcessService.getMemoText(chParams)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                //Sync the "Required" validation toggle (forceRequired) into isRequired before persisting
                if (value.forceRequired !== undefined && value.isRequired !== value.forceRequired) {
                    value.isRequired = value.forceRequired;
                    this.isCustomElementUpdated = true;
                }
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = (value.elementId) as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                spec.segmentLabel = value.segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let auditType = this.domain.getAmType();
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          auditType.amTypeKey,
                "moduleRev":         auditType.typeRev,
                "moduleName":        "AM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.auditProcessService.updateRecordsToElementsRelation(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    /**Save custom element data in DB*/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElementDataDto();
        if (this.domain.amRecord.amsn) {
            let params: AmCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "amsn":               this.domain.amRecord.amsn,
                "screenName":         this.name,
            };
            return firstValueFrom(this.auditProcessService.saveCustomElementDataForAm(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto() {
        let customElementDataDTO = [];
        const customData = this.customElementData();
        if (customData) {
            //TODO: Time duration element for AM
            const updates: any = {};
            for (let key in customData) {
                if (key.includes('ev2') && !customData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    updates[newKey] = "";
                }
                if (key.includes('ev3') && !customData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    updates[newKey] = "";
                }
            }
            if (Object.keys(updates).length > 0) {
                this.customElementData.update(data => ({...data, ...updates}));
            }
            const currentData = this.customElementData();
            for (let key in currentData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: any = {};
                    data.elementId = parseInt(key);
                    const element = this.lookUpUIElementById.get(data.elementId);
                    data.guiElementsFk = element.guiElementsPk;
                    // User input mutates element.dataSource[key] in-place via updateElementValue() in tip-qa-ui;
                    // the customElementData signal is not updated by the value-change binding and stays at the
                    // initial value set in prepareElementToDisplay. Read the live mutated dataSource with a
                    // fallback to currentData for the initial-load case.
                    const liveValue = element?.dataSource?.[key] ?? currentData[key];
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = liveValue;
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                        case 'attachmentbarWithTextareaAndButton':
                            data.memoText = liveValue;
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = liveValue != null ? Number(liveValue) : null;
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = liveValue ? dateToFrmtDateDetailedWithoutAmPm(liveValue, true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = currentData[key + 'ev2']? this.frmtDateDetailedToDate( currentData[key + 'ev2'], true ) : null;
                            // data.endTime = currentData[key + 'ev3']? this.frmtDateDetailedToDate( currentData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = currentData[key]? this.frmtDateDetailedToDate( currentData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    checkRecordLockStatus(lockSn: number) {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther());
        this.domain.lockedByOther.set(false);
        this.domain.recordLockStatusMessage.set("");
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "AM"
        };
        return firstValueFrom(this.auditProcessService.recordLockStatus(params)).then(data => {
            if (data) {
                if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage.set(this.generateRecordLockInfoMessage(data));
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage.set(this.generateRecordLockInfoMessage(data));
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("AM", lockSn).then(() => {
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
                        this.domain.isRecordRefreshing.set(true);
                        this.domain.dispatchEvent("RECORD_REFRESHED");
                    }
                    this.updateLockStatus(0, false)
                }

                return data;
            }

            return null;
        });
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number) {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.auditProcessService.updateRecordLockWithNewSession(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.recordLock) {
                this.updateLockStatus(data.recordLock.lockSn, false);
            }
        });
    }

    updateLockStatus(lockSn: number, lockByOther: boolean) {
        this.domain.lockedSn.set(lockSn);
        this.domain.lockedByOther.set(lockByOther);
    }

    markRecordChanged() {
        this.domain.recordChanged.set(true);
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.lang().RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }

    viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType, drilldownValue2?: string) {
        this.domain.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    drilldownValue2: drilldownValue2,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement.set(element);
        this.zoomMemoForm().openZoomMemoForm(element);
    }

    updateAmType(self: any) {
        // this is a placeholder method, the child class should implement this method
    }

    dataModified() {
        // this is a placeholder method, the child class should implement this method
    }

    setScreenViewOnly(value: boolean) {
        // this is a placeholder, this child class should implement this
    }

    setCaRequired(val) {
        this.domain.caRequired.set(val);
    }

    isReocredReadOnly(): boolean {
        if ( this.domain.lockedByOther() || this.domain.isAuditReadOnly()
            || ( this.domain?.getSelectedListRow()?.RStatus == "I")
            || (this.domain?.getSelectedListRow()?.businessUnit != this.userData.businessUnit)
            || (this.domain?.getSelectedListRow()?.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'T'
            && !(this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getSelectedListRow().assignedTo, "AM")))
            || (this.domain?.getSelectedListRow()?.auditStatus == "C" && (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F') )) {
            return true;
        }
        return false;
    }

    openAmPopup(popupId: number, isScreenViewOnly: boolean, amRecord: AmRecord, isRequired: boolean, additionalParams: PopupAdditionalParamsType) : Promise<string> {
        return new Promise((resolve, reject) => {
            this.domain.tipPopupComponent.loadComponent().then((element) => {
                let params = {
                    popupId: popupId,
                    screenIsViewOnly : isScreenViewOnly,
                    moduleSn : amRecord.amsn,
                    record : amRecord,
                    isRequired : isRequired,
                    additionalParams: additionalParams ? additionalParams : {}
                };
                element.openTipPopup(params);
                resolve('');
             });
        });
    }

    unlockAudit(cleanup?: boolean): void {
        if (!this.domain.lockedByOther() && this.domain.amRecord?.amsn) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       this.domain.amRecord.amsn,
                "moduleCode":   "AM"
            };
            $log.info('Unlocking audit record - params:', params);
            this.auditProcessService.unlockAudit(params, cleanup || false).subscribe();
            this.domain.lockedSn.set(0);
        }
    }

    override hasUnsavedChanges(): boolean {
        $log.info("Audit hasUnsavedChanges called - recordChanged:", this.domain.recordChanged());

        // Check if record has been modified
        if (this.domain.recordChanged()) {
            $log.info("Audit has unsaved changes - recordChanged flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking Audit records on confirmed exit");
        if (this.domain.amRecord?.amsn && this.domain.lockedSn() !== 0) {
            this.unlockAudit(true);
        }
    }
}
