//Store a copy of the ncWhoResp value.
//Reassign returns a loginId and a department string value.
//If these values are not blank then set ncWhoResp = loginId and ncDeptResp = department.
//If the loginId <> the copy of ncWhoResp value then set lastEscLoginid blank and set escsn = 0.
//When the user presses the "Save" button or navigates to another NC Letter using the navigation arrows, any pending changes to the Closure Comments text area need to be saved and the Nonconformance unlocked.
//Call the NonconformanceCloseSave server method.

//Update the revision field with the revision response value and update the Closure Comments text area using the closeMtsn return value.
//Unlock the nonconformance before navigating back to the Nonconformance Status list screen.

//If the web page receives a message via PostMessage() saying "iframe_close"  then the inspection state will be saved just as if the user pressed the "save" button.
//In this in case the host system is closing the iframe suddenly for some reason.

'use strict';
import $log from '../../../../hiram-logger.js';
import lodash from 'lodash';
import NonConformanceController from '../nonconformance.controller';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceDto from '../../../common/dataservice/dataTransferObject/nonconformanceDto'
import NonconformCloseRequestDto from '../../../common/dataservice/dataTransferObject/nonconformCloseRequestDto'
import NonconformProcessToCloseRequestDto from '../../../common/dataservice/dataTransferObject/NonconformProcessToCloseRequestDto';
import NonconformanceGetRequestDto from '../../../common/dataservice/dataTransferObject/NonconformanceGetRequestDto';
import NonconformCloseSaveRequestDto from '../../../common/dataservice/dataTransferObject/nonconformCloseSaveRequestDto';

