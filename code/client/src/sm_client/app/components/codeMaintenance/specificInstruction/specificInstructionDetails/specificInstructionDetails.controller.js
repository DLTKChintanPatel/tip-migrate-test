'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';

class SpecificInstructionDetailsController extends SpecificInstructionController {
    constructor(specificInstructionDetailsService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificinstructiondetails', dataService, specificInstructionDomain, specificInstructionDetailsService, $state, $stateParams, $q, $scope);
        super.activate();
        this.specificInstructionDetailsService = specificInstructionDetailsService;
        this.domain = specificInstructionDomain;
        this.dataService = dataService;
        this.initAttachmentBars();
        this.initializeVariables();
        this.getSnSetUp ();
        let self = this;
        $scope.$on( 'SAVE_DATA', function (event,arg) {
            self.saveData();
        } );
        $scope.$on('CREATE_SPECIFIC_INSTRUCTION', function(event, args) {
            self.createNewSpecificInstruction();
        })
        $scope.$on('CANCEL_CHANGES', function(event, args) {
            self.cancelChanges();
        })
    }

    createNewSpecificInstruction() {
        this.originalSpecificInstruction = this.domain.currentSelectedSpecificInstructionRecord;
        this.domain.currentSelectedSpecificInstructionRecord = {};
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
        this.specificInstructionRecord.snSpecInstructionsPk = 0;
        this.specificInstructionRecord.partNumber = "";
        this.specificInstructionRecord.operationCode = "";
        this.specificInstructionRecord.rstatus = "A";
        this.specificInstructionRecord.businessUnit = this.userData.businessUnit;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.workOrder = "";
        this.specificInstructionRecord.partRevision = "";
        this.dateModified = "";

        this.domain.isDataModified = false;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = false;
    }

    cancelChanges() {
        this.specificInstructionRecord = angular.copy(this.originalSpecificInstruction);
        this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionRecord;
        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDate( this.specificInstructionRecord.dateModified ) : null;
        this.domain.saveDataDisable = true;
        this.domain.isDataModified = false;
    }

    initializeVariables() {
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};
        this.originalSpecificInstruction = angular.copy(this.specificInstructionRecord);
        this.dateModified = this.specificInstructionRecord.dateModified ? this.dateToFrmtDate( this.specificInstructionRecord.dateModified ) : null;
        this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable;
        this.specificInstructionAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrp;
        this.loadSpecificInstrucion();
    }

    initAttachmentBars () {
        this.visibleAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.specificInstructionAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.specificInstructionAttachmentSettings );
    }

    saveVisibleAttachment(attachmentGrp) {
        this.specificInstructionRecord.attachmentGrpViewable = attachmentGrp;
    }

    saveSpecificInstructionVisibleAttachment(attachmentGrp) {
        this.specificInstructionRecord.attachmentGrp = attachmentGrp;
    }

    loadSpecificInstrucion () {
        if (this.specificInstructionRecord) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionRecord.specInstMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto )
                    .then( data => {
                        self.isSpecificInstructionCommentUpdated = false;
                        self.specificInstructionRecord.specificInstruction = data.text;
                    } );
            } else {
                self.specificInstructionRecord.specificInstruction = '';
            }
        }
    }

    updateSpecificInstructionText() {
        this.isSpecificInstructionCommentUpdated = true;
        console.log(this.specificInstructionRecord.specificInstruction);
    }

    saveData() {
        if(this.specificInstructionRecord && this.specificInstructionRecord.operationCode) {
            let params = {
                    "isSpecificInstructionDetailUpdated": true,
                    "isSpecificInstructionCommentUpdated": this.isSpecificInstructionCommentUpdated,
                    "specificInstructionCommentText": this.specificInstructionRecord.specificInstruction,
                    "snSpecificInstruction": this.specificInstructionRecord
            }
            this.specificInstructionDetailsService.saveOrUpdateSpecificInstructionData(params).then(data =>{
                if(data.message == "NO_DATA_CHANGES") {
                    console.log("NO DATA CHANGES");
                } else {
                    this.specificInstructionRecord = data.snSpecificInstruction;
                    this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionRecord;
                    this.originalSpecificInstruction = angular.copy(this.specificInstructionRecord);
                    this.updateSpecificInstructionGridData ();
                    this.loadSpecificInstrucion();
                }
            })
        } else {
            this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
                angular.element( "#specificInstructionDetailsWarningModal" ).modal( "show" );
        }

    }

    updateSpecificInstructionGridData () {
        if ( this.specificInstructionRecord.revision > 1 ) {
            if ( this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length > 0 ) {
                let rowIndex = this.domain.specificInstructionGridData.indexOf( this.domain.currentSelectedSpecificInstructionRecord );
                if ( rowIndex > -1 ) {
                    this.domain.specificInstructionGridData[rowIndex] = this.specificInstructionRecord;
                }
            }
            if ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0 ) {
                let rowIndex = this.domain.currentSpecificInstructionGridResults.indexOf( this.domain.currentSelectedSpecificInstructionRecord );
                if ( rowIndex > -1 ) {
                    this.domain.currentSpecificInstructionGridResults[rowIndex] = this.specificInstructionRecord;
                }
            }
        } else if ( this.specificInstructionRecord.revision == 1 ) {
            this.domain.specificInstructionGridData.push( this.specificInstructionRecord );
        }
    }

    getSnSetUp () {
        this.specificInstructionDetailsService.getSnSetup().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#specificInstructionDetailsWarningModal" ).modal( 'show' );
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
    }

    warningModalClickOk() {
    }
}

export default SpecificInstructionDetailsController;
