// LINT_TAG 819F173DDF94D161A18828705FBA67F5BB75D388AA82ACE74F3B225353862D25
'use strict';
import WorkInstructionSpecificInstructionsController from '../workInstructionSpecificInstructions.controller';
import GridController from '../../../grid/grid.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import {  gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import $log from 'hlog';
import { openAssetFamilyFindForm } from "../../../common/assetFamilyFindForm/assetFamilyFindForm.controller";
import { openAssetNumberFindForm } from "../../../common/assetNumberFindForm/assetNumberFindForm.controller";

class WorkInstructionSpecificInstructionsDataController extends WorkInstructionSpecificInstructionsController {
    constructor ( dataService, workinstructiondomain, workInstructionSpecificInstructionsDataservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, workinstructiondomain, workInstructionSpecificInstructionsDataservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;
        this.dataService = dataService;
        this.workInstructionSpecificInstructionsDataservice = workInstructionSpecificInstructionsDataservice;
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.$timeout = $timeout;
        this.$scope = $scope;
        this.$compile = $compile;
        this.customDataCaptureView = [];
        this.summerNoteConfig = this.getSummerNoteConfig();

        this.customElementData = {};
        this.buildElementsList = {};

        this.visibleAttachSettings = {
            "isViewOnly":          !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":       this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0,
            "viewingDoc":          false
        };

        this.specificAttachSettings = {
            "isViewOnly":          !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":       this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0,
            "viewingDoc":          false
        };

        this.auditTrailVisibleAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "insertFileOnly":      true
        };

        this.specificInstructionAuditTrailAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.visibleAttachSettings);
        this.setupAttachBars(this.specificAttachSettings);
        this.setupAttachBars(this.auditTrailVisibleAttachmentSettings);
        this.setupAttachBars(this.specificInstructionAuditTrailAttachmentSettings);
        this.setSpecificInstructionData();
        this.initializeCustomVariable();
        var self = this;
        $scope.$on('SPECIFIC_INSTRUCTION_CHANGED', function(event, arg) {
            //$('#summernote').summernote('reset');
            setTimeout(() => {
                self.setSpecificInstructionData();
            }, 50);
            self.visibleAttachSettings.isViewOnly = !self.canEditOrDeleteSpecificInstruction();
            self.specificAttachSettings.isViewOnly = !self.canEditOrDeleteSpecificInstruction();
            // if(self.domain.workInstructions.specificInstructions && (self.domain.workInstructions.specificInstructions.partNumber == null || self.domain.workInstructions.specificInstructions.partNumber == "N/A")){
            //     self.warningMessage = self.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
            //     angular.element('#generalWorkInstructionDataWarningModal').modal('show');
            // }
        });

        $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
            if (self.domain.workInstructions.recordEdited == true) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#generalWorkInstructionDataWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        });

        $scope.$on('OP_STEP_LIST_CHANGED', function(event, arg) {
            self.scope.$parent.vm.scope.$parent.vm.opStepListGridData = self.domain.workInstructions.opListGridData;
        });

        $scope.$on('SAVE_ELEMENT_REL', function(event, arg) {
            self.saveUpdateElementsRelation();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( " tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
        //$("#workInstructionSpecificInstructions").addClass("active");
    }

    getSummerNoteConfig() {
        let self = this;
        let config = {
            'toolbar': [
                [ 'headline', [ 'style' ] ],
                [ 'style', [ 'bold', 'italic', 'underline', 'superscript', 'subscript', 'strikethrough', 'clear' ] ],
                [ 'fontface', [ 'fontname' ] ],
                [ 'textsize', [ 'fontsize' ] ],
                [ 'fontclr', [ 'color' ] ],
                [ 'alignment', [ 'ul', 'ol', 'paragraph', 'lineheight' ] ],
                [ 'height', [ 'height' ] ],
                [ 'table', [ 'table' ] ],
                [ 'insert', [ 'link', 'picture', 'video', 'hr' ] ],
                [ 'view', [ 'fullscreen' ] ]
            ],
            'callbacks': {
                // "onKeyup": function(e) {
                //     console.log('Key is released:', e.keyCode);
                // },
                "onChange": function(contents, $editable) {
                    if (self.canEditOrDeleteSpecificInstruction() && self.domain.workInstructions.recordEdited == false) {
                        self.updateSpecificInstructionText();
                        $('#summernote').summernote('insertText', '');
                    }
                }
            },
        };
        return config;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateSpecificInstructionText();
                }
            });
        };
        editorConfig.bindingOptions = {
            //"value":    'vm.domain.workInstructions.specificInstructionsHeaderText',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateSpecificInstructionText () {
        this.editRecord();
    }

    editRecord() {
        this.domain.workInstructions.recordEdited = true;
        this.domain.workInstructions.textEdited = true;
    }

    setSpecificInstructionData() {
        this.visibleAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "";
        this.visibleAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0;

        this.specificAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "";
        this.specificAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0;
        //set custom data
        if (this.domain.workInstructions.specificInstructionsHeaderText && this.domain.workInstructions.specificInstructionsHeaderText != null) {
            if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
                this.loadElements();
                let self = this;
                setTimeout(() => {
                    if (!this.checkEditOrDeleteSpecificInstruction(self)) {
                        $('.note-editable').attr('contenteditable', false);
                        $('#summernote').summernote('disable');
                    } else {
                        $('.note-editable').attr('contenteditable', true);
                        $('#summernote').summernote('enable');
                    }
                    this.domain.workInstructions.recordEdited = false;
                }, 500);
            } else {
                this.customDataCaptureView = angular.copy(this.domain.customDataCaptureView);
                setTimeout(() => {
                    this.assignUILayoutDataSources(this.customDataCaptureView);
                    this.buildCustomDataElements();
                    $('.note-editable').attr('contenteditable', true);
                    $('#summernote').summernote('enable');
                    this.updateSpecificInstructionText();
                }, 50);
            }
        }
    }

    checkEditOrDeleteSpecificInstruction(self) {
        let record = self.domain.workInstructions.specificInstructionsHeader;
        let header = self.domain.workInstructions.header;
        let clonedRecord = self.domain.workInstructions.specificInstructions;
        return !self.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (self.domain.workInstructions.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (self.domain.workInstructions.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (self.domain.workInstructions.selectedOperationStep && (self.domain.workInstructions.selectedOperationStep.operationStatus == 'W' && self.domain.canEditCurrentOperationStep)
        && (self.domain.workInstructions.selectedWo && (self.domain.workInstructions.selectedWo.manufacturingPlanRequired == "F" || self.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")))
        );
    }

    loadElements () {
        let params = {
            "moduleFk":   this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk,
            "moduleRev":  this.domain.workInstructions.specificInstructionsHeader.specInstRev,
            "moduleName": "SN",
            "screenName": "specificInstructions"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            this.dataService.getAllCustomElements(params).then(data => {
                data = data.data;
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#generalWorkInstructionDataWarningModal').modal('show');
                } else {
                    if (data.elements && data.elements.length > 0) {
                        data.elements.forEach(element => {
                            element.embeddedHtml = true;
                            element.isVisible = true;
                            element.isReadOnly = true;
                            element.id = element.elementId;
                        });
                        data.elements.forEach(item => this.setAssetRecordTypeElementLabel(item));
                        this.customDataCaptureView = data.elements;
                        this.assignUILayoutDataSources(this.customDataCaptureView);
                        this.buildCustomDataElements();
                    }
                }
            });
        }
    }

    buildCustomDataElements() {
        let self = this;
        //unknown why two sets are being made. This is a workaround for now.
        if (document.getElementsByClassName("form-control input-md summernote")[0]) {
            document.getElementsByClassName("form-control input-md summernote")[0].innerHTML = "";
        }
        var fillElements = document.getElementsByClassName("customElement");
        for (var n = 0; n < fillElements.length; n++) {
            let elemId = this.getElementIdFromID(fillElements[n].id);
            if (elemId != 0) {
                let html = angular.element(`<span style="padding-top:10px" class="tipqaui-dotted-border"><span ng-repeat="element in vm.customDataCaptureView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span>`);
                // let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureView | filter:'{id:${fillElements[n].id}}' : true"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                let element = document.getElementById(fillElements[n].id);
                element = angular.element(element);
                element.append(html);
                html = self.$compile(html)(self.$scope);
            }
            if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
                this.domain.workInstructions.recordEdited = false;
                this.domain.workInstructions.textEdited = false;
            }
        }
        if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
            this.domain.workInstructions.recordEdited = false;
            this.domain.workInstructions.textEdited = false;
        }
    }

    extraElementArguments() {
        let string = `
        <div class="equal-margin" ng-if="element.elementType == 'customDataCalculation'">
            <div class="scheduler-border"  ng-show="true">
                <div class="row margin-btn-rows" ng-show="true">
                    <div class = "col-md-6">
                        <label > {{vm.vari[0].CUSTOM_DATA_CALCULATION}} </label>
                    </div>
                    <div class = "col-md-3">
                        <input type="checkbox" ng-disabled="(element.elementType == 'sectionHeader' && !element.isRequired) || vm.screenIsViewOnly" ng-model="element.isRequired" />
		                <label>{{vm.vari[0].REQUIRED}}</label>
                    </div>
                    <div class = "col-mid-3">
                        <button class="btn" title="New" ><i class="glyphicon glyphicon-plus noMargin"></i></button>
                        <button class="btn" title="Delete" ><i class="glyphicon glyphicon-minus noMargin"></i></button>
                        <button class="btn" title="Save"><i class="glyphicon glyphicon-ok noMargin"></i></button>
                        <button class="btn" title="Cancel"><i class="glyphicon glyphicon-remove noMargin"></i></button>
                    </div>
                    <div class='col-xs-12' >
                        <tipgrid
                            gridcontainer="vm.customDataCalcGridContainer"
                            gridconfig="vm.customDataCalcGridConfig"
                            results="vm.customDataCalcGridData[element.elementId]"
                            lang= "vm.vari[0]"
                            pagescope= "vm">
                        </tipgrid>
                    </div>
                </div>
            </div>
        </div>`;
        return string;
    }

    openAssetFamilyFindForm () {
        angular.element( '#assetFamilyQuery' ).modal( 'show' );
        openAssetFamilyFindForm(this);
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.segmentRecord.assetFamily = selectedRows[0].toolFamily;
        }
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
        if (rows && rows.length > 0) {
            this.segmentRecord.assetNumber = rows[0].toolNum;
        }
    }

    setAssetSegmentPromptInputLabel() {
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            this.assetTypePromtLabel = this.vari[0].ASSET_NUMBER_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_NUMBER_TO_CAPTURE;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            this.assetTypePromtLabel = this.vari[0].ASSET_FAMILY_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_FAMILY_TO_CAPTURE;
        } else {
            this.assetTypeLabel = '';
            this.assetTypePromtHeader = '';
        }
    }

    // saveAssetDataSegment(newElementToAdd) {
    //     let params = {
    //         ...newElementToAdd,
    //         "loginId": this.userData.loginId,
    //     };
    //     if (this.segmentRecord.assetInputType === "assetNumber") {
    //         params.assetNumber = this.segmentRecord.assetNumber;
    //     } else if (this.segmentRecord.assetInputType === "assetFamily") {
    //         params.assetFamily = this.segmentRecord.assetFamily;
    //     }
    //     this.dataService.createOrUpdateCustomElement(params).then(data => {
    //         let message = data.data.message;
    //         if (message) {
    //             this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //             angular.element( '#generalWorkInstructionDataWarningModal' ).modal( 'show' );
    //         } else {
    //             angular.element('#workInstructionAssetTypeDataSegmentModal').modal('hide');
    //             this.prepareElementToDisplay(newElementToAdd);
    //             this.$timeout(()=> {
    //                 this.createHtml(newElementToAdd);
    //                 this.dataSegmentFindFormClickCancel();
    //             }, 100);
    //         }
    //     });
    // }

    setAssetRecordTypeElementLabel(elementToView) {
        this.setAssetRecordSpecData(elementToView);
        if (elementToView.elementType == 'recordAsset') {
            let label = "";
            let elementAttributes = JSON.parse(elementToView.attributes);
            if (elementAttributes.assetInputType === "assetNumber") {
                label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', elementToView.assetNumber || elementAttributes.assetNumber || '');
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', elementToView.assetFamily || elementAttributes.assetNumber || '');
            } else {
                label = '""';
            }
            elementToView.label = label;
        }
    }

    setAssetRecordSpecData(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
            let spec = '';
            let elementAttributes = JSON.parse(elementToView.attributes);
            let elementSpecData = elementToView.elementSpecData ? JSON.parse(elementToView.elementSpecData) : {};
            if (elementAttributes.assetInputType === "assetNumber") {
                elementToView.assetNumber = elementAttributes.assetNumber || elementToView.elementSpecInputValue || '';
                spec = '-an-' + elementToView.assetNumber;
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                elementToView.assetFamily = elementAttributes.assetFamily || elementToView.elementSpecInputValue || '';
                spec = '-af-' + elementToView.assetFamily;
            }
            elementToView.id = elementToView.id + spec;
        }
    }

    assetPromptClickOk() {
        let params = {
            "label":        this.assetSegmentRecordToAdd.label,
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        angular.element('#workInstructionAssetTypeDataSegmentModal').modal('hide');
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = this.segmentRecord.assetNumber;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = this.segmentRecord.assetFamily;
        }
        this.dataService.validateAssetNumberOrFamily(params).then(result => result.data).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                angular.element( '#generalWorkInstructionDataWarningModal' ).modal( 'show' );
                return;
            }
            let htmlCode = '<span style="display:none">%&@&%</span>';
            $('#summernote').summernote('pasteHTML', htmlCode);
            let newElementToAdd = angular.copy(this.assetSegmentRecordToAdd);
            newElementToAdd.attributes = JSON.stringify(this.segmentRecord);

            this.prepareElementToDisplay(newElementToAdd);
            this.$timeout(()=> {
                this.createHtml(newElementToAdd);
                this.dataSegmentFindFormClickCancel();
            }, 100);
        });
    }

    addDataSegment() {
        let htmlCode = '<span style="display:none">%&@&%</span>';
        $('#summernote').summernote('pasteHTML', htmlCode);
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        openDataSegmentFindForm(this, true, findFormParams, this.$timeout, true, true);
    }

    dataSegmentFindFormGridClickOK(row) {
        let self = this;
        let newElementToAdd = angular.copy( row[0] );
        if (newElementToAdd.elementType === 'recordAsset') {
            this.assetSegmentRecordToAdd = newElementToAdd;
            this.segmentRecord = JSON.parse(newElementToAdd.attributes);
            if ((this.segmentRecord.assetInputType === "assetNumber" && !this.segmentRecord.assetNumber) ||
                (this.segmentRecord.assetInputType === "assetFamily" && !this.segmentRecord.assetFamily)
            ) {
                this.setAssetSegmentPromptInputLabel();
                angular.element('#workInstructionAssetTypeDataSegmentModal').modal('show');
                return;
            }
        }
        this.prepareElementToDisplay(newElementToAdd);
        self.createHtml(newElementToAdd);
    }

    dataSegmentFindFormClickCancel() {
        this.domain.workInstructions.specificInstructionsHeaderText = this.domain.workInstructions.specificInstructionsHeaderText.replace( '<span style="display:none">%&amp;@&amp;%</span>', '' );
    }

    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = true;
        elementToView.isVisible = true; //Hide piece level elements from screen. we need to display it in grid instead
        elementToView.canDelete = false;
        elementToView.isDataModified = false;
        elementToView.embeddedHtml = true;
        elementToView.isReadOnly = true;
        // if (elementToView.elementType === 'timeControlled') {
        //     elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        // } else if (elementToView.elementType === 'timeLapseEvent') {
        //     elementToView.width = "col-xs-12 col-sm-12 col-md-12";
        // }
        //Convert String to JSON object
        if (elementToView.attributes && elementToView.elementType !== 'timeLapseEvent') {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                elementToView[key] = lData[key];
            }
        }
        if (elementToView.elementType === 'recordAsset') {
            let spec = '';
            if (elementToView.assetInputType === "assetNumber") {
                spec = '-an-' + elementToView.assetNumber;
            } else if (elementToView.assetInputType === 'assetFamily') {
                spec = '-af-' + elementToView.assetFamily;
            }
            elementToView.id = elementToView.id + spec;
            this.setAssetRecordTypeElementLabel(elementToView);
        }
    }

    createHtml(elementToView) {
        let self = this;
        let allowAdd = true;
        var fillElements = document.getElementsByClassName("customElement");
        for (var n = 0; n < fillElements.length; n++) {
            if (this.getElementIdFromID(fillElements[n].id) != 0 && (fillElements[n].id == elementToView.id))  {
                allowAdd = false;
            }
        }
        if (allowAdd) {
            let existsInCapture = false;
            this.customDataCaptureView.forEach(element => {
                if (element.id == elementToView.id) {
                    existsInCapture = true;
                }
            });
            if (!existsInCapture) {
                this.customDataCaptureView.push(elementToView);
            }
            this.domain.workInstructions.specificInstructionsHeaderText = this.domain.workInstructions.specificInstructionsHeaderText.replace( '<span style="display:none">%&amp;@&amp;%</span>', '&nbsp<span id="' + elementToView.id + '" class="customElement" contenteditable="false" ng-model="input"></span>&nbsp' );
            setTimeout(() => {
                let html = angular.element(`<span style="padding-top:10px" class="tipqaui-dotted-border"><span ng-repeat="element in vm.customDataCaptureView | filter:{elementId:${elementToView.elementId}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span>`);
                //let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureView | filter:{id:'${elementToView.id}'}:true"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                let element = document.getElementById(elementToView.id);
                element = angular.element(element);
                element.append(html);
                html = self.$compile(html)(self.$scope);
                self.$scope.$digest();
            }, 500);
        } else {
            this.domain.workInstructions.specificInstructionsHeaderText = this.domain.workInstructions.specificInstructionsHeaderText.replace( '<span style="display:none">%&amp;@&amp;%</span>', '' );
            this.warningMessage = this.vari[0].DUPLICATE_CUSTOM_ELEMENT_ADDED;
            angular.element( '#generalWorkInstructionDataWarningModal' ).modal( 'show' );
        }
    }

    saveUpdateElementsRelation() {
        let elementSpecs = this.updateRecordsToElementsRelation();
        let params = {
            "enableDataCapture": true,
            "moduleFk":          this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk,
            "moduleRev":         this.domain.workInstructions.specificInstructionsHeader.specInstRev,
            "moduleName":        "SN",
            "loginId":           this.userData.loginId,
            "elementSpecData":   elementSpecs,
            "screenName":        "specificInstructions",
            "businessUnit":      this.userData.businessUnit
        };
        this.dataService.updateRecordsToElementsRelation( params ).then( data => {
            data = data.data;
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#generalWorkInstructionDataWarningModal' ).modal( 'show' );
            } else {
                console.log("saved elements");
            }
        } );
    }

    updateRecordsToElementsRelation() {
        var elements = document.getElementsByClassName("customElement");
        let elementIds = [];
        let elementList = [];
        for (var i = 0; i < elements.length; i++) {
            let elementId = Number(this.getElementIdFromID(elements[i].id));
            if (elementIds.indexOf(elementId) === -1 && elementId != 0) {
                elementIds.push(elementId);
                let elementSpecData = {};
                elementSpecData.elementId = elementId;
                elementSpecData.isRequired = 'F';
                // elementList[elementId] = "F";
                var element = this.customDataCaptureView.find(x => x.elementId  == elementId);
                if (element.elementType == 'recordAsset') {
                    if (element.assetInputType === "assetNumber") {
                        elementSpecData.elementSpecInputType = 'assetNumber';
                        elementSpecData.elementSpecInputValue = element.assetNumber;
                    } else if (element.assetInputType === 'assetFamily') {
                        elementSpecData.elementSpecInputType = 'assetFamily';
                        elementSpecData.elementSpecInputValue = element.assetFamily;
                    }
                    elementList.push(elementSpecData);
                }
            }
        }
        return elementList;
    }

    getElementIdFromID(id) {
        return id && isNaN(id) ? id.split('-', 1)[0] : id;
    }

    savespecificAttachments(group) {
        this.specificAttachSettings.attachmentGrp = group;
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrp = group;
        this.domain.workInstructions.recordEdited = true;
    }

    saveVisibleAttachments(group) {
        this.visibleAttachSettings.attachmentGrp = group;
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable = group;
        this.domain.workInstructions.recordEdited = true;
    }

    openAuditTrailModal () {
        if (this.domain.workInstructions.specificInstructions.specInstSn && this.domain.workInstructions.specificInstructions.specInstSn > 0 ) {
            let self = this;
            this.specificInstructionAuditTrailListGridContainer = this.enums.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER;
            this.specificInstructionAuditTrailListGenericName = this.enums.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME;
            this.specificInstructionAuditTrailListGridData = [];
            this.specificInstructionAuditTrailListGridCanEdit = false;
            this.specificInstructionAuditTrailSelectedRecord = {};
            this.currentSpecificInstructionAuditTrailGridResults = [];
            this.qyeryButton = false;
            this.auditTrailFirstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.specificInstructionAuditTrailListGridData,
                "paginate": false
            });

            angular.element( "#specificInstructionAuditTrailWarningModal" ).modal( "show" );
            let params = {
                "businessUnit":       this.domain.workInstructions.specificInstructions.businessUnit,
                "specInstSn":         this.domain.workInstructions.specificInstructions.specInstSn,
                "includeAllRevision": true
            };
            this.dataService.getSpecificInstructionQueryResult( params ).then( data =>{
                if ( data.data.message ) {
                    self.warningMessage = data.data.message;
                    angular.element( "#specificInstructionAuditTrailWarningModal" ).modal( "show" );
                } else {
                    self.specificInstructionAuditTrailListGridConfig = self.listAuditTrailGetGridConfig( self );
                    if ( data.data.specificInstructionList ) {
                        self.specificInstructionAuditTrailListGridData = data.data.specificInstructionList;
                    } else {
                        self.specificInstructionAuditTrailListGridData = [];
                    }
                }
            } );
        }
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getAuditTrailListGridColumns( self.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring( self, self.specificInstructionAuditTrailListGridContainer, self.specificInstructionAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.specificInstructionAuditTrailListGridContainer, self.specificInstructionAuditTrailListGenericName, self.specificInstructionAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.specificInstructionAuditTrailListGridContainer);

            if (self.specificInstructionAuditTrailListGridData.length > 0) {
                let filter =  dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null ||  angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.specificInstructionAuditTrailRowData) {
                        this.specificInstructionAuditTrailSelectedRecord = self.specificInstructionAuditTrailRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeAuditTrailSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.currentSpecificInstructionAuditTrailGridResults = self.mapSource.store()._array;
                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.currentSpecificInstructionAuditTrailGridResults = items;
                            if (!self.auditTrailFirstLoad) {
                                self.currentRecordIndex = 0;
                                self.specificInstructionAuditTrailSelectedRecord = self.currentSpecificInstructionAuditTrailGridResults[self.currentRecordIndex];
                                self.changeAuditTrailSelectedRow();
                            } else {
                                self.auditTrailFirstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.specificInstructionAuditTrailSelectedRecord = e.data;
            this.currentRecordIndex = this.currentSpecificInstructionAuditTrailGridResults.indexOf(e.data);
            this.auditTrailVisibleAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrpViewable;
            this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrp;
            this.loadSpecificInstrucionForAuditTrail();
        };

        return gridConfig;
    }

    loadSpecificInstrucionForAuditTrail () {
        if (this.specificInstructionAuditTrailSelectedRecord) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionAuditTrailSelectedRecord.specInstMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.dataService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        self.specificInstructionAuditTrailSelectedRecord.specificInstruction = data.data.text;
                    } );
            } else {
                self.specificInstructionAuditTrailSelectedRecord.specificInstruction = '';
            }
        }
    }

    changeAuditTrailSelectedRow() {
        let dataGrid = getGridInstance(this.specificInstructionAuditTrailListGridContainer);
        dataGrid.selectRows(this.specificInstructionAuditTrailSelectedRecord, false);
    }

    getAuditTrailListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    initializeCustomVariable() {
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            }
        ];
        this.customDataCalcGridData = {};
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'true'
        };

        gridConfig['filterRow'] = {
            "visible": false
        };

        gridConfig['groupPanel'] = {
            "visible": false
        };

        gridConfig.sorting = {
            "mode": "none"
        };

        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };

        gridConfig['selection'] = { "mode": 'single' };

        gridConfig['editing'] =  { "mode": 'cell' };

        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance = e.component;
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {

        };

        gridConfig['onRowUpdated'] = (e) => {

        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang.VALUE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang.RETRIEVAL_METHOD,
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang.DEVICE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang.TOLERANCE_MIN
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang.TOLERANCE_MAX
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang.FORMULA,
                "minWidth":  300
            }
        ];
        return columns;
    }
}

export default WorkInstructionSpecificInstructionsDataController;
