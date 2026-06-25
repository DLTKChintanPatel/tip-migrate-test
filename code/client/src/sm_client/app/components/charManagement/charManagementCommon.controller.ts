import { Router } from '@angular/router';
'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CharManagementDomain } from './charManagement.domain';
import BaseComponentController from '../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate } from '../../utils/dateUtils';
import { isNullOrEmpty, isNullOrEmptyString, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GCharMangMentQueryDTO } from 'src/sm_client/app/common/dataservice/dto/gCharMangMentQueryDTO.model';
import { CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { map } from 'rxjs/operators';
import { CharManagementService } from './charManagement.service';
import { firstValueFrom } from '../../utils/observableUtils';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { GCharMngmntPartNumRel } from 'src/sm_client/app/common/dataservice/domain/gCharMngmntPartNumRel.model';

export class CharManagementCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    charManagementService: CharManagementService;
    domain: CharManagementDomain;
    gridListContainer: string;
    completedDrawingDeleteOrReactivate: boolean;
    inputElem: HTMLElement;
    fromModule: string;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    activeBubbleColor: string;

    constructor(name: string, charManagementService: CharManagementService, navigationService : NavigationService, charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, null, tipSharedService, router);
        this.charManagementService = charManagementService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = charManagementDomain;
    }

    onInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.CHAR_MANAGEMENT_LIST_CONTAINER;

        const hasRealParams = this.stateParams && this.stateParams.module;

        if (hasRealParams) {
            this.domain.userHasEditAccess = this.stateParams.accessType == 'E';
            this.fromModule = this.stateParams.module;
            this.domain.fromModule = this.fromModule;
        } else if (this.domain.fromModule) {
            this.fromModule = this.domain.fromModule;
        } else {
            this.domain.userHasEditAccess = this.userData.menuAccessMap.IPfrmIpCharacteristicManagement4.accessType == 'E';
            this.validateUnAuthorizedAccess("IPfrmIpCharacteristicManagement4");
            this.fromModule = "IP";
            this.domain.fromModule = "IP";
        }

        this.getIpRiSetup();
        this.completedDrawingDeleteOrReactivate = false;
    }

    create(): void {
        let self = this;
        //TODO: Duplication check
        if (this.inputElem == null) {
            this.inputElem = document.createElement("INPUT");
            this.inputElem.setAttribute("type", "file");
            this.inputElem.setAttribute("ng-model", "file");
            this.inputElem.setAttribute("multiple", "true");
            this.inputElem.addEventListener('change', function (evt: Event) {
                self.domain.fileRef = (evt.target as HTMLInputElement).files[0];
               if (!self.domain.fileRef.name.endsWith("pdf")) {
                    self.showWarningMessage("SELECTED_FILE_TYPE_NOT_SUPPORTED_SELECT_PDF");
                    self.cancelChanges();
                    return;
                }
                self.initNewRecord(self, self.domain.fileRef.name);
                (evt.target as HTMLInputElement).value = ''; 
                //self.inputElem.value = '';
            }, false);
        }
        this.inputElem.click();
    }

    initNewRecord(self, fileName) : void {
        let setupParams : any = this.domain.getIpRiSetup(this.fromModule);
        self.charManagementRecord = {
            "drawingNo":        "",
            "drawingRev":       "",
            "firstarticle":     "F",
            "lotByLot":         "T",
            "engineering":      "F",
            "periodicInsp":     "F",
            "appliesToCertify": "F",
            "sourceInsp":       "F",
            "planCode":         setupParams.sampMthdDflt ? setupParams.sampMthdDflt : "",
            "classification":   setupParams.dfltClassification ? setupParams.dfltClassification : "",
            "aql":              setupParams.aqlDflt ? setupParams.aqlDflt : "",
            "inspectionLevel":  setupParams.inspLevelDflt ? setupParams.inspLevelDflt : "",
            "isComplete":       "F",
            "periodType":       "N",
            "rStatus":          "A",
            "fileName":         fileName,
            "businessUnit":     self.userData.businessUnit,
            "sensitivityLevel": "M"
        };

        self.setOriginalSelectedRecord(self.domain.currentSelectedRecord);
        self.domain.currentSelectedRecord = lodash.cloneDeep(self.charManagementRecord);
        self.domain.newRecord = true;
        self.domain.recordEdited = true;
        self.domain.segmentsDetected = false;
        self.navigateToFormView({}, 'CREATE_NEW');
        self.domain.dispatchEvent('CREATE_NEW');
    }

    saveChanges() : void {
        this.domain.dispatchEvent('SAVE_RECORD');
    }

    saveDataCompleted(charManagementRecord, partNumberRelList) : void {
        this.resetEditFlags();
        if (!this.objectIsNullOrEmpty(charManagementRecord)) {
            if (this.domain.isDeletingOrReactivating) {
                this.domain.isDeletingOrReactivating = false;
            } else {
                this.updateSelectedListRow(charManagementRecord);
            }
            this.updateListGrid(charManagementRecord, partNumberRelList);
        }
        this.completedDrawingDeleteOrReactivate = false;
    }

    resetEditFlags() : void {
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
    }

    updateSelectedListRow(charManagementRecord) : void {
        let selectedListRow = this.domain.currentSelectedRecord;
        if (this.objectIsNullOrEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, charManagementRecord);
        let matchFunction = (cmRec1, cmRec2) =>  cmRec1.gCharManagementPk == cmRec2.gCharManagementPk;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), charManagementRecord, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), charManagementRecord, matchFunction);
        this.domain.currentSelectedRecord = selectedListRow;
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) : void {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    getCurrentGridRecords() : void {
        if (!this.domain.charManagementListGridData) {
            this.domain.charManagementListGridData = [];
        }
        return this.domain.charManagementListGridData;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        return this.domain.originalGridData;
    }

    navigateToFormView (alternateBroadcastMessage = null) : void {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('/app/charmanagement/charmanagementformview')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent(alternateBroadcastMessage);
            }
        } else {
            this.navigate(['/app/charmanagement/charmanagementformview'], {});
        }
    }

    navigateToList () : void {
        this.navigate(['/app/charmanagement/charmanagementlist'], {});
    }

    navigateToQuery () : void {
        this.navigate(['/app/charmanagement/charmanagementquery'], {});
    }

    allowPrev() {
        return (this.domain.charManagementListGridData && !this.domain.recordEdited && this.domain.currentRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.charManagementListGridData && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.charManagementListGridData.length - 1 ) );
    }

    canCreateRecord() {
        return !this.domain.recordEdited && this.domain.userHasEditAccess;
    }

    canDeleteRecord() {
        return !this.domain.recordEdited && this.domain.userHasEditAccess && !this.objectIsNullOrEmpty(this.domain.currentSelectedRecord);
    }

    prevRecord() {
        this.navigateRecord(-1);
    }

    nextRecord() {
        this.navigateRecord(1);
    }

    firstRecord() {
        this.navigateRecord(0);
    }

    lastRecord() {
        this.navigateRecord(this.domain.charManagementListGridData.length);
    }

    navigateRecord(indexMove) : void {
        if (this.domain.charManagementListGridData) {
            if (indexMove == 0) {
                this.selectGridRow(0);
            } else if (indexMove >= this.domain.charManagementListGridData.length - 1) {
                this.selectGridRow(this.domain.charManagementListGridData.length - 1);
            } else {
                this.selectGridRow(this.domain.currentRecordIndex + indexMove);
            }
        }
    }

    selectGridRow(index) : void {
        if (index > -1) {
            this.domain.currentRecordIndex = index;
            this.domain.currentSelectedRecord = this.domain.charManagementListGridData[this.domain.currentRecordIndex];
            this.domain.dispatchEvent('RECORD_CHANGED');
        }
    }

    saveRecord(record, { savePartNumberRelList, partNumberRelList, partNumberListUpdateCallback } = {"savePartNumberRelList": null, "partNumberRelList": null,"partNumberListUpdateCallback": null}, compareDrawings?: Function) {
        let self = this;
        if (this.validateHeader(record, partNumberRelList)) {
            if (savePartNumberRelList && partNumberRelList && partNumberRelList.length > 0) {
                this.updatePartRevBeforeSave(record.inspectionType, partNumberRelList);
            }
            if (partNumberRelList) {
                this.updateActivePartNumRelListBeforeSave(partNumberRelList, record);
            }
            record.dateExpires = dateToFrmtDate(record.dateExpires);
            let params = {
                "charManagement":                     record,
                "newRecord":                          this.domain.newRecord,
                "businessUnit":                       this.userData.businessUnit,
                "bubbles":                            this.domain.updatedBubbleList,
                "completedDrawingDeleteOrReactivate": this.completedDrawingDeleteOrReactivate,
                "deleting":                         !this.domain.isReactivating,
                savePartNumberRelList,
                partNumberRelList
            };

            return firstValueFrom(this.charManagementService.saveOrUpdateCharManagement(params))
                .then(data => {
                    if (data.message && data.message != "PREVIOUS_PART_NUM_ASSOCIATION_WILL_BE_USED") {
                        if (data.message == "DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS" && self.domain.bubbleList
                            && self.domain.bubbleList.length > 0) {
                            let message = self.getVariMessage("EXISTING_PRIOR_REVISION_DRAWING_EXIST_VIEW_DIFFERENCES");
                            self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
                                .then(response => {
                                    if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                        if (compareDrawings) {
                                            compareDrawings(data.bubbles, this.domain.formViewScope);
                                        }
                                    } else {
                                        self.showWarningMessage("PLEASE_UPDATE_THE_DRAWING_REV_BEFORE_SAVING");
                                    }
                                });
                        } else {
                            self.showWarningMessage(data.message);
                        }
                    } else {
                        if (data.message === "PREVIOUS_PART_NUM_ASSOCIATION_WILL_BE_USED") {
                            self.showWarningMessage(data.message);
                        }
                        if (data.charManagement) {
                            if (partNumberRelList && savePartNumberRelList && partNumberListUpdateCallback && data.partNumberRelList) {
                                partNumberListUpdateCallback(data.partNumberRelList);
                            }
                            data.charManagement.gCharMngmntPartNumRel = record.gCharMngmntPartNumRel;
                            if (self.domain.newRecord) {
                                let uploadParams = {
                                    "charManagementPk": data.charManagement.gCharManagementPk,
                                    "fileName":         data.charManagement.fileName,
                                    "businessUnit":     self.userData.businessUnit
                                };
                                self.charManagementService.updateCharManagementDrawing(self.domain.fileRef, uploadParams) // using angularDataService to enable the loading screen
                                    .subscribe(response => {
                                        if (response.message) {
                                            self.showWarningMessage(response.message);
                                        }
                                        self.saveDataCompleted(data.charManagement, data.partNumberRelList);
                                        self.domain.fileRef = null;
                                    });
                            } else {
                                self.saveDataCompleted(data.charManagement, data.partNumberRelList);
                            }
                            self.setOriginalSelectedRecord(data.charManagement);
                        }
                        this.domain.updatedBubbleList = [];
                        this.domain.bubbleList = data.bubbles ? data.bubbles : [];
                        this.convertBubbleAdditionalPropertiesToObj();
                    }
                });
        }
    }

    setOriginalSelectedRecord(record) : void {
        this.domain.originalSelectedRecord = lodash.cloneDeep(record);
    }

    cancelChanges() : void {
        if (this.domain.newRecord) {
            this.resetEditFlags();
            this.domain.fileRef = null;
            this.domain.currentSelectedRecord = null;
            this.navigateToQuery();
        } else {
            this.resetEditFlags();
            this.domain.currentSelectedRecord =  lodash.cloneDeep(this.domain.originalSelectedRecord);
            this.domain.charManagementListGridData[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            this.domain.dispatchEvent('RECORD_CHANGED');
        }
    }

    deleteOrReactivateRecord(deleting) : void {
        let self = this;
        let message;
        if (deleting) {
            message = (self.domain.currentSelectedRecord.isComplete === 'T') ? "DELETE_ENTIRE_DRAWING_WHILE_COMPLETED_DRAWING_DELETION"
                : "DELETE_RECORD_CONFIRM";
            message = this.getVariMessage(message);
        } else {
            message = (self.domain.currentSelectedRecord.isComplete === 'T') ? this.getVariMessage("REACTIVATE_ENTIRE_DRAWING_WHILE_COMPLETED_DRAWING_REACTIVATION")
                : this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE").replace("%1%", this.getVariMessage("DRAWING_NO"));
        }
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == self.enums.MESSAGE_DIALOG_BOX.YES) {
                let promise1 = self.loadActivePartNumRelList();
                let promise2 = self.loadCharMngmntAllBubbles();
                Promise.all( [ promise1, promise2 ] ).then( () => {
                    self.domain.isDeletingOrReactivating = true;
                    if (!deleting) {
                        this.domain.isReactivating = true;
                    }
                    self.domain.currentSelectedRecord.rStatus = deleting ? "I" : "A";
                    let partNumberRelList = self.getPartNumberRelList(self.domain.currentSelectedRecord, deleting);
                    if (deleting) {
                        self.domain.currentSelectedRecord.rStatus = (partNumberRelList && partNumberRelList.length > 0)
                            ? "A" : "I";
                    } else {
                        self.domain.currentSelectedRecord.rStatus = "A";
                    }
                    self.loadBubblesForSpecificCharMngmnt(self.domain.currentSelectedRecord.gCharManagementPk);
                    if (self.domain.currentSelectedRecord.isComplete === 'T') {
                        this.completedDrawingDeleteOrReactivate = true;
                    } else {
                        self.removePartNumberFromDeselectListOfBubbles(self.domain.currentSelectedRecord.gCharMngmntPartNumRel, self.domain.formViewScope, self.domain.activePartNumRelList);
                    }
                    self.saveRecord(self.domain.currentSelectedRecord, {
                        "savePartNumberRelList": true,
                        "partNumberRelList":     partNumberRelList,
                        "partNumberListUpdateCallback": null
                    });
                });
            }
        });
    }

    updateListGrid(charManagementRecord, partNumberRelList) : void {
        if (this.domain.isReactivating) {
            if (partNumberRelList && lodash.size(partNumberRelList) != 0) { 
                lodash.forEach(partNumberRelList, rec => {
                    lodash.remove(lodash.get(this, "domain.originalGridData", []) as GCharMangMentQueryDTO[],
                        (a) => (a.gCharManagementPk == rec.gCharManagementPk
                    && a.partNumber === rec.partNumber
                    && a.partRevision === rec.partRevision));
                    lodash.remove(lodash.get(this, "domain.charManagementListGridData", []) as GCharMangMentQueryDTO[],
                        a => (a.gCharManagementPk == rec.gCharManagementPk
                    && a.partNumber === rec.partNumber
                    && a.partRevision === rec.partRevision));
                });
            } else {
                lodash.remove(lodash.get(this, "domain.originalGridData", []) as GCharMangMentQueryDTO[],
                    (a) => (a.gCharManagementPk == charManagementRecord.gCharManagementPk
                ));
                lodash.remove(lodash.get(this, "domain.charManagementListGridData", []) as GCharMangMentQueryDTO[],
                    a => (a.gCharManagementPk == charManagementRecord.gCharManagementPk
                ));
            }
        } else {
            lodash.remove(lodash.get(this, "domain.originalGridData", []) as GCharMangMentQueryDTO[],
                a => a.gCharManagementPk == charManagementRecord.gCharManagementPk);
            lodash.remove(lodash.get(this, "domain.charManagementListGridData", []) as GCharMangMentQueryDTO[],
                a => a.gCharManagementPk == charManagementRecord.gCharManagementPk);
            lodash.forEach(partNumberRelList, rec => {
                let clonedRecord = lodash.cloneDeep(charManagementRecord);
                clonedRecord.partNumber = rec.partNumber;
                clonedRecord.partRevision = rec.partRevision;
                clonedRecord.gCharMngmntPartNumRel = rec;
                this.domain.originalGridData.push(clonedRecord);
                let clonedRecordCpy = lodash.cloneDeep(clonedRecord);
                this.domain.charManagementListGridData.push(clonedRecordCpy);
            });
        }
        if (!partNumberRelList || lodash.size(partNumberRelList) == 0) {
            if (charManagementRecord.rStatus === "A" && !this.domain.isReactivating) {
                let clonedRecord = lodash.cloneDeep(charManagementRecord);
                clonedRecord.gCharMngmntPartNumRel = {};
                this.domain.originalGridData.push(clonedRecord);
                let clonedRecordCpy = lodash.cloneDeep(clonedRecord);
                this.domain.charManagementListGridData.push(clonedRecordCpy);
            }
        }
        if (lodash.size(this.domain.charManagementListGridData) == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.currentRecordIndex = -1;
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
                this.navigateToQuery();
            }
        } else {
            let index = this.domain.charManagementListGridData.findIndex(rec => rec.gCharManagementPk === charManagementRecord.gCharManagementPk);
            this.domain.currentRecordIndex = index;
            if (this.domain.currentRecordIndex < 0) this.domain.currentRecordIndex = 0;
            else if (this.domain.currentRecordIndex >= this.domain.charManagementListGridData.length) {
                this.domain.currentRecordIndex = this.domain.charManagementListGridData.length - 1;
            }
            this.selectGridRow(this.domain.currentRecordIndex);
        }
        let dataGrid = this.domain.dataGrid ? this.domain.dataGrid.getGridInstance() : null;
        if (dataGrid) {
            dataGrid.refresh();
        }
        this.domain.isReactivating = false;
    }

    validateHeader(record, partNumberRelList) : boolean {
        let fields = [ "drawingNo", "drawingRev" ];
        let displayKey = [ "DRAWING_NO_NUMBER", "DRAWING_REV" ];
        for (let i = 0; i < fields.length; i++) {
            if (isNullOrEmptyString(record[fields[i]])) {
                let message = this.getVariMessage("CAN_NOT_BE_BLANK_WARNING");
                message = message.replace("%1%", this.getVariMessage(displayKey[i]));
                this.showWarningMessage(message);
                return false;
            }
        }
        if (isObjectNullOrEmpty(partNumberRelList) && !this.domain.isDeletingOrReactivating) {
            let message = this.getVariMessage("CAN_NOT_BE_BLANK_WARNING");
            message = message.replace("%1%", this.getVariMessage("ASSOCIATED_PART_NUMBERS"));
            this.showWarningMessage(message);
            return false;
        }

        return true;
    }

    getIpRiSetup() : void {
        if (this.fromModule === "RI") {
            if (this.objectIsNullOrEmpty(this.domain.riSetup)) {
                this.getRiSetup();
            }
            if (this.objectIsNullOrEmpty(this.domain.ipSetup)) {
                this.getIpSetup();
            }
        } else {
            if (this.objectIsNullOrEmpty(this.domain.ipSetup)) {
                this.getIpSetup();
            }
        }
    }

    getIpSetup () : void {
        this.tipSharedService.angularDataService.getIpSetup().pipe(
            map(response => response.body)
          ).subscribe( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.ipSetup = data.ipSetup;
            }
        });
    }

    getRiSetup () {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.getRiSetup(params).pipe(
            map(response => response.body)
          ).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.riSetup = data.riSetup;
            }
        });
    }

    showWarningMessage(messageKey) {
        return this.messageDialogBoxService.show(this.getVariMessage(messageKey), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showLoadPanel() : void {
        this.tipSharedService.angularDataService.updateRequests(null);
    }

    hideLoadPanel() : void {
        this.angularDataService.updateResponses(null);
    }

    convertBubbleAdditionalPropertiesToObj() : void{
        lodash.forEach(this.domain.bubbleList, (bubble) => {
            bubble.bubbleAdditionalProperties = isNullOrEmptyString(bubble.bubbleAdditionalProperties) ? this.getDefaultBubbleAdditionalProperties() : JSON.parse(bubble.bubbleAdditionalProperties);
            if (!bubble.bubbleAdditionalProperties.selectedPartNumberPkList) {
                bubble.bubbleAdditionalProperties.selectedPartNumberPkList = [];
            }
            if (!bubble.bubbleAdditionalProperties.deselectedPartNumberPkList) {
                bubble.bubbleAdditionalProperties.deselectedPartNumberPkList = [];
            }
        });
    }

    getDefaultBubbleAdditionalProperties() {
        return {
            "selectedPartNumberPkList":   [],
            "deselectedPartNumberPkList": []
        };
    }

    exportBubbleDraw() : void{
        this.domain.exporting = true;
        this.navigateToFormView('EXPORT_BUBBLE_DRAW');
    }

    canExport() {
        return this.domain.userHasEditAccess && this.domain.currentSelectedRecord && !this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementquery");
    }

    updatePartRevBeforeSave(inspectionType: string, partNumberRelList: GCharMngmntPartNumRel[]): void {
        partNumberRelList.forEach(rel => {
            rel.partRevision = this.getPartRevision(inspectionType, rel.partRevision);
        });
    }

    getPartRevision(inspectionType: string, partRevision: string): string {
        return this.checkIgnorePartRev(inspectionType) || !partRevision?.trim()
            ? this.getSubstPartRev(inspectionType)
            : partRevision;
    }

    checkIgnorePartRev(inspectionType: string): boolean {
        return this.domain.getIpRiSetup(inspectionType).ignorePartRev == "T";
    }

    getSubstPartRev(inspectionType: string): string {
        return inspectionType == "IP" ? null : this.domain.riSetup.substPartRev?.trim();
    }
    getPartNumberRelList(record, deleting) {
        let partNumberRelList = [];
        if (this.domain.isDeletingOrReactivating && record.isComplete === 'T') {
            if (deleting) {
                return [];
            } else {
                lodash.forEach(this.domain.charManagementListGridData, (charMngmntRec)=>{
                    if (charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk === record.gCharMngmntPartNumRel.gCharManagementPk
                        && charMngmntRec.gCharMngmntPartNumRel.businessUnit === record.gCharMngmntPartNumRel.businessUnit
                        && !isNullOrEmpty(charMngmntRec.gCharMngmntPartNumRel.partNumber)) {
                        partNumberRelList.push(this.createCharMngmntPartNumRel(charMngmntRec.gCharMngmntPartNumRel.partNumber,
                            charMngmntRec.gCharMngmntPartNumRel.partRevision,
                            charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk,
                            charMngmntRec.gCharMngmntPartNumRel.businessUnit,
                            charMngmntRec.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk,
                            "A"));
                    }
                });
            }
        } else {
            if (deleting) {
                lodash.forEach(this.domain.charManagementListGridData, (charMngmntRec)=>{
                    if ((charMngmntRec.gCharMngmntPartNumRel.partNumber != record.gCharMngmntPartNumRel.partNumber
                        || charMngmntRec.gCharMngmntPartNumRel.partRevision != record.gCharMngmntPartNumRel.partRevision)
                        && charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk === record.gCharMngmntPartNumRel.gCharManagementPk
                        && charMngmntRec.gCharMngmntPartNumRel.businessUnit === record.gCharMngmntPartNumRel.businessUnit
                        && !isNullOrEmpty(charMngmntRec.gCharMngmntPartNumRel.partNumber)) {
                        partNumberRelList.push(this.createCharMngmntPartNumRel(charMngmntRec.gCharMngmntPartNumRel.partNumber,
                            charMngmntRec.gCharMngmntPartNumRel.partRevision,
                            charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk,
                            charMngmntRec.gCharMngmntPartNumRel.businessUnit,
                            charMngmntRec.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk,
                            "A"));
                    }
                });
            } else {
                let partNumRelData = {};
                if (!isNullOrEmpty(record.gCharMngmntPartNumRel.partNumber)) {
                    partNumberRelList.push(this.createCharMngmntPartNumRel(record.gCharMngmntPartNumRel.partNumber,
                        record.gCharMngmntPartNumRel.partRevision,
                        record.gCharMngmntPartNumRel.gCharManagementPk,
                        record.gCharMngmntPartNumRel.businessUnit,
                        record.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk,
                        "A"));
                }

                lodash.forEach(this.domain.activePartNumRelList, (activePartNumRel)=>{
                    partNumRelData = {};
                    if (activePartNumRel.gCharManagementPk === record.gCharMngmntPartNumRel.gCharManagementPk
                        && !isNullOrEmpty(activePartNumRel.partNumber)) {
                        partNumberRelList.push(this.createCharMngmntPartNumRel(activePartNumRel.partNumber,
                            activePartNumRel.partRevision,
                            activePartNumRel.gCharManagementPk,
                            activePartNumRel.businessUnit,
                            activePartNumRel.gCharMngmntPartNumRelPk,
                            "A"));
                    }
                });
            }
        }
        return partNumberRelList;
    }
    updateActivePartNumRelListBeforeSave(partNumberRelList, record) {
        let self = this;
        lodash.forEach(partNumberRelList, rec=>{
            let index = self.domain.activePartNumRelList.findIndex(activePartRelrec => activePartRelrec === rec);
            if (index < 0) {
                self.domain.activePartNumRelList.push(rec);
            }
        });
        let partNumRelRemoveList = [];
        lodash.forEach(self.domain.activePartNumRelList, rec=> {
            let index = partNumberRelList.findIndex(pnRelList => pnRelList === rec);
            if (index < 0 && rec.gCharManagementPk === record.gCharManagementPk) {
                partNumRelRemoveList.push(rec);
            }
        });
        self.domain.activePartNumRelList = self.domain.activePartNumRelList.filter(  rec => {
            return !lodash.includes(partNumRelRemoveList, rec);
        } );
    }
    loadBubblesForSpecificCharMngmnt(gCharManagementPk) {
        this.domain.bubbleList = [];
        let bubbles = [];
        lodash.forEach(this.domain.charMngmntAllBubbles, bubble => {
            if (bubble.gCharManagementPk === gCharManagementPk && bubble.rStatus === "A") {
                bubbles.push(bubble);
            }
        });
        this.domain.bubbleList = lodash.cloneDeep(bubbles);
        this.convertBubbleAdditionalPropertiesToObj();
    }
    removePartNumberFromDeselectListOfBubbles(partNumberRow, formViewScope, partNumList) {
        this.domain.bubbleList.filter(bubble => bubble.rStatus == 'A' &&
                bubble.bubbleState == 'N' &&
                lodash
                    .get(bubble, "bubbleAdditionalProperties.deselectedPartNumberPkList", [])
                    .includes(partNumberRow.gCharMngmntPartNumRelPk))
            .forEach(bubble => {
                lodash.remove(lodash.get(bubble, "bubbleAdditionalProperties.deselectedPartNumberPkList", []),
                    a => a == partNumberRow.gCharMngmntPartNumRelPk);
                formViewScope.bubbleUpdated(bubble.bubbleNo);
            });
        this.domain.bubbleList.filter(bubble => bubble.rStatus == 'A' &&
            bubble.bubbleState == 'A' &&
            lodash
                .get(bubble, "bubbleAdditionalProperties.selectedPartNumberPkList", [])
                .includes(partNumberRow.gCharMngmntPartNumRelPk))
            .forEach(bubble => {
                lodash.remove(lodash.get(bubble, "bubbleAdditionalProperties.selectedPartNumberPkList", []),
                    a => a == partNumberRow.gCharMngmntPartNumRelPk);
                bubble.bubbleState = lodash.size(lodash.get(bubble, "bubbleAdditionalProperties.selectedPartNumberPkList", [])) > 0
                    ? bubble.bubbleState : "N";
                if (bubble.bubbleState === "N") {
                    let bubbleElement = formViewScope.getBubbleElement(bubble.bubbleNo);
                    formViewScope.colorCircle(bubbleElement.circle, this.activeBubbleColor);
                    formViewScope.stage.update();
                    bubble.bubbleAdditionalProperties.deselectedPartNumberPkList = lodash.filter(partNumList, (rec) => {
                        return !lodash
                            .get(bubble, "bubbleAdditionalProperties.selectedPartNumberPkList", [])
                            .includes(rec.gCharMngmntPartNumRelPk) && rec.gCharMngmntPartNumRelPk != partNumberRow.gCharMngmntPartNumRelPk;
                    }).map(element => element.gCharMngmntPartNumRelPk);
                    bubble.bubbleAdditionalProperties.selectedPartNumberPkList = [];
                }
                formViewScope.bubbleUpdated(bubble.bubbleNo);
            });
    }

    getBubbleIndex(id, list) {
        return list.findIndex(b => b.bubbleNo == id && b.rStatus == 'A');
    }
    bubbleUpdated(id) {
        let bubbleIndex = this.getBubbleIndex(id, this.domain.bubbleList);
        if (bubbleIndex > -1) {
            const clonedBubble = lodash.cloneDeep(this.domain.bubbleList[bubbleIndex]);
            clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
            let updatedIndex = this.getBubbleIndex(id, this.domain.updatedBubbleList);
            if (updatedIndex > -1) {
                this.domain.updatedBubbleList[updatedIndex] = clonedBubble;
            } else {
                this.domain.updatedBubbleList.push(clonedBubble);
            }
        }
    }

    loadActivePartNumRelList() {
        let params = {
            "gCharManagementPkList": [],
            "businessUnit":          this.userData.businessUnit
        };
        params.gCharManagementPkList.push(this.domain.currentSelectedRecord.gCharManagementPk);
        return firstValueFrom(this.charManagementService.getCharManagementActivePartNumRelList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.activePartNumRelList = data.activePartNumRelList ? data.activePartNumRelList : [];
            }
        });
    }
    loadCharMngmntAllBubbles() {
        let params = {
            "gCharManagementPkList": [],
            "businessUnit":          this.userData.businessUnit
        };
        params.gCharManagementPkList.push(this.domain.currentSelectedRecord.gCharManagementPk);
        return firstValueFrom(this.charManagementService.getCharManagementAllBubbles(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.charMngmntAllBubbles = data.bubblesList ? data.bubblesList : [];
            }
        });
    }
    createCharMngmntPartNumRel(partNumber, partRevision, gCharManagementPk, businessUnit, gCharMngmntPartNumRelPk, rStatus) {
        return {
            "partNumber":              partNumber,
            "partRevision":            partRevision,
            "gCharManagementPk":       gCharManagementPk,
            "businessUnit":            businessUnit,
            "gCharMngmntPartNumRelPk": gCharMngmntPartNumRelPk,
            "rStatus":                 rStatus
        };
    }

    openPartNumberFindForm() {
        this.domain.partNumberFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
                this.domain.formViewScope.partNumberFindFormGridClickOK(rowData);
            } else {
                this.domain.queryData.partNumber = rowData[0].partNumber;
                this.domain.queryData.partRevision = rowData[0].partRevision;
            }
        }
    }

    openSupplierFindForm() {
        this.domain.supplierFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
            this.domain.formViewScope.supplierFindFormGridClickOK(supplierRowData);
        } else {
            this.supplierUpdated();
            this.domain.queryData.supplier = supplierRowData[0].supplierNumber;
        }
    }

    supplierUpdated() {
        this.domain.queryData.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            this.domain.queryData.siteCodeList = this.domain.queryData.supplier ? [this.domain.queryData.supplier] : [];
            this.domain.queryData.siteCodeList.sort();
        }
    }

    openCustomerFindForm() {
        this.domain.customerFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent) {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
            this.domain.formViewScope.customerFindFormGridClickOK(selectedRow);
        } else {
            this.domain.queryData.customerNumber = selectedRow[0].customer;
        }
    }

    openManufacturerFindForm() {
        this.domain.manufacturerFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK(selectedRow: ManufacturerFindFormEvent) {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
            this.domain.formViewScope.manufacturerFindFormGridClickOK(selectedRow);
        } else {
            this.domain.queryData.manufacturer = selectedRow[0].manufacturer;
        }
    }

    insertPoNumber() {
        this.domain.poNumberFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    poNumberFindFormGridClickOK(selectedRow) {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
            this.domain.formViewScope.poNumberFindFormGridClickOK(selectedRow);
        } else {
            this.domain.queryData.poNumber = selectedRow[0].poNumber;
        }
    }

    openOperationFindForm() {
        this.domain.operationFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    operationFindGridClickOK(selectedRow: OperationFindFormEvent) {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
            this.domain.formViewScope.operationFindGridClickOK(selectedRow);
        } else {
            this.domain.queryData.operationCode = selectedRow[0].operationCode;
        }
    }

    openProcessCodeFindForm() {
        this.domain.processFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    processFindFormGridClickOK(selectedRow: ProcessFindFormEvent) {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("charmanagementformview")) {
            this.domain.formViewScope.processCodeFindFormGridClickOK(selectedRow);
        } else {
            this.domain.queryData.processCode = selectedRow[0].processCode;
        }
    }
}

