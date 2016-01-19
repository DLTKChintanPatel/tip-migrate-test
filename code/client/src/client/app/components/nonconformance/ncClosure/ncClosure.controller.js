'use strict';
import $log from 'hlog';
import lodash from 'lodash';

import NonConformanceController from '../nonconformance.controller';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceDto from '../../../common/dataservice/dataTransferObject/nonconformanceDto'
import NonconformCloseRequestDto from '../../../common/dataservice/dataTransferObject/nonconformCloseRequestDto'
import NonconformProcessToCloseRequestDto from '../../../common/dataservice/dataTransferObject/NonconformProcessToCloseRequestDto';
import NonconformanceGetRequestDto from '../../../common/dataservice/dataTransferObject/NonconformanceGetRequestDto';
import NonconformCloseSaveRequestDto from '../../../common/dataservice/dataTransferObject/nonconformCloseSaveRequestDto';

class NcClosureController extends NonConformanceController {
    constructor(dataService, $state, $q) {
        super('ncclosure', dataService, $state, $q);
        this.ncList = $state.params && $state.params.ncList || null;
        this.nonconformCloseResponseDto = $state.params && $state.params.nonconformCloseResponseDto || null;
        if (!this.ncList) {
            $log.warn('ncList is missing from the state params');
        }

        if (!this.nonconformCloseResponseDto) {
            // might not actually need this...
            $log.warn('nonconformCloseResponseDto is missing from the state params');
        }

        if (!this.nonconformCloseResponseDto && !this.ncList) {
            throw "nonconformCloseResponseDto and ncList are missing from the NcClosureController state params. Can't load page";
        }

        $log.info('ncList StateParam', this.ncList);

        this.currentLineLetter = null;
        this.currentLineLetterIndex = null;
        this.lineLetters = [];

        this.user = dataService.getUser();
        this.userData = this.user.getUserData();

        this.ncNumber = null;
        this.ncQuantity = null;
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
        this.physicalQuantity = null;
        this.costOfQuality = null;
        this.dispositionCode = null;
        this.dispositionCauseDescription = null;
        this.causeCode = null;
        this.causeDescription = null;
        this.physicalQuantity = null;
        this.dispositionInstructions = null;

        this.closureComments = null;
        this.originalClosureComments = null;
        this.isClosureCommentsReadonly = true;

        this.isProcessButtonDisabled = false;
        this.isTaskPlanHidden = false;
        this.isReassignDisabled = false;
        this.isProcessDisabled = false;

        var nonconformCloseRequestDto = new NonconformCloseRequestDto();

        nonconformCloseRequestDto.businessUnit = this.userData.businessUnit;
        nonconformCloseRequestDto.loginId = this.userData.loginId;
        nonconformCloseRequestDto.masterBusinessUnit = this.userData.masterBusinessUnit;
        nonconformCloseRequestDto.ncNumber = this.ncList.ncnumber;
        nonconformCloseRequestDto.ncsn = this.ncList.ncsn;
        nonconformCloseRequestDto.securityGroups = this.userData.securityGroups;


        dataService.nonconformanceClosureGet(nonconformCloseRequestDto)
            .then(response => {
                //This screen is launched only from the Nonconformance Status Listing screen (issue 31165) when the user clicks on a row with an NC Status = �WCL� or �CLS�.
                //The listing screen passes over the ncNumber and businessUnit of the selected row.
                //Using that data and the loginId & security groups from the current logged in user,
                //call the getNonconformanceClosureInfo server service and use the NonconformCloseResponseDTO to populate the screen .
                this.nonconformCloseResponseDto = response;

                $log.info('getNonconformanceClosureInfo response', response);
                var data = response.data;
                //Closure Comments Attach Bar - editable - NCLetter.attachmentGrp
                //Disposition Attach Bar - view only - NCLetter.nclinedAttachmentGroup
                //Nonconformance Description Attach Bar - standard - view only - NCLetter.nclineAttachmentGrp

                if (this.nonconformCloseResponseDto.data.ncLineLetters.length > 0) {
                    this.lineLetters = this.nonconformCloseResponseDto.data.ncLineLetters;
                    this.currentLineLetterIndex = 0;
                    this.updateLineLetter(0);
                }

                this.assignedTo = data.ncWhoResp || 'null';
                this.letterHighest = data.highestLetter || 'null';
                this.ncNumber = data.ncnumber || 'null';
                this.ncQuantity = data.ncLotQty || 'null';
                this.ncStatus = data.ncStatus || 'null';

                //If the Nonconformance is already closed, ncStatus = 'CLS' then disable the "Process" button.
                if (data.ncStatus.toLowerCase() === 'cls') {
                    $log.info("If the Nonconformance is already closed, ncStatus = 'CLS' then disable the 'Process' button.");
                    this.isProcessButtonDisabled = true;
                } else {
                    $log.info("The Nonconformance is not closed so the 'Process' button is enabled.");
                    this.isProcessButtonDisabled = false;
                }

                //The Closure Comments text area is editable
                //  if ncStatus = 'WCL' and NcTypeRec.restrictCls = 'F' and the ncWhoResp value is in the secApprGroups list.
                if (data.ncStatus.toLowerCase() === 'wcl'
                    && data.ncType.restrictCls.toLowerCase() === 'f'
                    && lodash.includes(data.secApprGroups, data.ncWhoResp)) {
                    $log.info('The Closure Comments text area is NOT editable');
                    this.isClosureCommentsReadonly = true;
                } else {
                    $log.info('The Closure Comments text area is editable');
                    this.isClosureCommentsReadonly = false;
                }

                //The "Reassign" button is enabled if the same conditions are met and if alwReassign = 'T'.
                if (data.ncStatus.toLowerCase() === 'wcl'
                    && data.ncType.restrictCls.toLowerCase() === 'f'
                    && lodash.includes(data.secApprGroups, data.ncWhoResp)
                    && data.alwReassign.toLowerCase() === 't') {
                    $log.info('The Reassign button is enabled');
                    this.isReassignDisabled = false;
                } else {
                    $log.info('The Reassign button is NOT enabled');
                    this.isReassignDisabled = true;
                }

                //The "Process" button is enabled if the same conditions are met and if allowProcWcl = 'T'.
                if (data.ncStatus.toLowerCase() === 'wcl'
                    && data.ncType.restrictCls.toLowerCase() === 'f'
                    && lodash.includes(data.secApprGroups, data.ncWhoResp)
                    && data.allowProcWcl.toLowerCase() === 't') {
                    $log.info('The Process button is enabled');
                    this.isProcessDisabled = false;
                } else {
                    $log.info('The Process button is NOT enabled');
                    this.isProcessDisabled = true;
                }

                return response;
            }).then(response => {
                this.updateMemoFields();
            })
            .then(response => {
                //var loginId = this.user.getLoginId();
                //var data = this.nonconformCloseResponseDto.data;
                //Next Lock nonconformance record with the 'Nonconformances/Lock' server method.
                //Get the ncsn value from NonconformCloseResponseDTO response and loginId and businessUnit from the current logged in user.

                var request = new NonconformanceGetRequestDto();

                request.ncsn = this.nonconformCloseResponseDto.data.ncsn;
                request.ncnumber = this.ncList.ncnumber;
                request.loginId = this.userData.loginId;
                request.businessUnit = this.userData.businessUnit;

                return dataService.nonconformanceLock(request)
                    .then(lockResponse => {
                        $log.info('nonconformanceLock', lockResponse);
                        if (lockResponse.data.success) {
                            $log.info('nonconformanceLock success', lockResponse);
                        } else {
                            // TODO not sure what to do if we are unable to obtain a lock
                            $log.error('nonconformanceLock error', lockResponse);
                        }

                        return lockResponse;
                    });
            });


        //When the user clicks the Task Plan button, completes the Tasks and navigates back to this screen, the Task Plan screen returns a value indicating if the Tasks were completed (e.x. taskPlanComplete = true).
        //If the task are completed and autoCloseAfterTaskPlan = 'T' then process the noconformance to close by executing the actions when the user presses the "Process" button.

        //Store a copy of the ncWhoResp value.
        //Reassign returns a loginId and a department string value.
        //If these values are not blank then set ncWhoResp = loginId and ncDeptResp = department.
        //If the loginId <> the copy of ncWhoResp value then set lastEscLoginid blank and set escsn = 0.
        //When the user presses the "Save" button or navigates to another NC Letter using the navigation arrows, any pending changes to the Closure Comments text area need to be saved and the Nonconformance unlocked.
        //Call the NonconformanceCloseSave server method.

        //Update the revision field with the revision response value and update the Closure Comments text area using the closeMtsn return value.
        //Unlock the nonconformance before navigating back to the Nonconformance Status list screen.

        //If the web page receives a message via PostMessage() saying �iframe_close�  then the inspection state will be saved just as if the user pressed the "save" button.
        //In this in case the host system is closing the iframe suddenly for some reason.

        this.clickReassign = () => {
            $log.info('clickReassign');
            //When the user presses the "Reassign" button they are navigated to the reassign screen.
            this.navigateToReassign(null);
        };

        this.clickShowHeader = () => {
            $log.info('clickShowHeader');
            this.navToShowHeader();
        };

        this.saveNonconformance = () => {
            //  When the user presses the "Save" button or navigates to another NC Letter using the navigation arrows,
            //      any pending changes to the Closure Comments text area need to be saved and
            //      the Nonconformance unlocked.
            var deferred = this.$q.defer();

            var isTextRevised = (this.closureComments !== this.originalClosureComments);
            if (isTextRevised) {
                const nonconformCloseSaveRequestDto = new NonconformCloseSaveRequestDto();
                nonconformCloseSaveRequestDto.attachmentGrp = this.currentLineLetter.attachmentGrp;
                nonconformCloseSaveRequestDto.businessUnit = this.userData.businessUnit;
                nonconformCloseSaveRequestDto.closeMtsn = this.currentLineLetter.closeMtsn;
                nonconformCloseSaveRequestDto.closureText = this.closureComments === 'null' ? '' : this.closureComments;
                nonconformCloseSaveRequestDto.isTextRevised = isTextRevised;
                nonconformCloseSaveRequestDto.loginId = this.userData.loginId;
                nonconformCloseSaveRequestDto.ncLineClsPk = this.currentLineLetter.ncLineClsPk;
                nonconformCloseSaveRequestDto.ncsn = this.nonconformCloseResponseDto.data.ncsn;
                nonconformCloseSaveRequestDto.revision = this.nonconformCloseResponseDto.data.revision;

                dataService.nonconformanceClosureSave(nonconformCloseSaveRequestDto)
                    .then(response => {
                        //  Call the NonconformanceCloseSave server method.
                        //  Update the revision field with the revision response value and
                        //      THERE IS NO REVISION FIELD ON THE SCREEN it is only in the DTO
                        //  update the Closure Comments text area using the closeMtsn return value.
                        //  Unlock the nonconformance before navigating back to the Nonconformance Status list screen.
                        if (response.data && response.data.success && response.data.success.toLowerCase() === 't') {
                            this.nonconformCloseResponseDto.data.revision = response.revision;
                            this.closureComments = response.closeMtsn;
                            deferred.resolve(true);
                        } else {
                            if (response.data.errorMessage) {
                                //    errorMessage: "TaskPlan is not complete"
                                window.alert(`Error message: ${response.data.errorMessage}`);
                                deferred.resolve(false);
                            }
                        }
                    });
            } else {
                deferred.resolve(false);
            }

            return deferred.promise;
        };

        this.clickSave = () => {
            $log.info('click Save');
            this.saveNonconformance()
                .then(isSaved => {
                    // NonconformCloseSaveResponseDTO
                    //String message;
                    //private long closeMtsn;
                    //private long revision;
                    // TODO check the save Response
                    if (isSaved) {
                        // this may or may not contain an error.
                        // who knows. It might say SUCCESS!!!
                        // no way to tell.

                        this.unlock()
                            .then(unlockResponse => {
                                if (unlockResponse.data.success) {
                                    this.navigateToList();
                                } else {
                                    $log.error(unlockResponse.data.message);
                                }
                            });
                    } else {
                        // if it didn't save then...
                        // reset to dto? who knows.
                    }
                });
        };

        this.processNonconformance = () => {
            //  When the user presses the "Process" button,
            //  call the ProcessToClose server method.

            var request = new NonconformProcessToCloseRequestDto();

            request.attachmentGrp = this.currentLineLetter.attachmentGrp;
            request.businessUnit = this.userData.businessUnit;
            request.closeMtsn = this.currentLineLetter.closeMtsn;
            request.closureText = this.closureComments === 'null' ? '' : this.closureComments;
            request.isTextRevised = (this.closureComments !== this.originalClosureComments);
            request.loginId = this.userData.loginId;
            request.masterBusinessUnit = this.userData.masterBusinessUnit;
            request.message = this.nonconformCloseResponseDto.data.message;
            request.ncInspector = this.nonconformCloseResponseDto.data.ncInspector;
            request.ncLineClsPk = this.currentLineLetter.ncLineClsPk;
            request.ncsn = this.nonconformCloseResponseDto.data.ncsn;
            request.ncStatus = this.nonconformCloseResponseDto.data.ncStatus;
            request.ncWhoResp = this.nonconformCloseResponseDto.data.ncWhoResp;
            request.revision = this.nonconformCloseResponseDto.data.revision;


            request.notifyAuthorWhenCls = this.nonconformCloseResponseDto.data.ncType.notifyAuthorWhenCls;
            $log.info('processNonconformance request', request);

            return dataService.NonconformanceClosureProcessToClose(request);
        };

        this.unlock = () => {
            const request = new NonconformanceGetRequestDto();
            request.ncsn = null;
            request.ncnumber = this.ncList.ncnumber;
            request.loginId = this.userData.loginId;
            request.businessUnit = this.userData.businessUnit;
            $log.info('nonconformanceUnlock request', request);
            return dataService.nonconformanceUnlock(request);
        };

        this.clickProcess = () => {
            $log.info('clickProcess');
            this.processNonconformance().then(response => {
                $log.info('NonconformanceClosureProcessToClose response: ', response);
                if (response.data.success && response.data.success.toLowerCase() === 't') {
                    //      If success = 'T' then, Unlock the nonconformance before navigating back to the Nonconformance Status list screen.
                    this.unlock().then(response => {
                        if (response.data.success) {
                            this.navigateToList();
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
                    window.alert(`Error Message from server: ${message}`);
                }
            });
        };

        this.clickAllocateDeallocate = () => {
            $log.info('clickAllocateDeallocate');
            this.navigateToSerialNumbersAllocateCreate();
        };

        this.clickFirst = () => {
            $log.info('clickFirst');
            if (this.currentLineLetterIndex === 0) {
                // noop
            } else {
                this.updateLineLetter(0);
            }
        };

        this.clickPrevious = () => {
            $log.info('clickPrevious');
            if (this.currentLineLetterIndex > 0) {
                this.updateLineLetter(this.currentLineLetterIndex - 1);
            } else {
                // noop. the button should probably be disabled
            }
        };

        this.clickNext = () => {
            $log.info('clickNext');
            if (this.currentLineLetterIndex < this.lineLetters.length - 1) {
                this.updateLineLetter(this.currentLineLetterIndex + 1);
            } else {
                // noop. the button should probably be disabled
            }
        };

        this.clickLast = () => {
            $log.info('clickLast');
            if (this.lineLetters.length - 1 === this.currentLineLetterIndex) {
                // noop
            } else {
                this.updateLineLetter(this.lineLetters.length - 1);
            }
        };

        this.clickAdd = () => {
            $log.info('clickAdd');
        };

        this.clickDelete = () => {
            $log.info('clickDelete');
        };

        this.clickCancel = () => {
            $log.info('clickCancel');
        };

        this.clickTaskPlan = () => {
            $log.info('clickTaskPlan');
            this.navigateToTaskPlan(this.nonconformCloseResponseDto);
        };

        this.updateLineLetter = (index) => {
            // todo add some error checking
            this.currentLineLetter = this.nonconformCloseResponseDto.data.ncLineLetters[index];
            this.currentLineLetterIndex = index;

            $log.info('currentLineLetter and currentLineLetterIndex', [this.currentLineLetter, this.currentLineLetterIndex]);

            this.causeCode = this.currentLineLetter.causeCode || 'null';
            this.causeDescription = this.currentLineLetter.causeLongDesc || 'null';
            this.componentPart = this.currentLineLetter.dispPn || 'null';
            this.componentSerialNumber = this.currentLineLetter.dispPnSn || 'null';
            this.costOfQuality = this.currentLineLetter.costOfQuality || 'null';
            this.defectCode = this.currentLineLetter.defectCode || 'null';
            this.defectCodeDescription = this.currentLineLetter.defLongDesc || 'null';
            this.defectLocation = this.currentLineLetter.defectLocation || 'null';
            this.defectQuantity = this.currentLineLetter.defectQty || 'null';
            this.dispositionCauseDescription = this.currentLineLetter.disLongDesc || 'null';
            this.dispositionCode = this.currentLineLetter.disposition || 'null';
            this.letterCurrent = this.currentLineLetter.ncLetter || 'null';
            this.lhQuantity = this.currentLineLetter.lineQty || 'null';
            this.ncChild = this.currentLineLetter.childDocNcsn || 'null';
            this.physicalQuantity = this.currentLineLetter.physicalQty || 'null';
            this.referenceDesignator = this.currentLineLetter.referenceDesignator || 'null';
            this.status = this.currentLineLetter.childStatus || 'null';

            //Hide the "Task Plan" button if detailTaskPlanReq = 'F' or if ncStatus = 'CLS'
            // TODO this needs to be updated when the nc line letter changes
            if (this.currentLineLetter.detailTaskPlanReq.toLowerCase() === 'f' || this.nonconformCloseResponseDto.data.ncStatus.toLowerCase() === 'cls') {
                $log.info("Hide the 'Task Plan' button if detailTaskPlanReq = 'F' or if ncStatus = 'CLS'", [this.currentLineLetter.detailTaskPlanReq.toLowerCase(), this.nonconformCloseResponseDto.data.ncStatus]);
                this.isTaskPlanHidden = true;
            } else {
                this.isTaskPlanHidden = false;
            }

            this.updateMemoFields();
        };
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
                    this.closureComments = this.originalClosureComments = result.data.text || 'null';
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
                    this.dispositionInstructions = result.data.text || 'null';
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
                    this.ncDescription = result.data.text || 'null';
                    $log.info('nonconformanceDescriptionMemo', [nonconformanceDescriptionMemoRequest, result]);
                });
        };
    }
}

export default NcClosureController;
