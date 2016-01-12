'use strict';
import $log from 'hlog';
import lodash from 'lodash';

import NonConformanceController from '../nonconformance.controller';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceDto from '../../../common/dataservice/dataTransferObject/nonconformanceDto'
import NonconformCloseRequestDto from '../../../common/dataservice/dataTransferObject/nonconformCloseRequestDto'
import NonconformProcessToCloseRequestDto from '../../../common/dataservice/dataTransferObject/NonconformProcessToCloseRequestDto';

class NcClosureController extends NonConformanceController {
    constructor(dataService, $state, $q) {
        super('ncclosure', dataService, $state, $q);
        this.ncList = $state.params && $state.params.ncList || null;
        if (!this.ncList) {
            throw 'ncList is missing from the state params';
        }

        $log.info('ncList StateParam', this.ncList);

        this.nonconformanceDTO = null;
        this.currentLineLetter = null;
        this.currentLineLetterIndex = null;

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
        this.isClosureCommentsReadonly = true;

        //var request = {
        //    "ncNumber":"PD00000076",
        //    "businessUnit":"ORA",
        //    "masterBusinessUnit":"MBU",
        //    "loginId":"jmw",
        //    "ncsn":null,
        //    "securityGroups":["SUPERUSER"]
        //}

        //var response = {
        //    "allowDocumentCreation": "T",
        //    "allowEditKeyTaskData": "T",
        //    "allowProcWcl": "T"
        //    "alwReassign": "T",
        //    "businessUnit": "ORA",
        //    "dateModified": "2015-12-29",
        //    "escsn": 1,
        //    "highestLetter": "A1",
        //    "lastEscLoginid": null,
        //    "message": null,
        //    "modLinkFrom": null,
        //    "modLInkSN": null,
        //    "ncCommodity": "MISC.MISC",
        //    "ncDeptResp": null,
        //    "ncFactoryCode": "MBUFACTORY",
        //    "ncInspector": "jmw",
        //    "ncLocation": null,
        //    "ncLotControlled": "F",
        //    "ncLotQty": 10,
        //    "ncnumber": "PD00000076",
        //    "ncPartCriticality": "MBU PARTCRITCDE",
        //    "ncPn": "MK15000-1",
        //    "ncProgramcode": null,
        //    "ncQtyInsp": 1,
        //    "ncQtyNc": 1,
        //    "ncsn": 76,
        //    "ncStatus": "CLS",
        //    "ncSummary": "Test Closed NC",
        //    "ncWhoResp": "jmw",
        //    "nextEscDate": null,
        //    "nonconformPk": 5567,
        //    "operationCode": "INSP",
        //    "revision": 6,
        //    "stepOrder": 20,
        //    "stepOrderSub": 1,
        //    "taskPlanComplete": "F",
        //    "whoModified": "jmw",
        //    "workOrder": "JMW122715-10",
        //    "secApprGroups": [
        //      "QE",
        //      "jmw"
        //    ],
        //    "ncLineLetters": [
        //      {
        //          "attachmentGrp": 0,
        //          "causeCode": "MWI",
        //          "causeLongDesc": "MWI test mbu bu",
        //          "childDocNcsn": null,
        //          "childStatus": null
        //          "closeMtsn": 191,
        //          "costOfQuality": null,
        //          "defectCode": "MBU",
        //          "defectLocation": "MASTER DEFFECT LOCATION",
        //          "defectQty": 1,
        //          "defLongDesc": "MBU Defect",
        //          "detailTaskPlanReq": "F",
        //          "disLongDesc": "Always accept - MBU",
        //          "dispMtsn": 190,
        //          "disposition": "ACC",
        //          "dispPn": null,
        //          "dispPnSn": null,
        //          "lineNumber": 1,
        //          "lineQty": 1,
        //          "lineQty1": 1,
        //          "ncLetter": "A",
        //          "nclineAttachmentGrp": 0,
        //          "ncLineClsPk": 3173,
        //          "nclinedAttachmentGroup": 0,
        //          "nclineMtsn": 189,
        //          "physicalQty": 1,
        //          "processCode": null,
        //          "processDesc": null,
        //          "referenceDesignator": null,
        //          "serialNumbers": [
        //            "MK90122"
        //          ],
        //      }
        //    ],
        //    "ncType": {
        //        "autoCloseAfterTaskPlan": "T",
        //        "mustEnterClosureComment": "N",
        //        "notifyAuthorWhenCls": "T"
        //        "restrictCls": "F",
        //    },
        //    "serialNumbers": [
        //      "MK90122"
        //    ],
        //}

        this.isProcessButtonDisabled = false;
        this.isTaskPlanHidden = false;
        this.isReassignDisabled = false;
        this.isProcessDisabled = false;

        var nonconformCloseRequestDto = new NonconformCloseRequestDto();

        nonconformCloseRequestDto.businessUnit = this.userData.businessUnit;
        nonconformCloseRequestDto.loginId = this.userData.loginId;
        nonconformCloseRequestDto.masterBusinessUnit = this.userData.masterBusinessUnit;
        nonconformCloseRequestDto.ncNumber = this.ncList.ncnumber;
        nonconformCloseRequestDto.ncsn = null;
        nonconformCloseRequestDto.securityGroups = this.userData.securityGroups;


        dataService.nonconformanceClosureGet(nonconformCloseRequestDto)
            .then(response => {
                //This screen is launched only from the Nonconformance Status Listing screen (issue 31165) when the user clicks on a row with an NC Status = ‘WCL’ or ‘CLS’.
                //The listing screen passes over the ncNumber and businessUnit of the selected row.
                //Using that data and the loginId & security groups from the current logged in user,
                //call the getNonconformanceClosureInfo server service and use the NonconformCloseResponseDTO to populate the screen .
                this.nonconformanceDTO = response;

                $log.info('getNonconformanceClosureInfo response', response);
                var data = response.data;
                //Closure Comments Attach Bar - editable - NCLetter.attachmentGrp
                //Disposition Attach Bar - view only - NCLetter.nclinedAttachmentGroup
                //Nonconformance Description Attach Bar - standard - view only - NCLetter.nclineAttachmentGrp

                this.updateLineLetter(this.nonconformanceDTO.data.ncLineLetters[0]);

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
                var loginId = this.user.getLoginId();
                var data = this.nonconformanceDTO.data;
                //Next Lock nonconformance record with the 'Nonconformances/Lock' server method.
                //Get the ncsn value from NonconformCloseResponseDTO response and loginId and businessUnit from the current logged in user.

                // nonconformanceLock(attachmentGrp, businessUnit, loginId, message, ncsn, ncnumber) {
                return dataService.nonconformanceLock(null, data.businessUnit, loginId, data.message, data.ncsn, data.ncnumber)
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

        //If the web page receives a message via PostMessage() saying “iframe_close”  then the inspection state will be saved just as if the user pressed the "save" button.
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

        this.clickSave = () => {
            $log.info('showclickSaveHeader');
            this.navigateToList();
        };

        this.clickProcess = () => {
            $log.info('clickProcess');
            //When the user presses the "Process" button, call the ProcessToClose server method.
            //  If the response success value is "F" then display the errorMessage value.
            //      Do not navigate to the Nonconformance Status screen.
            //  If success = 'T' then,
            //      Unlock the nonconformance before
            //      navigating back to the Nonconformance Status list screen.
            //this.dataService.NonconformanceClosureProcessToClose

            var request = new NonconformProcessToCloseRequestDto();

            request.attachmentGrp = this.nonconformanceDTO.data.ncLineLetters[0].attachmentGrp;
            request.closeMtsn = this.nonconformanceDTO.data.ncLineLetters[0].closeMtsn;
            request.ncLineClsPk = this.nonconformanceDTO.data.ncLineLetters[0].ncLineClsPk;
            request.ncsn = this.nonconformanceDTO.data.ncsn;
            request.revision = this.nonconformanceDTO.data.revision;
            request.businessUnit = this.userData.businessUnit;
            request.closureText = null; // TODO
            request.isTextRevised = null; // TODO get memo
            request.loginId = this.userData.loginId;
            request.masterBusinessUnit = this.userData.data.masterBusinessUnit;
            request.message = this.nonconformanceDTO.data.message;
            request.ncInspector = this.nonconformanceDTO.data.ncInspector;
            request.ncStatus = this.nonconformanceDTO.data.ncStatus;
            request.ncWhoResp = this.nonconformanceDTO.data.ncWhoResp;
            request.notifyAuthorWhenCls = this.nonconformanceDTO.data.ncType.notifyAuthorWhenCls;
        };

        this.clickAllocateDeallocate = () => {
            $log.info('clickAllocateDeallocate');
            this.navigateToSerialNumbersAllocateCreate();
        };

        this.clickFirst = () => {
            $log.info('clickFirst', this.nonconformanceDTO);
            this.updateLineLetter(0);
        };

        this.clickPrevious = () => {
            $log.info('clickPrevious');
        };

        this.clickNext = () => {
            $log.info('clickNext');
        };

        this.clickLast = () => {
            $log.info('clickLast');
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
            this.navigateToTaskPlan(this.ncList, 'T');
        };

        this.updateLineLetter = (index) => {
            // todo add some error checking
            this.currentLineLetter = this.nonconformanceDTO.data.ncLineLetters[index];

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
            if (this.currentLineLetter.detailTaskPlanReq.toLowerCase() === 'f' || this.nonconformanceDTO.data.ncStatus.toLowerCase() === 'cls') {
                $log.info("Hide the 'Task Plan' button if detailTaskPlanReq = 'F' or if ncStatus = 'CLS'", [this.currentLineLetter.detailTaskPlanReq.toLowerCase(), this.nonconformanceDTO.data.ncStatus]);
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
            closureCommentsMemoRequest.mtsn = this.currentLineLetter.closeMtsn;
            closureCommentsMemoRequest.moduleType = 'NC';

            dataService.getMemo(closureCommentsMemoRequest)
                .then(result => {
                    this.closureComments = result.data.text || 'null';
                    $log.warn('closureCommentsMemo', [closureCommentsMemoRequest, result]);
                });

            //Disposition Instructions - Text - memo (text area) is lazy loaded with a server side call to getMemoText().
            //Pass in to the method the rStatus = 'A', mtsn = NCLetter.dispMtsn and 'NC' for the moduleType.
            const dispositionInstructionsMemoRequest = new MemoRequestDto();
            dispositionInstructionsMemoRequest.rStatus = 'A';
            dispositionInstructionsMemoRequest.mtsn = this.currentLineLetter.dispMtsn;
            dispositionInstructionsMemoRequest.moduleType = 'NC';

            dataService.getMemo(dispositionInstructionsMemoRequest)
                .then(result => {
                    this.dispositionInstructions = result.data.text || 'null';
                    $log.warn('dispositionInstructionsMemo', [dispositionInstructionsMemoRequest, result]);
                });

            //Nonconformance Description - text - memo (text area) is lazy loaded with a server side call to getMemoText().
            //Pass in to the method the rStatus = 'A', mtsn = NCLetter.nclineMtsn and 'NC' for the moduleType.
            const nonconformanceDescriptionMemoRequest = new MemoRequestDto();
            nonconformanceDescriptionMemoRequest.rStatus = 'A';
            nonconformanceDescriptionMemoRequest.mtsn = this.currentLineLetter.nclineMtsn;
            nonconformanceDescriptionMemoRequest.moduleType = 'NC';

            dataService.getMemo(nonconformanceDescriptionMemoRequest)
                .then(result => {
                    this.ncDescription = result.data.text || 'null';
                    $log.warn('nonconformanceDescriptionMemo', [nonconformanceDescriptionMemoRequest, result]);
                });
        };
    }
}

export default NcClosureController;
