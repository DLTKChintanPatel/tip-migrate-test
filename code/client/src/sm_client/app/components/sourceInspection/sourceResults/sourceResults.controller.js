'use strict';
import $log from 'hlog';
import moment from 'moment';
import lodash from 'lodash';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridCloseEditCell, gridSaveEditData, gridGetSelectedRowsDataAll, gridSelectRows, gridFilter, gridSelectRowsByIndexes, gridClearFilter, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class SourceResultsController extends SourceInspectionController {
    constructor(sourceResultsService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sourceResults', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout, $location);

        this.userData = super.getUser().getUserData();
        this.siResultsData = this.domain.getDomainData();
        this.instructions = "";
        this.inpsectionImage = TRANSPARENT_IMAGE;
        this.sourceResultsGenericName = this.enums.SOURCE_INSPECTION_RESULT_GENERIC_NAME;

    //    CKEDITOR.inline( 'instructionsMemo' );

        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "RI",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.resultRemarks = "";
        this.initialRemarks = "";
        this.resultAttachSettings = {
            isViewOnly: false,
            moduleType: "RI",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        // this.standardRemarkAttachSettings = {
        //     isViewOnly: true,
        //     moduleType: "G",
        //     canInsertAttachment: false,
        //     maxAttachmentSize: 0,
        //     allowProprietary: false,
        //     canShowProprietary: false,
        //     businessUnit: "",
        //     attachmentGrp: 0,
        //     viewingDoc: false
        // };
        this.sourceResultsService = sourceResultsService;
        this.dataService = dataService;
        this.defectCodes = [];
        this.operationStatus = [];

        this.isSerialized = super.getUser().getIsSerialized();
        this.recordIsViewOnly = false;
        this.recordIsLocked = false;
        this.gridCols = null;
        this.gridCanEdit = null;
        this.sourceResultsGridConfig = this.listGridConfig();
        $log.info('GridConfiguration: ' + this.listGridConfig);

        if (this.vari) {
            //    $log.info("this.vari", this.vari );
            this.sourceResultsGridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.sourceResultsGridConfig = self.listGridConfig(self.vari);
            });
        }

        this.gridLayout = null;

        this.siCriteriaDTO = null;
        this.entryStateParameters = null;
        this.data = null;
        this.siInspection = sourceinspectiondomain;

        this.changedRow = null;
        this.warningMessage = "";
        this.isRowUpdated = false;
    //     this.isUnload = false;       
        this.currentRowIsReadOnly = false;
    //     this.suppressCriteria = false;  //JPC 5/2/16 ID#32409 for suppressed Criteria via operation status, this signals the results text is read only.         
    //     this.isCollapsed = true;  //Insert Criteria insert instructions box. 

        this.location = $location;
        this.fromState = $stateParams.fromState;


        this.measurePassQty = 0;
        this.measureFailQty = 0;
        this.sourceResultsGridContainer = 'sourceResultsGridContainer';

        this.sourceResultsgridCanEdit = true;
        this.data = this.domain.getResultData();
        this.sourceinspectiondomain = sourceinspectiondomain;
        this.loadSICriteriaGrid();
        this.data = null;

    //     this.StopNav = false;
         this.criteriaErrorModalAllowsUserToContinue = false;
    //     this.selectedCritCodeDesc = '';
    //     this.upper = false;
    //     this.isRecordToolsHidden = true;
        this.siToolUsageData = [];
    //     this.toolNumEntry = { toolNum: "", toolNumDesc: "", toolBeingValidated: false };  //Tool entered on record tools dialog        
    //     this.criteriaToolUsageData = [];  //Dataset used by the record tools grid.
    //     this.currentCriteriaRow = {};  //Current criteria row selected by user. used for async events. 
    //     this.ipToolUsageGridConfiguration = null;
    //     //Current criteria row selected.  Master criteria records vs child measurement records.
    //     this.currentCriteria = {
    //         critCode: "",
    //         critSN: 0,
    //         critType: ""
    //     };
        this.failedCriteria = [];
        this.failedCritList = [];
        this.ncExists = false;
        this.openNcData = null;
        this.createNcPromptGridConfiguration = null;
        this.saveMode = null;

    //     //standard remarks
    //     this.standardRemarkData = null;
    //     //this.standardRemark = null;
        this.standardRemarkGridConfiguration = null;
    //     this.standardRemarkModalValue = null;

        this.saveInspectionRowRequestDTO = {
            risn: 0,
            businessUnit: "",
            isCompleting: false,
            isSaving: false,
            isCriteriaRowSaving: false,
            inspStatus: "S",
            qtyAccepted: 0,
            qtyRejected: 0,
            whoModified: "",
            dateModified: null,
            hostOrderNumber: 0,
            riCrit: [],
            serialNumbers: [],
            inspBy: "",
            supplier: ""
        };

    //     this.insertCriteria = {
    //         insertCriteriaSelection: "",
    //         insertDescription: "",
    //         commonCriteriaList: [],
    //         selectedCommonCriteria: "",
    //         editDescription: "",
    //         newInstructions: ""
    //     }

        //red-borders
        this.focusId = "";
        this.validations = {
            resultRemarks: {
                required: false,
                invalid: false,
                tooltip: ""
            }
        }
        this.MAX_MEASUREMENT = 9999999;  //number(13,6)

        this.activate();

    }

    // cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout     
    //     $log.info("cleanup eventType =" + eventType);
    //     var doLogout = true;
    //     if (eventType === "messageHandler") {
    //         super.cleanup();
    //         $log.info("IP is closed or locked =", this.recordIsViewOnly);
    //         if (!this.recordIsViewOnly) {
    //             //if(!this.isSavedOnce){
    //                 this.saveInspection();
    //             //}
    //         }
    //     }
    //     if (eventType === "unloadHandler") {
    //         if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
    //             this.instructionAttachSettings.viewingDoc = false;
    //             this.resultAttachSettings.viewingDoc = false;
    //             this.standardRemarkAttachSettings.viewingDoc = false;
    //             doLogout = false;
    //         }
    //         else {
    //             super.cleanup();
    //             $log.info("IP is closed or locked =", this.recordIsViewOnly);
    //             if (!this.recordIsViewOnly) {
    //                 //There can be only one call to the server, so the unlock and logout will be done with the saveInspection call. 
    //                 //if(!this.isSavedOnce){
    //                     this.saveInspection(true);   //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
    //                     doLogout = false;
    //                 //}
    //             }
    //         }
    //     }
    //     return doLogout;
    // }

    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        // not needed for here like it is in Nc, not sure why viewing in IP doesn't run the save event but it does in NC.
        // if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
        //     this.instructionAttachSettings.viewingDoc = false;
        //     this.resultAttachSettings.viewingDoc = false;
        //     this.standardRemarkAttachSettings.viewingDoc = false;
        // }
        // else {
        //let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();

        let rows = gridGetSelectedRowsDataAll(this.sourceResultsGridContainer);

        let updatedRow = rows[0];

        updatedRow.resultAttachmentGrp = attachmentGrp;

        this.saveRow(updatedRow, true);

        //Update all other rows for this criteria in memory.  No need to update the database. 
        let critList = this.siCriteriaDTO.filter(c => {
            return (c.critCode === updatedRow.critCode) && (c.critSN === updatedRow.critSN) && (c.critType === updatedRow.critType);
        });
        critList.forEach(row => {
            row.resultAttachmentGrp = attachmentGrp;
        });
        // }            
    }

    activate() {
        super.activate();
        //Do we need to check on three parms for this.
       // if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parallel

            this.setupAttachBars(this.instructionAttachSettings);
            this.setupAttachBars(this.resultAttachSettings);
            //this.setupAttachBars(this.standardRemarkAttachSettings);

            this.getGridAndData();
            this.applyMenuItemAccess(); 
            //this.getStandardRemarkGridAndData();
            // this.getCommonCriteriaLookup();
            // this.getIPRecordToolsGridSettings();
            // this.createNcPromptGridConfiguration = this.renderCreateNcPromptGrid();
      //  }
    }

    saveButtonClick() {
        if (!this.recordIsViewOnly) {
            console.log($("#resultsMemo").val());
            this.saveInspection().then(result => {
                //check to see if we are already displaying a modal.  
                //We don't want to display another modal or navigate the screen if a modal is already showing

                if (!this.criteriaErrorModalAllowsUserToContinue && !(angular.element('#warningMess').data('bs.modal') || {}).isShown) {
                    //after we save the record, check to see
                    //if we have any valid criteria with defect codes assigned.
                    //if so, ask the user if they want t create a nonconformance.
                    this.validateCriteria();
                    this.getAvailableNcCriteria();
                    if (this.failedCriteria.length > 0) {
                        angular.element('#CreateNcQuestion').modal('show');
                    }
                    else {
                        if (!this.StopNav) {
                            this.NavBack();  
                        } else {
                            this.StopNav = false;
                        }
                    }
                }
            })
        } else {
            this.NavBack();
        }
    }

    inspectionCompleteClick() {
        //$("#gridContainer").dxDataGrid('instance').saveEditData();
        gridSaveEditData(this.sourceResultsGridContainer);
        if (this.isRowUpdated) {  //Memo may be updated only. 
            //let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
            let rows = gridGetSelectedRowsDataAll(this.sourceResultsGridContainer);
            let currentRow = rows[0];
            this.processResultsRemarks(currentRow);
        }
        //Validations.
        // SI complete validations: 
        // -	check that all criteria have been given a attribute or measurement
        // -    pass + fail is not > sample size.
        // -	all criteria status have been populated
        // -	all failed criteria have a defect code        
        // -    based on security, make sure result text has been entered. 
        // -    A user can complete an inspection when the RI PwAdmin Security value allowCompleteInspection = ‘T’
        //reset validation state. 
        for (var obj in this.validations) {
            this.validations[obj].invalid = false;
            this.validations[obj].tooltip = ""
        };
        var validationMessage = "";
        var someCriteriaFailed = false;
        var someCriteriaHasWarning = false;
        //Reset failed rows. 
        //$("#gridContainer").dxDataGrid('instance').clearFilter();
        gridClearFilter(this.sourceResultsGridContainer);
        this.siCriteriaDTO.forEach(row => {
            row.failed = false;
        })

        // -	check that all criteria have been given a attribute or measurement
        let failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateMeasureRecorded(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a measurement or attribute. \n");
            someCriteriaFailed = true;
        }
        // -  pass + fail is not > sample size.
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validatePassFail(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Pass + Fail quantities are less than the Sample Size. \n");
            someCriteriaFailed = true;
        }
        //Pass + Fail can't be more than the Lot Qty. 
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validatePassFailForLotQty(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Pass + Fail quantities are greater than the Inspection's Lot Quantity. \n");
            someCriteriaFailed = true;
        }
        //Attribute or Measurement is failed, but failed qty is not > 0.
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateMeasurementFailQty(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Fail quantity should be greater than zero for a failed measurement/attribute value.\n");
            someCriteriaFailed = true;
        }
        // -	all criteria status have been populated
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateOperationStatus(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a Status Code. \n");
            someCriteriaFailed = true;
        }
        // -	all failed criteria have a defect code        
        failedCrit = this.siCriteriaDTO.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                failed = this.validateDefectCode(row);
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a Defect Code. \n");
            someCriteriaFailed = true;
        }
        if (this.isSerialized) {
            // - serial number is assigned to only one piece       
            failedCrit = this.siCriteriaDTO.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    failed = this.validateOnePiecePerSerial(row);
                }
                return failed;
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("A single serial number cannot be assigned to more than one piece. Please review serial number and pieces column. \n"); // bk 10/12/2016 #33571
                someCriteriaFailed = true;
            }
            // -	piece only uses one serial number        
            failedCrit = this.siCriteriaDTO.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    failed = this.validateOneSerialPerPiece(row);
                }
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Piece contains more than one serial number. \n");
                someCriteriaFailed = true;
            }
            // -	 all serial numbers have been used        
            failedCrit = this.validateAllSerialNumbersUsed();
            if (failedCrit) {
                validationMessage = validationMessage.concat("One or more serial numbers have not been used. \n");
                someCriteriaFailed = true;
            }
        }
        // -    based on security, make sure result text has been entered. 
        if (this.data.riSetup.reqResultText.toUpperCase() != "N") {
            failedCrit = this.siCriteriaDTO.filter(row => {
                let ok = true;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    ok = row.result ? row.result.length > 0 : false;
                }
                if (!ok) { row.failed = true; }
                return !ok;
            });
            if (failedCrit.length > 0) {
                this.validations.resultRemarks.invalid = true;
                this.focusId = "resultsMemo";
                switch (this.data.riSetup.reqResultText.toUpperCase()) {
                    case "P":
                        validationMessage = validationMessage.concat("A Result Description must be entered. \n");
                        someCriteriaFailed = true;
                        this.validations.resultRemarks.tooltip = "A Result Description must be entered.";
                        break;
                    case "M":
                        validationMessage = validationMessage.concat("Warning: A Result Description must be entered. \n");
                        someCriteriaHasWarning = true;
                        this.validations.resultRemarks.tooltip = "Warning: A Result Description must be entered.";
                        break;
                    default:
                        $log.warn("Unknown riSetup.reqResultText type when evaluating criteria.");
                }
            }
        }
        if (this.isSerialized && this.data.riSetup.requireSerialMeasurements === 'T') {
            failedCrit = this.siCriteriaDTO.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    failed = this.validateSerialNumberExists(row);
                }
                return failed;
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Missing a Serial Number. ");
                someCriteriaFailed = true;
            }
        }
        //Validate the number of tools entered per criteria. 
        // if (this.data.riSetup && this.data.riSetup.toolNumbersEntered.toUpperCase() != "N") {
        //     failedCrit = this.ipDetailService.validateNumberOfToolsForAllCriteria(this.specificCriteriaDTOList, this.siToolUsageData, this.data.riSetup, this.operationStatus);
        //     if (failedCrit.length > 0) {
        //         validationMessage = validationMessage.concat("Minimum Number of Tools was not Recorded.");
        //         switch (this.data.siSetup.toolNumbersEntered.toUpperCase()) {
        //             case "P":
        //                 someCriteriaFailed = true;
        //                 break;
        //             case "M":
        //                 someCriteriaHasWarning = true;
        //                 break;
        //             default:
        //                 $log.warn("Unknown siSetup.toolNumbersEntered value.");
        //         }
        //     }
        // }
        if (someCriteriaFailed || someCriteriaHasWarning) {
            $log.info("One or more criteria failed validation for one or more of the following reasons: ", validationMessage);
            this.warningMessage = "One or more criteria failed validation for one or more of the following reasons: \n".concat(validationMessage);
            //Filter grid for failed columns.
            // $("#Incomplete").prop("checked", true);
            this.setCriteriaFilterByIncomplete(true);
            //$("#gridContainer").dxDataGrid('instance').filter(["failed", "=", true]);
            gridFilter(this.sourceResultsGridContainer, ["failed", "=", true]);
            setTimeout(() => {
                //$("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([0]);
                gridSelectRowsByIndexes(this.sourceResultsGridContainer, [0]);
            }, 0);
            if (someCriteriaFailed) {
                this.warningMessage = this.warningMessage.concat("\nPlease review and correct before attempting a completion.");
                angular.element('#warningMess').modal('show');
            } else if (someCriteriaHasWarning) {
                this.warningMessage = this.warningMessage.concat("\nSelecting OK will complete the inspection, while Cancel will allow correcting before attempting the completion");
                angular.element('#InspectionCompleteConfirm').modal('show');
            }
        } else {
            this.doInspectionComplete();
        }
    }

    clickInspectionCompleteConfirmOk() {
        angular.element('#InspectionCompleteConfirm').modal('hide');
        this.doInspectionComplete();
    }

    clickInspectionCompleteConfirmCancel() {
        $log.info('clickInspectionCompleteConfirmCancel');
        angular.element('#InspectionCompleteConfirm').modal('hide');
        if (this.focusId) {//set focus for validation.        
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    doInspectionComplete() {
        this.getAvailableNcCriteria(); //added a new method so the functionality could be called from multiple places
        $log.info("Failed criteria available for NC generation. NavToNcCriteriaSelect");
        if (this.failedCriteria.length > 0) {
            //if we have failed criteria and only one serial number, then check for open NCs 
            //related to the work order and serial number. If there are open NCs, then prompt the user to update an NC. 
            // If no NC exists, open the SiNcCriteriaSelect screen without prompting the user.
            if (this.isSerialized && this.serialList.length === 1) {
                this.sourceResultsService.getOpenNcData(this.data.orderNum, this.serialList[0].serialNum, this.data.businessUnit).then(result => {
                    if (result.nonconformanceList.length > 0) {
                        this.openNcData = result.nonconformanceList;
                        this.promptForNcCreation("complete");
                    } else {
                        setTimeout(() => {
                            this.openIpNcCriteriaSelect("save", null, null, "complete");
                        }, 250);
                    }
                })
            } else {
                this.openIpNcCriteriaSelect("save", null, null, "complete");
            }
        } else {
        //No Failed Criteria!  And no unused failed criteria. 
            //Tell Server Inspection Complete. 
            $log.info('SI Complete: No failed criteria or all failed criteria have been used in NC(s). Complete the SI.');
            this.saveInspectionRowRequestDTO.isCompleting = true;
            this.saveInspectionRowRequestDTO.qtyAccepted = this.data.lotQty;  // set SI qtys
            this.saveInspectionRowRequestDTO.qtyMrb = 0;                    //set SI qtys
            return this.saveInspection().then(result => {
                this.saveInspectionRowRequestDTO.isCompleting = false;
            this.NavBack();
            });

        }
    }
  
    //Added the parameters - processMode (can be save or update - update indicates we want to update an existing NC),
    //ncStatus is the status of the NC we want to update, ncNumber is the number of the NC we want to update, and saveMode
    //is used to indicate if we are saving the inspection or trying to complete the inspection.
    openIpNcCriteriaSelect(processMode, ncStatus, ncNumber, saveMode) {
        //check to see if there are any criteria that have not passed validation 
        let critList = [];
        critList = this.siCriteriaDTO.filter(c => {
            return (c.failed == true);
        });
        const param = {
            ipDetailEntryStateParameters: this.entryStateParameters,
            saveInspectionRowRequestDTO: null,
            failedCriteria: this.failedCriteria,
            siRecordData: {
                poNumber: this.data.riRecord.poNumber,
                supplier: this.data.riRecord.supplier,
                siteCode: this.data.riRecord.siteCode,
                releaseNum: this.data.riRecord.releaseNum,
                partNumber: this.data.riRecord.partNumber,
                lineNumber:  this.data.riRecord.lineNumber,
                operationCode: this.data.operation,
                stepOrder: this.data.stepOrder,
                stepOrderSub: this.data.subStepOrder,
                serialList: this.data.serialList,
                isSerialized: this.isSerialized,
                lotQty: this.data.lotQty,
                businessUnit: this.data.businessUnit,
                loginId: this.data.loginId,
                risn: this.data.risn,
                factoryCode: this.data.factoryCode, // use SI fields to create NC.
                location: this.data.location,
                programCode: this.data.programCode,
                workCenter: this.data.workCenter,
                contract: this.data.contract,
                commRefNum: this.data.commRefNum,
                project: this.data.project,
                partCriticalityCode: this.data.partCriticalityCode,
                drawingRev: this.data.drawingRev,
                siSetup: {  //make sure it picks up the correct memo.
                    reqCritApproval: this.data.riSetup.reqCritApproval
                },
                ipTypeObj: {
                    critRmrkToNc: this.data.riSetup.critRmrkToNc,
                    critInstToNc: this.data.riSetup.critInstToNc,
                    critInstHeaderToNc: this.data.riSetup.critInstHeaderToNc,
                    critRmrkHeaderToNc: this.data.riSetup.critRmrkHeaderToNc
                }
            },
            measurementRows: this.failedCritList,
            allCriteriaUsed: false,
            // used in the nc create screens to determine if we can complete the inspection
            //we do not want to complete the inspection if we have not processed all of the criteria
            allCriteriaProcessed: critList.length == 0,
            // added new parameters for use in ipnccriteriaselect
            processMode: processMode,
            ncStatus: ncStatus,
            ncNumber: ncNumber,
            saveMode: saveMode
        }
        return this.saveInspection().then(result => {  //Save any row data pending before generating NC just in case.
            //Pass save object without criteria so that when NC generation is done ipnccriteriaselect can complete the inspection. 
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
            this.saveInspectionRowRequestDTO.riCrit = [];
            param.saveInspectionRowRequestDTO = this.saveInspectionRowRequestDTO;
            console.log(param);
            this.$state.go('app.sourceinspection.sourcenccriteriaselect', { data: param });

        });
    }

    getAvailableNcCriteria() {
        this.ncExists = false;
        let critList = [];
        //Create list of all failed criteria not already used in a NC.  
        critList = this.siCriteriaDTO.filter(c => {
            let serialAvailable = false;
            //if serialized then find the criteria's serial number in seriallist 
            if (this.isSerialized) {
                //if the serial number doesn't have a rincsn then the criteria can be used for nc generation.
                let riNcsn = 0;
                let found = false;
                for (let i = 0; i < this.serialList.length && !found; i++) {
                    if (found = this.serialList[i].serialNum === c.serialNumber) {
                        riNcsn = this.serialList[i].riNcsn;
                    }
                }
                serialAvailable = riNcsn <= 0;
            }
            //set ncExists parameter to true if there is a NC associated to the criteria
            if (c.childNcsn > 0) {
                this.ncExists = true;
            }
            let criteriaHasNoChildNcsn = angular.isUndefined(c.childNcsn) || c.childNcsn == null || c.childNcsn <= 0;
            return c.defectCode && c.measureFailQty > 0 && (criteriaHasNoChildNcsn || serialAvailable) && !c.failed;
        });
        this.failedCritList = critList;
        var prevCrit = {};
        //Only one row per criteria.  So only unique serialNumber, critCode, critSN, and critType combinations.
        critList.forEach(c => {
            var crit = {
                critCode: c.critCode,
                critSN: c.critSN,
                critType: c.critType,
                critSerial: c.serialNumber
            };
            var diff = !angular.equals(crit, prevCrit);
            if (diff) {
                prevCrit = crit;
                c.consumed = false;   //Mark criteria as not yet used in a NC. 
                this.failedCriteria.push(c);
            }
        });
    }

    //check that all criteria have been given a attribute or measurement
    validateMeasureRecorded(row) {
        const hasMeasure = angular.isNumber(row.measure);
        const hasAttribute = row.attribute ? true : false;
        const validMeasure = ((row.measurementType != "V") || (row.measurementType === "V" && hasMeasure));
        const validAttribute = ((row.measurementType != "A") || (row.measurementType === "A" && hasAttribute));
        const ok = (validMeasure && validAttribute);
        if (!ok) { row.failed = true }
        return !ok;
    }

    //pass + fail is not > sample size.
    validatePassFail(row) {
        let ok = true;
        if (!this.isSerialized && row.preloadQtyType === '1') {
            ok = (row.measurePassQty + row.measureFailQty) >= row.sampleSize;
        } else {
            ok = (row.measurePassQty + row.measureFailQty) == 1;
        }
        if (!ok) { row.failed = true }
        return !ok;
    }

    //pass + fail is not <= Lot Qty.
    validatePassFailForLotQty(row) {
        let ok = (row.measurePassQty + row.measureFailQty) <= this.data.lotQty;
        if (!ok) { row.failed = true }
        return !ok;
    }

    //validate failed qty for failed measurement. Returns True if the validation failed. 
    criteriaMeasureAttributeIsFail(row) {
        return ((row.measurementType === 'A') && (row.attribute === "FAIL") ||
            ((row.measurementType === 'V') && !this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.toleranceType)))
    }

    //If attribute or measurement indicates failure, the fail qty needs to be > 0. 
    validateMeasurementFailQty(row) {
        let failed = false;
        if (this.criteriaMeasureAttributeIsFail(row)) {
            failed = row.measureFailQty <= 0;
        }
        if (failed) { row.failed = true }
        return failed;
    }

    //criteria status have been populated
    validateOperationStatus(row) {
        let ok = false;
        if (row.operationStatus) { ok = true }
        if (!ok) { row.failed = true }
        return !ok;
    }

    //all failed criteria have a defect code
    validateDefectCode(row) {
        let ok = true;
        let failedMeasurement = this.criteriaMeasureAttributeIsFail(row);
        if ((row.measureFailQty && row.measureFailQty > 0) || failedMeasurement) {
            ok = row.defectCode ? true : false;
        }
        if (!ok) { row.failed = true }
        return !ok;
    }

    //Is the row missing a serial number?   
    validateSerialNumberExists(row) {
        let ok = false;
        if (row.serialNumber) { ok = true }
        if (!ok) { row.failed = true }
        return !ok;
    }

    // check to see if the serial number is on more than one piece
    validateOnePiecePerSerial(row) {
        let ok = true;
        this.siCriteriaDTO.forEach(c => {
            if (row.serialNumber && c.serialNumber && (row.serialNumber === c.serialNumber) && ok && (c.piece != row.piece)) {
                ok = false;
            }
        });
        return !ok;
    }

    //check to see if the piece only has one serial number
    validateOneSerialPerPiece(row) {
        let ok = true;
        this.siCriteriaDTO.forEach(c => {
            if (row.serialNumber && c.serialNumber && (c.piece === row.piece) && ok && (row.serialNumber != c.serialNumber)) {
                ok = false;
            }
        });
        return !ok;
    }

    //check to see if the all of the serial numbers have been used
    validateAllSerialNumbersUsed() {
        let ok = true;
        let serialFound = false;
        this.serialDisplayList.forEach(serialRow => {
            if (serialRow.serialNum != '') {
                serialFound = false;
                this.siCriteriaDTO.forEach(c => {
                    if (serialRow.serialNum === c.serialNumber) {
                        serialFound = true;
                    }
                });
                ok = ok && serialFound;
            }
        });
        return !ok;
    }

    checkPriorOperationsComplete(rowData) {
        // Check prior operations are complete.  Order is based on the rowOrder field. 
        if (rowData.critCode != this.siCriteriaDTO[0].critCode) {  //Skip checking if on the first criteria. 
            let currCritRow = rowData.rowOrder - 1;
            //get a unique list of criteria, from the first criteria to previous of selected. Can't count each measurement row.   
            let critList = [];
            let prevCrit = {};
            for (let i = 0; i < currCritRow; i++) {
                var crit = { critCode: this.siCriteriaDTO[i].critCode, critSN: this.siCriteriaDTO[i].critSN, critType: this.siCriteriaDTO[i].critType };
                var diff = !angular.equals(crit, prevCrit);
                if (diff && rowData.critCode != crit.critCode) { // Don't include the selected criteria.
                    prevCrit = crit;
                    critList.push(this.siCriteriaDTO[i]);
                }
            }

            //Find all incomplete criteria prior to the currently selected criteria. Create a list of incomplete criteria. 
            let incompleteCrit = [];
            critList.forEach(row => {
                if (row.prvntIfPriorCritIncmp === 'T' && (row.critType != 'X' && row.critType != 'I')) {
                    if (this.validateOperationStatus(row)) {
                        incompleteCrit.push(row.critCode);
                    } else {
                        let opCode = this.sourceResultsService.getOperationStatusRecordFromCode(row.operationStatus, this.operationStatus);
                        if (opCode && opCode.ipComplete === 'F') {
                            incompleteCrit.push(row.critCode);
                        }
                    }
                }
            });
            if (incompleteCrit.length > 0) {
                this.currentRowIsReadOnly = true;
                this.resultAttachSettings.isViewOnly = true;  //TODO: Work around until Attachment bar uses ng-disable.                         
                this.warningMessage = "Warning. Criteria ".concat(rowData.critCode).
                    concat(" has other Criteria Code line item(s) which need to be completed first.  Criteria parameters are enabled for Criteria Code(s) ").
                    concat(incompleteCrit.join(","));
                angular.element('#warningMess').modal('show');
            }
        }
    }

    saveInspection(sync) {
        $log.info('saveRecord');
        let row = null;
        //this.isSavedOnce = false;
        try {
            //$('#gridContainer').dxDataGrid('instance').saveEditData();
            gridSaveEditData(this.sourceResultsGridContainer);
           // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
            let rows = gridGetSelectedRowsDataAll(this.sourceResultsGridContainer);
            row = rows[0];

        } catch (e) {
            $log.error('saveInspection: Error getting current grid row. ', e);
        }

        this.calculateInspectionPassAndNcrQtysFromCriteria();  //recalculate pass/ncr on save. Serials are sometimes added after measurements. 

        this.saveInspectionRowRequestDTO.serialNumbers = this.serialList;
        this.saveInspectionRowRequestDTO.qtyAccepted = this.data.qtyAccepted;
        this.saveInspectionRowRequestDTO.qtyMrb = this.data.qtyMrb;

        this.saveInspectionRowRequestDTO.isSaving = true;
        const hideLoadPanel = false;
        $log.info('saveInspectionRowRequestDTO' + this.saveInspectionRowRequestDTO);
        return this.saveRow(row, hideLoadPanel, sync).then(result => {
            this.saveInspectionRowRequestDTO.isSaving = false;
        });
    }

    saveRow(rowData, hideLoadPanel, sync) {
        $log.info('saveRow');

        if (rowData) {
            var saveChecks = {
                isNewCriteriaRow: false,
                isNewMeasurement: false,
                isTextRevised: false,
                isBlankInstRevised: false,
                isSuppressedCriteriaClearing: false
            }
            if (!rowData.isNewCriteriaRow)
                rowData.isNewCriteriaRow = false;
            if (!rowData.isNewMeasurement)
                rowData.isNewMeasurement = false;
            if (!rowData.isTextRevised)
                rowData.isTextRevised = false;
            if (!rowData.isBlankInstRevised)
                rowData.isBlankInstRevised = false;
            if (!rowData.isSuppressedCriteriaClearing)
                rowData.isSuppressedCriteriaClearing = false;

            this.processResultsRemarks(rowData);
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

            //rowData = angular.merge({}, saveChecks, rowData);  //set some defaults. 
            this.saveInspectionRowRequestDTO.riCrit.push(rowData);
        }
        $log.info('this.saveInspectionRowRequestDTO', this.saveInspectionRowRequestDTO);
        //$log.info('this.rowDelta', this.rowDelta); //could be useful

        this.changedRow = null;
        this.isRowUpdated = false;
        //this.isSavedOnce = true;
        return this.sourceResultsService.saveInspection(this.saveInspectionRowRequestDTO, hideLoadPanel, sync).then(result => {
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
            if (rowData) {
                if (angular.isArray(result.riCrit)) {
                    angular.merge(rowData, result.riCrit[result.riCrit.length - 1])
                }
                angular.merge(rowData, saveChecks);  //Reset criteria save state.
            }
            rowData.isSuppressedCriteriaClearing = false;

            //Empty SI criteria array only if is saved successfully in database
            this.saveInspectionRowRequestDTO.riCrit = [];  //DO we need the array?  
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
        });
    }
    processResultsRemarks(rowData) {
        if (this.initialRemarks != this.resultRemarks) {
            rowData.isTextRevised = true;
            rowData.result = this.resultRemarks;
            //set text to all other criteria lines?  Work around for master/detail issue. 
            var critList = this.siCriteriaDTO.filter(c => {
                return (c.critCode === rowData.critCode) && (c.critSN === rowData.critSN) && (c.critType === rowData.critType);
            });
            critList.forEach(e => {
                e.result = this.resultRemarks;
            });
        }
    }
    // showHeaderClick() {
    //     $log.info("showHeaderClick");
    //     //		this.$state.go('app.ipinspection.ipshowheader', {data: this.setQueryParms(super.getUser().getUserData())});
    //     //this.entryStateParameters.risn = this.ipInspection.risn;
    //     if (!this.recordIsViewOnly) {   //Don't save a completed inspection.   
    //         this.saveInspection().then(result => {
    //             if (!this.StopNav) {
    //                 this.navToShowHeader();
    //             } else {
    //                 this.StopNav = false;
    //             }
    //         })
    //     } else {
    //         this.navToShowHeader();
    //     }
    // }
    // navToShowHeader() {
    //     $log.info("navToShowHeader");
    //     this.$state.go('app.ipinspection.ipshowheader', { data: this.entryStateParameters });
    // }
    // navToTCDetail() {
    //     if (!this.recordIsViewOnly) {
    //         return this.saveInspection().then(() => {
    //             this.launchTcDetail();
    //         });
    //     } else {
    //         this.launchTcDetail();
    //     }
    // }
    // launchTcDetail() {
    //     let serials = [];
    //     this.serialList.forEach(row => {
    //         serials.push(row.serialNum);
    //     });
    //     let params = {
    //         ipStateData: this.entryStateParameters,
    //         serials: serials
    //     };
    //     params = this.setQueryParms(params);
    //     $log.info('navigateToTCList');
    //     this.$state.go('app.traceableconfiguration.tclist', { data: params });

    // }

    NavBack() {
        $log.info("NavBack. to:" + this.fromState);

        this.siInspection.clearSIdata();  //Clear domain data when navigating back to caller.

        // if (!this.fromState || this.fromState === 'app.ipinspection.ipinspectionlist') {
        //     this.$state.go('app.ipinspection.ipinspectionlist', { data: this.entryStateParameters });
        // } else {
        //     this.$state.go(this.fromState);
        // }
    }

    WarnAndNavToList() {  //If no criteria on file, only naivgate the user back to IP List if there were other inspections.
        $log.info("WarnAndNavToList");
        angular.element('#warnAndGoToList').modal('hide');
        if (!this.entryStateParameters.autoNavigated) {
            setTimeout(() => {  //Cannot hide a modal and navigate in the same javascript event.
                this.NavBack();
            }, 250);
        }
    }
    // setQueryParms(qryParms) {
    //     return angular.merge({}, this.ipInspection, qryParms);
    // }
    // addMeasurement() {
    //     //Find current row
    //     let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let insertCopyRow = rows[0];

    //     //copy the values from the current row.
    //     $log.info("Insert row.  Previous row is:", insertCopyRow);
    //     let rowIndex = this.specificCriteriaDTOList.indexOf(insertCopyRow);
    //     var newRow = angular.merge({}, this.specificCriteriaDTOList[rowIndex]);  //SHALLOW COPY the row.
    //     this.appendMeasurement(newRow, rowIndex);
    //     this.saveRow(newRow, true).then(() => {
    //         this.recalculateRowOrder();
    //     })
    // }
    // appendMeasurement(newRow, rowIndex) {
    //     //set numResultSN to maximum and set insert flag to make sure server inserts the row in ip_num_result.
    //     this.specificCriteriaDTOList.forEach(row => {
    //         if (newRow.numResultSn < row.numResultSn) {
    //             newRow.numResultSn = row.numResultSn;
    //         }
    //     })
    //     newRow.numResultSn += 1;  //Next unique number. 
    //     newRow.isNewMeasurement = true;
    //     newRow.attribute = "";
    //     newRow.measure = null;
    //     newRow.measurePassQty = 0;
    //     newRow.measureFailQty = 0;
    //     //newRow.serialNumber = ""; 
    //     //Auto fill serial number if serial count = 1.
    //     if (this.serialList) {
    //         if (this.serialList.length === 1 && this.data.riSetup.requireSerialMeasurements === 'T') {
    //             newRow.serialNumber = this.serialList[0].serialNum;
    //         }
    //     }
    //     this.specificCriteriaDTOList.splice(rowIndex + 1, 0, newRow);  //Insert row into the grid after the selected row.  
    //     this.recalculateRowOrder();
    // }
    // deleteMeasurement() {
    //     //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
    //     //Find current row
    //     let dataGrid = $('#gridContainer').dxDataGrid('instance');
    //     let rows = dataGrid.getSelectedRowsData();
    //     let selectedRow = rows[0];
    //     let numRows = this.getMeasurementQtyRows(selectedRow).numRows;
    //     let measurementRows = 0;
    //     this.specificCriteriaDTOList.forEach(c => {
    //         if ((c.critCode === selectedRow.critCode) && (c.critSN === selectedRow.critSN) && (c.critType === selectedRow.critType)) {
    //             measurementRows++;
    //         }
    //     });
    //     //Allow delete if the number of rows for the criteria is above the minimum requirement. 
    //     if (measurementRows > numRows) {
    //         let deleteRequest = {
    //             deleteCriteria: false,   //Delete row not the entire criteria. 
    //             businessUnit: this.data.businessUnit,
    //             risn: this.data.risn,
    //             numResultSn: selectedRow.numResultSn,
    //             critCode: selectedRow.critCode,
    //             critRev: selectedRow.critRev,
    //             critSn: selectedRow.critSN,
    //             critType: selectedRow.critType
    //         };
    //         this.sourceResultsService.deleteInspectionRow(deleteRequest);

    //         let rowIndex = dataGrid.getRowIndexByKey(selectedRow);
    //         dataGrid.deleteRow(rowIndex);
    //         dataGrid.saveEditData();
    //         let indexes = [];
    //         indexes.push(rowIndex - 1);
    //         this.recalculateRowOrder();
    //         dataGrid.refresh();
    //         dataGrid.selectRowsByIndexes(indexes);

    //     } else {
    //         this.warningMessage = "The row cannot be deleted.";
    //         angular.element('#warningMess').modal('show');
    //     }
    // }
    // setupInsertCriteriaClick() {
    //     let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     this.changedRow = rows[0];
    //     this.insertCriteria.editDescription = "";
    //     this.insertCriteria.newInstructions = "";
    //     this.insertCriteria.insertDescription = "";

    //     if (this.changedRow.critType === "X") {
    //         this.insertCriteria.editDescription = this.changedRow.critDesc;
    //         this.insertCriteria.newInstructions = this.instructions;
    //     }
    //     //Show modal?
    // }
    // selectCritCode() {
    //     $log.info("selectCritCode::insertCriteria.selectedCommonCriteria", angular.fromJson(this.insertCriteria.selectedCommonCriteria));
    //     let tempCode = angular.fromJson(this.insertCriteria.selectedCommonCriteria);
    //     this.selectedCritCodeDesc = tempCode.critDesc;
    // }
    // insertCriteriaOkClick() {
    //     $log.info("Insert Criteria Selection: ", this.insertCriteria.insertCriteriaSelection);
    //     switch (this.insertCriteria.insertCriteriaSelection.toLowerCase()) {
    //         case "insertblank": this.insertBlankCriteria();
    //             break;
    //         case "insertcommon": this.insertCommonCriteria();
    //             break;
    //         case "edit": this.editInsertedDescription();
    //             break;
    //         case "delete": this.deleteInsertedCriteria();
    //             break;
    //         default:
    //             $log.warn("Unknown insert Criteria selection.");
    //     }
    // }
    // insertBlankCriteria() {
    //     let response = this.getSelectedLastCritRow();
    //     let newCrit = response.critRow;
    //     let rowIndex = response.rowIndex;

    //     newCrit.critType = "X";
    //     this.setNewCriteria(newCrit);
    //     this.appendMeasurement(newCrit, rowIndex++);
    //     this.saveRow(newCrit).then(() => {
    //         this.sortCriteria();
    //     });
    // }
    // insertCommonCriteria() {
    //     let response = this.getSelectedLastCritRow();
    //     let newCrit = response.critRow;
    //     let rowIndex = response.rowIndex + 1;

    //     //Pull common criteria info from server.
    //     let selectedCrit = angular.fromJson(this.insertCriteria.selectedCommonCriteria);
    //     let critReq = {
    //         businessUnit: selectedCrit.businessUnit,  //Business Unit of the criteria selected, could be MBU.
    //         critCode: selectedCrit.critCode,
    //         critRev: selectedCrit.critRev,
    //         lotQty: this.data.lotQty
    //     };
    //     return this.sourceResultsService.getSingleCommonCriteriaLookup(critReq).then(data => {
    //         this.setNewCriteria(newCrit);
    //         angular.merge(newCrit, data);
    //         newCrit.critType = "I";
    //         //this.saveInspectionRowRequestDTO.riCrit = [];  
    //         //this.saveInspectionRowRequestDTO.riCrit.push(newCrit);
    //         this.saveInspectionRowRequestDTO.riCrit = newCrit;
    //         this.saveInspectionRowRequestDTO.serialNumbers = this.serialList;
    //         this.saveInspectionRowRequestDTO.lotQty = this.data.lotQty;
    //         this.saveInspectionRowRequestDTO.requireSerialMeasurements = this.data.riSetup.requireSerialMeasurements;
    //         this.sourceResultsService.setInsertCommonCriteria(this.saveInspectionRowRequestDTO).then(data => {
    //             data.riCrit.forEach(row => {
    //                 row.measurePassQty = 0;
    //                 row.measureFailQty = 0;
    //                 row.serialAutoPop = this.isCriteriaSerialAutoPop(row);  //JPC 6/2/16 ID#32728 Mark row to grey serial and piece cells.                    
    //                 this.specificCriteriaDTOList.splice(rowIndex++, 0, row);
    //             });
    //             this.sortCriteria();
    //         });
    //     });
    // }
    // editInsertedDescription() {
    //     this.changedRow.critDesc = this.insertCriteria.editDescription;
    //     this.changedRow.blankCritDesc = this.insertCriteria.editDescription;
    //     this.changedRow.instructions = this.insertCriteria.newInstructions;
    //     this.changedRow.blankInstructions = this.insertCriteria.newInstructions;
    //     this.instructions = this.insertCriteria.newInstructions;
    //     this.changedRow.isBlankInstRevised = this.insertCriteria.newInstructions != "";
    //     this.saveRow(this.changedRow, true);
    //     this.insertCriteria.editDescription = "";
    //     this.insertCriteria.newInstructions = "";
    // }
    // deleteInsertedCriteria() {
    //     //Find current row
    //     let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let selectedRow = rows[0];
    //     if (selectedRow.critType === "X" || selectedRow.critType === "I") {
    //         let deleteRequest = {
    //             deleteCriteria: true,   //Delete entire criteria. 
    //             businessUnit: this.data.businessUnit,
    //             risn: this.data.risn,
    //             numResultSn: selectedRow.numResultSn,
    //             critCode: selectedRow.critCode,
    //             critRev: selectedRow.critRev,
    //             critSn: selectedRow.critSN,
    //             critType: selectedRow.critType
    //         };

    //         this.sourceResultsService.deleteInspectionRow(deleteRequest);
    //         let deleteList = [];
    //         for (let i = 0; i < this.specificCriteriaDTOList.length; i++) {
    //             if ((this.specificCriteriaDTOList[i].critCode === selectedRow.critCode) && (this.specificCriteriaDTOList[i].critSN === selectedRow.critSN) && (this.specificCriteriaDTOList[i].critType === selectedRow.critType)) {
    //                 deleteList.push(i);
    //             }
    //         };
    //         for (let i = deleteList.length - 1; i > -1; i--) {
    //             this.specificCriteriaDTOList.splice(deleteList[i], 1);
    //         };
    //         this.sortCriteria();
    //     } else {
    //         this.warningMessage = "The row cannot be deleted.  Cannot delete a planned criteria.";
    //         angular.element('#warningMess').modal('show');
    //     }
    // }
    // getSelectedLastCritRow() {
    //     //Find current row
    //     let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let currentRow = rows[0];

    //     //copy the values from the current row.
    //     $log.info("Insert row.  Previous row is:", currentRow);
    //     //Find last row of the criteria. 
    //     let currCrit = this.specificCriteriaDTOList.filter(c => {
    //         return (c.critCode === currentRow.critCode) && (c.critSN === currentRow.critSN) && (c.critType === currentRow.critType);
    //     });
    //     let lastCritRow = currCrit[currCrit.length - 1];
    //     let rowIndex = this.specificCriteriaDTOList.indexOf(lastCritRow);
    //     let critRow = angular.merge({}, this.specificCriteriaDTOList[rowIndex]);  //SHALLOW COPY the row.
    //     let response = {
    //         critRow: critRow,
    //         rowIndex: rowIndex
    //     };
    //     return response;
    // }
    // setNewCriteria(newCrit) {
    //     //Get temp new CritSn.
    //     this.specificCriteriaDTOList.forEach(row => {
    //         if (newCrit.critSN < row.critSN) {
    //             newCrit.critSN = row.critSN;
    //         }
    //     });
    //     newCrit.critSN++;
    //     newCrit.loginID = "";
    //     newCrit.skillLevel = "";
    //     newCrit.sampleSize = 0;
    //     newCrit.passQty = 0;
    //     newCrit.failQty = 0;
    //     newCrit.measurePassQty = 0;
    //     newCrit.measureFailQty = 0;
    //     newCrit.measurementReq = "F";
    //     newCrit.internalCritType = "N";
    //     newCrit.resultAttachmentGrp = 0;
    //     newCrit.instructions = "";
    //     newCrit.result = "";
    //     newCrit.attribute = "";
    //     newCrit.measure = null;
    //     newCrit.serialNumber = "";
    //     newCrit.piece = "";  //Blank for preloadQtyType = 1.
    //     newCrit.operationStatus = "";
    //     newCrit.defectCode = "";
    //     newCrit.resultMtsn = 0;
    //     newCrit.instructionsMTSN = 0;
    //     newCrit.blankInstructionsMTSN = 0;
    //     if (newCrit.critType === "X") {
    //         newCrit.critDesc = this.insertCriteria.insertDescription ? this.insertCriteria.insertDescription : "INFO";
    //         newCrit.blankCritDesc = newCrit.critDesc;
    //         newCrit.blankInstructions = this.insertCriteria.newInstructions;
    //         newCrit.instructions = newCrit.blankInstructions;
    //         newCrit.isBlankInstRevised = newCrit.blankInstructions != "";
    //     }
    //     newCrit.attachmentGrp = 0;
    //     newCrit.attachmentGrpViewable = 0;
    //     newCrit.specMin = null;
    //     newCrit.specMax = null;
    //     newCrit.toleranceType = "T";
    //     newCrit.preloadQtyType = "1";  //Inserted are always 1. 
    //     newCrit.numberRowsPerPiece = 0;
    //     newCrit.isNewCriteriaRow = true; //First one is a new criteria row. 
    //     newCrit.isRecordToolsHidden = true;
    // }
    // getMeasurementQtyRows(criteria) {
    //     let preLoad = "";
    //     if (criteria.preloadQtyType) {
    //         preLoad = criteria.preloadQtyType.toUpperCase();
    //     }
    //     let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
    //     let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
    //     let numRows = 0;
    //     let rpp = 1;
    //     switch (preLoad) {
    //         case "1":
    //             numRows = (this.data.isSerialized === 'T') ? sampleSize : 1;
    //             break;
    //         case "M":
    //             numRows = sampleSize;
    //             break;
    //         case "S":
    //             numRows = sampleSize * rowsPerPiece;
    //             rpp = rowsPerPiece;
    //             break;
    //         default:
    //             $log.warn("Unknown preloadQtyType value when evaluating deletion of measurement row.");
    //     }
    //     if (numRows < 1)
    //         numRows = 1;
    //     let response = {
    //         numRows: numRows,
    //         rowsPerPiece: rpp   //For looping, to count pieces. 
    //     }
    //     return response;
    // }
    // sortCriteria() {
    //     this.specificCriteriaDTOList.sort((a, b) => {
    //         let v1 = a.critGroupOrder - b.critGroupOrder;
    //         if (v1 === 0) {
    //             let v2 = a.critCodeOrder - b.critCodeOrder;
    //             if (v2 === 0) {
    //                 let v3 = 0;
    //                 if (a.critCode > b.critCode) {
    //                     v3 = 1;
    //                 }
    //                 if (a.critCode < b.critCode) {
    //                     v3 = -1;
    //                 }
    //                 if (v3 === 0) {
    //                     let v4 = a.critSN - b.critSN;
    //                     if (v4 === 0) {
    //                         const ap = a.piece || "";
    //                         const bp = b.piece || "";
    //                         if (ap.toUpperCase() > bp.toUpperCase()) {
    //                             return 1;
    //                         }
    //                         if (ap.toUpperCase() < bp.toUpperCase()) {
    //                             return -1;
    //                         }
    //                         return 0;
    //                     } else {
    //                         return v4;
    //                     }
    //                 } else {
    //                     return v3;
    //                 }
    //             } else {
    //                 return v2;
    //             }
    //         }
    //         return v1;
    //     });

    //     this.recalculateRowOrder();
    // }
    // recalculateRowOrder() {
    //     for (let i = 0; i < this.specificCriteriaDTOList.length; i++) {
    //         this.specificCriteriaDTOList[i].rowOrder = i + 1;
    //     }
    // }

    isCriteriaSerialAutoPop(row) {  // Determine if serial was auto populated.
        return (this.isSerialized && this.data.riSetup.requireSerialMeasurements === 'T')
            && (this.serialList.length == 1 || (this.serialList.length > 1 && row.sampleSize == this.data.lotQty));  //Mark row to grey serial and piece cells.                    
    }

    changeRow(rowData) {
        $log.info('changeRow');
        //$log.info(angular.toJson(rowData));
        $('#instructionsMemo').scrollTop(0);
        $('#resultsMemo').scrollTop(0);
       // $("#gridContainer").dxDataGrid('instance').saveEditData();
        gridSaveEditData(this.sourceResultsGridContainer);
        this.currentRowIsReadOnly = false;
        this.suppressCriteria = false;
        this.resultAttachSettings.isViewOnly = this.recordIsViewOnly;  //TODO: Work around until Attachment bar uses ng-disable.        

        if (angular.isObject(rowData)) {
            //Check skill Level. Need to check on every row change because of the Results Remarks textarea.         
            if (!this.recordIsViewOnly) {  //Don't do validations on a closed SI or a locked SI. 
                if (rowData.skillLevel) {
                    if (rowData.skillLevel != "") {
                        var hasSkill = this.data.gSkillsToEmpList.some(skill => {
                            return skill.skillLevel === rowData.skillLevel;
                        })
                        if (!hasSkill) {
                            this.currentRowIsReadOnly = true;
                            this.resultAttachSettings.isViewOnly = true;  //TODO: Work around until Attachment bar uses ng-disable.                         
                            this.warningMessage = "You have not been assigned the required Skill Level (".concat(rowData.skillLevel).concat(") or the required Skill Level has expired.");
                            angular.element('#warningMess').modal('show');
                            //e.cancel = true;                           
                        }
                    }
                }
                 this.checkPriorOperationsComplete(rowData);
                if (!this.allowCriteriaValidationFromOperationStatus(rowData.operationStatus)) {
                    this.resultAttachSettings.isViewOnly = true;  //TODO: Work around until Attachment bar uses ng-disable.
                    this.suppressCriteria = true;

                }
            }

            let userOnDifferentCriteria = this.getUserOnDifferentCriteria(rowData);

            // if(userOnDifferentCriteria)){
            //    if(rowData) 
            // }

            if (this.changedRow != null && this.isRowUpdated) {
                this.saveRow(this.changedRow, true);
            }

            this.changedRow = rowData;

            if (userOnDifferentCriteria) {
                this.instructionAttachSettings.attachmentGrp = rowData.attachmentGrp ? rowData.attachmentGrp : 0;
                this.resultAttachSettings.attachmentGrp = rowData.resultAttachmentGrp ? rowData.resultAttachmentGrp : 0;
                var attachmentGrpViewable = rowData.attachmentGrpViewable ? rowData.attachmentGrpViewable : 0;

                if (attachmentGrpViewable > 0) {
                    var attachRequest = {
                        moduleType: "RI",
                        businessUnit: rowData.originatingBusinessUnit,
                        attachmentGrp: attachmentGrpViewable,
                        atSn: 0,
                        atRev: 0,
                        rStatus: "A"
                    };

                    this.dataService.getAdhocAttachment(attachRequest).then(repsonse => {
                        //$log.info(angular.toJson(repsonse));
                        this.inpsectionImage = repsonse.data.attachment;
                    });
                } else {
                    this.inpsectionImage = TRANSPARENT_IMAGE;
                }
                let mtsn = 0;
                if (rowData.critType === "X") {
                    mtsn = rowData.blankInstructionsMTSN
                } else {
                    mtsn = rowData.instructionsMTSN
                }
                // let instructionParams = {
                //     critType: rowData.critType,
                //     critSN: rowData.critSN,
                //     critCode: rowData.critCode,
                //     critRev: rowData.critRev,
                //     businessUnit: rowData.originatingBusinessUnit,
                //     reqCritApproval: this.data.riSetup.reqCritApproval,
                //     memoRequestDTO: {
                //         rStatus: 'A',
                //         mtsn: mtsn,
                //         moduleType: 'RI'
                //     }
                // };
                let instructionParams = {
                    "moduleType": "RI",
                    "rStatus": "A",
                    "mtsn": mtsn,
                    "businessUnit": rowData.originatingBusinessUnit
                }

                if (instructionParams.mtsn != null) {
                    this.sourceResultsService.getInstructionMemo(instructionParams)
                        .then(data => {
                            //$log.info(angular.toJson(data));
                             let htmlMemo;
                            if (!(data.text == null)) {
                                htmlMemo = this.stripMetaTitleTag(data.text);
                                this.instructions = htmlMemo;

                            } else {
                                this.instructions = "";
                                htmlMemo = "";
                            }

                            $("#instructionsMemo").html(htmlMemo);
                        });
                } else {
                    this.instructions = '';
                }
                this.resultRemarks = rowData.result;
                this.initialRemarks = this.resultRemarks;
                if (rowData.toolNumbersRequired === "T") {
                    this.isRecordToolsHidden = false;
                } else {
                    this.isRecordToolsHidden = true;
                }
            }
        }
        else {
            this.instructions = '';
        }
    }

    getUserOnDifferentCriteria(row) {
        //Object.is() did not work in testing.  
        var crit = { critCode: row.critCode, critSN: row.critSN, critType: row.critType };
        var diff = !angular.equals(crit, this.currentCriteria);
        if (diff) {
            this.currentCriteria = crit;
        }
        return diff;
    }

    isMeasurementPass(measure, specMin, specMax, toleranceType) {
        let measurementPass = true;
        if (toleranceType == null) toleranceType = "T";  //Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M":
                measurementPass = ((specMin <= measure) && (measure <= specMax));
                break;
            case "N":  //Min only
                measurementPass = (measure >= specMin);
                break;
            case "X":  //Max only
                measurementPass = (measure <= specMax);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            default:
                $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    resultsRemarksChanged() {
        this.isRowUpdated = true;
    }


    RowUpdating(e) {
        this.isRowUpdated = true;
        let newAttribute = false;
        this.warningMessage = "";
        let showMessageDialog = false;
        let keepUserOnRow = false;
        let allowUserToContinue = false;

        //remember the user set the operation status if multi row criteria. 
        let measurementRows = 0;
        let numMeasurementsTaken = 0;
        this.siCriteriaDTO.forEach(c => {
            if ((c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)) {
                measurementRows++;
                if ((c.measurementType === 'A' && (c.attribute || e.newData.attribute)) || (c.measurementType === 'V' && (angular.isNumber(c.measure) || angular.isNumber(e.newData.measure)))) {
                    numMeasurementsTaken++;
                }
            }
        });
        let isMultiRow = measurementRows > 1;
        let noMeasurementsRecorded = numMeasurementsTaken === 0;
        if (isMultiRow && noMeasurementsRecorded && e.newData.operationStatus) {
            e.newData.userSelectedOperationStatusOnMultiRow = true;   //For multi row with no measurements, the user can enter in a criteria status.         
        } else {
            if (isMultiRow && e.key.userSelectedOperationStatusOnMultiRow && !e.newData.operationStatus) {
                e.newData.userSelectedOperationStatusOnMultiRow = false;
            }
        }

        if (angular.isDefined(e.newData.attribute)) {
            newAttribute = true;
            if (e.newData.attribute.toUpperCase() === 'PASS') {
                //Clear defect code if going from FAIL to PASS and there is only one row with a measurement
                if (e.oldData.attribute && e.oldData.attribute.toUpperCase() === "FAIL") {
                    let critList = this.siCriteriaDTO.filter(c => {
                        return (c.attribute) && (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
                    });
                    if (critList.length == 1) {
                        e.newData.defectCode = "";
                    }
                }
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.key.measurePassQty = e.key.sampleSize;
                    //e.key.measurePassQty = '1';
                    if (this.data.riSetup) {
                        if (!e.key.operationStatus) {
                            e.newData.operationStatus = this.data.riSetup.dfltCritStatusOnPass || "";
                        }
                    }
                } else {
                    e.key.measurePassQty = 1;
                }
                e.key.measureFailQty = 0;
            }
            if (e.newData.attribute.toUpperCase() === 'FAIL') {
                e.key.measurePassQty = 0;
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.key.measureFailQty = e.key.measureFailQty == 0 ? e.key.sampleSize : e.key.measureFailQty;
                    //e.key.measureFailQty = '1';
                    if (this.data.riSetup) {
                        if (!e.key.operationStatus) {
                            e.newData.operationStatus = this.data.riSetup.dfltCritStatusOnFail || "";
                        }
                    }
                } else {
                    e.key.measureFailQty = 1;
                }
            }
            if (e.newData.attribute === "") {
                e.key.measurePassQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
            }
            if (!this.isSerialized && e.key.preloadQtyType === '1') {
                e.key.passQty = e.key.measurePassQty;
                e.key.failQty = e.key.measureFailQty;
            }
        }
        let newMeasure = false;
        if (angular.isDefined(e.newData.measure)) {
            newMeasure = true;
            if (e.newData.measure == null || e.newData.measure === "" || isNaN(e.newData.measure)) {
                e.key.measurePassQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
                if (isNaN(e.newData.measure)) {  //Clear the NaN from the measurement.
                    e.newData.measure = "";
                }
            } else {
                let measurementPass = this.isMeasurementPass(e.newData.measure, e.key.specMin, e.key.specMax, e.key.toleranceType);
                //Clear defect code if going from FAIL to PASS and there is only one row with a measurement
                if (!this.isMeasurementPass(e.oldData.measure, e.key.specMin, e.key.specMax, e.key.toleranceType)) {
                    let critList = this.siCriteriaDTO.filter(c => {
                        return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)
                            && (c.measureFailQty > 0);
                    });
                    if (critList.length == 1) {
                        e.newData.defectCode = "";
                    }
                }
                if (!this.isSerialized && e.key.preloadQtyType === '1') {  //Nonserialized variable/attribute preloadQtyType 1 criteria special case. 
                    if (measurementPass) {
                        e.key.measurePassQty = e.key.sampleSize;
                        e.key.measureFailQty = 0;
                        if (this.data.riSetup) {
                            if (!e.key.operationStatus) {
                                e.newData.operationStatus = this.data.riSetup.dfltCritStatusOnPass || "";
                            }
                        }
                    } else {  //failed. 
                        e.key.measurePassQty = 0;
                        e.key.measureFailQty = e.key.measureFailQty == 0 ? e.key.sampleSize : e.key.measureFailQty;
                        if (this.data.riSetup) {
                            if (!e.key.operationStatus) {
                                e.newData.operationStatus = this.data.riSetup.dfltCritStatusOnFail || "";
                            }
                        }
                    }
                } else {
                    e.key.measurePassQty = measurementPass ? 1 : 0;
                    e.key.measureFailQty = measurementPass ? 0 : 1;
                }
            }
            if (!this.isSerialized && e.key.preloadQtyType === '1') {
                e.key.passQty = e.key.measurePassQty;
                e.key.failQty = e.key.measureFailQty;
            }
        }

        // If pass or fail updated and non-serilzed preloadqtytype 1 then set qtys directly. 
        if (!this.isSerialized && e.key.preloadQtyType === '1') {
            if (angular.isDefined(e.newData.measurePassQty)) {
                e.key.measurePassQty = e.newData.measurePassQty;
                e.key.passQty = e.newData.measurePassQty;
                e.newData.passQty = e.newData.measurePassQty;
            }
            if (angular.isDefined(e.newData.measureFailQty)) {
                e.key.measureFailQty = e.newData.measureFailQty;
                e.key.failQty = e.newData.measureFailQty;
                e.newData.failQty = e.newData.measureFailQty;
            }
        }
        //JS Bug?  this doesn't work when one is undefined, which is all cases: if((e.newData.measure) || (e.newData.attribute)){
        if ((newAttribute || newMeasure) && (this.isSerialized || e.key.preloadQtyType != '1')) {
        //     //For attribute and variable criteria with multiple measurement rows. (Preload <> 1)
        //     //Sum pass and fail qtys for the criteria variable measurements. 
        //     //Get all rows for this criteria. 
            let critList = this.siCriteriaDTO.filter(c => {
                return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
            });
        //     //Make sure this list is sorted by piece. (else use lodash.KeyBy to get groups of pieces?)              
            critList.sort((a, b) => {
                const ap = a.piece || "";
                const bp = b.piece || "";
                if (ap.toUpperCase() > bp.toUpperCase()) {
                    return 1;
                }
                if (ap.toUpperCase() < bp.toUpperCase()) {
                    return -1;
                }
                return 0;
            });
            let currentPiece = "";
            let fail = 0;
            let pass = 0;
            critList.forEach((row) => {
                if (row.piece != currentPiece) {  //If we are on a new piece  or the last one. 
        //             //Get all measurements for this piece
                    let pieceCritList = critList.filter(c => {
                        return c.piece === row.piece;
                    });
        //             //are all the measurements recorded for this piece?
                    const allMeasurementsTaken = pieceCritList.every(r => {
                        if (row.measurementType === 'V') {
                            if (r.numResultSn === e.key.numResultSn) {
                                return angular.isNumber(e.newData.measure);  //the row that was just updated.                                 
                            } else {
                                return angular.isNumber(r.measure);
                            }
                        } else {
                            if (r.numResultSn === e.key.numResultSn) {
                                return e.newData.attribute != "";
                            } else {
                                return angular.isString(r.attribute) && r.attribute != "";
                            }
                        }
                    });

                    if (allMeasurementsTaken) {
                        let qty = 1;
        //                 // if (!this.isSerialized && (row.measurementType === 'A' && row.preloadQtyType === '1')) {
        //                 //     qty = row.sampleSize;
        //                 // }
                        let failedPiece = pieceCritList.some(r => r.measureFailQty > 0);
                        if (failedPiece) {  //If just one measurement failed, then the part is bad.
                            fail += qty;  //increment fail qty. 
                            if (this.data.riSetup) {
                                if (!e.key.operationStatus && !e.newData.operationStatus) {
                                    e.newData.operationStatus = this.data.riSetup.dfltCritStatusOnFail || "";
                                }
                            }
                        } else {
                            pass += qty; //It doesn't matter how many measurements passed, all count as one passed for the piece.

                        }
                    }
                    currentPiece = row.piece;
                }
            });
            e.key.passQty = pass;
            e.key.failQty = fail;
        //     //Update all criteria's rows with these values.
            critList.forEach(row => {
                row.passQty = e.key.passQty;
                row.failQty = e.key.failQty;
            });
        //     //if all measurement taken and status (operationCode) is not set then set all these criteria rows to the this.data.riSetup.dfltCritStatusOnPass value.
            const allMeasurementsTaken = critList.every(r => {
                if (r.measurementType === 'V') {
                    if (r.numResultSn === e.key.numResultSn) {
                        return angular.isNumber(e.newData.measure);  //the row that was just updated.                                 
                    } else {
                        return angular.isNumber(r.measure);
                    }
                } else {
                    if (r.numResultSn === e.key.numResultSn) {
                        return e.newData.attribute != "";
                    } else {
                        return angular.isString(r.attribute) && r.attribute != "";
                    }
                }
            });
            if (allMeasurementsTaken) {
                if (!e.key.operationStatus && !e.newData.operationStatus && e.key.failQty == 0) {
                    e.newData.operationStatus = this.data.riSetup.dfltCritStatusOnPass || "";
                }
            }
        }
        //IF Operation status or Defect Code was changed, then update all of this criteria's rows. 
        if (angular.isDefined(e.newData.operationStatus) || angular.isDefined(e.newData.defectCode)) {
            let critList = this.siCriteriaDTO.filter(c => {
                return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
            });
            if (angular.isDefined(e.newData.operationStatus)) {
                let suppressCriteria = this.sourceResultsService.IsSuppressCriteriaMeasureIp(e.newData.operationStatus, this.operationStatus);

                //TODO update when tools required
                // if (!suppressCriteria) {
                //     // && !this.sourceResultsService.validateNumberOfToolsForCriteria(e.key, this.siToolUsageData, this.data.siSetup)
                //     if (!e.oldData.operationStatus && (e.newData.operationStatus.length > 0)) {
                //         this.StopNav = true;
                //         this.isRowUpdated = true;
                //         switch (this.data.siSetup.toolNumbersEntered.toUpperCase()) {
                //             case "P":
                //                 e.newData.operationStatus = "";
                //                 this.warningMessage = this.warningMessage.concat("This criteria does not have the required minimum number of tools recorded (".concat(e.key.minimumNumberToolsRequired).concat(").  Please record tools before continuing.  \n"));
                //                 showMessageDialog = true;
                //                 keepUserOnRow = true;
                //                 allowUserToContinue = false;
                //                 break;
                //             case "M":
                //                 this.warningMessage = this.warningMessage.concat("Warning: This criteria does not have the required minimum number of tools recorded (".concat(e.key.minimumNumberToolsRequired).concat(").  Press OK to continue.  \n"));
                //                 showMessageDialog = true;
                //                 allowUserToContinue = true;
                //                 break;
                //             default:
                //                 $log.warn("invalid siSetup.toolNumbersEntered value, displaing number of tools validation on RowUpdating() for new operationStatus.");
                //         }
                //     }
                // }

                let suppressCriteriaValidation = !this.allowCriteriaValidationFromOperationStatus(e.newData.operationStatus); //JPC 5/2/16 32409
                let oldStatusDidSuppress = angular.isDefined(e.oldData.operationStatus) && !this.allowCriteriaValidationFromOperationStatus(e.oldData.operationStatus);  //JPC 5/2/16 ID#32575
                let qty = 1;
                let totalPassQty = 1;
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    qty = e.key.sampleSize;
                    totalPassQty = qty;
                } else {
                    //"The pass qty should equal the value of each row for a crit code. 3 rows, 3 serial numbers, = a pass qty of 3. Cannot guarantee that the sample size is correct but the qty should account for the rows for a bad setup where sample qty = 5 but only a 3 piece serialized, we can only pass  what we have which is 3. fix criteria or add 2 more pieces to work order"
                    totalPassQty = critList.length;
                }

                //                 //Clear newly added values 
                if (suppressCriteriaValidation) {
                    if (e.newData.measure) {
                        e.newData.measure = "";
                    }
                    if (e.newData.attribute) {
                        e.newData.attribute = "";
                    }
                }

                critList.forEach(row => {
                    row.operationStatus = e.newData.operationStatus;

                    if (suppressCriteriaValidation) { //Clear row data for this kind of operation status. 
                        //                         //Do not clear serials or piece.  This breaks 32414
                        // //                        row.serialNumber = "";
                        // //                        row.piece = "";
                        row.attribute = "";
                        row.measure = "";
                        row.defectCode = "";
                        row.result = "";
                        row.failQty = 0;
                        row.passQty = totalPassQty;
                        row.measureFailQty = 0;
                        row.measurePassQty = qty;
                        this.resultRemarks = "";
                        this.resultsRemarksChanged();
                        row.isSuppressedCriteriaClearing = true;  //Tell the server to loop through each measurement line for this criteria and update the values. 
                    } else {
                        if (oldStatusDidSuppress) {  //only reset the values if previous operation suppressed.
                            //we are not clearing serials, no need to re-set them. 
                            //                            if (this.serialList && this.serialList.length === 1) {
                            //                                if (this.data.riSetup.requireSerialMeasurements === 'T') {
                            //                                    row.serialNumber = this.serialList[0].serialNum;
                            //                                }
                            //                                row.piece = "001";
                            //                            }
                            row.passQty = 0;
                            row.measurePassQty = 0;
                        }
                    }
                });
            }
            if (angular.isDefined(e.newData.defectCode)) {
                critList.forEach(row => {
                    row.defectCode = e.newData.defectCode;
                });
            }
        }
        //         //After Edit validations:
        if (this.allowCriteriaValidationFromOperationStatus(e.newData.operationStatus)) {
            //             //Validate user has entered in a Defect Code.
            var currentDefectCode = e.newData.defectCode ? e.newData.defectCode : e.oldData.defectCode ? e.oldData.defectCode : "";
            if (e.key.measureFailQty > 0 && currentDefectCode.length == 0) {
                //Set StopNav to true so we don't try to navigate off the screen while a modal message is displayed
                this.StopNav = true;
                this.isRowUpdated = true;
                this.warningMessage = this.warningMessage.concat("A Defect Code is required for this Criteria.  \n");
                showMessageDialog = true;
                allowUserToContinue = false;
            }
        }
        if (showMessageDialog) {
            if (keepUserOnRow) {
                setTimeout(() => {  //This allows the first change row to finish before changing rows again.  
                   // $("#gridContainer").dxDataGrid('instance').selectRows(e.key, false);
                   gridSelectRows(this.sourceResultsGridContainer, e.key, false);
                }, 100);
            }
            this.criteriaErrorModalAllowsUserToContinue = allowUserToContinue;
            angular.element('#warningMess').modal('show');
        }
        $log.info("Changed Row data", e.key);
        this.changedRow = e.key;  //Since the key is the entire row.
     }

    resetOperationStatusAndDefectCode(e) {
        //If there are multiple pieces for the criteria code, then don't clear these values. 
        //  Else if this is the last measurement populated row of a criteria code then clear the operation and defect.
        let critList = this.siCriteriaDTO.filter(c => {
            return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)
                && ((c.measurementType === 'A' && c.attribute) || (c.measurementType === 'V' && angular.isNumber(c.measure)));
        });
        if ((!this.isSerialized && e.key.preloadQtyType === '1') || (critList.length == 1)) {
            e.newData.operationStatus = "";
            e.newData.defectCode = "";
        }
    }
    // validateDefectCodeEntry() {
    //     let dataGrid = $('#gridContainer').dxDataGrid('instance');
    //     let rows = dataGrid.getSelectedRowsData();
    //     let selectedRow = rows[0];
    //     var currentDefectCode = selectedRow.defectCode ? selectedRow.defectCode : "";

    //     $log.info("Validating defect code for Row data", selectedRow);
    //     return ((selectedRow.measureFailQty > 0 && currentDefectCode.length > 0) || (selectedRow.measureFailQty == 0));
    // }

    setCriteriaFilterByIncomplete(doFilter) {
        if (doFilter === true) {
            this.validateCriteria();
            //$("#gridContainer").dxDataGrid('instance').filter(["failed", "=", true]);
            gridFilter(this.sourceResultsGridContainer, ["failed", "=", true]);
            setTimeout(() => {
               // $("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([0]);
               gridSelectRowsByIndexes(this.sourceResultsGridContainer, [0]);
            }, 0);
        } else {
            //$("#gridContainer").dxDataGrid('instance').clearFilter();
                gridClearFilter(this.sourceResultsGridContainer);
        }

    }

    validateCriteria() {
        this.siCriteriaDTO.forEach(row => {
            row.failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (this.isSerialized && this.data.riSetup.requireSerialMeasurements === 'T' && this.validateSerialNumberExists(row)) {
                    row.failed = true;
                } else {
                    if ((this.validateMeasureRecorded(row) || this.validateOperationStatus(row))) {
                        row.failed = true;
                    } else {
                        if (this.validatePassFail(row)) {
                            row.failed = true;
                        } else {
                            if (this.validatePassFailForLotQty(row)) {
                                row.failed = true;
                            } else {
                                if (this.validateMeasurementFailQty(row)) {
                                    row.failed = true;
                                } else {
                                    if (this.validateDefectCode(row)) {
                                        row.failed = true;
                                    } else {
                                        if (this.isSerialized && this.validateOneSerialPerPiece(row)) {
                                            row.failed = true;
                                        } else {
                                            if (this.isSerialized && this.validateOnePiecePerSerial(row)) {
                                                row.failed = true;
                                            } else {

                                                 //? !this.sourceResultsService.validateNumberOfToolsForCriteria(row, this.riToolUsageData, this.data.riSetup) : false
                                                // if ((!this.sourceResultsService.IsSuppressCriteriaMeasureIp(row.operationStatus, this.operationStatus))) {
                                                //     row.failed = true;
                                                // } else {
                                                //     if ((this.data.riSetup.reqResultText != "N") && !row.result) {
                                                //         row.failed = true;
                                                //     } else {
                                                //         if ((this.data.riSetup.reqResultText != "N") && angular.isString(row.result) && (row.result.length < 1)) {
                                                //             row.failed = true;
                                                //         }
                                                //     }
                                                // }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }

    calculateInspectionPassAndNcrQtysFromCriteria() {
        //Update inspection qtys.  Organize criteria by serial number
        let critList = [];
        let qtyAcc = 0;
        let qtyMrb = 0;
        $log.info("Count pass/fail");
        if (this.isSerialized) {
            $log.info(this.serialList);
            this.serialList.forEach(serial => {
                critList = this.siCriteriaDTO.filter(c => {
                    return (c.serialNumber === serial.serialNum)
                });
                if (critList.length > 0) {
                    //added check for riNcsn and mrpStatus.  If we have already completed an NC with an
                    //Accepted status, we don't want to set the NCR qty back unless there are additional fails without an Accepted NC
                    const oneFailed = critList.some(r => r.measureFailQty > 0 && !(r.riNcsn > 0 && serial.mrpStatus == "A"));
                    if (oneFailed) {
                        qtyMrb += 1;
                        serial.mrpStatus = "N";
                    } else {
                        //added check for mrpStatus.  If we have already accepted the serial, keep it accepted (don't set it back to Open)
                        const allPassed = critList.every(r => r.measurePassQty > 0 || serial.mrpStatus == "A");
                        if (allPassed) {
                            qtyAcc += 1;
                            serial.mrpStatus = "A";
                        }
                        else {  //If not allPassed then we have to reset the mprStatus to Open 
                            serial.mrpStatus = "O";
                        }
                    }
                }
            });
        } else { // Non serialized qtys are all pass or entered by user on NC generation.
            //NON serialized
            //when we complete a non-serialized inspection, our qtys are getting overwritten with
            //zero since we call this calculation on save.  We need to set the quantities for non-serialized inspections
            //to what we have already set in the completion.


            if (this.saveInspectionRowRequestDTO.isCompleting) {
                qtyAcc = this.saveInspectionRowRequestDTO.qtyAccepted;
                qtyMrb = this.saveInspectionRowRequestDTO.qtyMrb;
            }

            // //make a unique list of pieces.
            // let pieceList = []; 
            // this.specificCriteriaDTOList.forEach(row =>{
            //     pieceList.push(row.piece);
            // });
            // pieceList = lodash.uniq(pieceList);
            // //loop through the same way as serials. 
            // pieceList.forEach(row =>{
            //     critList = this.specificCriteriaDTOList.filter(c =>{
            //         return (c.piece === row)  
            //     });                        
            //     if(critList.length > 0){
            //         let qty = 1;
            //         // if (!this.isSerialized && (row.measurementType === 'V' && row.preloadQtyType === '1')) {
            //         //     qty = row.sampleSize;
            //         // }
            //         const oneFailed = critList.some(r => r.measureFailQty > 0);
            //         if(oneFailed){
            //             qtyMrb += qty;
            //         } else {
            //             const allPassed = critList.every(r => r.measurePassQty > 0);
            //             if(allPassed) {
            //                 qtyAcc += qty;
            //             } 
            //         }
            //     }                    
            // })                
        }
        this.data.qtyAccepted = qtyAcc;
        this.data.qtyMrb = qtyMrb;
        this.siInspection.addSiData(this.data);
    }

    // getIpStandardRemarkMemo(selectedRowData) {
    //     $log.info('IpInspectionDetailController::getIpStandardRemarkMemo()', angular.toJson(selectedRowData));

    //     this.sourceResultsService.getIpStandardRemarkMemo(selectedRowData)
    //         .then(data => {
    //             this.standardRemarkModalValue = (data.text || '');
    //         });

    //     this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    // }

    // appendStandardRemarkModalValue() {
    //     //this.standardRemark = (this.standardRemark ? this.standardRemark : '') + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
    //     this.resultRemarks = (this.resultRemarks || '') + '\n' + (this.standardRemarkModalValue || '');
    //     if (this.isRowUpdated === false) {
    //         this.isRowUpdated = (this.initialRemarks != this.resultRemarks)
    //     };

    //     if (this.standardRemarkAttachSettings.attachmentGrp != 0) {
    //         var copyAttachmentsDTO = {
    //             copyFromAttachmentDTO: {},
    //             copyToAttachmentDTO: {}
    //         };

    //         copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardRemarkAttachSettings.moduleType;
    //         copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
    //         copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardRemarkAttachSettings.businessUnit;
    //         copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardRemarkAttachSettings.attachmentGrp;

    //         copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.resultAttachSettings.moduleType;
    //         copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
    //         copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.resultAttachSettings.businessUnit;
    //         copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.resultAttachSettings.attachmentGrp;

    //         this.dataService.copyAttachments(copyAttachmentsDTO)
    //             .then(result => {
    //                 this.saveResultAttachments(result.data);
    //                 this.resultAttachSettings.attachmentGrp = result.data;
    //             });
    //     }
    // }

    // clearStandardRemarkModalValue() {
    //     //  this.standardRemarkModalValue=null; //bk 6/10/16 ID#32272
    // }
    // setupFirstRowHighlightClick() {
    //     $("#standardRemarkGridContainer").dxDataGrid('instance').selectRowsByIndexes(0); //bk 6/10/16 ID#32272
    // }
    createTimeStamp() {
        $log.info('createTimeStamp()');
        let currentTime = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = document.getElementById("resultsMemo");

        if (input == undefined) { return; }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ((input.selectionStart || input.selectionStart == "0") ?
            "ff" : (document.selection ? "ie" : false));
        if (browser == "ie") { // pre IE9
            input.focus();
            var range = document.selection.createRange();
            range.moveStart("character", -input.value.length);
            pos = range.text.length;
        }
        else { pos = input.selectionStart };

        // if the text in this.resultRemarks does not have a line break 
        // at the end, put one there.
        let remarks = this.resultRemarks;
        if (remarks && remarks.indexOf('\n') < remarks.length - 1) {
            remarks = remarks + '\n';
            if (pos != 0) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring(0, pos) : '';  // text before the cursor (plus \n)
        var back = remarks ? remarks.substring(pos, remarks.length) : '';  // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if (browser == "ie") { // pre IE9
            input.focus();
            var range = document.selection.createRange();
            range.moveStart("character", -input.value.length);
            range.moveStart("character", pos);
            range.moveEnd("character", 0);
            range.select();
        }
        else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        $log.info(angular.element(input).val());
        this.resultRemarks = input.value || ''
    }
    // renderStandardRemarkGrid() {

    //     var gridConfig = {
    //         bindingOptions: {
    //             dataSource: 'vm.standardRemarkData'
    //         },
    //         columns: this.ipDetailService.getIpStandardRemarkColumns(),
    //         allowColumnReordering: true,
    //         allowColumnResizing: true,
    //         columnAutoWidth: true,
    //         editing: {
    //             mode: 'cell',
    //             allowUpdating: false
    //         },
    //         onContentReady: (e) => {
    //             e.component.selectRowsByIndexes(0);
    //         },
    //         paging: { pageSize: 3 },
    //         wordWrapEnabled: true,
    //         selection: { mode: 'single' },
    //         stateStoring: {
    //             enabled: true,
    //             savingTimeout: 5000,
    //             type: 'custom',
    //             customLoad: () => {
    //                 return this.dataService.getGridLayout(super.getUser(), 'ipinspectionstandardremarks');
    //             },
    //             customSave: (e) => {
    //                 return this.dataService.setGridLayout(super.getUser(), 'ipinspectionstandardremarks', e);
    //             }
    //         },
    //         onSelectionChanged: (e) => {
    //             if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    //                 this.getIpStandardRemarkMemo(e.selectedRowsData[0]);
    //             }
    //         }
    //     };
    //     return gridConfig;
    // }


    listGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        var self = this;

        gridConfig['columns'] = this.sourceResultsService.getResultGridColumns(this.vari[0], this.domain.getResultData().siCriteriaDTO, this.domain.getResultData().gOperationStatusList);
        gridConfig['editing'] =  {
            mode: 'cell',
            allowColumnResizing: true,
            allowColumnReordering: true,
            columnAutoWidth: false,
            editing: { mode: 'batch' },
            pager: { visible: true },
            paging: { pageSize: 5 },     
            rowAlternationEnabled: true,
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
           // e.component.element().find(".dx-datagrid-header-panel").hide();

            //e.component.pageSize(5);
            var pageIndex = e.component.pageIndex() + 1;
            var pageSize = e.component.pageSize();
            var selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length == 0) {
                e.component.selectRowsByIndexes(0);
        }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.changeRow(e.selectedRowsData[0]);
        }
        gridConfig['customizeColumns'] = (columns) =>  {
              $.each(columns, function (index, col) {
                    if (col.dataField === 'defectCode') {
                        col.lookup = {
                            dataSource: self.defectCodes,
                            valueExpr: 'defectCode',
                            displayExpr: 'defectCode'
                        }
                    }
                    // if (col.dataField === 'serialNumber') {
                    //     $log.info('grid.serialDisplayList' + grid.serialDisplayList);
                    //     col.lookup = {
                    //         dataSource: grid.serialDisplayList,
                    //         valueExpr: 'serialNum',
                    //         displayExpr: 'serialNum'
                    //     }
                    // }
                    if (col.dataField === 'attribute') {
                    col.lookup = {
                        dataSource: [
                            { key: 'PASS', value: 'PASS' },
                            { key: 'FAIL', value: 'FAIL' },
                            { key: '', value: '' }],
                        valueExpr: 'key',
                        displayExpr: 'value'
                    }
                    }
                    if (col.dataField === 'operationStatus') {
                        col.lookup = {
                            dataSource: self.operationStatus,
                            valueExpr: 'statusCode',
                            displayExpr: 'statusCode'
                        }
                    }
                    // // Find the column in the list of columns (state) returned from 
                    // // the most recent saved state (for this user).   
                    if (self.gridLayout && self.gridLayout.columns) {
                        let matchingCol = self.gridLayout.columns.find(item => item.dataField == col.dataField);
                        if (matchingCol) {
                            //Override the visibleIndex and width to the user's settings
                            col.visibleIndex = matchingCol.visibleIndex;
                            col.width = matchingCol.width || col.width;
                            col.sortIndex = matchingCol.sortIndex || col.sortIndex;
                            col.sortOrder = matchingCol.sortOrder || col.sortOrder;
                        }
                    }
                });
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.cancel = false;
            //$("#gridContainer").dxDataGrid('instance').selectRows(e.key, false);
            gridSelectRows(this.sourceResultsGridContainer, e.key, false);
            //e.component.selectRows(e.key, false);
            //e.component.selectRowsByIndexes(e.component.getRowIndexByKey(e.key));
            self.warningMessage = "";
            let rowData = e.data;
            if (rowData.skillLevel) {
                if (rowData.skillLevel != "") {
                    var hasSkill = this.employeeSkills.some(skill => {
                        return skill.skillLevel === rowData.skillLevel;
                    })
                    if (!hasSkill) {
                        this.warningMessage = "You have not been assigned the required Skill Level (".concat(rowData.skillLevel).concat(") or the required Skill Level has expired.");
                        angular.element('#warningMess').modal('show');
                        var dataGrid = getGridInstance(this.gridContainer);
                        e.cancel = true;
                    }
                }
            }

            let osCode = this.sourceResultsService.getOperationStatusRecordFromCode(e.key.operationStatus, this.operationStatus);
            let osCodeIpComplete = false;
            if (osCode) {
                osCodeIpComplete = (osCode.ipComplete === 'T') || false;
            }
            if (osCodeIpComplete && this.siInspection.isSiClosed() && this.data.riPwadmin.allowEditClsInspCrit.toUpperCase() == "F") {
                e.cancel = true;
                this.currentRowIsReadOnly = true;
                this.resultAttachSettings.isViewOnly = true;  //TODO: Work around until Attachment bar uses ng-disable.                                             
                $log.info('You do not have the security authorization to edit inspection lines with a Criteria Status considered Complete');
                this.warningMessage = 'You do not have the security authorization to edit inspection lines with a Criteria Status considered Complete. Please contact your System Administrator.';
                angular.element('#warningMess').modal('show');
            }
            else {
                if (this.currentRowIsReadOnly) {
                    var crit = { critCode: e.key.critCode, critSN: e.key.critSN, critType: e.key.critType };
                    var diff = !angular.equals(crit, this.currentCriteria);
                    if (!diff) {
                        e.cancel = true;
                    }
                } else {
                    //Read only cells.
                    if (this.allowCriteriaValidationFromOperationStatus(e.data.operationStatus)) {
                        if (e.column.dataField === 'attribute') {
                            if (e.data.measurementType === 'V') {
                                e.cancel = true;
                            }
                        }
                        if (e.column.dataField === 'measure') {
                            if (e.data.measurementType === 'A') {
                                e.cancel = true;
                            }
                        }
                        if ((e.column.dataField === 'measurePassQty') || (e.column.dataField === 'measureFailQty')) { //pass/fail only editable on non-serialized preload type 1.
                            if (this.isSerialized || e.data.preloadQtyType != "1") {
                                e.cancel = true;
                            }
                        }
                        if (e.column.dataField === 'serialNumber' || e.column.dataField === 'piece') {
                            if (this.isSerialized && e.data.sampleSize == this.data.lotQty) {
                                e.cancel = true;
                            }
                        }
                        if (e.column.dataField === 'operationStatus') {//Don't allow edit if the measurement was not taken.
                            //Only allow editing for a set of conditions with sing/multi row and measurements suppression. 
                            let measurementRows = 0;
                            let numMeasurementsTaken = 0;
                            this.siCriteriaDTO.forEach(c => {  //Count the rows for this criteria code and how many have measurements recorded. 
                                if ((c.critCode === e.data.critCode) && (c.critSN === e.data.critSN) && (c.critType === e.data.critType)) {
                                    measurementRows++;
                                    if ((c.measurementType === 'A' && c.attribute) || (c.measurementType === 'V' && angular.isNumber(c.measure))) {
                                        numMeasurementsTaken++;
                                    }
                                }
                            });
                            let isMultiRow = measurementRows > 1;  //True if there are multiple rows for this criteria. 
                            let isMeasurementsRecorded = numMeasurementsTaken > 0;  //true if there are any measurements for this Criteria Code.
                            let noMeasurementTaken = !((e.data.measurementType === 'A' && e.data.attribute) || (e.data.measurementType === 'V' && angular.isNumber(e.data.measure))); //true if this row has a measurement
                            let doNotAllowOperationStatusEdit = isMultiRow && (isMeasurementsRecorded && noMeasurementTaken);  //Don't allow editing of operation status if multi row some some measurements but this row doesn't have any.
                            if (doNotAllowOperationStatusEdit) {
                                e.cancel = true;
                            }
                        }

                        if (e.column.dataField === 'defectCode') {//Don't allow edit if the row is not a fail.
                            if (e.data.measurementType === 'V') {
                                //$("#gridContainer").dxDataGrid('instance').closeEditCell();  //Commit any entered measurement.
                                gridCloseEditCell(this.sourceResultsGridContainer);
                            }
                            if (((e.data.measurementType === 'A' && e.data.attribute != "FAIL") ||
                                (e.data.measurementType === 'V' && (!angular.isNumber(e.data.measure) || this.isMeasurementPass(e.data.measure, e.data.specMin, e.data.specMax, e.data.toleranceType))))) {
                                e.cancel = true;
                            }
                        }
                    } else {//this is a measurement suppressed criteria, only can edit operationStatus. 
                        e.cancel = e.column.dataField != 'operationStatus';
                    }
                }
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            if (angular.isDefined(e.data.serialNumber) || angular.isDefined(e.data.attribute) || angular.isDefined(e.data.measure) || angular.isDefined(e.data.piece)) {
                this.calculateInspectionPassAndNcrQtysFromCriteria();
            }
        }
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
            this.RowUpdating(e);
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            //JPC 3/1/16 ID#31950 Add defect description tool tip to defect code dropdown. 
            if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
                e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                    $('<div>')
                        .appendTo(itemElement)
                        .text(itemData['defectCode'])
                        .attr('title', itemData['defLongDesc']);
                };
            }
            if (e.parentType == 'dataRow' && e.dataField == 'measure') {
                e.editorOptions.min = -this.MAX_MEASUREMENT;
                e.editorOptions.max = this.MAX_MEASUREMENT;
            }
        }
        gridConfig['onEditorPrepared'] = (e) => {
            $log.info('onEditorPrepared', e);
            super.disableUpDownKeysInGrid(e);
        }
        gridConfig['onCellPrepared'] = (e) => {
            $log.info('onCellPrepared', e);
            //Add defect description tool tip to defect code.  Only on a true defect row.
            e.cellElement.mousemove(() => {
                if ((e.rowType == 'data' && e.column.dataField == 'defectCode') &&   //Hide tool tip #32371
                    ((e.data.measurementType === 'A' && e.data.attribute) || (e.data.measurementType === 'V' && angular.isNumber(e.data.measure))) && (e.data.measureFailQty > 0)) {
                    let found = false;
                    let tooltip = "";
                    for (let i = 0; i < e.column.lookup.dataSource.length && !found; i++) {
                        found = e.column.lookup.dataSource[i].defectCode === e.displayValue;
                        if (found) {
                            tooltip = e.column.lookup.dataSource[i].defLongDesc;
                        }
                    }
                    if (found) {
                        e.cellElement.attr('title', tooltip);
                    }
                }
            })
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        gridConfig['paging'] = { pageSize: 5 }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.sourceResultsGridContainer, this.sourceResultsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.sourceResultsGridContainer, this.sourceResultsGenericName, this.gridConfigList, this.vari[0]);        

        return gridConfig;
    }

    loadSICriteriaGrid() {
        this.siCritGridData = this.domain.getResultData().siCriteriaDTO;
        this.defectCodes =  this.domain.getResultData().defectCodeList;
        this.operationStatus = this.domain.getResultData().gOperationStatusList;
        this.employeeSkills =  this.domain.getResultData().gSkillsToEmpList;
    }

    // rememberSelectedCritRow() {
    //     //Find selected current row
    //     let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let currentRow = rows[0];
    //     let rowIndex = $('#gridContainer').dxDataGrid('instance').getRowIndexByKey(currentRow);
    //     return { rowIndex: rowIndex, currentRow: currentRow };
    // }

    // getGridLayout() {
    //     this.dataService.getGridLayout(super.getUser(), 'ipinspectiondetail').then(result => {
    //         this.gridLayout = result;
    //         if (!result) {
    //             $log.info("No grid layout data found for this user - IpInspectionDetail grid.");
    //         }
    //     });
    // }

    getGridAndData() {
        $log.info('Ri details getData()');

        // this.siCritGridData = this.domain.getResultData().siCriteriaDTO;
        // this.defectCodes =  this.domain.getResultData().defectCodeList;
        // this.operationStatus = this.domain.getResultData().gOperationStatusList;
        // this.employeeSkills =  this.domain.getResultData().gSkillsToEmpList;

        let domainData = this.sourceinspectiondomain.getSiData();
        if (domainData.risn) {
            this.fromState = domainData.fromState;
            this.readOnly = domainData.readOnly;
        } else {
            this.fromState = this.$stateParams.fromState;
            this.readOnly = this.$stateParams.readOnly;
            // this.data.fromState = this.fromState;
            // this.data.readOnly = this.readOnly;
            this.sourceinspectiondomain.addSiData({ fromState: this.fromState, readOnly: this.readOnly });
        }

        const params = angular.merge({}, this.$stateParams.data, { lockRecord: !this.readOnly });
        // return this.ipDetailService.getIpInspectionDetails(params)
        //     .then(data => {
                let data = this.domain.getResultData();
                this.recordIsLocked = false;
                $log.info(`Message type received from server is : ${data.messageType}`);
                if (data.message) {
                    if (data.messageType && data.messageType == "INFO") {
                        const errorMessage = "This Record has already been locked by";
                        if (data.message.substr(0, errorMessage.length) == errorMessage) {
                            $log.info(`Record Locked : ${data.message}`);
                            this.warningMessage = data.message;
                            this.recordIsLocked = true;
                            angular.element('#warningMess').modal('show');
                        } else {
                            //If no criteria was loaded or any other server info/warning then display a message. 
                            this.recordIsLocked = true;
                            $log.info('Server INFO/Warning message:', data.message);
                            this.warningMessage = data.message;
                            angular.element('#warnAndGoToList').modal('show');
                        }
                    } else if (data.messageType && data.messageType == "ERROR") {
                        this.$state.go('error', { data: data.message });
                    } else {
                        //Do Nothing
                    }
                }
                this.saveInspectionRowRequestDTO.inspStatus = data.inspStatus;
                this.saveInspectionRowRequestDTO.risn = data.risn;
                this.saveInspectionRowRequestDTO.loginId = data.whoModified;
                this.saveInspectionRowRequestDTO.whoModified = data.whoModified;
                this.saveInspectionRowRequestDTO.businessUnit = data.businessUnit;
                this.saveInspectionRowRequestDTO.qtyAccepted = data.qtyAccepted;
                this.saveInspectionRowRequestDTO.qtyRejected = data.qtyRejected;
                this.saveInspectionRowRequestDTO.hostOrderNumber = data.hostOrderNumber;
                this.saveInspectionRowRequestDTO.inspBy = data.whoModified;
                this.saveInspectionRowRequestDTO.supplier = data.supplier;

                this.data = data;
                this.sourceinspectiondomain.addSiData(this.data);
                $log.info("Received SI Record data:", data);
 //               this.isSaveHide = (this.data.ipPwadmin.editClosedInsp.toUpperCase() == "F") ? true : false;
                this.recordIsViewOnly = this.readOnly || this.recordIsLocked || (this.sourceinspectiondomain.isSiClosed() && (this.data.riPwadmin.editClosedInsp.toUpperCase() == "F"));
                if (this.sourceinspectiondomain.isSiClosed() && (this.data.riPwadmin.editClosedInsp.toUpperCase() == "F")) {
                    $log.info('You do not have the security authorization to edit closed inspections.');
            //                    this.warningMessage = 'You do not have the security authorization to edit closed inspections. Please contact your System Administrator.';
            //                    angular.element('#warnAndGoToList').modal('show');
                }

                //Set the list of possible serial numbers on the inpsection.
                this.serialList = data.serialList;
                this.serialDisplayList = [];
                if(this.serialList){
                data.serialList.forEach(row => {
                    this.serialDisplayList.push({ serialNum: row.serialNum });
                });
                }
                this.serialDisplayList.push({ serialNum: "" });
                $log.info('this.serialDisplayList ' + this.serialDisplayList);
                //Set the Status dropdown items list
                this.operationStatus = data.gOperationStatusList;
                if (!this.operationStatus) {
                    this.operationStatus = [];
                }
                this.operationStatus.push({
                    statusCode: "",
                    statusCodeDesc: ""
                });

                //Set the Defect Code dropdown items list
                this.defectCode = data.defectCodeList;

                if (!this.defectCode) {
                    this.defectCode = []
                }
                this.defectCode.push({
                    businessUnit: "",
                    defectCode: ""
                })

                //The grid tosses an error if sortOrder is added to a column, So lets sort the criteria here by rowOrder. 
                if(data.siCriteriaDTO){
                    data.siCriteriaDTO.sort((a, b) => {
                        if (a.rowOrder > b.rowOrder) {
                            return 1;
                        }
                        if (a.rowOrder < b.rowOrder) {
                            return -1;
                        }
                        return 0;
                    });
                }
                this.siCriteriaDTO = data.siCriteriaDTO;

                //If the inspection was created update the state data. 
              //  this.entryStateParameters.risn = data.risn;

                this.resultAttachSettings.isViewOnly = this.recordIsViewOnly;

                //Calculate measurement pass/fail qtys since they are not stored in the database.
                if(this.siCriteriaDTO){
                    this.siCriteriaDTO.forEach(row => {
                        if (row.numResultSn <= 0) {
                            alert('NumResult <= 0');
                            $log.error('Numresult error', row);
                        }
                        if (row.measurementType === 'V') {
                            if (!this.isSerialized && row.preloadQtyType === '1') {
                                row.measurePassQty = row.passQty;
                                row.measureFailQty = row.failQty;
                            } else {
                                if (angular.isNumber(row.measure)) {
                                    const measurementPassed = this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.toleranceType);
                                    row.measurePassQty = measurementPassed ? 1 : 0;
                                    row.measureFailQty = measurementPassed ? 0 : 1;
                                } else {
                                    if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                                        row.measurePassQty = 0;
                                        row.measureFailQty = 0;
                                    } else {
                                        row.measurePassQty = 1;
                                        row.measureFailQty = 0;
                                    }
                                }
                            }
                        }
                        if (row.measurementType === 'A') {
                            if (!this.isSerialized && row.preloadQtyType === '1') {
                                row.measurePassQty = row.passQty;
                                row.measureFailQty = row.failQty;
                            } else {
                                if (row.attribute) {
                                    row.measurePassQty = row.attribute.toUpperCase() === 'PASS' ? 1 : 0;
                                    row.measureFailQty = row.attribute.toUpperCase() === 'FAIL' ? 1 : 0;
                                } else {
                                    if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                                        row.measurePassQty = 0;
                                        row.measureFailQty = 0;
                                    } else {
                                        row.measurePassQty = 1;
                                        row.measureFailQty = 0;
                                    }
                                }
                            }
                        }
                        row.serialAutoPop = this.isCriteriaSerialAutoPop(row);  //Mark row to grey serial and piece cells.                    
                    });
                }

                //JPC 8/18/16 ID#31946 IP Record Tools
                //this.ipToolUsageData = data.ipToolUsageData; //Todo update

                //Update grid configuration now that the inspection is loaded. 		
                this.gridCanEdit = !this.recordIsViewOnly;

                this.setupRedborders();  //JPC 4/11/16 ID#31953 Setup red-border validations.
            // });

    }

    // getStandardRemarkGridAndData() {
    //     $log.info('SiInspectionDetailController::getStandardRemarkGridAndData()');

    //     return this.sourceResultsService.getStandardRemarkData()
    //         .then(data => {
    //             $log.info('SiInspectionDetailController::getStandardRemarkGridAndData()).then(data => ', data);
    //             if (angular.isObject(data.standardRemarks)) {
    //                 this.standardRemarkData = data.standardRemarks;
    //                 this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
    //             }
    //             return this.standardRemarkGridConfiguration;

    //         });
    // }
    // getCommonCriteriaLookup() {
    //     $log.info('getCommonCriteriaLookup()');
    //     return this.ipDetailService.getCommonCriteriaLookup().then(data => {
    //         $log.info('Received common criteria lookup list');
    //         if (angular.isObject(data.commonCriteriaList)) {
    //             this.insertCriteria.commonCriteriaList = data.commonCriteriaList;
    //         }
    //     })
    // }
    //if there are existing open nonconformances associated to the inspection, prompt the user
    //to add the new failed criteria to an existing nonconformance.
    promptForNcCreation(saveMode) {
        $log.info('IpInspectionDetailController::promptForNcCreation()');

        this.saveMode = saveMode;

        angular.element('#CreateNcPrompt').modal('show');
    }
    // //mwi 6/6/2016 #31965 - if the user clicks the add to existing button on the promptForNcCreation popup, 
    // //get the NC data for the selected row and opent the ipnccriteriaselect screen in update mode
    // addToExistingNc() {
    //     let rows = $('#CreateNcPromptGridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let currentRow = rows[0];
    //     if (currentRow) {
    //         angular.element('#CreateNcPrompt').modal('hide');
    //         setTimeout(() => {
    //             this.openIpNcCriteriaSelect("update", currentRow.ncStatus, currentRow.ncnumber, this.saveMode);
    //         }, 250);
    //     } else {
    //         this.warningMessage = "Cannot add to existing NC.  A nonconformance record was not selected.";
    //         angular.element('#warningMess').modal('show');
    //     }
    // }
    // //mwi 6/6/2016 #31965 - if the user clicks cancel on the promptForNcCreation popup, just save the inspection
    // createNcPromptCancelClick() {
    //     $log.info("createNcPromptCancelClick");
    //     angular.element('#CreateNcPrompt').modal('hide');
    //     setTimeout(() => {
    //         this.saveInspection().then(result => {
    //             if (!this.StopNav) {
    //                 this.NavBack();
    //             } else {
    //                 this.StopNav = false;
    //             }
    //         })
    //     }, 250);
    // }
    //#34548 When there are existing NCs give the user a choice to create a standalone instead of adding defects to an existing NC.
    createNewNC() {
        angular.element('#CreateNcQuestion').modal('hide');
        //angular.element('#CreateNcPrompt').modal('hide');
        setTimeout(() => {
            this.openIpNcCriteriaSelect("save", null, null, this.saveMode);
        }, 250);        
    }
    //if the user is saving the inspection and chooses not to create a nonconformance, just hide the popup window and refresh the inspection
    clickCreateNcQuestionCancel() {
        $log.info("clickCreateNcQuestionCancel");
        angular.element('#CreateNcQuestion').modal('hide');
        this.failedCritList = [];
        setTimeout(() => {
            this.saveInspection().then(result => {
                if (!this.StopNav) {
                    this.NavBack();
                } else {
                    this.StopNav = false;
                }
            })
        }, 250);
    }
    //ces/jwc 1/4/2017 #34017 - if we have failed criteria and only one serial number, then check for open NCs 
    //related to the work order and serial number. If there are open NCs, then prompt the user to update an NC. 
    // If no NC exists, open the IpNcCriteriaSelect screen without prompting the user.   
    clickCreateNcQuestionOk() {
        $log.info("clickCreateNcQuestionOk");
        angular.element('#CreateNcQuestion').modal('hide');
        if (this.isSerialized && this.serialList.length === 1) {
            this.ipDetailService.getOpenNcData(this.data.orderNum, this.serialList[0].serialNum, this.data.businessUnit).then(result => {
                if (result.nonconformanceList && result.nonconformanceList.length > 0) {
                    this.openNcData = result.nonconformanceList;
                    this.promptForNcCreation("save");
                } else {
                    setTimeout(() => {
                        this.openIpNcCriteriaSelect("save", null, null, "save");
                    }, 250);
                }
            })
        } else {
            setTimeout(() => {
                this.openIpNcCriteriaSelect("save", null, null, "save");
            }, 250);
        }
    }
    // //mwi 6/6/2016 #31965 - get the grid setup information for the CreateNcPrompt popup.
    // renderCreateNcPromptGrid() {

    //     var gridConfig = {
    //         bindingOptions: {
    //             dataSource: 'vm.openNcData'
    //         },
    //         columns: this.ipDetailService.getCreateNcPromptColumns(),
    //         allowColumnReordering: true,
    //         allowColumnResizing: true,
    //         columnAutoWidth: true,
    //         editing: {
    //             mode: 'cell',
    //             allowUpdating: false
    //         },
    //         onContentReady: (e) => {
    //             e.component.selectRowsByIndexes(0);
    //         },
    //         paging: { pageSize: 3 },
    //         wordWrapEnabled: true,
    //         stateStoring: {
    //             enabled: true,
    //             savingTimeout: 5000,
    //             type: 'custom',
    //             customLoad: () => {
    //                 return this.dataService.getGridLayout(super.getUser(), 'ipinspectionnoprompt');
    //             },
    //             customSave: (e) => {
    //                 return this.dataService.setGridLayout(super.getUser(), 'ipinspectionnoprompt', e);
    //             }
    //         },
    //         selection: { mode: 'single' },
    //     };
    //     return gridConfig;
    // }

    //set red-borders on required fields using types/setup parameters and business rules. 
    setupRedborders() {
        let canEdit = this.gridCanEdit;
        if (this.data.riSetup) {
            let r = this.data.riSetup.reqResultText != "N";
            this.validations.resultRemarks.required = r && canEdit;
        }
    }

    // doFocus() {
    //     if (this.focusId) { //JPC 4/11/16 ID#31953 set focus for validation.        
    //         $('#' + this.focusId).focus();
    //         this.focusId = "";
    //     }
    // }
    // clickHideWarning() {
    //     $log.info('clickHideWarning');
    //     angular.element('#warningMess').modal('hide');
    //     this.StopNav = false;
    //     this.criteriaErrorModalAllowsUserToContinue = false;
    //     this.doFocus();
    // }
    // clickHideWarningYesNo() {
    //     angular.element('#warningMessYesNo').modal('hide');
    //     this.toolNumEntry.toolNum = "";
    //     this.toolNumEntry.toolNumDesc = "";
    //     this.doFocus();
    // }
    // modalContinue() {
    //     angular.element('#warningMessYesNo').modal('hide');
    //     this.modalYesEvent();
    //     this.modalYesEvent = null;
    //     this.doFocus();
    // }
    // ipRecordToolsClick() {
    //     //JPC 8/18/16 ID#31946
    //     //Filter by current criteria.
    //     let rows = angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let currRow = rows[0];
    //     this.criteriaToolUsageData = this.ipToolUsageData.filter(row => {
    //         return (row.critCode === currRow.critCode) && (row.critSn === currRow.critSN) && (row.critType === currRow.critType);
    //     });
    //     $log.info("criteriaToolUsageData", this.criteriaToolUsageData);
    //     //modal is already launched by button click.
    // }
    // getIPRecordToolsGridSettings() {
    //     $log.info('IpInspectionDetailController.getIPRecordToolsGridSettings()');

    //     this.ipToolUsageGridConfiguration = this.ipDetailService.renderIPRecordToolsGrid(super.getUser());
    //     //mwi 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
    //     //focus on the window is shown instead of using auto focus in the html
    //     $('#ipRecordTools').on('shown.bs.modal', function () {
    //         $('#txtToolNumber').focus();
    //         $('#ipToolUsageGridContainer').dxDataGrid('instance').option('height', 300);
    //     });
    //     //mwi 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
    //     //keys to process the tool number entered in the text box
    //     $(document).delegate('#txtToolNumber', 'keydown', (e) => {
    //         var keyCode = e.keyCode || e.which;
    //         if (keyCode == 9 || keyCode == 13) {
    //             e.preventDefault(); //stops the tab key from moving to the next field
    //             if(!this.recordIsViewOnly){
    //                 this.addTool();
    //             }  
    //         }
    //     });
    // }
    // addTool() { //Validate entered Tool Number and save.
    //     if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
    //         this.toolNumEntry.toolNum = angular.uppercase(this.toolNumEntry.toolNum);
    //         this.validateAndSaveToolNumberEntry();
    //     }
    // }
    // validateAndSaveToolNumberEntry() {
    //     //Check for duplicate entry for this criteria.
    //     this.toolNumEntry.toolBeingValidated = true;
    //     let rows = angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     this.currentCriteriaRow = rows[0];
    //     this.ipDetailService.validateToolNumber(this.toolNumEntry.toolNum, this.currentCriteriaRow, this.ipToolUsageData, this.data.gSkillsToEmpList, this.data.riSetup.gageValidate).then(validation => {
    //         this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
    //         $('#txtToolNumber').focus();
    //         this.focusId = "txtToolNumber";
    //         if (!validation.validated) {
    //             this.toolNumEntry.toolBeingValidated = false;
    //             this.warningMessage = validation.message;
    //             if (validation.askToContinue) {
    //                 this.modalYesEvent = this.saveToolNumEntered;
    //                 angular.element('#warningMessYesNo').modal('show');
    //             } else {
    //                 angular.element('#warningMess').modal('show');
    //                 this.toolNumEntry.toolNum = "";
    //                 this.toolNumEntry.toolNumDesc = "";
    //             }
    //         } else {
    //             this.saveToolNumEntered();
    //         }
    //     });
    // }
    // saveToolNumEntered() {
    //     this.ipDetailService.saveToolNumEntered(this.toolNumEntry, this.currentCriteriaRow, this.data.risn, this.data.businessUnit, this.data.loginId, this.ipToolUsageData, this.criteriaToolUsageData).then(() => {
    //         angular.element('#ipToolUsageGridContainer').dxDataGrid('instance').refresh();
    //         this.toolNumEntry.toolBeingValidated = false;
    //         $('#txtToolNumber').focus();
    //     });
    //     this.toolNumEntry.toolNum = "";   //clear tool entered so the user can scan another tool.
    //     this.toolNumEntry.toolNumDesc = "";
    // }
    // deleteTool() {
    //     let rows = angular.element('#ipToolUsageGridContainer').dxDataGrid('instance').getSelectedRowsData();
    //     let toolRow = rows[0];
    //     if (toolRow) {
    //         this.ipDetailService.deleteTool(toolRow.toolNum, this.criteriaToolUsageData, this.ipToolUsageData);
    //     }
    // }
    allowCriteriaValidationFromOperationStatus(operationStatus) {
        return this.sourceResultsService.allowCriteriaValidationFromOperationStatus(operationStatus, this.operationStatus)
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
      if(this.userData.restrictSupplier && this.userData.menuAccessMap.PSfrmRIInspect2.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {   
        if(this.data.message){
            this.warningMessage = this.data.message;
            angular.element('#warningMess').modal('show');  
        }else{
            this.recordIsViewOnly = true;
            this.sourceResultsgridCanEdit = false;
        }
    }

    stripMetaTitleTag(textHTML) {
        let htmlText = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }

}

export default SourceResultsController;