class NcClosureController extends NonConformanceController {
    constructor(dataService, $state, $q, domain, ncClosureService, $scope, $stateParams) {
        super('ncclosure', dataService, $state, $q, $scope);
        this.domain = domain;
        this.domain.dumpToLog();

        this.descriptionAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.dispositionAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.closureAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.closureAttachDirty = false;

        this.ncClosureService = ncClosureService;

        this.taskPlanComplete = $state.params.taskPlanComplete;

        this.recordIsViewOnly = false;
        this.isDmActive = false;

        //mob 7/14/16 #32597: Use the domain object to hold the original location of the page it came from.
        if (!this.domain.fromWOStatus) {
            this.fromWOStatus = $state.previousState.name === 'app.wostatus';
            this.domain.setFromWOStatus(this.fromWOStatus);
            this.recordIsViewOnly = $stateParams.readOnly;
            this.domain.getNcData().readOnly = this.recordIsViewOnly;
        } else {
            this.recordIsViewOnly = this.domain.getNcData().readOnly;
            if ($state.previousState.name === 'app.nonconformance.ncList') {
                this.fromWOStatus = false;
                this.domain.setFromWOStatus(this.fromWOStatus);
            } else {
                this.fromWOStatus = this.domain.fromWOStatus;
            }
        }

        // if an ncList is passed in than shove that into the domain
        if ($state.params.nonconformanceListDto) {
            this.domain.setNonconformanceListDto($state.params.nonconformanceListDto);
        }
        if (!this.taskPlanComplete) {
            // TODO determine if this should get pushed into the domain
            $log.warn('taskPlanComplete is missing from the state params');
        }
        if (!this.domain.nonconformanceListDto) {
            $log.error("ncList is missing from the state params. Can't load page");
            this.navigateToList();
        }
        if (this.domain.nonconformanceListDto.activateDispositionManager == 'T') {
            this.isDmActive = true;
        }

        this.currentLineLetter = null;
        this.currentLineLetterSerials = null;
        this.currentLineLetterIndex = null;
        this.lineLetters = [];

        this.user = dataService.getUser();
        this.userData = this.user.getUserData();

        this.ncNumber = null;
        this.ncQtyNc = null;
        this.ncStatus = null;
        this.assignedTo = null;
        this.letterCurrent = null;
        this.letterHighest = null;
        this.lhQuantity = null;
        this.defectQuantity = null;
        this.defectCode = null;
        this.defectCodeDescription = null;
        this.defectLocation = null;
        this.ncDescription = null;
        this.componentPart = null;
        this.componentSerialNumber = null;
        this.referenceDesignator = null;
        this.ncChild = null;
        this.status = null;
        this.physicalQuantity = 0;
        this.costOfQuality = null;
        this.dispositionCode = null;
        this.dispositionCauseDescription = null;
        this.causeCode = null;
        this.causeDescription = null;
        this.dispositionInstructions = null;
        this.dispQty = 0;
        this.closureComments = null;
        this.originalClosureComments = null;
        this.isClosureCommentsReadonly = true;

        this.isProcessButtonDisabled = false;
        this.isTaskPlanHidden = false;
        this.isReassignDisabled = false;
        this.isSerialized = false;

        //JPC 4/11/16 ID#31953 red-borders
        this.focusId = "";
        this.validations = {
            closureComments: {
                required: false,
                invalid: false,
                tooltip: ""
            }
        }

        var nonconformCloseRequestDto = new NonconformCloseRequestDto();

        nonconformCloseRequestDto.businessUnit = this.userData.businessUnit;
        nonconformCloseRequestDto.loginId = this.userData.loginId;
        nonconformCloseRequestDto.masterBusinessUnit = this.userData.masterBusinessUnit;
        nonconformCloseRequestDto.ncNumber = this.domain.nonconformanceListDto.ncnumber;
        nonconformCloseRequestDto.ncsn = this.domain.nonconformanceListDto.ncsn;
        nonconformCloseRequestDto.securityGroups = this.userData.securityGroups;

        this.ncClosureService.nonconformanceClosureGet(nonconformCloseRequestDto).then(response => {
            if (response.message) {
                this.userMessage = response.message;
                angular.element('#userMessage').modal('show');
            }

            this.domain.setNonconformCloseResponseDto(response);
            this.bindMainScreenData();
            this.updateMemoFields();
            $log.info('autoprocess check');
            //When the user clicks the Task Plan button, completes the Tasks and navigates back to this screen, the Task Plan screen returns a value indicating if the Tasks were completed (e.x. taskPlanComplete = true).
            //mwi 4/21/2016 #32403 - added isProcessButtonDisabled.  If the user is not allowed to click the button, we should not allow them to close the NC by completing the task plan.
            if (this.taskPlanComplete && this.domain.nonconformCloseResponseDto.ncType.autoCloseAfterTaskPlan && !this.isProcessButtonDisabled) {
                //If the task are completed and autoCloseAfterTaskPlan = 'T' then process the noconformance to close by executing the actions when the user presses the "Process" button.
                $log.warn('The tasks are completed and autoCloseAfterTaskPlan = T. Processing the nonconformance to close by executing the actions when the user presses the Process button.');
                this.clickProcess(true);
            }
            //var loginId = this.user.getLoginId();
            //var data = this.domain.nonconformCloseResponseDto;
            //Next Lock nonconformance record with the 'Nonconformances/Lock' server method.
            //Get the ncsn value from NonconformCloseResponseDTO response and loginId and businessUnit from the current logged in user.
            var request = new NonconformanceGetRequestDto();
            request.ncsn = response.ncsn;  // this.domain.nonconformCloseResponseDto.ncsn;
            request.ncnumber = response.ncnumber; //this.domain.nonconformanceListDto.ncnumber;
            request.loginId = this.userData.loginId;
            request.businessUnit = this.userData.businessUnit;

            if (!this.recordIsViewOnly) {
                return dataService.nonconformanceLock(request).then(lockResponse => {
                    $log.info('nonconformanceLock', lockResponse);
                    if (!lockResponse.data.success) {
                        this.recordIsViewOnly = true;
                        this.closureAttachSettings.isViewOnly = true;
                    }
                    if (lockResponse.data.success) {
                        $log.info('nonconformanceLock success', lockResponse);
                    } else {
                        $log.error('nonconformanceLock error', lockResponse);
                        this.userMessage = lockResponse.data.message;
                        angular.element('#userMessage').modal('show');
                    }
                });
            }
        });

        super.activate();
        //End of constructor.

        this.bindMainScreenData = () => {
            $log.info('bindMainScreenData');
            //This screen is launched only from the Nonconformance Status Listing screen (issue 31165) when the user clicks on a row with an NC Status = "WCL" or "CLS".
            //The listing screen passes over the ncNumber and businessUnit of the selected row.
            //Using that data and the loginId & security groups from the current logged in user,
            //call the getNonconformanceClosureInfo server service and use the NonconformCloseResponseDTO to populate the screen .

            this.setupRedborders();  //JPC 4/11/16 ID#31953 Setup red-border validations.

            this.setupAttachBars(this.dispositionAttachSettings);
            this.setupAttachBars(this.closureAttachSettings);
            this.setupAttachBars(this.descriptionAttachSettings);

            if (this.domain.nonconformCloseResponseDto.ncLineLetters.length > 0) {
                this.lineLetters = this.domain.nonconformCloseResponseDto.ncLineLetters;
                this.currentLineLetterIndex = 0;
                this.updateLineLetter(0);
            }

            this.assignedTo = this.domain.nonconformCloseResponseDto.ncWhoResp || '';
            this.letterHighest = this.domain.nonconformCloseResponseDto.highestLetter || '';
            this.ncNumber = this.domain.nonconformCloseResponseDto.ncnumber || '';
            this.ncQtyNc = this.domain.nonconformCloseResponseDto.ncQtyNc || '';
            this.ncStatus = this.domain.nonconformCloseResponseDto.ncStatus || '';
            this.isSerialized = this.domain.nonconformCloseResponseDto.serialNumbers && this.domain.nonconformCloseResponseDto.serialNumbers.length > 0;

            //If the Nonconformance is already closed, ncStatus = 'CLS' then disable the "Process" button.
            if (this.domain.nonconformCloseResponseDto.ncStatus.toLowerCase() === 'cls') {
                $log.info("If the Nonconformance is already closed, ncStatus = 'CLS' then disable the 'Process' button.");
                this.isProcessButtonDisabled = true;
            } else {
                $log.info("The Nonconformance is not closed so the 'Process' button is enabled.");
                this.isProcessButtonDisabled = false;
            }

            //The Closure Comments text area is editable
            //  if nc is not view onlync and Status = 'WCL' and NcTypeRec.restrictCls = 'F' and the ncWhoResp value is in the secApprGroups list.
            if (!this.recordIsViewOnly && this.domain.nonconformCloseResponseDto.ncStatus.toLowerCase() === 'wcl'
                && this.domain.nonconformCloseResponseDto.ncType.restrictCls.toLowerCase() === 'f') {
                $log.info('The Closure Comments text area is editable');
                this.isClosureCommentsReadonly = false;
                this.closureAttachSettings.isViewOnly = false;
            } else {
                $log.info('The Closure Comments text area is NOT editable');
                this.isClosureCommentsReadonly = true;
                this.closureAttachSettings.isViewOnly = true;
            }

            //The "Reassign" button is enabled if the same conditions are met and if alwReassign = 'T'.
            if (this.domain.nonconformCloseResponseDto.ncStatus.toLowerCase() === 'wcl'
                && this.domain.nonconformCloseResponseDto.ncType.restrictCls.toLowerCase() === 'f'
                //TODO talk to jim && lodash.includes(this.domain.nonconformCloseResponseDto.secApprGroups, this.domain.nonconformCloseResponseDto.ncWhoResp)
                && this.domain.nonconformCloseResponseDto.alwReassign.toLowerCase() === 't') {
                $log.info('The Reassign button is enabled');
                this.isReassignDisabled = false;
            } else {
                $log.info('The Reassign button is NOT enabled');
                this.isReassignDisabled = true;
            }

            //The "Process" button is enabled if the same conditions are met and if allowProcWcl = 'T'.
            //mwi 4/21/2016 #32403 - Added isProcessButtonDisabled check in case we set it earlier.  Also removed the isProcessDisabled variable and replaced it with isProcessButtonDisabled.
            if (this.domain.nonconformCloseResponseDto.ncStatus.toLowerCase() === 'wcl'
                && this.domain.nonconformCloseResponseDto.ncType.restrictCls.toLowerCase() === 'f'
                //TODO talk to jim && lodash.includes(this.domain.nonconformCloseResponseDto.secApprGroups, this.domain.nonconformCloseResponseDto.ncWhoResp)
                && this.domain.nonconformCloseResponseDto.allowProcWcl.toLowerCase() === 't'
                && !this.isProcessButtonDisabled) {
                $log.info('The Process button is enabled');
                this.isProcessButtonDisabled = false;
            } else {
                $log.info('The Process button is NOT enabled');
                this.isProcessButtonDisabled = true;
            }

        };

        this.clickReassign = () => {
            $log.info('clickReassign');
            this.saveNonconformance()
                .then(response => {
                    this.navigateToReassign(null);
                });
        };

        this.clickShowHeader = () => {
            $log.info('clickShowHeader');
            this.saveNonconformance()
                .then(response => {
                    this.navigateToHeader();
                });
        };

        this.saveClosureAttachments = (attachmentGrp) => {
            this.currentLineLetter.attachmentGrp = attachmentGrp;
            this.closureAttachDirty = true;
            this.saveNonconformance()
                .then(response => {
                    this.closureAttachDirty = false;
                });
        };

        this.saveNonconformance = (cleanup) => {
            //  When the user presses the "Save" button or navigates to another NC Letter using the navigation arrows,
            //      any pending changes to the Closure Comments text area need to be saved and
            //      the Nonconformance unlocked.
            var deferred = this.$q.defer();

            var isTextRevised = (this.closureComments !== this.originalClosureComments);

            if (isTextRevised || this.domain.nonconformCloseResponseDto.ncWhoRespIsDirty || this.closureAttachDirty) {
                const nonconformCloseSaveRequestDto = new NonconformCloseSaveRequestDto();
                nonconformCloseSaveRequestDto.attachmentGrp = this.currentLineLetter.attachmentGrp;
                nonconformCloseSaveRequestDto.businessUnit = this.userData.businessUnit;
                nonconformCloseSaveRequestDto.closeMtsn = this.currentLineLetter.closeMtsn;
                nonconformCloseSaveRequestDto.closureText = this.closureComments;
                nonconformCloseSaveRequestDto.isTextRevised = isTextRevised ? 'T' : 'F';
                nonconformCloseSaveRequestDto.loginId = this.userData.loginId;
                nonconformCloseSaveRequestDto.ncLineClsPk = this.currentLineLetter.ncLineClsPk;
                nonconformCloseSaveRequestDto.ncsn = this.domain.nonconformCloseResponseDto.ncsn;
                nonconformCloseSaveRequestDto.revision = this.currentLineLetter.revision;  //this.domain.nonconformCloseResponseDto.revision;
                nonconformCloseSaveRequestDto.ncWhoResp = this.domain.nonconformCloseResponseDto.ncWhoResp;

                dataService.nonconformanceClosureSave(nonconformCloseSaveRequestDto, cleanup)
                    .then(response => {
                        //  Call the NonconformanceCloseSave server method.
                        //  update the Closure Comments text area using the closeMtsn return value.

                        // There was an error
                        if (response.data.errorMessage) {
                            $log.error('nonconformanceClosureSave', response);
                            this.userMessage = `Error message: ${response.data.errorMessage}`;
                            angular.element('#userMessage').modal('show');
                            return deferred.resolve(false);
                        }
                        // As a bonus feature, sometimes the error message is in the message property!
                        if (response.data.message) {
                            $log.error('nonconformanceClosureSave', response);
                            this.userMessage = `Error message: ${response.data.message}`;
                            angular.element('#userMessage').modal('show');
                            return deferred.resolve(false);
                        }
                        this.ncWhoRespIsDirty = false;

                        if (response.data && angular.isDefined(response.data.closeMtsn) && response.data.revision) {
                            this.currentLineLetter.revision = response.data.revision;
                            this.currentLineLetter.closeMtsn = response.data.closeMtsn;
                            deferred.resolve(true);
                        } else {
                            $log.error('Success was false but there was no error. This is something to look into...', response);
                        }
                    });
            } else {
                $log.info('ncClosure: Closure Comments were not modified so no save is necessary.');
                deferred.resolve(true);
            }

            return deferred.promise;
        };

        this.clickSave = () => {
            $log.info('click Save');
            if (!this.recordIsViewOnly) {
                this.saveNonconformance().then(isSaved => {
                    //  Unlock the nonconformance before navigating back to the Nonconformance Status list screen.
                    if (isSaved) {
                        this.unlock().then(unlockResponse => {
                            if (unlockResponse.data.success) {
                                this.navBack();
                            } else {
                                $log.error(unlockResponse.data.message);
                            }
                        });
                    } else {
                        $log.error("clickSave: NC Failed to save.");
                    }
                });
            } else {  //readonly so just nav back. 
                this.navBack();
            }
        };
        this.navBack = () => {
            this.domain.clear();  //Clear domain when navigating back to caller. 

            if (this.fromWOStatus) {  
                this.navigateBacktoWOStatus();
            } else {
                this.navigateToList();
            }
        };
        this.processNonconformance = () => {
            //  When the user presses the "Process" button,
            //  call the ProcessToClose server method.

            var request = new NonconformProcessToCloseRequestDto();

            request.attachmentGrp = this.currentLineLetter.attachmentGrp;
            request.businessUnit = this.userData.businessUnit;
            request.closeMtsn = this.currentLineLetter.closeMtsn;
            request.closureText = this.closureComments;
            request.isTextRevised = (this.closureComments !== this.originalClosureComments);
            request.loginId = this.userData.loginId;
            request.masterBusinessUnit = this.userData.masterBusinessUnit;
            request.message = this.domain.nonconformCloseResponseDto.message;
            request.ncInspector = this.domain.nonconformCloseResponseDto.ncInspector;
            request.ncLineClsPk = this.currentLineLetter.ncLineClsPk;
            request.ncsn = this.domain.nonconformCloseResponseDto.ncsn;
            request.ncStatus = this.domain.nonconformCloseResponseDto.ncStatus;
            request.ncWhoResp = this.domain.nonconformCloseResponseDto.ncWhoResp;
            request.revision = this.domain.nonconformCloseResponseDto.revision;

            request.notifyAuthorWhenCls = this.domain.nonconformCloseResponseDto.ncType.notifyAuthorWhenCls;
            $log.info('processNonconformance request', request);

            return dataService.NonconformanceClosureProcessToClose(request);
        };

        this.unlock = () => {
            const request = new NonconformanceGetRequestDto();
            request.ncsn = this.domain.nonconformCloseResponseDto.ncsn;
            request.ncnumber = this.domain.nonconformanceListDto.ncnumber;  //Not needed.
            request.loginId = this.userData.loginId;
            request.businessUnit = this.userData.businessUnit;
            $log.info('nonconformanceUnlock request', request);
            return dataService.nonconformanceUnlock(request);
        };

        this.clickProcess = (taskPlanComplete) => {
            $log.info('clickProcess');

            //JPC 4/11/16 ID#31953 reset validation state. 
            for (var obj in this.validations) {
                this.validations[obj].invalid = false;
                this.validations[obj].tooltip = "";
            };
            this.userMessage = "";

            this.lineLetters.forEach(line => {
                if (this.domain.nonconformCloseResponseDto.ncType.mustEnterClosureComment != "N") {
                    let fail = false;
                    if (!taskPlanComplete && (line.ncLetter + line.lineNumber) === this.letterCurrent) {  //If coming back from Task Plan and it's completed, the closure memo may not have loaded yet. 
                        if (!this.closureComments) {
                            fail = true;
                        }
                    } else {
                        if (line.closeMtsn <= 0) {
                            fail = true;
                        }
                    }
                    if (fail) {
                        this.validations.closureComments.invalid = true;
                        this.focusId = "closureComments";
                        if (this.domain.nonconformCloseResponseDto.ncType.mustEnterClosureComment === "M") {
                            this.validations.closureComments.tooltip = "Missing closure comment";
                            this.userMessage = "Warning: A closure comment is missing for letter ".concat(line.ncLetter).concat(line.lineNumber).concat(" \n");
                        } else if (this.domain.nonconformCloseResponseDto.ncType.mustEnterClosureComment === "P") {
                            this.validations.closureComments.tooltip = "A closure comment is required";
                            this.userMessage = "A closure comment is required for letter ".concat(line.ncLetter).concat(line.lineNumber).concat(" \n");
                        }
                    }
                }
            });

            var totalPhysicalQty = 0;

            this.lineLetters.forEach(line => {
                totalPhysicalQty += line.physicalQty;
            });

            // for (var line in this.lineLetters) {
            //     totalPhysicalQty = line.physicalQty;    
            // }

            if (totalPhysicalQty != this.ncQtyNc) {
                this.userMessage = "Total closure quantity must be equal to quantity nonconforming.";
            }
            if (this.userMessage) {
                angular.element('#userMessage').modal('show');
                return;
            }

            this.processNonconformance().then(response => {
                $log.info('NonconformanceClosureProcessToClose response: ', response);
                if (response.data.success && response.data.success.toLowerCase() === 't') {
                    // If success = 'T' then, Unlock the nonconformance before navigating back to the Nonconformance Status list screen.
                    this.unlock().then(response => {
                        if (response.data.success) {
                            this.navBack();
                        } else {
                            const message = 'Failed to unlock nonconformance.';
                            $log.error(message, response);
                            throw message;
                        }
                    });
                } else {
                    //      If the response success value is "F" then display the errorMessage value.
                    //          Do not navigate to the Nonconformance Status screen.
                    let message = '';
                    if (response.data.errorMessage) {
                        message = response.data.errorMessage;
                    } else {
                        message = response.data.message;
                    }
                    this.userMessage = `Error Message from server: ${message}`;
                    angular.element('#userMessage').modal('show');
                }
            });
        };

        this.clickSerialNumber = () => {
            $log.info('clickSerialNumber');
            // (serialNumbers, ncStatus, ncCreateObj)
            this.saveNonconformance()
                .then(response => {
                    this.navigateToSerialNumberList(this.currentLineLetterSerials, this.domain.nonconformCloseResponseDto.ncStatus, null);
                });
        };

        this.clickFirst = () => {
            $log.info('clickFirst');
            if (this.currentLineLetterIndex === 0) {
                // noop
            } else {
                //Save memotext on navigation between letters
                this.saveNonconformance()
                    .then(response => {
                        this.updateLineLetter(0);
                    }); 
            }
        };

        this.clickPrevious = () => {
            $log.info('clickPrevious');
            if (this.currentLineLetterIndex > 0) {
                //Save memotext on navigation between letters
                this.saveNonconformance()
                    .then(response => {
                        this.updateLineLetter(this.currentLineLetterIndex - 1);
                    }); 
            } else {
                // noop. the button should probably be disabled
            }
        };

        this.clickNext = () => {
            $log.info('clickNext');
            if (this.currentLineLetterIndex < this.lineLetters.length - 1) {
                //Save memotext on navigation between letters
                this.saveNonconformance()
                    .then(response => {
                        this.updateLineLetter(this.currentLineLetterIndex + 1);
                    });
            } else {
                // noop. the button should probably be disabled
            }
        };

        this.clickLast = () => {
            $log.info('clickLast');
            if (this.lineLetters.length - 1 === this.currentLineLetterIndex) {
                // noop
            } else {
                //Save memotext on navigation between letters
                this.saveNonconformance()
                    .then(response => {
                        this.updateLineLetter(this.lineLetters.length - 1);
                    });
            }
        };

        this.clickTaskPlan = () => {
            $log.info('clickTaskPlan');
            this.saveNonconformance()
                .then(isSaved => {
                    if (isSaved) {
                        this.navigateToTaskPlan(this.domain.nonconformCloseResponseDto, this.domain.nonconformanceListDto, this.recordIsViewOnly, null, null, this.currentLineLetter.ncLetter, this.currentLineLetter.lineNumber);
                    }
                });
        };

        this.updateLineLetter = (index) => {
            // todo add some error checking
            this.currentLineLetter = this.domain.nonconformCloseResponseDto.ncLineLetters[index];
            this.currentLineLetterIndex = index;

            $log.info('currentLineLetter and currentLineLetterIndex', [this.currentLineLetter, this.currentLineLetterIndex]);

            this.causeCode = this.currentLineLetter.causeCode;
            this.causeDescription = this.currentLineLetter.causeLongDesc;
            this.componentPart = this.currentLineLetter.dispPn;
            this.componentSerialNumber = this.currentLineLetter.dispPnSn;
            this.costOfQuality = this.currentLineLetter.costOfQuality;
            this.defectCode = this.currentLineLetter.defectCode;
            this.defectCodeDescription = this.currentLineLetter.defLongDesc;
            this.defectLocation = this.currentLineLetter.defectLocation;
            this.defectQuantity = this.currentLineLetter.defectQty;
            this.dispositionCauseDescription = this.currentLineLetter.disLongDesc;
            this.dispositionCode = this.currentLineLetter.disposition;
            this.letterCurrent = this.currentLineLetter.ncLetter + this.currentLineLetter.lineNumber;
            this.lhQuantity = this.currentLineLetter.lineQty;
            this.ncChild = this.currentLineLetter.childDocNcsn;
            this.physicalQuantity = this.currentLineLetter.physicalQty;
            this.referenceDesignator = this.currentLineLetter.referenceDesignator;
            this.status = this.currentLineLetter.childStatus;
            this.closureAttachSettings.attachmentGrp = this.currentLineLetter.attachmentGrp;
            this.dispositionAttachSettings.attachmentGrp = this.currentLineLetter.nclinedAttachmentGroup;
            this.descriptionAttachSettings.attachmentGrp = this.currentLineLetter.nclineAttachmentGrp;
            this.dispQty = this.currentLineLetter.dispQty;
            this.currentLineLetterSerials = this.currentLineLetter.serialNumbers;

            //Hide the "Task Plan" button if detailTaskPlanReq = 'F' 
            // TODO this needs to be updated when the nc line letter changes
            if (this.currentLineLetter.detailTaskPlanReq.toLowerCase() === 'f') {
                $log.info("Hide the 'Task Plan' button if detailTaskPlanReq = 'F'", [this.currentLineLetter.detailTaskPlanReq.toLowerCase()]);
                this.isTaskPlanHidden = true;
            } else {
                this.isTaskPlanHidden = false;
            }

            this.updateMemoFields();
        };

        this.goToDispositionManager = () => {
            this.navigateToDispositionManager($state.params.nonconformanceListDto, null, false, null, null);
        }

        this.updateMemoFields = () => {
            // TODO: these need to be updated when the line letters change
            //Closure Comments - Text - memo (text area) is lazy loaded with a server side call to getMemoText().
            //Pass in to the method the rStatus = 'A', mtsn = NCLetter.closeMtsn and 'NC' for the moduleType.
            const closureCommentsMemoRequest = new MemoRequestDto();

            closureCommentsMemoRequest.rStatus = 'A';
            closureCommentsMemoRequest.mtsn = this.currentLineLetter.closeMtsn || 0;
            closureCommentsMemoRequest.moduleType = 'NC';
            closureCommentsMemoRequest.businessUnit = this.userData.businessUnit;

            dataService.getMemo(closureCommentsMemoRequest)
                .then(result => {
                    this.closureComments = this.originalClosureComments = result.data.text;
                    $log.info('closureCommentsMemo', [closureCommentsMemoRequest, result]);
                });

            //Disposition Instructions - Text - memo (text area) is lazy loaded with a server side call to getMemoText().
            //Pass in to the method the rStatus = 'A', mtsn = NCLetter.dispMtsn and 'NC' for the moduleType.
            const dispositionInstructionsMemoRequest = new MemoRequestDto();
            dispositionInstructionsMemoRequest.rStatus = 'A';
            dispositionInstructionsMemoRequest.mtsn = this.currentLineLetter.dispMtsn || 0;
            dispositionInstructionsMemoRequest.moduleType = 'NC';
            dispositionInstructionsMemoRequest.businessUnit = this.userData.businessUnit;

            dataService.getMemo(dispositionInstructionsMemoRequest)
                .then(result => {
                    let htmlText = this.stripMetaTitleTag(result.data.memoHtml);
                    this.dispositionInstructions = htmlText;
                    $("#dispositionInstructionsMemo").html(this.dispositionInstructions);
                    $log.info('dispositionInstructionsMemo', [dispositionInstructionsMemoRequest, result]);
                });

            //Nonconformance Description - text - memo (text area) is lazy loaded with a server side call to getMemoText().
            //Pass in to the method the rStatus = 'A', mtsn = NCLetter.nclineMtsn and 'NC' for the moduleType.
            const nonconformanceDescriptionMemoRequest = new MemoRequestDto();
            nonconformanceDescriptionMemoRequest.rStatus = 'A';
            nonconformanceDescriptionMemoRequest.mtsn = this.currentLineLetter.nclineMtsn || 0;
            nonconformanceDescriptionMemoRequest.moduleType = 'NC';
            nonconformanceDescriptionMemoRequest.businessUnit = this.userData.businessUnit;

            dataService.getMemo(nonconformanceDescriptionMemoRequest)
                .then(result => {
                    let htmlText = this.stripMetaTitleTag(result.data.memoHtml);
                    this.ncDescription = htmlText;
                    $("#ncDescription").html(this.ncDescription);
                    $log.info('nonconformanceDescriptionMemo', [nonconformanceDescriptionMemoRequest, result]);
                });
        };
        this.clickHideMessage = () => {
            angular.element('#userMessage').modal('hide');
            if (this.focusId) { //JPC 4/11/16 ID#31953 set focus for validation.        
                $('#' + this.focusId).focus();
                this.focusId = "";
            }
        }
        //JPC 4/11/16 ID#31953 set red-borders on required fields using types/setup parameters and business rules. 
        this.setupRedborders = () => {
            let canEdit = !this.recordIsViewOnly;

            let r = this.domain.nonconformCloseResponseDto.ncType.mustEnterClosureComment != "N";
            this.validations.closureComments.required = r && canEdit;
        }
    }
    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
            this.clickSave(false);
        }
        if (eventType === "unloadHandler") {
            if (this.dispositionAttachSettings.viewingDoc || this.closureAttachSettings.viewingDoc || this.descriptionAttachSettings.viewingDoc) {
                this.dispositionAttachSettings.viewingDoc = false;
                this.closureAttachSettings.viewingDoc = false;
                this.descriptionAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                //There can be only one call to the server, so the unlock and logout will be done with the saveNonconformance call.
                this.saveNonconformance(true);  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
                doLogout = false;
            }
        }
        return doLogout;
    }
    stripMetaTitleTag(textHTML){
        let htmlText = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }
}

export default NcClosureController;
