'use strict';
import $log from '../../../../hiram-logger.js';
import lodash from 'lodash';
import IpInspectionController from '../ipinspection.controller';
import moment from 'moment';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class IpinspectiondetailController extends IpInspectionController {
    constructor(ipDetailService, dataService, $state, $stateParams, $q, ipInspection, $scope) {
        super('ipinspectiondetail', dataService, $state, $stateParams, $q, ipInspection, true, $scope);
        this.instructions = "";
        this.inpsectionImage = TRANSPARENT_IMAGE;
    //    CKEDITOR.inline( 'instructionsMemo' );
        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "IP",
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
            moduleType: "IP",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.standardRemarkAttachSettings = {
            isViewOnly: true,
            moduleType: "G",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.ipDetailService = ipDetailService;
        this.dataService = dataService;

        this.opStatusList = [];
        this.defectCode = [];

        this.isSerialized = super.getUser().getIsSerialized();
        $log.info('isSerialized', this.isSerialized);
        this.recordIsViewOnly = false;
        this.recordIsLocked = false;
        this.gridCols = null;
        this.gridCanEdit = null;
        this.gridConfiguration = this.getGridConfiguration();
        $log.info('GridConfiguration: ' + this.gridConfiguration);
        this.gridLayout = null;

        this.specificCriteriaDTOList = null;
        this.entryStateParameters = null;
        this.data = null;
        this.ipInspection = ipInspection;

        this.changedRow = null;
        this.warningMessage = "";
        this.isRowUpdated = false;
        // this.isUnload = false;       
        this.currentRowIsReadOnly = false;
        this.suppressCriteria = false;  //JPC 5/2/16 ID#32409 for suppressed Criteria via operation status, this signals the results text is read only.         
        this.isCollapsed = true;  //Insert Criteria insert instructions box. 

        this.StopNav = false;
        this.criteriaErrorModalAllowsUserToContinue = false;
        this.selectedCritCodeDesc = '';
        this.upper = false;
        this.isRecordToolsHidden = true;
        this.ipToolUsageData = [];
        this.toolNumEntry = { toolNum: "", toolNumDesc: "", toolBeingValidated: false };  //Tool entered on record tools dialog        
        this.criteriaToolUsageData = [];  //Dataset used by the record tools grid.
        this.currentCriteriaRow = {};  //Current criteria row selected by user. used for async events. 
        this.ipToolUsageGridConfiguration = null;
        //Current criteria row selected.  Master criteria records vs child measurement records.
        this.currentCriteria = {
            critCode: "",
            critSN: 0,
            critType: ""
        };
        this.failedCriteria = [];
        //mwi 6/6/2016 #31965
        this.failedCritList = [];
        this.ncExists = false;
        this.openNcData = null;
        this.createNcPromptGridConfiguration = null;
        this.saveMode = null;

        //standard remarks
        this.standardRemarkData = null;
        //this.standardRemark = null;
        this.standardRemarkGridConfiguration = null;
        this.standardRemarkModalValue = null;

        this.saveInspectionRowRequestDTO = {
            ipsn: 0,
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
            ipCrit: [],
            serialNumbers: [],
            inspBy: ""
        };

        this.insertCriteria = {
            insertCriteriaSelection: "",
            insertDescription: "",
            commonCriteriaList: [],
            selectedCommonCriteria: "",
            editDescription: "",
            newInstructions: ""
        }

        //JPC 4/11/16 ID#31953 red-borders
        this.focusId = "";
        this.validations = {
            resultRemarks: {
                required: false,
                invalid: false,
                tooltip: ""
            }
        }
        this.MAX_MEASUREMENT = 9999999;  //number(13,6)

        this.canvas  = {
            'overflow-x': 'auto',
            'overflow-y': 'auto',
            'white-space': 'nowrap',
            'height': '170px'
        }

        this.activeRowIndex = '';
        this.acitveCell = '';
        
        this.activate();
        //this.isSaveHide = false;
        //this.isSavedOnce = false;
        this.setFlagForSppiner();
    }

    setFlagForSppiner() {
        this.hideSpinner = true;
        let params = {
            client: "TIPQA"
        }
        this.dataService.getSystemProperties(params).then(propertyInfo => {
            $log.info('system property info: ', propertyInfo);
            if (!propertyInfo.message) {
                let showSpinner = propertyInfo.data[0].SHOW_LOAD_PANEL_ON_IP_SAVE;
                $log.info("SHOW_LOAD_PANEL_ON_IP_SAVE =" + showSpinner);
                if(showSpinner == 'TRUE') {
                    this.hideSpinner = false;
                }
            }
        });
    }

    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout     
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
            $log.info("IP is closed or locked =", this.recordIsViewOnly);
            if (!this.recordIsViewOnly) {
                //if(!this.isSavedOnce){
                    this.saveInspection();
                //}
            }
        }
        if (eventType === "unloadHandler") {
            if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
                this.instructionAttachSettings.viewingDoc = false;
                this.resultAttachSettings.viewingDoc = false;
                this.standardRemarkAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                $log.info("IP is closed or locked =", this.recordIsViewOnly);
                if (!this.recordIsViewOnly) {
                    //There can be only one call to the server, so the unlock and logout will be done with the saveInspection call. 
                    //if(!this.isSavedOnce){
                        this.saveInspection(true);   //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
                        doLogout = false;
                    //}
                }
            }
        }
        return doLogout;
    }

    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        // not needed for here like it is in Nc, not sure why viewing in IP doesn't run the save event but it does in NC.
        // if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
        //     this.instructionAttachSettings.viewingDoc = false;
        //     this.resultAttachSettings.viewingDoc = false;
        //     this.standardRemarkAttachSettings.viewingDoc = false;
        // }
        // else {
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let updatedRow = rows[0];

        updatedRow.resultAttachmentGrp = attachmentGrp;

        this.saveRow(updatedRow, this.hideSpinner);

        //JPC 3/11/16 Update all other rows for this criteria in memory.  No need to update the database. 
        let critList = this.specificCriteriaDTOList.filter(c => {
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
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parallel

            this.setupAttachBars(this.instructionAttachSettings);
            this.setupAttachBars(this.resultAttachSettings);
            this.setupAttachBars(this.standardRemarkAttachSettings);

            this.getGridAndData();
            this.getStandardRemarkGridAndData();
            this.getCommonCriteriaLookup();
            this.getIPRecordToolsGridSettings();
            this.createNcPromptGridConfiguration = this.renderCreateNcPromptGrid();
        }
    }

    saveButtonClick() {
        if (!this.recordIsViewOnly) {
            console.log($("#resultsMemo").val());
            this.saveInspection().then(result => {
                //mwi 6/7/2016 #31965 - check to see if we are already displaying a modal.  
                //We don't want to display another modal or navigate the screen if a modal is already showing
                if (!this.criteriaErrorModalAllowsUserToContinue && !(angular.element('#warningMess').data('bs.modal') || {}).isShown) {
                    //mwi 6/6/2016 #31965 - after we save the record, check to see
                    //if we have any valid criteria with defect codes assigned.
                    //if so, ask the user if they want t create a nonconformance.
                    this.validateCriteria();
                    this.getAvailableNcCriteria();
                    if (this.failedCriteria.length > 0) {
                        angular.element('#CreateNcQuestion').modal('show');
                    }
                    else {
                        if (!this.StopNav) {
                            this.NavBack();       //JPC 3/10/16 ID#31994 
                        } else {
                            this.StopNav = false;
                        }
                    }
                }
            })
        } else {
            this.NavBack();       //JPC 3/10/16 ID#31994
        }
    }

    inspectionCompleteClick() {
        $("#gridContainer").dxDataGrid('instance').saveEditData().then(() => {
            
        if (this.isRowUpdated) {  //Memo may be updated only. 
            let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
            let currentRow = rows[0];
            this.processResultsRemarks(currentRow);
        }
        //Validations.
        // IP complete validations: 
        // -	check that all criteria have been given a attribute or measurement
        // -    pass + fail is not > sample size.
        // -	all criteria status have been populated
        // -	all failed criteria have a defect code        
        // -    based on security, make sure result text has been entered. 
        // -    A user can complete an inspection when the IP PwAdmin Security value allowCompleteInspection = ‘T’
        //JPC 4/11/16 ID#31953 reset validation state. 
        for (let obj in this.validations) {
            this.validations[obj].invalid = false;
            this.validations[obj].tooltip = ""
        };
        var validationMessage = "";
        var someCriteriaFailed = false;
        var someCriteriaHasWarning = false;
        //Reset failed rows. 
        $("#gridContainer").dxDataGrid('instance').clearFilter();
        this.specificCriteriaDTOList.forEach(row => {
            row.failed = false;
        });

        // -	check that all criteria have been given a attribute or measurement
        let failedCrit = this.specificCriteriaDTOList.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (row.internalCritType !== 'U'){
                    failed = this.validateMeasureRecorded(row);
                }
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a measurement or attribute. \n");
            someCriteriaFailed = true;
        }
        // -    pass + fail is not > sample size.
        failedCrit = this.specificCriteriaDTOList.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (row.internalCritType !== 'U'){
                    failed = this.validatePassFail(row);
                }
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Pass + Fail quantities are less than the Sample Size. \n");
            someCriteriaFailed = true;
        }
        //JPC 4/15/16 ID#32326 Pass + Fail can't be more than the Lot Qty. 
        failedCrit = this.specificCriteriaDTOList.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (row.internalCritType !== 'U'){
                    failed = this.validatePassFailForLotQty(row);
                }
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Pass + Fail quantities are greater than the Inspection's Lot Quantity. \n");
            someCriteriaFailed = true;
        }
        //JPC 4/13/16 ID#32326 Attribute or Measurement is failed, but failed qty is not > 0.
        failedCrit = this.specificCriteriaDTOList.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (row.internalCritType !== 'U'){
                    failed = this.validateMeasurementFailQty(row);
                }
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Fail quantity should be greater than zero for a failed measurement/attribute value.\n");
            someCriteriaFailed = true;
        }
        // -	all criteria status have been populated
        failedCrit = this.specificCriteriaDTOList.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (row.internalCritType !== 'U'){
                    failed = this.validateOperationStatus(row);
                }
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a Status Code. \n");
            someCriteriaFailed = true;
        }
        // -	all failed criteria have a defect code        
        failedCrit = this.specificCriteriaDTOList.filter(row => {
            let failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                if (row.internalCritType !== 'U'){
                    failed = this.validateDefectCode(row);
                }
            }
            return failed;
        });
        if (failedCrit.length > 0) {
            validationMessage = validationMessage.concat("Missing a Defect Code. \n");
            someCriteriaFailed = true;
        }
        if (this.isSerialized) {
            // -	mwi 4/25/2016 #32414 serial number is assigned to only one piece       
            failedCrit = this.specificCriteriaDTOList.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    if (row.internalCritType !== 'U'){
                        failed = this.validateOnePiecePerSerial(row);
                    }
                }
                return failed;
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("A single serial number cannot be assigned to more than one piece. Please review serial number and pieces column. \n"); // bk 10/12/2016 #33571
                someCriteriaFailed = true;
            }
            // -	mwi 4/25/2016 #32414 piece only uses one serial number        
            failedCrit = this.specificCriteriaDTOList.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    if (row.internalCritType !== 'U'){
                        failed = this.validateOneSerialPerPiece(row);
                    }
                }
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Piece contains more than one serial number. \n");
                someCriteriaFailed = true;
            }
            // pkk 2/25/2020 #39956 shouldn't be required when serial measurements are not required.
            if (this.data.ipTypeObj.requireSerialMeasurements === 'T') {
                // -	mwi 4/25/2016 #32414 all serial numbers have been used 
                failedCrit = this.validateAllSerialNumbersUsed();
                if (failedCrit) {
                    validationMessage = validationMessage.concat("One or more serial numbers have not been used. \n");
                    someCriteriaFailed = true;
                }
            }
        }
        // -    based on security, make sure result text has been entered. 
        if (this.data.ipTypeObj.reqResultText.toUpperCase() != "N") {
            failedCrit = this.specificCriteriaDTOList.filter(row => {
                let ok = true;
                if (row.internalCritType !== 'U') {
                    if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                        ok = row.result ? row.result.length > 0 : false;
                    }
                    if (!ok) { row.failed = true; }
                }
                return !ok;
            });
            if (failedCrit.length > 0) {
                this.validations.resultRemarks.invalid = true;
                this.focusId = "resultsMemo";
                switch (this.data.ipTypeObj.reqResultText.toUpperCase()) {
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
                        $log.warn("Unknown ipTypeObj.reqResultText type when evaluating criteria.");
                }
            }
        }
        if (this.isSerialized && this.data.ipTypeObj.requireSerialMeasurements === 'T') {
            failedCrit = this.specificCriteriaDTOList.filter(row => {
                let failed = false;
                if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {
                    if (row.internalCritType !== 'U'){
                        failed = this.validateSerialNumberExists(row);
                    }
                }
                return failed;
            });
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Missing a Serial Number. ");
                someCriteriaFailed = true;
            }
        }
        //Validate the number of tools entered per criteria. 
        if (this.data.ipSetup && this.data.ipSetup.toolNumbersEntered.toUpperCase() != "N") {
            failedCrit = this.ipDetailService.validateNumberOfToolsForAllCriteria(this.specificCriteriaDTOList, this.ipToolUsageData, this.data.ipSetup, this.opStatusList);
            if (failedCrit.length > 0) {
                validationMessage = validationMessage.concat("Minimum Number of Tools was not Recorded.");
                switch (this.data.ipSetup.toolNumbersEntered.toUpperCase()) {
                    case "P":
                        someCriteriaFailed = true;
                        break;
                    case "M":
                        someCriteriaHasWarning = true;
                        break;
                    default:
                        $log.warn("Unknown ipSetup.toolNumbersEntered value.");
                }
            }
        }
        if (someCriteriaFailed || someCriteriaHasWarning) {
            $log.info("One or more criteria failed validation for one or more of the following reasons: ", validationMessage);
            this.warningMessage = "One or more criteria failed validation for one or more of the following reasons: \n".concat(validationMessage);
            //Filter grid for failed columns.
            $("#Incomplete").prop("checked", true);
            this.setCriteriaFilterByIncomplete(true);
            //$("#gridContainer").dxDataGrid('instance').filter(["failed", "=", true]);
            setTimeout(() => {
                $("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([0]);
                this.changeRow($("#gridContainer").dxDataGrid('instance').getSelectedRowsData()[0]);
            }, 0);
            if (someCriteriaFailed) {
                this.warningMessage = this.warningMessage.concat("\nPlease review and correct before attempting a completion.");
                angular.element('#warningMess').modal('show');
            } else if (someCriteriaHasWarning) {
                this.warningMessage = this.warningMessage.concat("\nSelecting OK will complete the inspection, while Cancel will allow correcting before attempting the completion");
                angular.element('#InspectionCompleteConfirm').modal('show');
            }
        } else {
            this.promptForFAI();
        }

        });
    }

    clickInspectionCompleteConfirmOk() {
        angular.element('#InspectionCompleteConfirm').modal('hide');
        this.promptForFAI();
    }
    clickInspectionCompleteConfirmCancel() {
        $log.info('clickInspectionCompleteConfirmCancel');
        angular.element('#InspectionCompleteConfirm').modal('hide');
        if (this.focusId) { //JPC 4/11/16 ID#31953 set focus for validation.        
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }
    promptForFAI(){
        if ((this.data.ipType == "F" || this.data.ipType == "D") && this.data.ipTypeObj.faiProcessType == "A"){
            let fullFAI = true;
            if (this.data.ipType == "D"){
                this.specificCriteriaDTOList.forEach(c => {
                    if (c.faiComplete == "F" && !c.internalCritType == "U") {
                        fullFAI = false;
                    }
                });
            } else{
                this.specificCriteriaDTOList.forEach(c => {
                    if (c.faiComplete == "F") {
                        fullFAI = false;
                    }
                });
            }
            if (fullFAI){
                this.faiType = "F";
                this.faiComplete = "T";
            } else {
                this.faiType = "P";
                this.faiComplete = "F";
            }
            this.faiPartType = "D";
            if (this.serialList.length === 1) {
                this.faiSerialNumber = this.serialList[0].serialNum;
            } else {
                this.faiSerialNumber = "";
            }
            this.faiPartialReason = "";
            angular.element('#faiCompletion').modal('show');
        } else {
            this.doInspectionComplete();
        }
        
    }
    doInspectionComplete() {
        this.getAvailableNcCriteria(); //mwi 6/6/2016 #31965 - added a new method so the functionality could be called from multiple places
        $log.info("Failed criteria available for NC generation. NavToNcCriteriaSelect");
        if (this.failedCriteria.length > 0 && this.data.ipTypeObj.preventCompleteWoNc == "T") {
            //ces/jwc 1/4/2017 #34017 - if we have failed criteria and only one serial number, then check for open NCs 
            //related to the work order and serial number. If there are open NCs, then prompt the user to update an NC. 
            // If no NC exists, open the IpNcCriteriaSelect screen without prompting the user.
            if (this.isSerialized && this.serialList.length === 1) {
                this.ipDetailService.getOpenNcData(this.data.orderNum, this.serialList[0].serialNum, this.data.businessUnit).then(result => {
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
        } else {  //No Failed Criteria!  And no unused failed criteria. 
            //Tell Server Inspection Complete. 
            $log.info('IP Complete: No failed criteria or all failed criteria have been used in NC(s). Complete the IP.');
            this.saveInspectionRowRequestDTO.isCompleting = true;
            this.saveInspectionRowRequestDTO.qtyAccepted = this.data.lotQty;  //JPC 4/13/16 32326 set IP qtys
            this.saveInspectionRowRequestDTO.qtyMrb = 0;                    //JPC 4/13/16 32326 set IP qtys
            return this.saveInspection().then(success => {
                this.saveInspectionRowRequestDTO.isCompleting = false;
                if(success) {
                    this.NavBack();    //JPC 3/10/16 ID#31994
                }
            });
        }
    }
    //mwi 6/6/2016 #31965 - Broke out from doInspectionComplete, so the code could be called from multiple places.
    //Added the parameters - processMode (can be save or update - update indicates we want to update an existing NC),
    //ncStatus is the status of the NC we want to update, ncNumber is the number of the NC we want to update, and saveMode
    //is used to indicate if we are saving the inspection or trying to complete the inspection.
    openIpNcCriteriaSelect(processMode, ncStatus, ncNumber, saveMode) {
        //mwi 6/8/2016 #31965 - check to see if there are any criteria that have not passed validation 
        let critList = [];
        critList = this.specificCriteriaDTOList.filter(c => {
            return (c.failed == true);
        });
        const param = {
            ipDetailEntryStateParameters: this.entryStateParameters,
            saveInspectionRowRequestDTO: null,
            failedCriteria: this.failedCriteria,
            ipRecordData: {
                operationCode: this.data.operation,
                stepOrder: this.data.stepOrder,
                stepOrderSub: this.data.subStepOrder,
                serialList: this.data.serialList,
                isSerialized: this.isSerialized,
                lotQty: this.data.lotQty,
                businessUnit: this.data.businessUnit,
                loginId: this.data.loginId,
                ipsn: this.data.ipsn,
                factoryCode: this.data.factoryCode, //JPC 4/12/16 ID#32343 use IP fields to create NC.
                location: this.data.location,
                programCode: this.data.programCode,
                workCenter: this.data.workCenter,
                contract: this.data.contract,
                commRefNum: this.data.commRefNum,
                project: this.data.project,
                partCriticalityCode: this.data.partCriticalityCode,
                drawingRev: this.data.drawingRev,
                ipSetup: {    //JPC 4/4/16 ID#32281 make sure it picks up the correct memo.
                    reqCritApproval: this.data.ipSetup.reqCritApproval
                },
                ipTypeObj: {
                    critRmrkToNc: this.data.ipTypeObj.critRmrkToNc,
                    critInstToNc: this.data.ipTypeObj.critInstToNc,
                    critInstHeaderToNc: this.data.ipTypeObj.critInstHeaderToNc,
                    critRmrkHeaderToNc: this.data.ipTypeObj.critRmrkHeaderToNc
                }
            },
            measurementRows: this.failedCritList,
            allCriteriaUsed: false,
            //mwi 6/8/2016 #31965 - used in the nc create screens to determine if we can complete the inspection
            //we do not want to complete the inspection if we have not processed all of the criteria
            allCriteriaProcessed: critList.length == 0,
            //mwi 6/6/2016 - added new parameters for use in ipnccriteriaselect
            processMode: processMode,
            ncStatus: ncStatus,
            ncNumber: ncNumber,
            saveMode: saveMode
        }
        return this.saveInspection().then(result => {  //JPC 4/7/16 ID#31949 Save any row data pending before generating NC just in case.
            //Pass save object without criteria so that when NC generation is done ipnccriteriaselect can complete the inspection. 
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
            this.saveInspectionRowRequestDTO.ipCrit = [];
            param.saveInspectionRowRequestDTO = this.saveInspectionRowRequestDTO;
            console.log(param);
            this.$state.go('app.ipinspection.ipnccriteriaselect', { data: param });

        });
    }
    //mwi 6/6/2016 - broke out from doInspectionComplete so the code could be called from multiple places
    getAvailableNcCriteria() {
        this.ncExists = false;
        //Create list of all failed criteria not already used in a NC.  
        var critList = this.specificCriteriaDTOList.filter(c => {
            let serialAvailable = false;
            //JPC 4/7/16 ID#31949 if serialized then find the criteria's serial number in seriallist 
            if (this.isSerialized) {
                //if the serial number doesn't have a childncsn then the criteria can be used for nc generation.
                let childNcsn = 0;
                let found = false;
                for (let i = 0; i < this.serialList.length && !found; i++) {
                    if (found = this.serialList[i].serialNum === c.serialNumber) {
                        childNcsn = this.serialList[i].childNcsn;
                    }
                }
                serialAvailable = childNcsn <= 0;
            }
            //mwi 6/6/2016 - set ncExists parameter to true if there is a NC associated to the criteria
            if (c.childNcsn > 0) {
                this.ncExists = true;
            }
            let criteriaHasNoChildNcsn = angular.isUndefined(c.childNcsn) || c.childNcsn == null || c.childNcsn <= 0;
            return c.defectCode && c.measureFailQty > 0 && (criteriaHasNoChildNcsn || serialAvailable) && !c.failed;  //JPC 4/6/16 ID#31949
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
        let hasAttribute = row.attribute ? true : false;
        // validAttribute is true if not attribute measurement type, or is attribute measurement type and has an attribute (Pass/Fail)
        let validAttribute = ((row.measurementType != "A") || (row.measurementType === "A" && hasAttribute));
        let hasMeasure = angular.isNumber(row.measure);
        // validMeasure is true if measurement type and hasMeasure, or Alpha type and has value, or Date type and has value
        let validMeasure = ((row.measurementType != "V") || 
                            (row.toleranceType !== 'A' && row.toleranceType !== 'C' && hasMeasure) ||
                            (row.toleranceType === 'A' && row.dataCollection) ||
                            (row.toleranceType === 'C' && row.dateCapture));
        let ok = (validMeasure && validAttribute);
        if (!ok) { row.failed = true }
        // if measure is good, return false
        return !ok;
    }
    //pass + fail is not > sample size.
    validatePassFail(row) {
        let ok = true;
        if (!this.isSerialized && row.preloadQtyType === '1') {  //JPC 4/13/16 ID#32326
            ok = (row.measurePassQty + row.measureFailQty) >= row.sampleSize;
        } else {
            ok = (row.measurePassQty + row.measureFailQty) == 1;
        }
        if (!ok) { row.failed = true }
        return !ok;
    }
    //JPC 4/15/16 ID#32326 pass + fail is not <= Lot Qty.
    validatePassFailForLotQty(row) {
        let ok = (row.measurePassQty + row.measureFailQty) <= this.data.lotQty;
        if (!ok) { row.failed = true }
        return !ok;
    }
    //JPC 4/13/16 ID#32326 validate failed qty for failed measurement. Returns True if the validation failed. 
    criteriaMeasureAttributeIsFail(row) {
        return ((row.measurementType === 'A') && (row.attribute === "FAIL") ||
            (row.measurementType === 'V' && row.toleranceType !== 'A' && row.toleranceType !== 'C' && !this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.toleranceType)) ||
            (row.measurementType === 'V' && row.toleranceType === 'A' && !this.isAlphaNumValid(row.dataCollection, row.validateAlphanumVal, row.alphaNumericTarget)) ||
            (row.measurementType === 'V' && row.toleranceType === 'C' && !row.dateCapture));
    }

    isAlphaNumValid(data, validate, target) {
        let retval = true;
        if (data) {
            if (validate === 'T') {
                retval = ( data == target );
            } 
        } else {
            retval = false;
        }
        return retval;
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
        //JPC 4/13/16 ID#32326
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
    // mwi 4/25/2016 #32414 - check to see if the serial number is on more than one piece
    validateOnePiecePerSerial(row) {
        let ok = true;
        this.specificCriteriaDTOList.forEach(c => {
            if (row.serialNumber && c.serialNumber && (row.serialNumber === c.serialNumber) && ok && (c.piece != row.piece)) {
                ok = false;
            }
        });
        return !ok;
    }
    // mwi 4/25/2016 #32414 - check to see if the piece only has one serial number
    validateOneSerialPerPiece(row) {
        let ok = true;
        this.specificCriteriaDTOList.forEach(c => {
            if (row.serialNumber && c.serialNumber && (c.piece === row.piece) && ok && (row.serialNumber != c.serialNumber)) {
                ok = false;
            }
        });
        return !ok;
    }
    // mwi 4/25/2016 #32414 - check to see if the all of the serial numbers have been used
    validateAllSerialNumbersUsed() {
        let ok = true;
        let serialFound = false;
        this.serialDisplayList.forEach(serialRow => {
            if (serialRow.serialNum != '') {
                serialFound = false;
                this.specificCriteriaDTOList.forEach(c => {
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
        //JPC 3/4/16 ID#31947 Check prior operations are complete.  Order is based on the rowOrder field. 
        if (rowData.critCode != this.specificCriteriaDTOList[0].critCode) {  //Skip checking if on the first criteria. 
            let currCritRow = rowData.rowOrder - 1;
            //get a unique list of criteria, from the first criteria to previous of selected. Can't count each measurement row.   
            let critList = [];
            let prevCrit = {};
            for (let i = 0; i < currCritRow; i++) {
                if(this.specificCriteriaDTOList[i]) {
                    var crit = { critCode: this.specificCriteriaDTOList[i].critCode, critSN: this.specificCriteriaDTOList[i].critSN, critType: this.specificCriteriaDTOList[i].critType };
                    var diff = !angular.equals(crit, prevCrit);
                    if (diff && rowData.critCode != crit.critCode) {  //JPC 4/5/16 ID#32192 Don't include the selected criteria.
                        prevCrit = crit;
                        critList.push(this.specificCriteriaDTOList[i]);
                    }
                }
            }

            //Find all incomplete criteria prior to the currently selected criteria. Create a list of incomplete criteria. 
            let incompleteCrit = [];
            critList.forEach(row => {
                if (row.prvntIfPriorCritIncmp === 'T' && (row.critType != 'X' && row.critType != 'I')) {
                    if (this.validateOperationStatus(row)) {
                        incompleteCrit.push(row.critCode);
                    } else {
                        let opCode = this.opStatusList.find( item => { return item.statusCode === row.operationStatus; });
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
            let defer = $.Deferred();
            let promise = defer.promise();
            $('#gridContainer').dxDataGrid('instance').saveEditData().then(() => {
                let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
                row = rows[0];
                this.calculateInspectionPassAndNcrQtysFromCriteria();  //JPC 4/8/16 ID#32175 recalculate pass/ncr on save. Serials are sometimes added after measurements. 

                this.saveInspectionRowRequestDTO.serialNumbers = this.serialList;
                this.saveInspectionRowRequestDTO.qtyAccepted = this.data.qtyAccepted;
                this.saveInspectionRowRequestDTO.qtyMrb = this.data.qtyMrb;

                this.saveInspectionRowRequestDTO.isSaving = true;
                const hideLoadPanel = false;
                $log.info('saveInspectionRowRequestDTO' + this.saveInspectionRowRequestDTO);
                return this.saveRow(row, hideLoadPanel, sync).then(result => {
                    this.saveInspectionRowRequestDTO.isSaving = false;
                    defer.resolve(result);
                });
            });
            return promise;
        } catch (e) {
            $log.error('saveInspection: Error getting current grid row. ', e);
        }
    }

    saveRow(rowData, hideLoadPanel, sync) {
        $log.info('saveRow ', rowData);
       // var ipCritArr = [this.saveInspectionRowRequestDTO.ipCrit];
        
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
            this.processInsertedCommonCrit(rowData); 
            this.saveInspectionRowRequestDTO.isCriteriaRowSaving = true;
            //rowData = angular.merge({}, saveChecks, rowData);  //set some defaults. 
           // this.saveInspectionRowRequestDTO.ipCrit.push(rowData);
          //  ipCritArr.push(rowData);
            this.saveInspectionRowRequestDTO.ipCrit = []; 
            // fix date
            let row = angular.copy(rowData);
            if ( row.dateCapture ) {
                row.dateCapture = this.dateToFrmtDate(row.dateCapture);
            }
            this.saveInspectionRowRequestDTO.ipCrit.push(row);
         //   this.saveInspectionRowRequestDTO.ipCrit = ipCritArr;
        }
        $log.info('this.saveInspectionRowRequestDTO', this.saveInspectionRowRequestDTO);
        //$log.info('this.rowDelta', this.rowDelta); //could be useful

        this.changedRow = null;
        this.isRowUpdated = false;
        //this.isSavedOnce = true;
        return this.ipDetailService.saveInspection(this.saveInspectionRowRequestDTO, hideLoadPanel, sync).then(result => {
            if(result && result.message) {
                this.warningMessage = result.message;
                angular.element('#warningMess').modal('show');
                return false;
            } else {
                this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                if (rowData) {
                    if (angular.isArray(result.ipCrit)) {
                        angular.merge(rowData, result.ipCrit[result.ipCrit.length - 1])
                    }
                    angular.merge(rowData, saveChecks);  //Reset criteria save state.
                    rowData.isSuppressedCriteriaClearing = false;
                }
                
                //Empty IP criteria array only if is saved successfully in database
                this.saveInspectionRowRequestDTO.ipCrit = [];  //DO we need the array?  
                this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                return true;
            }
        });
    }
    processResultsRemarks(rowData) {
        if (this.initialRemarks != this.resultRemarks) {
            rowData.isTextRevised = true;
            rowData.result = this.resultRemarks;
            //set text to all other criteria lines?  Work around for master/detail issue. 
            var critList = this.specificCriteriaDTOList.filter(c => {
                return (c.critCode === rowData.critCode) && (c.critSN === rowData.critSN) && (c.critType === rowData.critType);
            });
            critList.forEach(e => {
                e.result = this.resultRemarks;
            });
        }
    }
    //bk 35528//
    processInsertedCommonCrit(rowData) {
        if (this.critType === "I") {
                rowData.attribute = this.attribute;
                rowData.defectCode = this.defectCode;
	    }               
    } 

    showHeaderClick() {
        $log.info("showHeaderClick");
        //		this.$state.go('app.ipinspection.ipshowheader', {data: this.setQueryParms(super.getUser().getUserData())});
        //this.entryStateParameters.ipsn = this.ipInspection.ipsn;
        if (!this.recordIsViewOnly) {   //Don't save a completed inspection.   
            this.saveInspection().then(result => {
                if (!this.StopNav) {
                    this.navToShowHeader();
                } else {
                    this.StopNav = false;
                }
            })
        } else {
            this.navToShowHeader();
        }
    }
    navToShowHeader() {
        $log.info("navToShowHeader");
        this.$state.go('app.ipinspection.ipshowheader', { data: this.entryStateParameters });
    }
    navToTCDetail() {
        if (!this.recordIsViewOnly) {
            return this.saveInspection().then(() => {
                this.launchTcDetail();
            });
        } else {
            this.launchTcDetail();
        }
    }
    launchTcDetail() {
        let serials = [];
        this.serialList.forEach(row => {
            serials.push(row.serialNum);
        });
        let params = {
            ipStateData: this.entryStateParameters,
            serials: serials
        };
        params = this.setQueryParms(params);
        $log.info('navigateToTCList');
        this.$state.go('app.traceableconfiguration.tclist', { data: params });

    }
    NavBack() {
        $log.info("NavBack. to:" + this.fromState);
        
        this.ipInspection.clearIPdata();  //Clear domain data when navigating back to caller.

        if (!this.fromState || this.fromState === 'app.ipinspection.ipinspectionlist') {
            this.$state.go('app.ipinspection.ipinspectionlist', { data: this.entryStateParameters });
        } else {
            this.$state.go(this.fromState);
        }
    }
    WarnAndNavToList() {  //JPC 4/5/16 ID#31948 If no criteria on file, only naivgate the user back to IP List if there were other inspections.
        $log.info("WarnAndNavToList");
        angular.element('#warnAndGoToList').modal('hide');
        if (!this.entryStateParameters.autoNavigated) {
            setTimeout(() => {  //Cannot hide a modal and navigate in the same javascript event.
                this.NavBack();
            }, 250);
        }
    }
    setQueryParms(qryParms) {
        return angular.merge({}, this.ipInspection, qryParms);
    }
    addMeasurement() {
        //Find current row
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = rows[0];

        //copy the values from the current row.
        $log.info("Insert row.  Previous row is:", insertCopyRow);
        let rowIndex = this.specificCriteriaDTOList.indexOf(insertCopyRow);
        var newRow = angular.merge({}, this.specificCriteriaDTOList[rowIndex]);  //SHALLOW COPY the row.
        this.appendMeasurement(newRow, rowIndex);
        this.saveRow(newRow, this.hideSpinner).then(() => {
            this.recalculateRowOrder();
        })
    }
    appendMeasurement(newRow, rowIndex) {
        //set numResultSN to maximum and set insert flag to make sure server inserts the row in ip_num_result.
        this.specificCriteriaDTOList.forEach(row => {
            if (newRow.numResultSn < row.numResultSn) {
                newRow.numResultSn = row.numResultSn;
            }
        })
        newRow.numResultSn += 1;  //Next unique number. 
        newRow.isNewMeasurement = true;
        newRow.attribute = "";
        newRow.measure = null;
        newRow.measurePassQty = 0;
        newRow.measureFailQty = 0;
        //newRow.serialNumber = ""; 
        //Auto fill serial number if serial count = 1.
        if (this.serialList) {
            if (this.serialList.length === 1 && this.data.ipTypeObj.requireSerialMeasurements === 'T') {
                newRow.serialNumber = this.serialList[0].serialNum;
            }
        }
        this.specificCriteriaDTOList.splice(rowIndex + 1, 0, newRow);  //Insert row into the grid after the selected row.  
        this.recalculateRowOrder();
    }
    deleteMeasurement() {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
        //Find current row
        let dataGrid = $('#gridContainer').dxDataGrid('instance');
        let rows = dataGrid.getSelectedRowsData();
        let selectedRow = rows[0];
        let numRows = this.getMeasurementQtyRows(selectedRow).numRows;
        let measurementRows = 0;
        this.specificCriteriaDTOList.forEach(c => {
            if ((c.critCode === selectedRow.critCode) && (c.critSN === selectedRow.critSN) && (c.critType === selectedRow.critType)) {
                measurementRows++;
            }
        });
        //Allow delete if the number of rows for the criteria is above the minimum requirement. 
        if (measurementRows > numRows) {
            let deleteRequest = {
                deleteCriteria: false,   //Delete row not the entire criteria. 
                businessUnit: this.data.businessUnit,
                ipsn: this.data.ipsn,
                numResultSn: selectedRow.numResultSn,
                critCode: selectedRow.critCode,
                critRev: selectedRow.critRev,
                critSn: selectedRow.critSN,
                critType: selectedRow.critType
            };
            this.ipDetailService.deleteInspectionRow(deleteRequest);

            let rowIndex = dataGrid.getRowIndexByKey(selectedRow);
            dataGrid.deleteRow(rowIndex);
            dataGrid.saveEditData().then(() => {

            let indexes = [];
            indexes.push(rowIndex - 1);
            this.recalculateRowOrder();
            dataGrid.refresh();
            dataGrid.selectRowsByIndexes(indexes);

            });
        } else {
            this.warningMessage = "The row cannot be deleted.";
            angular.element('#warningMess').modal('show');
        }
    }
    setupInsertCriteriaClick() {
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        this.changedRow = rows[0];
        this.insertCriteria.editDescription = "";
        this.insertCriteria.newInstructions = "";
        this.insertCriteria.insertDescription = "";

        if (this.changedRow.critType === "X") {
            this.insertCriteria.editDescription = this.changedRow.critDesc;
            this.insertCriteria.newInstructions = this.instructions;
        }
        //Show modal?
    }
    selectCritCode() {
        $log.info("selectCritCode::insertCriteria.selectedCommonCriteria", angular.fromJson(this.insertCriteria.selectedCommonCriteria));
        let tempCode = angular.fromJson(this.insertCriteria.selectedCommonCriteria);
        this.selectedCritCodeDesc = tempCode.critDesc;
    }
    insertCriteriaOkClick() {
        $log.info("Insert Criteria Selection: ", this.insertCriteria.insertCriteriaSelection);
        switch (this.insertCriteria.insertCriteriaSelection.toLowerCase()) {
            case "insertblank": this.insertBlankCriteria();
                break;
            case "insertcommon": this.insertCommonCriteria();
                break;
            case "edit": this.editInsertedDescription();
                break;
            case "delete": this.deleteInsertedCriteria();
                break;
            default:
                $log.warn("Unknown insert Criteria selection.");
        }
    }
    insertBlankCriteria() {
        let response = this.getSelectedLastCritRow();
        let newCrit = response.critRow;
        let rowIndex = response.rowIndex;

        newCrit.critType = "X";
        this.setNewCriteria(newCrit);
        this.appendMeasurement(newCrit, rowIndex++);
        this.saveRow(newCrit).then(() => {
            this.sortCriteria();
        });
    }
    insertCommonCriteria() {
        let response = this.getSelectedLastCritRow();
        let newCrit = response.critRow;
        let rowIndex = response.rowIndex + 1;

        //Pull common criteria info from server.
        let selectedCrit = angular.fromJson(this.insertCriteria.selectedCommonCriteria);
        let critReq = {
            businessUnit: selectedCrit.businessUnit,  //Business Unit of the criteria selected, could be MBU.
            critCode: selectedCrit.critCode,
            critRev: selectedCrit.critRev,
            lotQty: this.data.lotQty
        };
        return this.ipDetailService.getSingleCommonCriteriaLookup(critReq).then(data => {
            this.setNewCriteria(newCrit);
            angular.merge(newCrit, data);
            newCrit.critType = "I";
            //this.saveInspectionRowRequestDTO.ipCrit = [];  
            //this.saveInspectionRowRequestDTO.ipCrit.push(newCrit);
            this.saveInspectionRowRequestDTO.ipCrit = newCrit;
            this.saveInspectionRowRequestDTO.serialNumbers = this.serialList;
            this.saveInspectionRowRequestDTO.lotQty = this.data.lotQty;
            this.saveInspectionRowRequestDTO.requireSerialMeasurements = this.data.ipTypeObj.requireSerialMeasurements;
            this.ipDetailService.setInsertCommonCriteria(this.saveInspectionRowRequestDTO).then(data => {
                data.ipCrit.forEach(row => {
                    row.measurePassQty = 0;
                    row.measureFailQty = 0;
                    row.serialAutoPop = this.isCriteriaSerialAutoPop(row);  //JPC 6/2/16 ID#32728 Mark row to grey serial and piece cells.                    
                    this.specificCriteriaDTOList.splice(rowIndex++, 0, row);
                });
                this.sortCriteria();
            });
        });
    }
    editInsertedDescription() {
        this.changedRow.critDesc = this.insertCriteria.editDescription;
        this.changedRow.blankCritDesc = this.insertCriteria.editDescription;
        this.changedRow.instructions = this.insertCriteria.newInstructions;
        this.changedRow.blankInstructions = this.insertCriteria.newInstructions;
        this.instructions = this.insertCriteria.newInstructions;
        this.changedRow.isBlankInstRevised = this.insertCriteria.newInstructions != "";
        this.saveRow(this.changedRow, this.hideSpinner);
        this.insertCriteria.editDescription = "";
        this.insertCriteria.newInstructions = "";
    }
    deleteInsertedCriteria() {
        //Find current row
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let selectedRow = rows[0];
        if (selectedRow.critType === "X" || selectedRow.critType === "I") {
            let deleteRequest = {
                deleteCriteria: true,   //Delete entire criteria. 
                businessUnit: this.data.businessUnit,
                ipsn: this.data.ipsn,
                numResultSn: selectedRow.numResultSn,
                critCode: selectedRow.critCode,
                critRev: selectedRow.critRev,
                critSn: selectedRow.critSN,
                critType: selectedRow.critType
            };

            this.ipDetailService.deleteInspectionRow(deleteRequest);
            let deleteList = [];
            for (let i = 0; i < this.specificCriteriaDTOList.length; i++) {
                if ((this.specificCriteriaDTOList[i].critCode === selectedRow.critCode) && (this.specificCriteriaDTOList[i].critSN === selectedRow.critSN) && (this.specificCriteriaDTOList[i].critType === selectedRow.critType)) {
                    deleteList.push(i);
                }
            };
            for (let i = deleteList.length - 1; i > -1; i--) {
                this.specificCriteriaDTOList.splice(deleteList[i], 1);
            };
            this.sortCriteria();
        } else {
            this.warningMessage = "The row cannot be deleted.  Cannot delete a planned criteria.";
            angular.element('#warningMess').modal('show');
        }
    }
    getSelectedLastCritRow() {
        //Find current row
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let currentRow = rows[0];

        //copy the values from the current row.
        $log.info("Insert row.  Previous row is:", currentRow);
        //Find last row of the criteria. 
        let currCrit = this.specificCriteriaDTOList.filter(c => {
            return (c.critCode === currentRow.critCode) && (c.critSN === currentRow.critSN) && (c.critType === currentRow.critType);
        });
        let lastCritRow = currCrit[currCrit.length - 1];
        let rowIndex = this.specificCriteriaDTOList.indexOf(lastCritRow);
        let critRow = angular.merge({}, this.specificCriteriaDTOList[rowIndex]);  //SHALLOW COPY the row.
        let response = {
            critRow: critRow,
            rowIndex: rowIndex
        };
        return response;
    }
    setNewCriteria(newCrit) {
        //Get temp new CritSn.
        this.specificCriteriaDTOList.forEach(row => {
            if (newCrit.critSN < row.critSN) {
                newCrit.critSN = row.critSN;
            }
        });
        newCrit.critSN++;
        newCrit.loginID = "";
        newCrit.skillLevel = "";
        newCrit.sampleSize = 0;
        newCrit.passQty = 0;
        newCrit.failQty = 0;
        newCrit.measurePassQty = 0;
        newCrit.measureFailQty = 0;
        newCrit.measurementReq = "F";
        newCrit.internalCritType = "N";
        newCrit.resultAttachmentGrp = 0;
        newCrit.instructions = "";
        newCrit.result = "";
        newCrit.attribute = "";
        newCrit.measure = null;
        newCrit.serialNumber = "";
        newCrit.piece = "";  //Blank for preloadQtyType = 1.
        newCrit.operationStatus = "";
        newCrit.defectCode = "";
        newCrit.resultMtsn = 0;
        newCrit.instructionsMTSN = 0;
        newCrit.blankInstructionsMTSN = 0;
        if (newCrit.critType === "X") {
            newCrit.critDesc = this.insertCriteria.insertDescription ? this.insertCriteria.insertDescription : "INFO";
            newCrit.blankCritDesc = newCrit.critDesc;
            newCrit.blankInstructions = this.insertCriteria.newInstructions;
            newCrit.instructions = newCrit.blankInstructions;
            newCrit.isBlankInstRevised = newCrit.blankInstructions != "";
        }
        newCrit.attachmentGrp = 0;
        newCrit.attachmentGrpViewable = 0;
        newCrit.specMin = null;
        newCrit.specMax = null;
        newCrit.toleranceType = "T";
        newCrit.preloadQtyType = "1";  //Inserted are always 1. 
        newCrit.numberRowsPerPiece = 0;
        newCrit.isNewCriteriaRow = true; //First one is a new criteria row. 
        newCrit.isRecordToolsHidden = true;
    }
    getMeasurementQtyRows(criteria) {
        let preLoad = "";
        if (criteria.preloadQtyType) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch (preLoad) {
            case "1":
                numRows = (this.data.isSerialized === 'T') ? sampleSize : 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn("Unknown preloadQtyType value when evaluating deletion of measurement row.");
        }
        if (numRows < 1)
            numRows = 1;
        let response = {
            numRows: numRows,
            rowsPerPiece: rpp   //For looping, to count pieces. 
        }
        return response;
    }
    sortCriteria() {
        this.specificCriteriaDTOList.sort((a, b) => {
            let v1 = a.critGroupOrder - b.critGroupOrder;
            if (v1 === 0) {
                let v2 = a.critCodeOrder - b.critCodeOrder;
                if (v2 === 0) {
                    let v3 = 0;
                    if (a.critCode > b.critCode) {
                        v3 = 1;
                    }
                    if (a.critCode < b.critCode) {
                        v3 = -1;
                    }
                    if (v3 === 0) {
                        let v4 = a.critSN - b.critSN;
                        if (v4 === 0) {
                            const ap = a.piece || "";
                            const bp = b.piece || "";
                            if (ap.toUpperCase() > bp.toUpperCase()) {
                                return 1;
                            }
                            if (ap.toUpperCase() < bp.toUpperCase()) {
                                return -1;
                            }
                            return 0;
                        } else {
                            return v4;
                        }
                    } else {
                        return v3;
                    }
                } else {
                    return v2;
                }
            }
            return v1;
        });

        this.recalculateRowOrder();
    }
    recalculateRowOrder() {
        for (let i = 0; i < this.specificCriteriaDTOList.length; i++) {
            this.specificCriteriaDTOList[i].rowOrder = i + 1;
        }
    }
    isCriteriaSerialAutoPop(row) {  //JPC 6/2/16 ID#32728 Determine if serial was auto populated.
        return (this.isSerialized && this.data.ipTypeObj.requireSerialMeasurements === 'T')
            && (this.serialList.length == 1 || (this.serialList.length > 1 && row.sampleSize == this.data.lotQty));  //JPC 6/2/16 ID#32728 Mark row to grey serial and piece cells.                    
    }

    changeRow(rowData) {
        $log.info('changeRow ', rowData);
        //$log.info(angular.toJson(rowData));
        $('#instructionsMemo').scrollTop(0); //bk 7/6/2016 ID#32731 
        $('#resultsMemo').scrollTop(0); //bk 7/6/2016 ID#32731  
        $("#gridContainer").dxDataGrid('instance').saveEditData().then(() => {
            
        this.currentRowIsReadOnly = false;
        this.suppressCriteria = false;
        this.resultAttachSettings.isViewOnly = this.recordIsViewOnly;  //TODO: Work around until Attachment bar uses ng-disable.        

        if (angular.isObject(rowData)) {
            //Check skill Level. Need to check on every row change because of the Results Remarks textarea.         
            if (!this.recordIsViewOnly) {  //Don't do validations on a closed IP or a locked IP. 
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
                this.checkPriorOperationsComplete(rowData);  //JPC 3/4/16 ID#31947
                if (!this.allowCriteriaValidationFromOperationStatus(rowData.operationStatus)) {
                    this.resultAttachSettings.isViewOnly = true;  //TODO: Work around until Attachment bar uses ng-disable.
                    this.suppressCriteria = true;

                }
            }

            let userOnDifferentCriteria = this.getUserOnDifferentCriteria(rowData);

            // if(userOnDifferentCriteria)){
            //    if(rowData) 
            // }
        //bk 35528// 
            if (rowData.critType === "I" && this.attribute != rowData.attribute) {
                this.attribute = rowData.attribute;
            }
            if (rowData.critType === "I" && this.defectCode != rowData.defectCode) {
                this.defectCode = rowData.defectCode;
            } 
            if (this.changedRow != null && this.isRowUpdated) {
                this.saveRow(this.changedRow, this.hideSpinner);
            }

            this.changedRow = rowData;

            if (userOnDifferentCriteria) {
                this.instructionAttachSettings.attachmentGrp = rowData.attachmentGrp ? rowData.attachmentGrp : 0;
                this.resultAttachSettings.attachmentGrp = rowData.resultAttachmentGrp ? rowData.resultAttachmentGrp : 0;
                var attachmentGrpViewable = rowData.attachmentGrpViewable ? rowData.attachmentGrpViewable : 0;

                if (attachmentGrpViewable > 0) {
                    var attachRequest = {
                        moduleType: "IP",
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
                let instructionParams = {
                    critType: rowData.critType,
                    critSN: rowData.critSN,
                    critCode: rowData.critCode,
                    critRev: rowData.critRev,
                    businessUnit: rowData.originatingBusinessUnit,
                    reqCritApproval: this.data.ipSetup.reqCritApproval,
                    memoRequestDTO: {
                        rStatus: 'A',
                        mtsn: mtsn,
                        moduleType: 'IP'
                    }
                };

                if (instructionParams.memoRequestDTO.mtsn) {
                    this.ipDetailService.getIpInspectionMemo(instructionParams)
                        .then(data => {
                            //$log.info(angular.toJson(data));
                            let htmlMemo;
                            if(!(data.memoHtml == null)){
                                htmlMemo = this.stripMetaTitleTag(data.memoHtml);
                                this.instructions = htmlMemo;
                                
                            }else{
                                this.instructions = "";
                                htmlMemo = "";
                            }

                            $("#instructionsMemo").html(htmlMemo);
                        });
                } else {
                    this.instructions = '';
                    $("#instructionsMemo").html('');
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

        });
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
        if (toleranceType == null) toleranceType = "T";  //JPC 3/11/16 Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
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
                $log.warn("Unknown Tolerance type when evaluating new measurement.");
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

        //JPC 4/12/17 34601 remember the user set the operation status if multi row criteria. 
        let measurementRows = 0;
        let numMeasurementsTaken = 0;
        this.specificCriteriaDTOList.forEach(c => {
            if ((c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)) {
                measurementRows++;
                if ((c.measurementType === 'A' && (e.oldData.attribute || e.newData.attribute)) || 
                    (c.measurementType === 'V' && c.toleranceType !== 'C' && c.toleranceType !== 'A' && (angular.isNumber(e.oldData.measure) || angular.isNumber(e.newData.measure))) ||
                    (c.measurementType === 'V' && c.toleranceType === 'A' && (e.oldData.dataCollection || e.newData.dataCollection)) ||
                    (c.measurementType === 'V' && c.toleranceType === 'C' && ((e.oldData.dateCapture && angular.isDate(e.oldData.dateCapture)) || (e.newData.dateCapture && angular.isDate(e.newData.dateCapture)))) ) {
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
                    let critList = this.specificCriteriaDTOList.filter(c => {
                        return (c.attribute) && (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
                    });
                    if (critList.length == 1) {
                        e.newData.defectCode = "";
                    }
                }
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.newData.measurePassQty = e.oldData.sampleSize;
                    e.key.measurePassQty = e.oldData.sampleSize;
                    if (this.data.ipTypeObj) {
                        if (!e.oldData.operationStatus) {
                            e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass || "";
                        }
                    }
                } else {
                    e.newData.measurePassQty = 1;
                    e.key.measurePassQty = 1;
                }
                e.newData.measureFailQty = 0;
                e.key.measureFailQty = 0;
                if (this.data.ipTypeObj.defPassCritFaiComplete.toUpperCase() == 'T' && (this.data.ipType.toUpperCase() == 'F' || this.data.ipType.toUpperCase() == 'D')){
                    e.newData.faiComplete = 'T';
                }
            }
            if (e.newData.attribute.toUpperCase() === 'FAIL') {
                e.newData.measurePassQty = 0;
                e.key.measurePassQty = 0;
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.newData.measureFailQty = e.oldData.sampleSize;
                    e.key.measureFailQty = e.oldData.sampleSize;
                    if (this.data.ipTypeObj) {
                        if (!e.oldData.operationStatus) {
                            e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnFail || "";
                        }
                    }
                } else {
                    e.newData.measureFailQty = 1;
                    e.key.measureFailQty = 1;
                }
                if (this.data.ipTypeObj.defPassCritFaiComplete.toUpperCase() == 'T' && (this.data.ipType.toUpperCase() == 'F' || this.data.ipType.toUpperCase() == 'D')){
                    e.newData.faiComplete = 'F';
                }
            }
            if (e.newData.attribute === "") {
                e.newData.measurePassQty = 0;
                e.key.measurePassQty = 0;
                e.newData.measureFailQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
            }
            if (!this.isSerialized && e.oldData.preloadQtyType === '1') {
                e.newData.passQty = e.newData.measurePassQty;
                e.newData.failQty = e.newData.measureFailQty;
            }
        }
        let newMeasure = false;
        if (angular.isDefined(e.newData.measure)) {
            newMeasure = true;
            if (e.newData.measure == null || e.newData.measure === "" || isNaN(e.newData.measure)) {
                e.newData.measurePassQty = 0;
                e.key.measurePassQty = 0;
                e.newData.measureFailQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
                if (isNaN(e.newData.measure)) {  //Clear the NaN from the measurement.
                    e.newData.measure = "";
                }
            } else {
                let measurementPass = this.isMeasurementPass(e.newData.measure, e.oldData.specMin, e.oldData.specMax, e.oldData.toleranceType);
                //Clear defect code if going from FAIL to PASS and there is only one row with a measurement
                if (!this.isMeasurementPass(e.oldData.measure, e.oldData.specMin, e.oldData.specMax, e.oldData.toleranceType)) {
                    let critList = this.specificCriteriaDTOList.filter(c => {
                        return (c.critCode === e.oldData.critCode) && (c.critSN === e.oldData.critSN) && (c.critType === e.oldData.critType)
                            && (c.measureFailQty > 0);
                    });
                    if (critList.length == 1) {
                        e.newData.defectCode = "";
                    }
                }
                if (!this.isSerialized && e.key.preloadQtyType === '1') {  //JPC 4/13/16 ID#32326Nonserialized variable/attribute preloadQtyType 1 criteria special case. 
                    if (measurementPass) {
                        e.newData.measurePassQty = e.oldData.sampleSize;
                        e.key.measurePassQty = e.oldData.sampleSize;
                        e.newData.measureFailQty = 0;
                        e.key.measureFailQty = 0;
                        if (this.data.ipTypeObj) {
                            if (!e.oldData.operationStatus) {
                                e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass || "";
                            }
                        }
                    } else {  //failed. 
                        e.newData.measurePassQty = 0;
                        e.key.measurePassQty = 0;
                        e.newData.measureFailQty = e.oldData.measureFailQty == 0 ? e.oldData.sampleSize : e.oldData.measureFailQty;
                        e.key.measureFailQty = e.newData.measureFailQty;
                        if (this.data.ipTypeObj) {
                            if (!e.key.operationStatus) {
                                e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnFail || "";
                            }
                        }
                    }
                } else {
                    e.newData.measurePassQty = measurementPass ? 1 : 0;
                    e.newData.measureFailQty = measurementPass ? 0 : 1;
                    e.key.measurePassQty = e.newData.measurePassQty;
                    e.key.measureFailQty = e.newData.measureFailQty;
                }
            }
            
            if (!this.isSerialized && e.key.preloadQtyType === '1') {
                e.newData.passQty = e.newData.measurePassQty;
                e.newData.failQty = e.newData.measureFailQty;
            }
            if (this.data.ipTypeObj.defPassCritFaiComplete.toUpperCase() == 'T' && (this.data.ipType.toUpperCase() == 'F' || this.data.ipType.toUpperCase() == 'D')){
                if (e.newData.measurePassQty > 0 && e.newData.measureFailQty == 0 && e.newData.measurePassQty >= e.oldData.sampleSize) {
                    e.newData.faiComplete = 'T';
                } else {
                    e.newData.faiComplete = 'F';
                }
            }
        }
        let newText = false;
        if (angular.isDefined(e.newData.dataCollection)) {
            newText = true;
            if (!e.newData.dataCollection) {
                e.newData.measurePassQty = 0;
                e.newData.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
            } else {
                let haveMatch = true;
                if (e.oldData.validateAlphanumVal === 'T' && e.newData.dataCollection != e.oldData.alphaNumericTarget)  {
                    haveMatch = false;
                }
                if (haveMatch) {
                    if (!this.isSerialized && e.key.preloadQtyType === '1') {
                        e.newData.measurePassQty = e.oldData.sampleSize;
                        e.key.measurePassQty = e.oldData.sampleSize;
                        e.newData.passQty = e.oldData.sampleSize;
                    } else {
                        e.newData.measurePassQty = 1;
                        e.key.measurePassQty = 1;
                        e.newData.passQty = e.oldData.sampleSize;
                    }
                    e.newData.measureFailQty = 0;
                    e.key.measureFailQty = 0;
                    e.newData.failQty = 0;
                    if (this.data.ipTypeObj && this.data.ipTypeObj.dfltCritStatusOnPass) {
                        //e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass;
                        if (!e.key.operationStatus && !e.newData.operationStatus) {
                            e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass || "";
                        }
                    }
                } else {
                    if (!this.isSerialized && e.key.preloadQtyType === '1') {
                        e.newData.measureFailQty = e.oldData.sampleSize;
                        e.key.measureFailQty = e.oldData.sampleSize;
                        e.newData.failQty = e.oldData.sampleSize;
                    } else {
                        e.newData.measureFailQty = 1;
                        e.key.measureFailQty = 1;
                        e.newData.failQty = e.oldData.sampleSize;
                    }
                    // e.newData.measureFailQty = e.oldData.sampleSize;
                    // e.newData.failQty = e.oldData.sampleSize;
                    e.newData.measurePassQty = 0;
                    e.key.measurePassQty = 0;
                    e.newData.passQty = 0
                    if (this.data.ipTypeObj && this.data.ipTypeObj.dfltCritStatusOnFail) {
                        //e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnFail;
                        if (!e.key.operationStatus && !e.newData.operationStatus) {
                            e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnFail || "";
                        }
                    }
                }
            }
        }
        let newDate = false;
        if (angular.isDefined(e.newData.dateCapture)) {
            newDate = true;
            if (!e.newData.dateCapture) {
                e.newData.measurePassQty = 0;
                e.newData.measureFailQty = 0;
                e.key.measurePassQty = 0;
                e.key.measureFailQty = 0;
                this.resetOperationStatusAndDefectCode(e);
            } else {
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    e.newData.measurePassQty = e.oldData.sampleSize;
					e.key.measurePassQty = e.oldData.sampleSize;
                    e.newData.passQty = e.oldData.sampleSize;
                } else {
                    e.newData.measurePassQty = 1;
					e.key.measurePassQty = 1;
                }
                e.newData.failQty = 0;
                e.newData.measureFailQty = 0;
                e.key.measureFailQty = 0;
                if (this.data.ipTypeObj && this.data.ipTypeObj.dfltCritStatusOnPass) {
                    //e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass;
                    if (!e.key.operationStatus && !e.newData.operationStatus) {
                        e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass || "";
                    }
                }
                
            }
        }
        //JPC 4/13/16 ID#32326 If pass or fail updated and non-serilzed preloadqtytype 1 then set qtys directly. 
        if (!this.isSerialized && e.key.preloadQtyType === '1') {
            if (angular.isDefined(e.newData.measurePassQty)) {
                // e.key.measurePassQty = e.newData.measurePassQty;
                // e.key.passQty = e.newData.measurePassQty;
                e.newData.passQty = e.newData.measurePassQty;
            }
            if (angular.isDefined(e.newData.measureFailQty)) {
                // e.key.measureFailQty = e.newData.measureFailQty;
                // e.key.failQty = e.newData.measureFailQty;
                e.newData.failQty = e.newData.measureFailQty;
            }
        }
        //JS Bug?  this doesn't work when one is undefined, which is all cases: if((e.newData.measure) || (e.newData.attribute)){
        if ((newAttribute || newMeasure) && (this.isSerialized || e.key.preloadQtyType != '1')) {
            //For attribute and variable criteria with multiple measurement rows. (Preload <> 1)
            //Sum pass and fail qtys for the criteria variable measurements. 
            //Get all rows for this criteria. 
            let critList = this.specificCriteriaDTOList.filter(c => {
                return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
            });
            //Make sure this list is sorted by piece. (else use lodash.KeyBy to get groups of pieces?)              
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
                    //Get all measurements for this piece
                    let pieceCritList = critList.filter(c => {
                        return c.piece === row.piece;
                    });
                    //are all the measurements recorded for this piece?
                    const allMeasurementsTaken = pieceCritList.every(r => {
                        if (row.measurementType === 'V' && row.toleranceType !== 'A' && row.toleranceType !== 'C') {
                            if (r.numResultSn === e.key.numResultSn) {
                                return angular.isNumber(e.newData.measure);  //the row that was just updated.                                 
                            } else {
                                return angular.isNumber(r.measure);
                            }
                        } else if (row.measurementType === 'V' && row.toleranceType === 'A') {
                            if (r.numResultSn === e.key.numResultSn) {
                                return (e.newData.dataCollection ? true : false);  //the row that was just updated.                                 
                            } else {
                                return (r.dataCollection ? true : false);
                            }
                        } else if (row.measurementType === 'V' && row.toleranceType === 'C') {
                            if (r.numResultSn === e.key.numResultSn) {
                                return (e.newData.dateCapture ? true : false);  //the row that was just updated.                                 
                            } else {
                                return (r.dateCapture ? true : false);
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
                        // if (!this.isSerialized && (row.measurementType === 'A' && row.preloadQtyType === '1')) {
                        //     qty = row.sampleSize;
                        // }
                        let failedPiece = pieceCritList.some(r => r.measureFailQty > 0);
                        if (failedPiece) {  //If just one measurement failed, then the part is bad.
                            fail += qty;  //increment fail qty. 
                            if (this.data.ipTypeObj) {
                                if (!e.key.operationStatus && !e.newData.operationStatus) {
                                    e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnFail || "";
                                }
                                if (e.key.operationStatus && !e.newData.operationStatus) {
                                    e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnFail || "";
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
            //Update all criteria's rows with these values.
            critList.forEach(row => {
                row.passQty = e.key.passQty;
                row.failQty = e.key.failQty;
            });
            //if all measurement taken and status (operationCode) is not set then set all these criteria rows to the this.data.ipTypeObj.dfltCritStatusOnPass value.
            let allMeasurementsTaken = critList.every(r => {
                if (r.measurementType === 'V' && r.toleranceType !== 'A' && r.toleranceType !== 'C') {
                    if (r.numResultSn === e.key.numResultSn) {
                        return angular.isNumber(e.newData.measure);  //the row that was just updated.                                 
                    } else {
                        return angular.isNumber(r.measure);
                    }
                } else if (r.measurementType === 'V' && r.toleranceType === 'A') {
                    if (r.numResultSn === e.key.numResultSn) {
                        return (e.newData.dataCollection ? true : false);  //the row that was just updated.                                 
                    } else {
                        return (r.dataCollection ? true : false);
                    }
                } else if (r.measurementType === 'V' && r.toleranceType === 'C') {
                    if (r.numResultSn === e.key.numResultSn) {
                        return (e.newData.dateCapture ? true : false);  //the row that was just updated.                                 
                    } else {
                        return (r.dateCapture ? true : false);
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
                    e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass || "";
                }
            if (e.key.operationStatus && !e.newData.operationStatus) {
                    e.newData.operationStatus = this.data.ipTypeObj.dfltCritStatusOnPass || "";
                }
            }
        }
        //IF Operation status or Defect Code was changed, then update all of this criteria's rows. 
        if (angular.isDefined(e.newData.operationStatus) || angular.isDefined(e.newData.defectCode)) {
            let critList = this.specificCriteriaDTOList.filter(c => {
                return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
            });
            if (angular.isDefined(e.newData.operationStatus)) {
                let suppressCriteria = this.ipDetailService.IsSuppressCriteriaMeasureIp(e.newData.operationStatus, this.opStatusList);
                if (!suppressCriteria) {
                    if (!e.oldData.operationStatus && (e.newData.operationStatus.length > 0) && !this.ipDetailService.validateNumberOfToolsForCriteria(e.key, this.ipToolUsageData, this.data.ipSetup)) {
                        this.StopNav = true;
                        this.isRowUpdated = true;
                        switch (this.data.ipSetup.toolNumbersEntered.toUpperCase()) {
                            case "P":
                                //e.newData.operationStatus = "";   //#35172- No need to clear operation status
                                this.warningMessage = this.warningMessage.concat("This criteria does not have the required minimum number of tools recorded (".concat(e.key.minimumNumberToolsRequired).concat(").  Please record tools before continuing.  \n"));
                                showMessageDialog = true;
                                keepUserOnRow = true;
                                allowUserToContinue = false;
                                break;
                            case "M":
                                this.warningMessage = this.warningMessage.concat("Warning: This criteria does not have the required minimum number of tools recorded (".concat(e.key.minimumNumberToolsRequired).concat(").  Press OK to continue.  \n"));
                                showMessageDialog = true;
                                allowUserToContinue = true;
                                break;
                            default:
                                $log.warn("invalid ipSetup.toolNumbersEntered value, displaing number of tools validation on RowUpdating() for new operationStatus.");
                        }
                    }
                }
                let suppressCriteriaValidation = !this.allowCriteriaValidationFromOperationStatus(e.newData.operationStatus); //JPC 5/2/16 32409
                let oldStatusDidSuppress = angular.isDefined(e.oldData.operationStatus) && !this.allowCriteriaValidationFromOperationStatus(e.oldData.operationStatus);  //JPC 5/2/16 ID#32575
                let qty = 1;
                let totalPassQty = 1;
                if (!this.isSerialized && e.key.preloadQtyType === '1') {
                    qty = e.key.sampleSize;
                    totalPassQty = qty;
                } else {
                    //JPC 4/12/17 34601 //jmw "The pass qty should equal the value of each row for a crit code. 3 rows, 3 serial numbers, = a pass qty of 3. Cannot guarantee that the sample size is correct but the qty should account for the rows for a bad setup where sample qty = 5 but only a 3 piece serialized, we can only pass  what we have which is 3. fix criteria or add 2 more pieces to work order"
                    totalPassQty = critList.length;                    
                }

                //Clear newly added values 
                if (suppressCriteriaValidation) {
                    if (e.newData.measure) {
                        e.newData.measure = "";
                    }
                    if (e.newData.attribute) {
                        e.newData.attribute = "";
                    }
                    if (e.newData.dateCapture) {
                        e.newData.dateCapture = null;
                    }
                    if (e.newData.dataCollection) {
                        e.newData.dataCollection = "";
                    }
                }

                critList.forEach(row => {
                    row.operationStatus = e.newData.operationStatus;

                    if (suppressCriteriaValidation) { //JPC 5/2/16 32409 Clear row data for this kind of operation status. 
                        //JPC 4/12/17 34601 Do not clear serials or piece.  This breaks 32414
//                        row.serialNumber = "";
//                        row.piece = "";
                        row.attribute = "";
                        row.measure = "";
                        row.defectCode = "";
                        // PKK 10/1/2019 removed result for 37906, they are using for explanation of why N/A
                        // row.result = "";
                        row.failQty = 0;
                        row.passQty = totalPassQty;
                        row.dateCapture = null;
                        row.dataCollection = "";
                        row.measureFailQty = 0;
                        row.measurePassQty = qty;
                        // PKK 10/10/2019 removed for 37906, they are using for explanation of why N/A
                        //this.resultRemarks = "";
                        //this.resultsRemarksChanged();
                        row.isSuppressedCriteriaClearing = true;  //Tell the server to loop through each measurement line for this criteria and update the values. 
                    } else {
                        if (oldStatusDidSuppress) {  //JPC 5/2/16 ID#32575 only reset the values if previous operation suppressed.
                            //JPC 4/12/17 34601 we are not clearing serials, no need to re-set them. 
//                            if (this.serialList && this.serialList.length === 1) {
//                                if (this.data.ipTypeObj.requireSerialMeasurements === 'T') {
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
        //After Edit validations:
        if (this.allowCriteriaValidationFromOperationStatus(e.newData.operationStatus)) {  //JPC 5/2/16 32409
            //Validate user has entered in a Defect Code.
            let currentDefectCode = e.newData.defectCode ? e.newData.defectCode : e.oldData.defectCode ? e.oldData.defectCode : "";
            let failCnt = angular.isDefined(e.newData.measureFailQty) ? e.newData.measureFailQty : 0;
            if (failCnt > 0 && currentDefectCode.length == 0) {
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
                    $("#gridContainer").dxDataGrid('instance').selectRows(e.key, false);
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
        let critList = this.specificCriteriaDTOList.filter(c => {
            return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType)
                && ( (c.measurementType === 'A' && c.attribute) || (c.measurementType === 'V' && angular.isNumber(c.measure) && c.toleranceType !== 'C' && c.toleranceType !== 'A') ||
                     (c.measurementType === 'V' && c.toleranceType === 'A' && c.dataCollection) || (c.measurementType === 'V' && c.toleranceType === 'C' && c.dateCapture) );
        });
        if ((!this.isSerialized && e.key.preloadQtyType === '1') || (critList.length == 1)) {
            e.newData.operationStatus = "";
            e.newData.defectCode = "";
        }
    }
    validateDefectCodeEntry() {
        let dataGrid = $('#gridContainer').dxDataGrid('instance');
        let rows = dataGrid.getSelectedRowsData();
        let selectedRow = rows[0];
        var currentDefectCode = selectedRow.defectCode ? selectedRow.defectCode : "";

        $log.info("Validating defect code for Row data", selectedRow);
        return ((selectedRow.measureFailQty > 0 && currentDefectCode.length > 0) || (selectedRow.measureFailQty == 0));
    }
    setCriteriaFilterByIncomplete(doFilter) {
        $log.info("setCriteriaFilterByIncomplete ", doFilter);
        if (doFilter === true) {
            this.validateCriteria(); //mwi 6/6/2016 #31965   
            $("#gridContainer").dxDataGrid('instance').filter(["failed", "=", true]);
            setTimeout(() => {
                $("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([0]);
            }, 0);
        } else {
            $("#gridContainer").dxDataGrid('instance').clearFilter();
        }
        //  $("#gridContainer").dxDataGrid('instance').filter(["critType","<>","H"]);

    }
    //mwi 6/6/2016 - broke out from setCriteriaFilterByIncomplete so the code could be called from multiple places
    validateCriteria() {
        $log.info("validateCriteria")
        this.specificCriteriaDTOList.forEach(row => {
            row.failed = false;
            if (this.allowCriteriaValidationFromOperationStatus(row.operationStatus)) {  //JPC 5/2/16 ID#32409
                if (this.isSerialized && this.data.ipTypeObj.requireSerialMeasurements === 'T' && this.validateSerialNumberExists(row)) {
                    row.failed = true;
                } else {
                    if ((this.validateMeasureRecorded(row) || this.validateOperationStatus(row))) {
                        row.failed = true;
                    } else {
                        if (this.validatePassFail(row)) {  //JPC 4/13/16 ID#32326
                            row.failed = true;
                        } else {
                            if (this.validatePassFailForLotQty(row)) {  //JPC 4/15/16 ID#32326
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
                                                if ((!this.ipDetailService.IsSuppressCriteriaMeasureIp(row.operationStatus, this.opStatusList)) ? !this.ipDetailService.validateNumberOfToolsForCriteria(row, this.ipToolUsageData, this.data.ipSetup) : false) {
                                                    row.failed = true;
                                                } else {
                                                    if ((this.data.ipTypeObj.reqResultText != "N") && !row.result) {
                                                        row.failed = true;
                                                    } else {
                                                        if ((this.data.ipTypeObj.reqResultText != "N") && angular.isString(row.result) && (row.result.length < 1)) {
                                                            row.failed = true;
                                                        }
                                                    }
                                                }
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
    calculateInspectionPassAndNcrQtysFromCriteria() {  //JPC 4/8/16 ID#32175 
        //Update inspection qtys.  Organize criteria by serial number
        let critList = [];
        let qtyAcc = 0;
        let qtyMrb = 0;
        $log.info("Count pass/fail");
        if (this.isSerialized) {
            $log.info(this.serialList);
            this.serialList.forEach(serial => {
                critList = this.specificCriteriaDTOList.filter(c => {
                    return (c.serialNumber === serial.serialNum)
                });
                if (critList.length > 0) {
                    //mwi 6/7/2016 #31965 - added check for childNcsn and mrpStatus.  If we have already completed an NC with an
                    //Accepted status, we don't want to set the NCR qty back unless there are additional fails without an Accepted NC
                    const oneFailed = critList.some(r => r.measureFailQty > 0 && !(r.childNcsn > 0 && serial.mrpStatus == "A"));
                    if (oneFailed) {
                        qtyMrb += 1;
                        serial.mrpStatus = "N";
                    } else {
                        //mwi 6/7/2016 #31965 - added check for mrpStatus.  If we have already accepted the serial, keep it accepted (don't set it back to Open)
                        const allPassed = critList.every(r => r.measurePassQty > 0 || serial.mrpStatus == "A");
                        if (allPassed) {
                            qtyAcc += 1;
                            serial.mrpStatus = "A";
                        }
                        else {  //mob 10/4/2016 #33271: If not allPassed then we have to reset the mprStatus to Open 
                            serial.mrpStatus = "O";
                        }
                    }
                }
            });
        } else { //JPC 4/13/16 ID#32326 Non serialized qtys are all pass or entered by user on NC generation.
            //NON serialized
            //mwi 4/18/2016 #32322 when we complete a non-serialized inspection, our qtys are getting overwritten with
            //zero since we call this calculation on save.  We need to set the quantities for non-serialized inspections
            //to what we have already set in the completion.
            //mob 8/16/2018 #36091: Since we are calling this function on saveInspection regardless of completing or not,
            // we have to assign qtyAcc and qtyMrb without checking the flag. As per design, even switching the tab triggers
            // the saveInspection.
            //if (this.saveInspectionRowRequestDTO.isCompleting) {
            qtyAcc = this.saveInspectionRowRequestDTO.qtyAccepted;
            qtyMrb = this.saveInspectionRowRequestDTO.qtyMrb;
            //}
            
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
        this.ipInspection.addIpData(this.data);
    }
    getIpStandardRemarkMemo(selectedRowData) {
        $log.info('IpInspectionDetailController::getIpStandardRemarkMemo()', angular.toJson(selectedRowData));

        this.ipDetailService.getIpStandardRemarkMemo(selectedRowData)
            .then(data => {
                this.standardRemarkModalValue = (data.text || '');
            });

        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardRemarkModalValue() {
        //this.standardRemark = (this.standardRemark ? this.standardRemark : '') + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
        this.resultRemarks = (this.resultRemarks || '') + '\n' + (this.standardRemarkModalValue || '');
        if (this.isRowUpdated === false) {
            this.isRowUpdated = (this.initialRemarks != this.resultRemarks)
        };

        if (this.standardRemarkAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardRemarkAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardRemarkAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardRemarkAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.resultAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.resultAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.resultAttachSettings.attachmentGrp;

            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.saveResultAttachments(result.data);
                    this.resultAttachSettings.attachmentGrp = result.data;
                });
        }
    }

    clearStandardRemarkModalValue() {
        //  this.standardRemarkModalValue=null; //bk 6/10/16 ID#32272
    }
    setupFirstRowHighlightClick() {
        $("#standardRemarkGridContainer").dxDataGrid('instance').selectRowsByIndexes(0); //bk 6/10/16 ID#32272
    }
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
    renderStandardRemarkGrid() {

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.standardRemarkData'
            },
            columns: this.ipDetailService.getIpStandardRemarkColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
            onContentReady: (e) => {
                e.component.selectRowsByIndexes(0);
            },
            paging: { pageSize: 3 },
            wordWrapEnabled: true,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ipinspectionstandardremarks');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ipinspectionstandardremarks', e);
                }
            },
            onSelectionChanged: (e) => {
                if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                    this.getIpStandardRemarkMemo(e.selectedRowsData[0]);
                }
            }
        };
        return gridConfig;
    }

    getIpInspectionDetailsColumns(isSerialized) {     
 	return [
            {
                allowEditing: false,
                caption: 'Criteria Code',
                cssClass: 'readonly',
                dataField: 'critCode',                
                width: '70px',
		        visibleIndex: 0
            }, {
                allowEditing: false,
                caption: 'Description',
                cssClass: 'readonly',
                dataField: 'critDesc',
                width: '141px',
		        visibleIndex: 1
            }, {
                caption: 'Serial Number',
                dataField: 'serialNumber',
                //ookup: lookups.serialNumber,
                width: '143px',
                visible: isSerialized,
		        visibleIndex: 2,
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        //container.css('background-color', '#D3D3D3');
                        container.addClass('readonly'); 
                    }                       
                    container[0].innerText = options.data.serialNumber;
                }                
            }, {
                caption: 'Piece',
                dataField: 'piece',
                width: '57px',
		        visibleIndex: 3,
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = options.data.piece;
                }                
            }, {
                caption: 'Variable Actual',
                dataField: 'measure',
                dataType: 'number',
                width: '57px',
		        visibleIndex: 4,
                cellTemplate: (container, options) => {
                    if (options.data.measurementType === 'V' && options.data.toleranceType !== 'C' && options.data.toleranceType !== 'A') {
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = this.ipDetailService.handleMinimumDecimalPrecision(options.data.measure, options.data.minimumDecimalPrecision);
                }
            }, {
                caption: 'Pass/Fail',
                dataField: 'attribute',
                //lookup: lookups.passfail,
                width: '63px',
		        visibleIndex: 5,
                cellTemplate: function (container, options) {
                    if (options.data.measurementType === 'A') {
                        //container.css('background-color', '#3693F8');
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                        //container.css('background-color', '#D3D3D3');                        
                    }
                    container[0].innerText = options.data.attribute;
                } 
            }, {
                allowEditing: false,
                caption: 'Target',
                cssClass: 'readonly',
                dataField: 'target',
                dataType: 'number',                
                width: '51px',
		        visibleIndex: 6,
                cellTemplate: (container, options) => {
                    container[0].innerText = this.ipDetailService.handleMinimumDecimalPrecision(options.data.target, options.data.minimumDecimalPrecision);
                }
            }, {
                allowEditing: true,
                caption: 'Data Collection',
                dataField: 'dataCollection',
                dataType: 'text',
                width: '100px',
                visibleIndex: 7,
                cellTemplate: function (container, options) {
                    if (options.data.measurementType === 'V' && options.data.toleranceType === 'A') {
                        //container.css('background-color', '#3693F8');
                        if (options.data.measureFailQty > 0) {
                            container.css('background-color', 'red');
                        } else {
                            container.addClass('ge-blue-background');  //Gets overridden every even row.
                        }
                    } else {
                        container.addClass('readonly'); 
                        //container.css('background-color', '#D3D3D3');                        
                    }
                    container[0].innerText = options.data.dataCollection;
                } 
            }, {
                allowEditing: true,
                caption: 'Date Capture',
                dataField: 'dateCapture',
                format: 'MM/dd/yyyy',
                dataType: 'date',
                width: '57px',
		        visibleIndex: 7,
                cellTemplate: (container, options) => {
                    if (options.data.measurementType === 'V' && options.data.toleranceType === 'C') {
                        //container.css('background-color', '#3693F8');
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                        //container.css('background-color', '#D3D3D3');                        
                    }
                    container[0].innerText = this.dateToFrmtDate(options.data.dateCapture);
                } 
            }, {
                allowEditing: false,
                caption: 'Sample Qty',
                cssClass: 'readonly',
                dataField: 'sampleSize',
                width: '57px',
		        visibleIndex: 7
            }, {
                caption: 'Pass Qty',
                dataField: 'measurePassQty',
                width: '57px',
		        visibleIndex: 8,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measurePassQty;
                    if (options.data.measurePassQty > 0) {
                        container.css('background-color', '#01FF33');
                    }
                    if (options.data.internalCritType.toUpperCase() == 'U'){
                        container.css('background-color', '#FFFF66');
                    }
                }
            }, {
                caption: 'Fail Qty',
                dataField: 'measureFailQty',
                width: '57px',
		        visibleIndex: 9,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.css('background-color', 'red');
                    }
                    if (options.data.internalCritType.toUpperCase() == 'U'){
                        container.css('background-color', '#FFFF66');
                    }
                }
            }, {
                caption: 'Status',
                dataField: 'operationStatus',
                //lookup: lookups.statusCodes,
                width: '66px',
		        visibleIndex: 10,
                cellTemplate: (container, options) => {  //Hide for non complete row  #32371
                    let o = options.data;
                    //JPC 4/12/17 34601 Only allow display of operation status for a set of conditions with sing/multi row and measurements suppression. 
                    let measurementRows = 0;
                    this.specificCriteriaDTOList.forEach(c => {
                        if ((c.critCode === o.critCode) && (c.critSN === o.critSN) && (c.critType === o.critType)) {
                            measurementRows++;
                        }
                    });
                    let isMultiRow = measurementRows > 1;
                    let measurementSuppressed = !this.allowCriteriaValidationFromOperationStatus(o.operationStatus);
                    let measurementTaken = this.isMeasurementTaken(o);
                    let canDisplayCriteriaStatus = 
                            (!isMultiRow || //Single row always display operationstatus (criteria status) 
                            (isMultiRow &&  //ON a criteria code with multiple rows (multi serial number and/or multiple measurements per piece required...
                                (measurementSuppressed             //Display on multi row if criteria suppressed no matter if measurements are taken.
                                || measurementTaken                //else if a measurement is taken then display operation status on this row.
                                || o.userSelectedOperationStatusOnMultiRow)));  //else if the user has entered the first status with no measurements, show that unique row. 
                    if (canDisplayCriteriaStatus) {
                        container[0].innerText = options.data.operationStatus;
                    }
                }
            }, {
                caption: 'Defect Code',
                dataField: 'defectCode',
                //lookup: lookups.defectCode,
                width: '66px',
		        visibleIndex: 11,
                cellTemplate: (container, options) => {  //Hide for non complete row  #32371
                    let o = options.data;
                    if (!this.allowCriteriaValidationFromOperationStatus(options.data.operationStatus) || (this.isMeasurementTaken(o) && o.measureFailQty > 0) ) {
                        container[0].innerText = options.data.defectCode;
                    }
                }
            }, {
                caption: 'FAI Complete',
                dataField: 'faiComplete',
                width: '65px',
                //visible: this.data.ipType.toUpperCase() == 'F' || this.data.ipType.toUpperCase() == 'D',
                visibleIndex: 12,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.faiComplete == 'T' || data.faiComplete == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (newData, value, rowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    newData.faiComplete = newValue;
                }
            }, {
                allowEditing: false,
                caption: 'Row Order',
                cssClass: 'readonly',
                dataField: 'rowOrder',
                width: '57px',
		        visibleIndex: 13
            }, {
                allowEditing: false,
                caption: 'Failed Row',
                cssClass: 'readonly',                
                dataField: 'failed',                
                visible: false
            }
            // {
            //     allowEditing: false,
            //     caption: 'Crit Type',
            //     cssClass: 'readonly',                
            //     dataField: 'critType',                
            //     allowFiltering: true,
            //     selectedFilterOperation: '<>',
            //     filterValue: "H"
            // }
        ];
    }

    getGridConfiguration() {
        // The grid's state' is stored when the stateStoring function customSave fires.
        // The getGridLayout function retrieves the most recent saved state (for this user).
        this.getGridLayout();
        var grid = this;

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.specificCriteriaDTOList',
                'editing.allowUpdating': 'vm.gridCanEdit'
            },
            columns: this.getIpInspectionDetailsColumns(grid.isSerialized),
            // customizeColumns is used with this grid because it uses both lookup columns
            // and column reordering/resizing.
            customizeColumns: function (columns) {
                $.each(columns, function (index, col) {
                    if (col.dataField === 'defectCode') {
                        col.lookup = {
                            dataSource: grid.defectCode,
                            valueExpr: 'defectCode',
                            displayExpr: 'defectCode'
                        }
                    }
                    if (col.dataField === 'serialNumber') {
                        $log.info('grid.serialDisplayList' + grid.serialDisplayList);
                        col.lookup = {
                            dataSource: grid.serialDisplayList,
                            valueExpr: 'serialNum',
                            displayExpr: 'serialNum'
                        }
                    }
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
                            dataSource: grid.opStatusList,
                            valueExpr: 'statusCode',
                            displayExpr: 'statusCode'
                        }
                    }
                    // Find the column in the list of columns (state) returned from 
                    // the most recent saved state (for this user).   
                    if (grid.gridLayout && grid.gridLayout.columns) {
                        let matchingCol = grid.gridLayout.columns.find(item => item.dataField == col.dataField);
                        if (matchingCol) {
                            //Override the visibleIndex and width to the user's settings
                            col.visibleIndex = matchingCol.visibleIndex;
                            col.width = matchingCol.width || col.width;
                            col.sortIndex = matchingCol.sortIndex || col.sortIndex;
                            col.sortOrder = matchingCol.sortOrder || col.sortOrder;
                        }
                    }
                });
            },
            allowColumnResizing: true,
            allowColumnReordering: true,
            columnAutoWidth: false,
            editing: { mode: 'batch' },
            // pager: { visible: true },
            // paging: { pageSize: 5 },
            paging: {pageSize: 0},   //bk 6/2/2016 ID#32570 
            width: 1200, 
            height: 'auto',
            //height: 150,   
            rowAlternationEnabled: true,
            onContentReady: (e) => {
                e.component.element().find(".dx-datagrid-header-panel").hide();
                
                //e.component.pageSize(5);
                var pageIndex = e.component.pageIndex() + 1;
                var pageSize = e.component.pageSize();
                var selectedRowKeys = e.component.getSelectedRowKeys();
                if (selectedRowKeys == undefined || selectedRowKeys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }
            },
            onCellClick: (e) => {
                    $log.info('onCellClick ', e);
                    this.selectedRows = e.key;
            },
            onEditingStart: (e) => {
                $log.info('onEditingStart ', e);
                this.tempActiveCell = e.column.dataField;
                
                if ((e.column.dataField === 'faiComplete') && (!this.selectedRows || this.selectedRows != e.data)) {
                    e.cancel = true;
                    return;
                }

                e.cancel = false;
                e.component.selectRows(e.key, false);
                let osCode = this.opStatusList.find( item => { return item.statusCode === e.key.operationStatus; });
                let osCodeIpComplete = false;
                if (osCode) {
                    osCodeIpComplete = (osCode.ipComplete === 'T') || false;
                }
                if (osCodeIpComplete && this.ipInspection.isIpClosed() && this.data.ipPwadmin.allowEditClsInspCrit.toUpperCase() == "F") {
                    e.cancel = true;
                    this.currentRowIsReadOnly = true;
                    this.resultAttachSettings.isViewOnly = true;  //TODO: Work around until Attachment bar uses ng-disable.                                             
                    $log.info('You do not have the security authorization to edit inspection lines with a Criteria Status considered Complete');
                    this.warningMessage = 'You do not have the security authorization to edit inspection lines with a Criteria Status considered Complete. Please contact your System Administrator.';
                    angular.element('#warningMess').modal('show');
                } else {
                    if (this.currentRowIsReadOnly) {
                        var crit = { critCode: e.key.critCode, critSN: e.key.critSN, critType: e.key.critType };
                        var diff = !angular.equals(crit, this.currentCriteria);
                        if (!diff) {
                            e.cancel = true;
                        }
                    } else {
                        //Read only cells.
                        if (this.allowCriteriaValidationFromOperationStatus(e.data.operationStatus)) {  //JPC 5/2/16 ID#32409
                            if (e.column.dataField === 'attribute') {
                                if (e.data.measurementType !== 'A') {
                                    e.cancel = true;
                                }
                            }
                            if (e.column.dataField === 'measure') {
                                if (e.data.measurementType !== 'V' || e.data.toleranceType === 'A' || e.data.toleranceType === 'C') {
                                    e.cancel = true;
                                }
                            }
                            if ((e.column.dataField === 'measurePassQty') || (e.column.dataField === 'measureFailQty')) {  //JPC 4/14/16 ID#32326 pass/fail only editable on non-serialized preload type 1.
                                if (this.isSerialized || e.data.preloadQtyType != "1") {
                                    e.cancel = true;
                                }
                            }
                            if (e.column.dataField === 'serialNumber' || e.column.dataField === 'piece') {
                                if(e.data && e.data.critType == 'X') {
                                    if (this.isSerialized && e.data.sampleSize == this.data.lotQty) {
                                        e.cancel = true;
                                    }
                                } else {
                                    if (e.data.serialAutoPop) {
                                        e.cancel = true;
                                    }
                                }
                            }
                            if (e.column.dataField === 'operationStatus') {//Don't allow edit if the measurement was not taken. #32371 
                                //JPC 4/12/17 34601 Only allow editing for a set of conditions with sing/multi row and measurements suppression. 
                                let measurementRows = 0;
                                let numMeasurementsTaken = 0;
                                this.specificCriteriaDTOList.forEach(c => {  //Count the rows for this criteria code and how many have measurements recorded. 
                                    if ((c.critCode === e.data.critCode) && (c.critSN === e.data.critSN) && (c.critType === e.data.critType)) {
                                        measurementRows++;
                                        if ( this.isMeasurementTaken(c) ) {
                                            numMeasurementsTaken++;
                                        }
                                    }
                                });
                                let isMultiRow = measurementRows > 1;  //True if there are multiple rows for this criteria. 
                                let isMeasurementsRecorded = numMeasurementsTaken > 0;  //true if there are any measurements for this Criteria Code.
                                let noMeasurementTaken = !(this.isMeasurementTaken(e.data)); //true if this row has a measurement
                                let doNotAllowOperationStatusEdit = isMultiRow && (isMeasurementsRecorded && noMeasurementTaken);  //Don't allow editing of operation status if multi row some some measurements but this row doesn't have any.
                                if (doNotAllowOperationStatusEdit) {
                                    e.cancel = true;
                                }
                            }
                            
                            if (e.column.dataField === 'defectCode') {//Don't allow edit if the row is not a fail. #32371
                                if (e.data.measurementType === 'V') {
                                    $("#gridContainer").dxDataGrid('instance').closeEditCell();  //Commit any entered measurement.
                                }
                                if (((e.data.measurementType === 'A' && e.data.attribute != "FAIL") ||
                                    (e.data.measurementType === 'V' && e.data.toleranceType !== 'A' && e.data.toleranceType !== 'C' && angular.isNumber(e.data.measure) && this.isMeasurementPass(e.data.measure, e.data.specMin, e.data.specMax, e.data.toleranceType))) ||
                                    (e.data.measurementType === 'V' && e.data.toleranceType === 'A' && this.isAlphaNumValid(e.data, e.data.validateAlphanumVal, e.data.alphaNumericTarget)) ||
                                    (e.data.measurementType === 'V' && e.data.toleranceType === 'C' && e.data.dateCapture) ) {
                                    e.cancel = true;
                                }
                            }

                            if (e.column.dataField === 'faiComplete') {
                               if (!((this.data.ipPwadmin.allowCheckFaiRecComplete.toUpperCase() == 'T') && 
                               (this.data.ipType == "F" || this.data.ipType == "D") &&
                               !(this.data.ipTypeObj.prevFailCritFaiComplete.toUpperCase() == 'T' && this.attibute == 'FAIL'))){
                                   e.cancel = true;
                               }
                            }
                        } else {  //JPC 5/2/16 ID#32409 this is a measurement suppressed criteria, only can edit operationStatus. 
                            e.cancel = e.column.dataField != 'operationStatus';
                        }
                    }
                }
            },
            onSelectionChanged: (e) => {
                if ((this.initialRemarks != this.resultRemarks) && e.currentDeselectedRowKeys && e.currentDeselectedRowKeys[0]) {
                    this.processResultsRemarks(e.currentDeselectedRowKeys[0]);
                }
                this.changeRow(e.selectedRowsData[0]);
                if (this.isRowUpdated) {
                    this.activeRowIndex = $('#gridContainer').dxDataGrid('instance').getRowIndexByKey(e.currentSelectedRowKeys[0]);
                    this.activeCell = this.tempActiveCell;
                } else {
                    this.activeRowIndex = '';
                    this.activeCell = '';
                }
                if (this.activeCell.length > 0) {
                    $('#gridContainer').dxDataGrid('instance').focus($('#gridContainer').dxDataGrid('instance').getCellElement(this.activeRowIndex, this.activeCell));
                }
            },
            onRowClick: (e) => {
                //this.changeRow(e.data);
            },
            onRowUpdated: (e) => {  //Fires after onSelectionChanged. 
                // this.isRowUpdated = true;
                // angular.merge(this.rowDelta, e.data);
                // this.changedRow = e.key;  //Since the key is the entire row.
                //JPC 4/8/16 ID#32175 if these fields are updated then calculate inspection qtys.  
                //mwi 4/9/16 ID#32323 added piece to the list of fields to check
                if (angular.isDefined(e.data.serialNumber) || angular.isDefined(e.data.attribute) || angular.isDefined(e.data.measure) || angular.isDefined(e.data.piece)) {
                    this.calculateInspectionPassAndNcrQtysFromCriteria();
                }
            },
            onRowUpdating: (e) => {
                $log.info('updating row');
                this.RowUpdating(e);
            },
            onEditorPreparing: (e) => {
                $log.info('onEditorPreparing: ', e);
                //       $("#gridContainer").dxDataGrid('instance').selectRows(e.row.key, false); 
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
                if (e.parentType == 'dataRow' && e.dataField == 'dataCollection') {
                    if (e.row.data.measurementType !== 'V' || e.row.data.toleranceType !== 'A') {
                        e.editorOptions.disabled = true;
                    }
                }
                if (e.parentType == 'dataRow' && e.dataField == 'dateCapture') {
                    if (e.row.data.measurementType !== 'V' || e.row.data.toleranceType !== 'C') {
                        e.editorOptions.disabled = true;
                    }
                }
            },
            onEditorPrepared: (e) => {
                super.disableUpDownKeysInGrid(e);
            },
            onCellPrepared: (e) => {
                //JPC 3/1/16 ID#31950 Add defect description tool tip to defect code.  Only on a true defect row.
                e.cellElement.mousemove(() => {
                    if (e.rowType == 'data' && e.column.dataField == 'defectCode' &&   //Hide tool tip #32371
                        this.isMeasurementTaken(e.data) && e.data.measureFailQty > 0 ) {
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
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                //customLoad: () => {
                //    $log.info("inside custom get");
                //    return this.dataService.getGridLayout(super.getUser(), 'ipinspectiondetail');
                //},
                customSave: (e) => {
                    $log.info("inside custom set");
                    return this.dataService.setGridLayout(super.getUser(), 'ipinspectiondetail', e);
                }
            },
            selection: { mode: 'single' },
            wordWrapEnabled: false
        };
        return gridConfig;
    }

    setGridSize(upper) {
        $log.info('Set Grid Size, upper=', upper);
        this.upper = upper;
        let ourRow = this.rememberSelectedCritRow();
        if (upper) {
            this.canvas.height = '420px';
            setTimeout(() => {
                $("#gridContainer").dxDataGrid('instance').selectRows(ourRow.currentRow);
            }, 250);
        } else {
            this.canvas.height = '170px';
            setTimeout(() => {
                $("#gridContainer").dxDataGrid('instance').selectRows(ourRow.currentRow);
            }, 250);
        }
        if (!this.recordIsViewOnly) {
            this.saveInspectionRowRequestDTO.isSaving = false;
            this.saveRow(ourRow.currentRow, this.hideSpinner, false).then(result => {
                this.saveInspectionRowRequestDTO.isSaving = false;
            });
        }
    }
    //bk 6/03/16 ID#32570 
    rememberSelectedCritRow() {
        //Find selected current row
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let currentRow = rows[0];
        let rowIndex = $('#gridContainer').dxDataGrid('instance').getRowIndexByKey(currentRow);
        return { rowIndex: rowIndex, currentRow: currentRow };
    }

    getGridLayout() {
        this.dataService.getGridLayout(super.getUser(), 'ipinspectiondetail').then(result => {
            this.gridLayout = result;
            if (!result) {
                $log.info("No grid layout data found for this user - IpInspectionDetail grid.");
            }
        });
    }

    getGridAndData() {
        $log.info('ip details getData()');

        let domainData = this.ipInspection.getIpData(); 
        if (domainData.ipsn) {
            this.fromState = domainData.fromState;
            this.readOnly = domainData.readOnly;
        } else {
            this.fromState = this.$stateParams.fromState;
            this.readOnly = this.$stateParams.readOnly;
            // this.data.fromState = this.fromState;
            // this.data.readOnly = this.readOnly;
            this.ipInspection.addIpData({fromState: this.fromState, readOnly: this.readOnly});
        }        

        const params = angular.merge({}, this.$stateParams.data, {lockRecord: !this.readOnly});
        return this.ipDetailService.getIpInspectionDetails(params)
            .then(data => {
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
                            //JPC 3/8/16 ID#31948 If no criteria was loaded or any other server info/warning then display a message. 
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
                this.saveInspectionRowRequestDTO.ipsn = data.ipsn;
                this.saveInspectionRowRequestDTO.loginId = data.loginId;
                this.saveInspectionRowRequestDTO.whoModified = data.loginId;
                this.saveInspectionRowRequestDTO.businessUnit = data.businessUnit;
                this.saveInspectionRowRequestDTO.qtyAccepted = data.qtyAccepted;
                this.saveInspectionRowRequestDTO.qtyRejected = data.qtyRejected;
                this.saveInspectionRowRequestDTO.hostOrderNumber = data.hostOrderNumber;
                this.saveInspectionRowRequestDTO.inspBy = data.loginId;

                this.data = data;
                this.ipInspection.addIpData(this.data);
                $log.info("Received IP Record data:", data);
 //               this.isSaveHide = (this.data.ipPwadmin.editClosedInsp.toUpperCase() == "F") ? true : false;
                this.recordIsViewOnly = this.readOnly || this.recordIsLocked || (this.ipInspection.isIpClosed() && (this.data.ipPwadmin.editClosedInsp.toUpperCase() == "F"));
                if (this.ipInspection.isIpClosed() && (this.data.ipPwadmin.editClosedInsp.toUpperCase() == "F")) {
                    $log.info('You do not have the security authorization to edit closed inspections.');
//                    this.warningMessage = 'You do not have the security authorization to edit closed inspections. Please contact your System Administrator.';
//                    angular.element('#warnAndGoToList').modal('show');
                }

                //Set the list of possible serial numbers on the inpsection.
                this.serialList = data.serialList;
                this.serialDisplayList = [];
                data.serialList.forEach(row => {
                    this.serialDisplayList.push({ serialNum: row.serialNum });
                });
                this.serialDisplayList.push({ serialNum: "" });
                $log.info('this.serialDisplayList ' + this.serialDisplayList);
                //Set the Status dropdown items list
                this.opStatusList = data.gOperationStatusList;
                if (!this.opStatusList) {
                    this.opStatusList = [];
                }
                this.opStatusList.push({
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
                data.specificCriteriaDTOList.sort((a, b) => {
                    if (a.rowOrder > b.rowOrder) {
                        return 1;
                    }
                    if (a.rowOrder < b.rowOrder) {
                        return -1;
                    }
                    return 0;
                });
                this.specificCriteriaDTOList = data.specificCriteriaDTOList;

                //If the inspection was created update the state data. 
                this.entryStateParameters.ipsn = data.ipsn;

                this.resultAttachSettings.isViewOnly = this.recordIsViewOnly;

                //Calculate measurement pass/fail qtys since they are not stored in the database.
                this.specificCriteriaDTOList.forEach(row => {
                    if (row.numResultSn <= 0) {
                        alert('NumResult <= 0');
                        $log.error('Numresult error', row);
                    }
                    let rowCount = this.specificCriteriaDTOList.filter( (r) => {
                        return ((r.critCode === row.critCode) && (r.critSN === row.critSN) && (r.critType === row.critType));
                    }).length;
                    if (row.measurementType === 'V' && row.toleranceType !== 'A' && row.toleranceType !== 'C') {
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
                    } else if (row.measurementType === 'V' && row.toleranceType === 'A') {
                        if (!this.isSerialized && row.preloadQtyType === '1') {
                            row.measurePassQty = row.passQty;
                            row.measureFailQty = row.failQty;
                        } else {
                            if (row.dataCollection) {
                                if (this.isAlphaNumValid(row.dataCollection, row.validateAlphanumVal, row.alphaNumericTarget)) {
                                    row.measurePassQty = 1;
                                    row.measureFailQty = 0;
                                } else {
                                    row.measurePassQty = 0;
                                    row.measureFailQty = 1;
                                }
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
                    } else if (row.measurementType === 'V' && row.toleranceType === 'C') {
                        if (!this.isSerialized && row.preloadQtyType === '1') {
                            row.measurePassQty = row.passQty;
                            row.measureFailQty = row.failQty;
                        } else {
                            if (row.dateCapture) {
                                row.measurePassQty = 1;
                                row.measureFailQty = 0;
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
                    } else if (row.measurementType === 'A') {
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
                    row.serialAutoPop = this.isCriteriaSerialAutoPop(row);  //JPC 6/2/16 ID#32728 Mark row to grey serial and piece cells.                    
                });

                //JPC 8/18/16 ID#31946 IP Record Tools
                this.ipToolUsageData = data.ipToolUsageData;

                //Update grid configuration now that the inspection is loaded. 		
                this.gridCanEdit = !this.recordIsViewOnly;

                this.setupRedborders();  //JPC 4/11/16 ID#31953 Setup red-border validations.
            });

    }

    getStandardRemarkGridAndData() {
        $log.info('IpInspectionDetailController::getStandardRemarkGridAndData()');

        return this.ipDetailService.getStandardRemarkData()
            .then(data => {
                $log.info('IpInspectionDetailController::getStandardRemarkGridAndData()).then(data => ', data);
                if (angular.isObject(data.standardRemarks)) {
                    this.standardRemarkData = data.standardRemarks;
                    this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
                }
                return this.standardRemarkGridConfiguration;

            });
    }
    getCommonCriteriaLookup() {
        $log.info('getCommonCriteriaLookup()');
        return this.ipDetailService.getCommonCriteriaLookup().then(data => {
            $log.info('Received common criteria lookup list');
            if (angular.isObject(data.commonCriteriaList)) {
                this.insertCriteria.commonCriteriaList = data.commonCriteriaList;
            }
        })
    }
    //mwi 6/6/2016 #31965 - if there are existing open nonconformances associated to the inspection, prompt the user
    //to add the new failed criteria to an existing nonconformance.
    promptForNcCreation(saveMode) {
        $log.info('IpInspectionDetailController::promptForNcCreation()');

        this.saveMode = saveMode;

        angular.element('#CreateNcPrompt').modal('show');
    }
    //mwi 6/6/2016 #31965 - if the user clicks the add to existing button on the promptForNcCreation popup, 
    //get the NC data for the selected row and opent the ipnccriteriaselect screen in update mode
    addToExistingNc() {
        let rows = $('#CreateNcPromptGridContainer').dxDataGrid('instance').getSelectedRowsData();
        let currentRow = rows[0];
        if (currentRow) {
            angular.element('#CreateNcPrompt').modal('hide');
            setTimeout(() => {
                this.openIpNcCriteriaSelect("update", currentRow.ncStatus, currentRow.ncnumber, this.saveMode);
            }, 250);
        } else {
            this.warningMessage = "Cannot add to existing NC.  A nonconformance record was not selected.";
            angular.element('#warningMess').modal('show');
        }
    }
    //mwi 6/6/2016 #31965 - if the user clicks cancel on the promptForNcCreation popup, just save the inspection
    createNcPromptCancelClick() {
        $log.info("createNcPromptCancelClick");
        angular.element('#CreateNcPrompt').modal('hide');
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
    //#34548 When there are existing NCs give the user a choice to create a standalone instead of adding defects to an existing NC.
    createNewNC() {
        angular.element('#CreateNcPrompt').modal('hide');
        setTimeout(() => {
            this.openIpNcCriteriaSelect("save", null, null, this.saveMode);
        }, 250);        
    }
    //mwi 6/6/2016 #31965 - if the user is saving the inspection and chooses not to create a nonconformance, just hide the popup window and refresh the inspection
    clickCreateNcQuestionCancel() {
        $log.info("clickCreateNcQuestionCancel");
        angular.element('#CreateNcQuestion').modal('hide');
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
    //mwi 6/6/2016 #31965 - get the grid setup information for the CreateNcPrompt popup.
    renderCreateNcPromptGrid() {

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.openNcData'
            },
            columns: this.ipDetailService.getCreateNcPromptColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
            onContentReady: (e) => {
                e.component.selectRowsByIndexes(0);
            },
            paging: { pageSize: 3 },
            wordWrapEnabled: true,
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ipinspectionnoprompt');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ipinspectionnoprompt', e);
                }
            },
            selection: { mode: 'single' },
        };
        return gridConfig;
    }

    //JPC 4/10/16 ID#31953 set red-borders on required fields using types/setup parameters and business rules. 
    setupRedborders() {
        let canEdit = this.gridCanEdit;
        if (this.data.ipTypeObj) {
            let r = this.data.ipTypeObj.reqResultText != "N";
            this.validations.resultRemarks.required = r && canEdit;
        }
    }
    doFocus() {
        if (this.focusId) { //JPC 4/11/16 ID#31953 set focus for validation.        
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }
    clickHideWarning() {
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
        this.StopNav = false;
        this.criteriaErrorModalAllowsUserToContinue = false;
        this.doFocus();
    }
    clickHideWarningYesNo() {
        angular.element('#warningMessYesNo').modal('hide');
        this.toolNumEntry.toolNum = "";
        this.toolNumEntry.toolNumDesc = "";
        this.doFocus();
    }
    modalContinue() {
        angular.element('#warningMessYesNo').modal('hide');
        this.modalYesEvent();
        this.modalYesEvent = null;
        this.doFocus();
    }
    ipRecordToolsClick() {
        //JPC 8/18/16 ID#31946
        //Filter by current criteria.
        let rows = angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let currRow = rows[0];
        this.criteriaToolUsageData = this.ipToolUsageData.filter(row => {
            return (row.critCode === currRow.critCode) && (row.critSn === currRow.critSN) && (row.critType === currRow.critType);
        });
        $log.info("criteriaToolUsageData", this.criteriaToolUsageData);
        //modal is already launched by button click.
    }
    getIPRecordToolsGridSettings() {
        $log.info('IpInspectionDetailController.getIPRecordToolsGridSettings()');

        this.ipToolUsageGridConfiguration = this.ipDetailService.renderIPRecordToolsGrid(super.getUser());
        //mwi 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $('#ipRecordTools').on('shown.bs.modal', function () {
            $('#txtToolNumber').focus();
            $('#ipToolUsageGridContainer').dxDataGrid('instance').option('height', 300);
        });
        //mwi 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $(document).delegate('#txtToolNumber', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault(); //stops the tab key from moving to the next field
                if(!this.recordIsViewOnly){
                    this.addTool();
                }  
            }
        });
    }
    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = angular.uppercase(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }
    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        let rows = angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        this.currentCriteriaRow = rows[0];
        this.ipDetailService.validateToolNumber(this.toolNumEntry.toolNum, this.currentCriteriaRow, this.ipToolUsageData, this.data.gSkillsToEmpList, this.data.ipTypeObj.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = validation.message;
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#warningMess').modal('show');
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered();
            }
        });
    }
    saveToolNumEntered() {
        this.ipDetailService.saveToolNumEntered(this.toolNumEntry, this.currentCriteriaRow, this.data.ipsn, this.data.businessUnit, this.data.loginId, this.ipToolUsageData, this.criteriaToolUsageData).then(() => {
            angular.element('#ipToolUsageGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
        });
        this.toolNumEntry.toolNum = "";   //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }
    deleteTool() {
        let rows = angular.element('#ipToolUsageGridContainer').dxDataGrid('instance').getSelectedRowsData();
        let toolRow = rows[0];
        if (toolRow) {
            this.ipDetailService.deleteTool(toolRow.toolNum, this.criteriaToolUsageData, this.ipToolUsageData);
        }
    }

    allowCriteriaValidationFromOperationStatus(operationStatus) {
        return this.ipDetailService.allowCriteriaValidationFromOperationStatus(operationStatus, this.opStatusList)
    }

    stripMetaTitleTag(textHTML){
        let htmlText = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }
    faiValidations(){
        if (!this.faiType == 'F' && !this.faiType == 'P'){
            this.warningMessage = "Please enter a valid FAI Type before continuing.";
            angular.element('#warningMess').modal('show');
        } else {
            if (this.faiType == 'P' && this.faiPartialReason && !this.faiPartialReason.length > 0){
                this.warningMessage = "Please enter a Reason for Partial FAI before continuing.";
                angular.element('#warningMess').modal('show');
            } else {
                if (!this.faiPartType == 'A' && !this.faiPartType == 'D'){
                    this.warningMessage = "Please enter a valid Part Type before continuing.";
                    angular.element('#warningMess').modal('show');
                } else {
                    if (this.isSerialized && this.faiSerialNumber && !this.faiSerialNumber.length > 0){
                        this.warningMessage = "Please enter a Serial Number before continuing.";
                        angular.element('#warningMess').modal('show');
                    } else {
                        let serialFound = false;
                        this.serialDisplayList.forEach(serialRow => {
                            if (serialRow.serialNum != '' && serialRow.serialNum === this.faiSerialNumber){
                                serialFound = true;
                            }
                        })
                        if (this.isSerialized && !serialFound){
                            this.warningMessage = "Please enter a valid Serial Number before continuing.";
                            angular.element('#warningMess').modal('show');
                        } else {
                            angular.element('#faiCompletion').modal('hide');
                            this.writeFAIRecord();
                            this.doInspectionComplete();
                        }
                    }
                }
            }
        }
    }

    writeFAIRecord(){
        let userData = super.getUser().getUserData();
        let faiOperation = null;
        if (this.data.ipTypeObj.firstArticleKeyRel == 'O'){
            faiOperation = this.data.operation;
        } else {
            faiOperation = this.data.ipSetup.dfltKeyValue;
        }
        let faiBusinessUnit = null;
        if (userData.businessUnitObj.controlInspectionsAsMBU == 'T'){
            faiBusinessUnit = userData.masterBusinessUnit;
        } else {
            faiBusinessUnit = userData.businessUnit;
        }
        let params = {
            faiOrgCode: this.faiSupplierCode,
            faiType: this.faiType,
            partType: this.faiPartType,
            poNumber: this.faiPoNumber,
            serialNum: this.faiSerialNumber,
            faiComplete: this.faiComplete,
            partNumber: this.data.partNumber, 
            partRevision: this.data.partRevision,
            operationCode: faiOperation,
            ipsn: this.data.ipsn,
            whoModified: this.data.loginId,
            businessUnit: faiBusinessUnit,
            originatingBusinessUnit: userData.businessUnit,
            reason: this.faiPartialReason
        };
        this.ipDetailService.writeFAIRecord(params);
    }

    isMeasurementTaken(row) {
        if (row.measurementType === 'A') {
            return (row.attribute ? true : false);
        } else if (row.measurementType === 'V') {
            if ( row.toleranceType === 'A' ) {
                return (row.dataCollection ? true : false);
            } else if ( row.toleranceType === 'C' ) {
                return (row.dateCapture ? true : false);
            } else {
                return ( angular.isDefined(row.measure) && angular.isNumber(row.measure));
            }
        }
        // should never get here
        $log.info("measurementType: ", row.measurementType);
        return false;
    }
}
export default IpinspectiondetailController;
