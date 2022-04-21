// LINT_TAG 9B8F9C736C0E5D455ABC498B17821CC8ADFC30131EADB939C4B54344DE20CA0A
'use strict';
import ComponentController from '../components.controller';
import lodash from 'lodash';
import { getGridInstance } from '../grid/grid.controller';

class CharManagementController extends ComponentController {
    constructor(name, charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.charManagementService = charManagementService;
        this.dataService = dataService;
        this.domain = charManagementDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.gridListContainer = this.enums.CHAR_MANAGEMENT_LIST_CONTAINER;
        if (!this.domain.tesseractWorker) {
            this.createTesseractWorker();
        }

        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        if ( $stateParams) {
            this.domain.userHasEditAccess = $stateParams.accessType == 'E';
            this.fromModule = $stateParams.module ? $stateParams.module : "IP";
        } else {
            this.domain.userHasEditAccess = this.userData.menuAccessMap.IPfrmIpCharacteristicManagement4.accessType == 'E';
            this.validateUnAuthorizedAccess("IPfrmIpCharacteristicManagement4");
            this.fromModule = "IP";
        }

        this.getIpRiSetup();

        let self = this;
        this.domain.parentScope = this;
        this.scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    createTesseractWorker() {
        let self = this;
        self.domain.tesseractWorker = Tesseract.createWorker({
            "workerPath": './scripts/worker.min.js',
            "corePath":   './scripts/tesseract-core.wasm.js',
            "langPath":   './scripts',
            "gzip":       false,
            "logger":     m => console.log(m)
        });

        (async () => {
            this.showLoadPanel();
            await self.domain.tesseractWorker.load();
            await self.domain.tesseractWorker.loadLanguage('gdt_model_17');
            await self.domain.tesseractWorker.initialize('gdt_model_17');
            this.hideLoadPanel();
        })();
    }

    create() {
        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        //TODO: Duplication check
        if (this.inputElem == null) {
            this.inputElem = document.createElement("INPUT");
            this.inputElem.setAttribute("type", "file");
            this.inputElem.setAttribute("ng-model", "file");
            this.inputElem.setAttribute("multiple", "true");
            this.inputElem.addEventListener('change', function (evt) {
                self.domain.fileRef = evt.target.files[0];
                if (!self.domain.fileRef.name.endsWith("pdf") && !self.domain.fileRef.name.endsWith("png")) {
                    self.showWarningMessage("SELECTED_FILE_TYPE_NOT_SUPPORTED_SELECT_PDF_PNG");
                    self.cancelChanges();
                    return;
                }
                self.initNewRecord(self, self.domain.fileRef.name);
                self.inputElem.value = '';
            }, false);
        }
        this.inputElem.click();
    }

    initNewRecord(self, fileName) {
        let setupParams = this.domain.getIpRiSetup(this.fromModule);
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
        self.domain.currentSelectedRecord = angular.copy(self.charManagementRecord);
        self.domain.newRecord = true;
        self.domain.recordEdited = true;
        self.domain.segmentsDetected = false;
        self.navigateToFormView({}, 'CREATE_NEW');
        self.scope.$broadcast('CREATE_NEW');
    }

    saveChanges() {
        this.scope.$broadcast('SAVE_RECORD');
    }

    saveDataCompleted(charManagementRecord, partNumberRelList) {
        this.resetEditFlags();
        if (!this.objectIsEmpty(charManagementRecord)) {
            if (this.domain.isDeletingOrReactivating) {
                this.domain.isDeletingOrReactivating = false;
            } else {
                this.updateSelectedListRow(charManagementRecord);
            }
            this.updateListGrid(charManagementRecord, partNumberRelList);
        }
    }

    resetEditFlags() {
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
    }

    updateSelectedListRow(charManagementRecord) {
        let selectedListRow = this.domain.currentSelectedRecord;
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, charManagementRecord);
        let matchFunction = (cmRec1, cmRec2) =>  cmRec1.gCharManagementPk == cmRec2.gCharManagementPk;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), charManagementRecord, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), charManagementRecord, matchFunction);
        this.domain.currentSelectedRecord = selectedListRow;
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    getCurrentGridRecords() {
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

    navigateToFormView (alternateBroadcastMessage = null) {
        if (this.$state.current.name.includes('app.charmanagement.charmanagementformview')) {
            if (alternateBroadcastMessage) {
                this.scope.$broadcast(alternateBroadcastMessage);
            }
        } else {
            this.$state.go('app.charmanagement.charmanagementformview');
        }
    }

    navigateToList () {
        this.$state.go('app.charmanagement.charmanagementlist');
    }

    navigateToQuery () {
        this.$state.go('app.charmanagement.charmanagementquery');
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
        return !this.domain.recordEdited && this.domain.userHasEditAccess && !this.objectIsEmpty(this.domain.currentSelectedRecord);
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

    navigateRecord(indexMove) {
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

    selectGridRow(index) {
        if (index > -1) {
            this.domain.currentRecordIndex = index;
            this.domain.currentSelectedRecord = this.domain.charManagementListGridData[this.domain.currentRecordIndex];
            this.scope.$broadcast('RECORD_CHANGED');
        }
    }

    saveRecord(record, { savePartNumberRelList, partNumberRelList, partNumberListUpdateCallback } = {}) {
        let self = this;
        if (this.validateHeader(record)) {
            if (savePartNumberRelList && partNumberRelList && partNumberRelList.length > 0) {
                this.updatePartRevBeforeSave(record.inspectionType, partNumberRelList);
            }
            this.updateActivePartNumRelListBeforeSave(partNumberRelList, record);
            record.dateExpires = this.dateToFrmtDate(record.inspectionType, record.dateExpires);
            let params = {
                "charManagement": record,
                "newRecord":      this.domain.newRecord,
                "businessUnit":   this.userData.businessUnit,
                "bubbles":        this.domain.updatedBubbleList,
                savePartNumberRelList,
                partNumberRelList
            };

            return this.charManagementService.saveOrUpdateCharManagement(params)
                .then(data => {
                    if (data.message && data.message != "PREVIOUS_PART_NUM_ASSOCIATION_WILL_BE_USED") {
                        if (data.message == "DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS" && self.domain.bubbleList
                            && self.domain.bubbleList.length > 0) {
                            let message = self.getVariMessage("EXISTING_PRIOR_REVISION_DRAWING_EXIST_VIEW_DIFFERENCES");
                            self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
                                .then(response => {
                                    if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                        self.compareDrawings(data.bubbles);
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
                                self.dataService.updateCharManagementDrawing(self.domain.fileRef, uploadParams) // using dataService to enable the loading screen
                                    .then(response => {
                                        if (response.data.message) {
                                            self.showWarningMessage(response.data.message);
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

    setOriginalSelectedRecord(record) {
        this.domain.originalSelectedRecord = angular.copy(record);
    }

    cancelChanges() {
        if (this.domain.newRecord) {
            this.resetEditFlags();
            this.domain.fileRef = null;
            this.domain.currentSelectedRecord = null;
            this.navigateToQuery();
        } else {
            this.resetEditFlags();
            this.domain.currentSelectedRecord =  angular.copy(this.domain.originalSelectedRecord);
            this.domain.charManagementListGridData[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            this.scope.$broadcast('RECORD_CHANGED');
        }
    }

    deleteOrRectivateRecord(deleting) {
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
                    self.loadBubblesForSpecificCharMngmnt(self.domain.currentSelectedRecord.gCharManagementPk, (deleting) ? "A" : "I");
                    if (self.domain.currentSelectedRecord.isComplete === 'T') {
                        self.updateBubbleListForCompletedDrawingDeletionOrReactivation(deleting);
                    } else {
                        self.removePartNumberFromDeselectListOfBubbles(self.domain.currentSelectedRecord.gCharMngmntPartNumRel, self, self.domain.activePartNumRelList);
                    }
                    self.saveRecord(self.domain.currentSelectedRecord, {
                        "savePartNumberRelList": true,
                        "partNumberRelList":     partNumberRelList
                    });
                });
            }
        });
    }

    updateListGrid(charManagementRecord, partNumberRelList) {
        if (this.domain.isReactivating) {
            let index = this.domain.originalGridData.findIndex(rec => rec.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk === charManagementRecord.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk
                && rec.gCharManagementPk === charManagementRecord.gCharManagementPk);
            if (index > -1) {
                this.domain.originalGridData.splice(index, 1);
            }
            index = this.domain.charManagementListGridData.findIndex(rec => rec.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk === charManagementRecord.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk
                && rec.gCharManagementPk === charManagementRecord.gCharManagementPk);
            if (index > -1) {
                this.domain.charManagementListGridData.splice(index, 1);
            }
        } else {
            lodash.remove(lodash.get(this, "domain.originalGridData", []),
                a => a.gCharManagementPk == charManagementRecord.gCharManagementPk);
            lodash.remove(lodash.get(this, "domain.charManagementListGridData", []),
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
            if (!this.$state.current.name.includes("charmanagementformview")) {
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
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
        this.domain.isReactivating = false;
    }

    validateHeader(record) {
        let fields = [ "drawingNo", "drawingRev" ];
        let displayKey = [ "DRAWING_NO", "DRAWING_REV" ];
        for (let i = 0; i < fields.length; i++) {
            if (this.isNullOrEmptyString(record[fields[i]])) {
                let message = this.getVariMessage("CAN_NOT_BE_BLANK_WARNING");
                message = message.replace("%1%", this.getVariMessage(displayKey[i]));
                this.showWarningMessage(message);
                return false;
            }
        }
        return true;
    }

    getIpRiSetup() {
        if (this.objectIsEmpty(this.domain.ipSetup)) {
            this.getIpSetup();
        }
        if (this.objectIsEmpty(this.domain.riSetup)) {
            this.getRiSetup();
        }
    }

    getIpSetup () {
        this.dataService.getIpSetup({}).then( data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.domain.ipSetup = data.data.ipSetup;
            }
        });
    }

    getRiSetup () {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getRiSetup(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.domain.riSetup = data.data.riSetup;
            }
        });
    }

    showWarningMessage(messageKey) {
        return this.messageDialogBoxService.show(this.getVariMessage(messageKey), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showLoadPanel() {
        this.dataService.updateRequests();
    }

    hideLoadPanel() {
        this.dataService.updateReponses();
    }

    convertBubbleAdditionalPropertiesToObj() {
        lodash.forEach(this.domain.bubbleList, (bubble) => {
            bubble.bubbleAdditionalProperties = this.isNullOrEmptyString(bubble.bubbleAdditionalProperties) ? this.getDefaultBubbleAdditionalProperties() : JSON.parse(bubble.bubbleAdditionalProperties);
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

    exportBubbleDraw() {
        this.domain.exporting = true;
        this.navigateToFormView('EXPORT_BUBBLE_DRAW');
    }

    canExport() {
        return this.domain.userHasEditAccess && this.domain.currentSelectedRecord && !this.$state.current.name.includes("charmanagementquery");
    }

    updatePartRevBeforeSave(inspectionType, partNumberRelList) {
        partNumberRelList.forEach(rel => {
            if (this.domain.getIpRiSetup(inspectionType).ignorePartRev == "T") {
                rel.partRevision = this.getSubstPartRev(inspectionType);
            }
        });
    }

    getSubstPartRev(inspectionType) {
        return inspectionType == "IP" ? null : this.domain.riSetup.substPartRev;
    }
    getPartNumberRelList(record, deleting) {
        let partNumberRelList = [];
        if (this.domain.isDeletingOrReactivating && record.isComplete === 'T') {
            if (deleting) {
                return [];
            } else {
                lodash.forEach(this.domain.charManagementListGridData, (charMngmntRec)=>{
                    let partNumRelData = {};
                    if (charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk === record.gCharMngmntPartNumRel.gCharManagementPk
                        && charMngmntRec.gCharMngmntPartNumRel.businessUnit === record.gCharMngmntPartNumRel.businessUnit
                        && !this.isNullOrEmpty(charMngmntRec.gCharMngmntPartNumRel.partNumber)) {
                        partNumRelData.partNumber = charMngmntRec.gCharMngmntPartNumRel.partNumber;
                        partNumRelData.partRevision = charMngmntRec.gCharMngmntPartNumRel.partRevision;
                        partNumRelData.gCharManagementPk = charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk;
                        partNumRelData.businessUnit = charMngmntRec.gCharMngmntPartNumRel.businessUnit;
                        partNumRelData.gCharMngmntPartNumRelPk = charMngmntRec.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk;
                        partNumRelData.rStatus = "A";
                        partNumberRelList.push(partNumRelData);
                    }
                });
            }
        } else {
            if (deleting) {
                lodash.forEach(this.domain.charManagementListGridData, (charMngmntRec)=>{
                    let partNumRelData = {};
                    if ((charMngmntRec.gCharMngmntPartNumRel.partNumber != record.gCharMngmntPartNumRel.partNumber
                        || charMngmntRec.gCharMngmntPartNumRel.partRevision != record.gCharMngmntPartNumRel.partRevision)
                        && charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk === record.gCharMngmntPartNumRel.gCharManagementPk
                        && charMngmntRec.gCharMngmntPartNumRel.businessUnit === record.gCharMngmntPartNumRel.businessUnit
                        && !this.isNullOrEmpty(charMngmntRec.gCharMngmntPartNumRel.partNumber)) {
                        partNumRelData.partNumber = charMngmntRec.gCharMngmntPartNumRel.partNumber;
                        partNumRelData.partRevision = charMngmntRec.gCharMngmntPartNumRel.partRevision;
                        partNumRelData.gCharManagementPk = charMngmntRec.gCharMngmntPartNumRel.gCharManagementPk;
                        partNumRelData.businessUnit = charMngmntRec.gCharMngmntPartNumRel.businessUnit;
                        partNumRelData.gCharMngmntPartNumRelPk = charMngmntRec.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk;
                        partNumRelData.rStatus = "A";
                        partNumberRelList.push(partNumRelData);
                    }
                });
            } else {
                let partNumRelData = {};
                if (!this.isNullOrEmpty(record.gCharMngmntPartNumRel.partNumber)) {
                    partNumRelData.partNumber = record.gCharMngmntPartNumRel.partNumber;
                    partNumRelData.partRevision = record.gCharMngmntPartNumRel.partRevision;
                    partNumRelData.gCharManagementPk = record.gCharMngmntPartNumRel.gCharManagementPk;
                    partNumRelData.businessUnit = record.gCharMngmntPartNumRel.businessUnit;
                    partNumRelData.gCharMngmntPartNumRelPk = record.gCharMngmntPartNumRel.gCharMngmntPartNumRelPk;
                    partNumRelData.rStatus = "A";
                    partNumberRelList.push(partNumRelData);
                }

                lodash.forEach(this.domain.activePartNumRelList, (activePartNumRel)=>{
                    partNumRelData = {};
                    if (activePartNumRel.gCharManagementPk === record.gCharMngmntPartNumRel.gCharManagementPk
                        && !this.isNullOrEmpty(activePartNumRel.partNumber)) {
                        partNumRelData.partNumber = activePartNumRel.partNumber;
                        partNumRelData.partRevision = activePartNumRel.partRevision;
                        partNumRelData.gCharManagementPk = activePartNumRel.gCharManagementPk;
                        partNumRelData.businessUnit = activePartNumRel.businessUnit;
                        partNumRelData.gCharMngmntPartNumRelPk = activePartNumRel.gCharMngmntPartNumRelPk;
                        partNumRelData.rStatus = "A";
                        partNumberRelList.push(partNumRelData);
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
    loadBubblesForSpecificCharMngmnt(gCharManagementPk, rStatus) {
        this.domain.bubbleList = [];
        let bubbles = [];
        lodash.forEach(this.domain.charMngmntAllBubbles, bubble => {
            if (bubble.gCharManagementPk === gCharManagementPk && bubble.rStatus === rStatus) {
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
                    let bubbleElement = this.getBubbleElement(bubble.bubbleNo);
                    this.colorCircle(bubbleElement.circle, this.activeBubbleColor);
                    this.stage.update();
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
    updateBubbleListForCompletedDrawingDeletionOrReactivation(deleting) {
        this.domain.updatedBubbleList = [];
        lodash.forEach(this.domain.bubbleList, bubble => {
            const clonedBubble = lodash.cloneDeep(bubble);
            clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
            clonedBubble.rStatus = deleting ? "I" : "A";
            this.domain.updatedBubbleList.push(clonedBubble);
        });
    }
    loadActivePartNumRelList() {
        let params = {
            "gCharManagementPkList": [],
            "businessUnit":          this.userData.businessUnit
        };
        params.gCharManagementPkList.push(this.domain.currentSelectedRecord.gCharManagementPk);
        return this.charManagementService.getCharManagementActivePartNumRelList(params).then(data => {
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
        return this.charManagementService.getCharManagementAllBubbles(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.charMngmntAllBubbles = data.bubblesList ? data.bubblesList : [];
            }
        });
    }
}

export default CharManagementController;
