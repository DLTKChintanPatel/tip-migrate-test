// LINT_TAG DC996B0B54B2ECB89EF5F820B186AC63DD8C9609AED609000A5ECB77C95FCB4E
'use strict';
import WorkInstructionController from '../workInstruction.controller';
import $log from 'hlog';

import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class WorkInstructionSpecificInstructionsController extends WorkInstructionController {
    constructor ( dataService, workinstructiondomain, workInstructionSpecificInstructionsservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, workinstructiondomain, workInstructionSpecificInstructionsservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = workinstructiondomain;
        this.scope = $scope;
        this.$timeout = $timeout;
        this.$state = $state;
        this.domain.specificInstructionAttachmentBarSettings = [];
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if (!this.domain.workInstructions.specificInstructionsHeader) {
            this.domain.workInstructions.specificInstructionsHeader = null;
        }

        if (this.displaySpecInstDetail == null) {
            this.displaySpecInstDetail = false;
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.initializeStateVariables();
        this.BROADCAST_MESSAGES = {
            "SPECIFIC_INSTRUCTION_LIST_CHANGED": "SPECIFIC_INSTRUCTION_LIST_CHANGED"
        };
    }

    navToSpecificInstructions() {
        this.$state.go(this.detailsState);
    }

    //navigation
    prevRecord() {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1 && this.domain.workInstructions.specificInstructionsIndex > 0) {
            this.domain.workInstructions.specificInstructionsIndex--;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    nextRecord() {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1 && this.domain.workInstructions.specificInstructionsIndex < this.domain.workInstructions.specificInstructionList.length - 1) {
            this.domain.workInstructions.specificInstructionsIndex++;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    firstRecord() {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1) {
            this.domain.workInstructions.specificInstructionsIndex = 0;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    lastRecord() {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1) {
            this.domain.workInstructions.specificInstructionsIndex = this.domain.workInstructions.specificInstructionList.length - 1;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    allowFirst() {
        let result = (this.domain.workInstructions.specificInstructionsIndex > 0 ? true : false);
        if (this.domain.workInstructions.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.workInstructions.specificInstructionsIndex > 0 ? true : false);
        if (this.domain.workInstructions.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.workInstructions.specificInstructionList ) {
            result =  (this.domain.workInstructions.specificInstructionsIndex < (this.domain.workInstructions.specificInstructionList.length - 1) ? true : false);
        }
        if (this.domain.workInstructions.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.workInstructions.specificInstructionList ) {
            result =  (this.domain.workInstructions.specificInstructionsIndex < (this.domain.workInstructions.specificInstructionList.length - 1) ? true : false);
        }
        if (this.domain.workInstructions.recordEdited == true) {
            result = false;
        }
        return result;
    }

    setSpecificInstruction(data) {
        this.domain.workInstructions.specificInstructions = this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex];
        this.domain.workInstructions.specificInstructionsHeader = angular.copy(this.domain.workInstructions.specificInstructions);
        this.getInstructionText();
        this.scope.$broadcast('SPECIFIC_INSTRUCTION_CHANGED');
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.specificInstructionAttachmentBarSettings).then(() => {
            this.domain.workInstructions.specificInstructionsHeaderText = "";
            this.domain.workInstructions.specificInstructionsHeader = angular.copy(this.domain.workInstructions.specificInstructions);
            this.domain.workInstructions.specificInstructionsHeaderText = angular.copy(this.domain.workInstructions.specificInstructionsText);
            this.domain.workInstructions.recordEdited = false;
            this.domain.workInstructions.textEdited = false;
            this.displaySpecInstDetail = false;
            this.$state.go(this.$state.current.name, {}, { "reload": this.$state.current.name });
            //this.scope.$broadcast('SPECIFIC_INSTRUCTION_CHANGED');
        });
    }

    getInstructionText() {
        if (this.domain.workInstructions.specificInstructions && this.domain.workInstructions.specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.workInstructions.specificInstructions.specInstMtsn,
                "businessUnit": this.domain.workInstructions.specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.dataService.getMemo(memoTextReqDto)
                    .then(data => {
                        if (data && !this.isNullOrEmpty(data.data.memoHtml)) {
                            this.domain.workInstructions.recordEdited = false;
                            data.data.memoHtml = this.removeDeleteButtonFromSpecInst(data.data.memoHtml);
                            this.domain.workInstructions.specificInstructionsText = data.data.memoHtml;
                            this.domain.workInstructions.specificInstructionsHeaderText = angular.copy(this.domain.workInstructions.specificInstructionsText);
                        }
                    });
            } else {
                this.domain.workInstructions.recordEdited = false;
                this.domain.workInstructions.specificInstructionsText = "";
                this.domain.workInstructions.specificInstructionsHeaderText = "";
            }
        }
    }

    createSpecificInstruction() {
        this.displaySpecInstDetail = true;
        if (this.domain.workInstructions.queryType == 'routing' || !this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk) {
            this.createSpecInstruction();
        } else {
            this.loadElement();
        }
    }

    createSpecInstruction() {
        this.domain.workInstructions.header.workOrder = this.domain.workInstructions.selectedOperationStep.workOrder;
        let params = {
            "operationCode":         this.domain.workInstructions.selectedOperationStep ? this.domain.workInstructions.selectedOperationStep.operationCode : null,
            "stepOrder":             this.domain.workInstructions.selectedOperationStep ? this.domain.workInstructions.selectedOperationStep.stepOrder : null,
            "stepOrderSub":          this.domain.workInstructions.selectedOperationStep ? this.domain.workInstructions.selectedOperationStep.stepOrderSub : null,
            "partNumber":            this.domain.workInstructions.header.partNumber ? this.domain.workInstructions.header.partNumber : null,
            "workOrder":             this.domain.workInstructions.header.workOrder ? this.domain.workInstructions.header.workOrder : null,
            "partRevision":          this.domain.workInstructions.header.partRevision  ? this.domain.workInstructions.header.partRevision : null,
            "attachmentGrp":         ( this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.specificInstructionsHeader.attachmentGrp) ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0,
            "attachmentGrpViewable": ( this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable) ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0,
            "businessUnit":          this.userData.businessUnit,
            "snSpecInstructionsPk":  0,
            "RStatus":               "A",
            "planNumber":            this.domain.workInstructions.header.planNumber ? this.domain.workInstructions.header.planNumber : null,
            "planRevision":          this.domain.workInstructions.header.planRevision ? this.domain.workInstructions.header.planRevision : null,
            "changeEventNum":        this.domain.workInstructions.selectedWo ? this.domain.workInstructions.selectedWo.changeEventNum : 0,
        };

        this.domain.workInstructions.specificInstructionsHeader = params;
        this.domain.workInstructions.recordEdited = true;
        this.domain.workInstructions.textEdited = true;

        if (this.domain.workInstructions.queryType == 'routing') {
            params = {
                ...params,
                "routeCode":   this.domain.workInstructions.header.routeCode ? this.domain.workInstructions.header.routeCode : null,
                "routeNumber": this.domain.workInstructions.header.routingNumber ? this.domain.workInstructions.header.routingNumber : null
            };
            this.concatenateAllSpecificInstructions();
            this.scope.$broadcast('SPECIFIC_INSTRUCTION_CHANGED');
            this.navToSpecificInstructions();
        } else {
            this.concatenateSpecificInstructionsForWoSpec().then(() => {
                this.scope.$broadcast('SPECIFIC_INSTRUCTION_CHANGED');
                this.navToSpecificInstructions();
            });
        }
    }

    loadElement () {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 0) {
            let requestDTOs = this.domain.workInstructions.specificInstructionList.map(inst => {
                return {
                    "moduleFk":   inst.snSpecInstructionsPk,
                    "moduleRev":  inst.specInstRev,
                    "moduleName": "SNS",
                    "screenName": "specificInstructions"
                };
            });
            let params = {
                "requestDTOs":  requestDTOs,
                "businessUnit": this.userData.businessUnit
            };
            if (params.requestDTOs && params.requestDTOs.length > 0) {
                $log.info("params: ", params);
                this.dataService.getAllCustomElementsInBatch(params).then(data => {
                    data = data.data;
                    $log.info("getAllCustomElements: ", data);
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#generalWorkInstructionDataWarningModal').modal('show');
                    } else {
                        this.domain.customDataCaptureView = [];
                        this.elementsToSuppress = [];
                        if (data.responseDTOList && data.responseDTOList.length > 0) {
                            data.responseDTOList.forEach(response => {
                                if (response.elements && response.elements.length > 0) {
                                    response.elements.forEach(element => {
                                        element.embeddedHtml = true;
                                        element.isVisible = true;
                                        element.isReadOnly = true;
                                        this.domain.customDataCaptureView.findIndex(cust => cust.elementId == element.elementId);
                                        if (this.domain.customDataCaptureView.findIndex(cust => cust.elementId == element.elementId) == -1) {
                                            this.domain.customDataCaptureView.push(element);
                                        } else {
                                            this.elementsToSuppress.push({
                                                "elementId":          element.elementId,
                                                "firstInstanceAdded": false
                                            });
                                        }
                                    });
                                }
                            });
                        }
                        this.createSpecInstruction();
                    }
                });
            }
        } else {
            this.createSpecInstruction();
        }
    }

    toggleHeader() {
        this.displaySpecInstDetail = !this.displaySpecInstDetail;
    }

    canEditOrDeleteSpecificInstruction() {
        let record = this.domain.workInstructions.specificInstructionsHeader;
        let header = this.domain.workInstructions.header;
        let clonedRecord = this.domain.workInstructions.specificInstructions;
        return !this.domain.screenIsViewOnly && !this.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (this.domain.workInstructions.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (this.domain.workInstructions.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (this.domain.workInstructions.selectedOperationStep && ((this.domain.workInstructions.selectedOperationStep.operationStatus == 'W' || this.domain.workInstructions.selectedOperationStep.operationStatus == 'A') && this.domain.canEditCurrentOperationStep)
        && (this.domain.workInstructions.selectedWo && (this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "F" || this.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")))
        ) && (this.domain.workInstructions.queryType != 'routing' || !this.domain.workInstructions.selectedRouting ||
        this.domain.workInstructions.selectedRouting.planNumber === 0)
        && this.isEditableBasedOnHoldStep()
        && this.isEditableBasedOnOpStep();
    }

    isEditableBasedOnHoldStep () {
        return this.domain.workInstructions.queryType == 'routing' || (this.domain.workInstructions && !super.isOperationStepOnHold(this.domain.workInstructions.selectedOperationStep));
    }

    isEditableBasedOnOpStep() {
        return !this.domain.alwEditRouteInspStepOnly || this.domain.allowedOpMethods.includes(lodash.get(this.domain, "workInstructions.selectedOperationStep.launchExternalType", ""));
    }

    isSpecificInstructionCreateDisabled() {
        return this.domain.workInstructions.recordEdited
                 || this.domain.accessType != 'E'
                 || (this.domain.workInstructions.selectedOperationStep && (this.domain.workInstructions.selectedOperationStep.operationStatus != 'W' && this.domain.workInstructions.selectedOperationStep.operationStatus != null && this.domain.workInstructions.selectedOperationStep.operationStatus != 'A'))
                 || (this.domain.workInstructions.selectedWo && (this.domain.workInstructions.selectedWo.manufacturingPlanRequired == 'T' && this.domain.workInstructions.selectedWo.planApprovalStatus == 'APPROVED'))
                 || (this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.header && (this.domain.workInstructions.specificInstructionsHeader.workOrder && this.domain.workInstructions.specificInstructionsHeader.workOrder === this.domain.workInstructions.header.workOrder && this.domain.workInstructions.queryType != 'routing'))
                 || (this.domain.workInstructions.queryType == 'routing' && this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.planNumber !== 0)
                 || this.hasChangeEventParent()
                 || !this.isEditableBasedOnHoldStep()
                 || !this.isEditableBasedOnOpStep();
    }

    isSpecificInstructionDeleteDisabled() {
        return this.domain.workInstructions.recordEdited || this.domain.accessType != 'E' || !this.canEditOrDeleteSpecificInstruction() || this.hasChangeEventParent();
    }

    concatenateAllSpecificInstructions() {
        let promiseList = this.getTextsForAllInstructions();

        if (promiseList.length) {
            Promise.all(promiseList).then(data => {
                this.$timeout(()=>{
                    this.domain.workInstructions.specificInstructionsHeaderText = data.join('\n\n');
                }, 0);
            });
        } else {
            this.$timeout(() => {
                this.domain.workInstructions.specificInstructionsHeaderText = "";
            }, 0);
        }
    }

    copyHeaderSpecificInstruction() {
        let params = {
            "operationCode":         this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.operationCode : null,
            "stepOrder":             this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.stepOrder : null,
            "stepOrderSub":          this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.stepOrderSub : null,
            "partNumber":            this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.partNumber : null,
            "workOrder":             this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.workOrder : null,
            "partRevision":          this.domain.workInstructions.specificInstructionsHeader  ? this.domain.workInstructions.specificInstructionsHeader.partRevision : null,
            "attachmentGrp":         0,
            "attachmentGrpViewable": 0,
            "businessUnit":          this.userData.businessUnit,
            "snSpecInstructionsPk":  0,
            "RStatus":               "A"
        };
        this.domain.workInstructions.specificInstructionsHeader = params;
        this.domain.workInstructions.specificInstructionsHeaderText = "";
        this.domain.workInstructions.recordEdited = true;

        this.scope.$broadcast('SPECIFIC_INSTRUCTION_CHANGED');
        this.navToSpecificInstructions();
    }

    saveSpecificInstruction() {
        saveAttachmentBars(this.domain.specificInstructionAttachmentBarSettings).then(() => {
            this.domain.workInstructions.specificInstructionsHeader.whoModified = this.userData.loginId;

            let params = {
                "isSpecificInstructionDetailUpdated":  true,
                "isSpecificInstructionCommentUpdated": this.domain.workInstructions.textEdited == true ? true : false,
                "specificInstructionCommentText":      this.updateHtml5ToSave(),
                "snSpecificInstruction":               this.domain.workInstructions.specificInstructionsHeader,
                "attachmentGrpList":                   this.domain.attachmentGrpList,
                "visibleAttachmentGrpList":            this.domain.visibleAttachmentGrpList,
            };

            this.dataService.saveOrUpdateSpecificInstructionData(params)
                .then(data => {
                    $log.info('workInstructionSave: ', data);
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element('#generalWorkSpecInstructionWarningModal').modal('show');
                    } else {
                        if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk == 0) {
                            this.domain.workInstructions.specificInstructionList = [];
                            this.domain.workInstructions.specificInstructionsIndex = 0;
                            this.domain.workInstructions.specificInstructionList.push(data.data.snSpecificInstruction);
                            this.domain.workInstructions.specificInstructions = data.data.snSpecificInstruction;
                            this.domain.workInstructions.specificInstructionsHeader = angular.copy(this.domain.workInstructions.specificInstructions);
                            this.scope.$broadcast('SAVE_ELEMENT_REL');
                        } else {
                            if (!this.domain.workInstructions.specificInstructionList) {
                                this.domain.workInstructions.specificInstructionList = [];
                                this.domain.workInstructions.specificInstructionsIndex = 0;
                            }
                            this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex] = data.data.snSpecificInstruction;
                            this.domain.workInstructions.specificInstructions = data.data.snSpecificInstruction;
                            this.domain.workInstructions.specificInstructionsHeader = angular.copy(this.domain.workInstructions.specificInstructions);
                            this.scope.$broadcast('SAVE_ELEMENT_REL');
                        }
                        if (data.data.planApprovalStatus) {
                            this.setWorkOrderApprovalStatus(data.data.planApprovalStatus);
                        }
                        this.domain.workInstructions.recordEdited = false;
                        this.domain.workInstructions.textEdited = false;
                        //this.scope.$broadcast('SPECIFIC_INSTRUCTION_CHANGED');
                        if (this.domain.workInstructions) {
                            this.saveOperationStepForChangeEvent();
                        }
                    }
                });
        });
    }

    updateHtml5ToSave() {
        let saveHtml = "";
        saveHtml = $('#summernote').summernote('code');
        if (saveHtml == null || saveHtml == "" || !lodash.isString(saveHtml)) {
            saveHtml = angular.copy(this.domain.workInstructions.specificInstructionsHeaderText);
        }
        var elements = document.getElementsByClassName("customElement");
        for (var i = 0; i < elements.length; i++) {
            if (elements[i].id != 0) {
                saveHtml = saveHtml.replace( elements[i].innerHTML, "" );
                let wrapped = $("<div>" + saveHtml + "</div>");
                wrapped.find('div.atchbar').remove();
                wrapped.find('div#cdc-' + elements[i].id).remove();
                wrapped.find('div#tle-' + elements[i].id).remove();
                saveHtml  = wrapped.html();
            }
        }
        // remove comment tags from the html string
        saveHtml = saveHtml.replace(/<!--.*?-->/g, "");
        // remove unnecesary white spaces between the tags
        saveHtml = saveHtml.replace(/>[\s]*(&|<)/g, ">$1");
        saveHtml = this.removeDeleteButtonFromSpecInst(saveHtml);

        // Remove invalid dotted border space holder
        while (saveHtml.includes('<span style="padding-top:12px"')) {
            //only a single span with the custom element id will be saved in db
            // all other html elements need to be cleared before saving, they will be added on runtime while rendering the instructon
            let startIdx = saveHtml.indexOf('<span style="padding-top:12px"');
            //closing tags of tipquai
            let closingString = "</tipqaui></span></span></span></span>";
            let endIdx = saveHtml.substring(startIdx).indexOf(closingString);
            saveHtml = saveHtml.replace(saveHtml.substring(startIdx, startIdx + endIdx + closingString.length), "");
        }

        return saveHtml;
    }

    generalWorkSpecInstructionWarningModalClickOK() {
        if (this.warningMessage == this.vari[0].PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING) {
            this.$timeout(()=> {
                angular.element('#workInstructionSpecificInstructionRouteCode').focus();
            }, 200);
        }
    }

    deleteSpecificInstruction() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.requestServerToDeleteSpecificInstruction();
            }
        });
    }

    requestServerToDeleteSpecificInstruction() {
        let params = {
            "specInstructions": this.domain.workInstructions.specificInstructions,
        };
        this.dataService.deletespecificinstructiondata(params)
            .then(data => {
                $log.info('workInstructiondelete: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalWorkSpecInstructionWarningModal').modal('show');
                } else {
                    let index = this.domain.workInstructions.specificInstructionList
                        .findIndex(inst => inst.snSpecInstructionsPk == this.domain.workInstructions.specificInstructions.snSpecInstructionsPk);
                    this.domain.workInstructions.specificInstructionList.splice(index, 1);
                    if (this.domain.workInstructions.specificInstructionList.length > 0) {
                        if (this.domain.workInstructions.specificInstructionsIndex > this.domain.workInstructions.specificInstructionList.length - 1) {
                            this.domain.workInstructions.specificInstructionsIndex--;
                            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
                        } else {
                            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
                        }
                    } else {
                        //clear out specific instructions domain
                        this.clearSpecificInstructionDomain();
                    }
                    this.updateWorkOrder();
                    this.scope.$broadcast(this.BROADCAST_MESSAGES.SPECIFIC_INSTRUCTION_LIST_CHANGED);
                }
            });

        this.domain.workInstructions.recordEdited = false;
        this.domain.workInstructions.textEdited = false;
    }

    openPartNumber() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if (partNumberSelectedRows.length > 0) {
            this.domain.workInstructions.specificInstructionsHeader.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push("APPLIES_TO_ROUTING");
        angular.element("#OperationFind").modal("show");
        if (this.domain.alwEditRouteInspStepOnly) {
            findFormParams.launchExternalTypeList = this.domain.allowedOpMethods;
        }
        openOperationFindForm(this, findFormParams);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        this.domain.workInstructions.specificInstructionsHeader.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm() {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element("#WorkOrderFind").modal("hide");
        this.domain.workInstructions.specificInstructionsHeader.workOrder = selectedRow.workOrder;
    }

    openRouteCodeFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        this.domain.workInstructions.specificInstructionsHeader.routeCode = selectedRow.routeCode;
        this.domain.workInstructions.specificInstructionsHeader.routeNumber = selectedRow.routeNumber;
    }

    initializeStateVariables() {
        if (this.$state.current.name.includes("app.workinstruction.workinstructionsteprelation")) {
            this.listState = "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist";
            this.detailsState = "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionsdata";
        } else {
            this.listState = "app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist";
            this.detailsState = "app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionsdata";
        }
    }

    saveOperationStepForChangeEvent() {
        this.updatedOpSteps = [];
        this.domain.workInstructions.selectedOperationStep.changeEventNum = this.domain.workInstructions.selectedWo.changeEventNum;
        this.updatedOpSteps.push(this.domain.workInstructions.selectedOperationStep);
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "isNew":                false,
            "workOrderRecord":      this.convertDatesForServer(angular.copy(this.domain.workInstructions.selectedWo)),
            "woOperationStepsList": this.updatedOpSteps,
            "skipSpecificRouting":  true,
        };
        params.workOrderRecord.workOrderRevision = -1;
        this.dataService.saveOrUpdateWorkOrderData(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.workInstructions.opListGridData = data.data.woOperationStepsList;
                    this.postWorkOrderUpdate(data.data.workOrder);
                    if (data.data.workOrder && data.data.workOrder.planApprovalStatus) {
                        this.setWorkOrderApprovalStatus(data.data.workOrder.planApprovalStatus);
                    }
                }
            });
    }

    convertDatesForServer(elem) {
        let newElem = angular.copy(elem);
        if (newElem.adddate) {
            newElem.adddate = this.dateToFrmtDate(newElem.adddate);
        }
        if (newElem.jobdate) {
            newElem.jobdate = this.dateToFrmtDate(newElem.jobdate);
        }
        if (newElem.schCompleteDate) {
            newElem.schCompleteDate = this.dateToFrmtDate(newElem.schCompleteDate);
        }
        if (newElem.configEffDate) {
            newElem.configEffDate = this.dateToFrmtDate(newElem.configEffDate);
        }
        if (newElem.dateModifiedRouting) {
            newElem.dateModifiedRouting = this.dateToFrmtDate(newElem.dateModifiedRouting);
        }
        if (newElem.hostLastImportDate) {
            newElem.hostLastImportDate = this.dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }

    convertDates( elem ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    updateWorkOrder() {
        if (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.workOrder) {
            let params = {
                "workOrder":    this.domain.workInstructions.selectedWo.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.workOrder) {
                    this.postWorkOrderUpdate(data.data.workOrder);
                }
            });
        }
    }

    postWorkOrderUpdate(workOrder) {
        this.domain.current.gridResults[this.domain.current.recordIndex] = workOrder;
        let manufacturingPlanRequired = angular.copy(this.domain.workInstructions.selectedWo.manufacturingPlanRequired);
        this.domain.workInstructions.selectedWo = workOrder;
        this.domain.workInstructions.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
        this.convertDates(this.domain.workInstructions.selectedWo);
        if (this.domain.workInstructions.workOrderList) {
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
        }
    }

    getConcatSeparator() {
        return "<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>";
    }

    suppressElementIfNeeded(text) {
        if (this.elementsToSuppress && this.elementsToSuppress.length > 0) {
            this.elementsToSuppress.forEach(element => {
                if (this.textIncludesElement(text, element.elementId)) {
                    if (element.firstInstanceAdded) {
                        text = text.replace(this.getHtmlToRemove(element.elementId), "");
                    } else {
                        element.firstInstanceAdded = true;
                    }
                }
            });
        }
        return text;
    }

    textIncludesElement(text, elementId) {
        return text.includes('id="' + elementId + '"');
    }

    getHtmlToRemove(elementId) {
        return '<span id="' + elementId + '" class="customElement" contenteditable="false" ng-model="input"></span>';
    }

    concatenateSpecificInstructionsForWoSpec() {
        let promiseList = this.getTextsForAllInstructions();

        return new Promise((resolve) => {
            if (promiseList.length) {
                Promise.all(promiseList).then(data => {
                    this.domain.workInstructions.specificInstructionsHeaderText = data.join(this.getConcatSeparator());
                    this.$timeout(()=> {
                    }, 10);
                    resolve();
                });
            } else {
                this.domain.workInstructions.specificInstructionsHeaderText = "";
                resolve();
            }
        });
    }

    getTextsForAllInstructions() {
        let promiseList = [];
        if (this.domain.workInstructions.specificInstructionList) {
            this.domain.workInstructions.specificInstructionList.forEach(instruction => {
                if (instruction.specInstMtsn && instruction.specInstMtsn != 0 ) {
                    let memoTextReqDto = {
                        "moduleType":   "SN",
                        "rStatus":      "A",
                        "mtsn":         instruction.specInstMtsn,
                        "businessUnit": instruction.businessUnit
                    };
                    let newPromise = this.dataService.getMemo(memoTextReqDto).then(result => result.data)
                        .then(data => {
                            if (data.memoHtml) {
                                return this.domain.workInstructions.queryType == 'routing' ?
                                    data.memoHtml : this.suppressElementIfNeeded(data.memoHtml);
                            } else {
                                return "";
                            }
                        });
                    promiseList.push(newPromise);
                }
            });
        }

        return promiseList;
    }
}

export default WorkInstructionSpecificInstructionsController;
