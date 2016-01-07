'use strict';
import $log from 'hlog';
import lodash from 'lodash';

import NonConformanceController from '../nonconformance.controller';

class NcClosureController extends NonConformanceController {
    constructor(dataService, $state, $q, domain) {
        super('ncclosure', dataService, $state, $q, domain);
        const ncList = $state.params && $state.params.data && $state.params.data.ncList || null;

        const user = dataService.getUser();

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
        //    "message": null,
        //    "ncnumber": "PD00000076",
        //    "nonconformPk": 5567,
        //    "ncsn": 76,
        //    "ncPn": "MK15000-1",
        //    "ncStatus": "CLS",
        //    "ncWhoResp": "jmw",
        //    "ncSummary": "Test Closed NC",
        //    "ncInspector": "jmw",
        //    "ncQtyNc": 1,
        //    "ncLotQty": 10,
        //    "ncQtyInsp": 1,
        //    "operationCode": "INSP",
        //    "stepOrder": 20,
        //    "stepOrderSub": 1,
        //    "ncCommodity": "MISC.MISC",
        //    "ncPartCriticality": "MBU PARTCRITCDE",
        //    "ncLocation": null,
        //    "workOrder": "JMW122715-10",
        //    "ncFactoryCode": "MBUFACTORY",
        //    "ncProgramcode": null,
        //    "highestLetter": "A1",
        //    "businessUnit": "ORA",
        //    "whoModified": "jmw",
        //    "dateModified": "2015-12-29",
        //    "nextEscDate": null,
        //    "lastEscLoginid": null,
        //    "revision": 6,
        //    "taskPlanComplete": "F",
        //    "ncLotControlled": "F",
        //    "escsn": 1,
        //    "ncDeptResp": null,
        //    "modLinkFrom": null,
        //    "modLInkSN": null,
        //    "secApprGroups": [
        //      "QE",
        //      "jmw"
        //    ],
        //    "ncLineLetters": [
        //      {
        //          "ncLetter": "A",
        //          "lineQty": 1,
        //          "defectQty": 1,
        //          "defectCode": "MBU",
        //          "defLongDesc": "MBU Defect",
        //          "processCode": null,
        //          "processDesc": null,
        //          "defectLocation": "MASTER DEFFECT LOCATION",
        //          "dispPn": null,
        //          "dispPnSn": null,
        //          "referenceDesignator": null,
        //          "childDocNcsn": null,
        //          "lineQty1": 1,
        //          "costOfQuality": null,
        //          "disposition": "ACC",
        //          "disLongDesc": "Always accept - MBU",
        //          "causeCode": "MWI",
        //          "causeLongDesc": "MWI test mbu bu",
        //          "detailTaskPlanReq": "F",
        //          "physicalQty": 1,
        //          "dispMtsn": 190,
        //          "closeMtsn": 191,
        //          "attachmentGrp": 0,
        //          "ncLineClsPk": 3173,
        //          "lineNumber": 1,
        //          "serialNumbers": [
        //            "MK90122"
        //          ],
        //          "nclineMtsn": 189,
        //          "nclineAttachmentGrp": 0,
        //          "nclinedAttachmentGroup": 0,
        //          "childStatus": null
        //      }
        //    ],
        //    "ncType": {
        //        "mustEnterClosureComment": "N",
        //        "autoCloseAfterTaskPlan": "T",
        //        "restrictCls": "F",
        //        "notifyAuthorWhenCls": "T"
        //    },
        //    "serialNumbers": [
        //      "MK90122"
        //    ],
        //    "allowEditKeyTaskData": "T",
        //    "allowDocumentCreation": "T",
        //    "alwReassign": "T",
        //    "allowProcWcl": "T"
        //}

        this.isProcessButtonDisabled = false;
        this.isTaskPlanHidden = false;
        this.isReassignDisabled = false;
        this.isProcessDisabled = false;

        dataService.nonconformanceClosureGet(ncList)
            .then(response => {
                //This screen is launched only from the Nonconformance Status Listing screen (issue 31165) when the user clicks on a row with an NC Status = ‘WCL’ or ‘CLS’.
                //The listing screen passes over the ncNumber and businessUnit of the selected row.
                //Using that data and the loginId & security groups from the current logged in user,
                //call the getNonconformanceClosureInfo server service and use the NonconformCloseResponseDTO to populate the screen .

                $log.info('getNonconformanceClosureInfo response', response);
                var data = response.data;
                var lineLetter = response.data.ncLineLetters[0];
                //Closure Comments Attach Bar - editable - NCLetter.attachmentGrp
                //Disposition Attach Bar - view only - NCLetter.nclinedAttachmentGroup
                //Nonconformance Description Attach Bar - standard - view only - NCLetter.nclineAttachmentGrp

                this.assignedTo = data.ncWhoResp || 'null';
                this.causeCode = lineLetter.causeCode || 'null';
                this.causeDescription = lineLetter.causeLongDesc || 'null';

                //Closure Comments - Text - memo (text area) is lazy loaded with a server side call to getMemoText().  Pass in to the method the rStatus = 'A', mtsn = NCLetter.closeMtsn and 'NC' for the moduleType.
                this.closureComments = null;

                this.componentPart = data.dispPn || 'null';
                this.componentSerialNumber = data.dispPnSn || 'null';
                this.costOfQuality = data.costOfQuality || 'null';
                this.defectCode = lineLetter.defectCode || 'null';
                this.defectCodeDescription = lineLetter.defLongDesc || 'null';
                this.defectLocation = lineLetter.defectLocation || 'null';
                this.defectQuantity = lineLetter.defectQty || 'null';
                this.dispositionCauseDescription = lineLetter.disLongDesc || 'null';
                this.dispositionCode = lineLetter.disposition || 'null';

                //Disposition Instructions - Text - memo (text area) is lazy loaded with a server side call to getMemoText().
                //  Pass in to the method the rStatus = 'A', mtsn = NCLetter.dispMtsn and 'NC' for the moduleType.
                // TODO
                this.dispositionInstructions = null;

                this.letterCurrent = lineLetter.ncLetter || 'null';
                this.letterHighest = lineLetter.highestLetter || 'null';
                this.lhQuantity = lineLetter.lineQty || 'null';
                this.ncChild = lineLetter.childDocNcsn || 'null';

                //Nonconformance Description - text - memo (text area) is lazy loaded with a server side call to getMemoText().
                //  Pass in to the method the rStatus = 'A', mtsn = NCLetter.nclineMtsn and 'NC' for the moduleType.
                // TODO
                this.ncDescription = null;

                this.ncNumber = data.ncnumber || 'null';
                this.ncQuantity = data.ncLotQty || 'null';
                this.ncStatus = data.ncStatus || 'null';
                this.physicalQuantity = lineLetter.physicalQty || 'null';
                this.referenceDesignator = lineLetter.referenceDesignator || 'null';
                this.status = lineLetter.childStatus || 'null';

                //If the Nonconformance is already closed, ncStatus = 'CLS' then disable the "Process" button.
                if (data.ncStatus.toLowerCase() === "cls") {
                    $log.info("If the Nonconformance is already closed, ncStatus = 'CLS' then disable the 'Process' button.");
                    this.isProcessButtonDisabled = true;
                } else {
                    $log.info("The Nonconformance is not closed so the 'Process' button is enabled.");
                    this.isProcessButtonDisabled = false;
                }

                //Hide the "Task Plan" button if detailTaskPlanReq = 'F' or if ncStatus = 'CLS'
                if (data.ncLineLetters[0].detailTaskPlanReq.toLowerCase() === 'f' || data.ncStatus.toLowerCase() === "cls") {
                    $log.info("Hide the 'Task Plan' button if detailTaskPlanReq = 'F' or if ncStatus = 'CLS'", [data.ncLineLetters[0].detailTaskPlanReq.toLowerCase(), data.ncStatus]);
                    this.isTaskPlanHidden = true;
                }else {
                    this.isTaskPlanHidden = false;
                }

                //The Closure Comments text area is editable
                //  if ncStatus = 'WCL' and NcTypeRec.restrictCls = 'F' and the ncWhoResp value is in the secApprGroups list.
                if (data.ncStatus.toLowerCase() === "wcl"
                    && data.ncType.restrictCls.toLowerCase() === 'f'
                    && lodash.includes(data.secApprGroups, data.ncWhoResp)) {
                    $log.info("The Closure Comments text area is NOT editable");
                    this.isClosureCommentsReadonly = true;
                } else {
                    $log.info("The Closure Comments text area is editable");
                    this.isClosureCommentsReadonly = false;
                }

                //The "Reassign" button is enabled if the same conditions are met and if alwReassign = 'T'.
                if (data.ncStatus.toLowerCase() === "wcl"
                    && data.ncType.restrictCls.toLowerCase() === 'f'
                    && lodash.includes(data.secApprGroups, data.ncWhoResp)
                    && data.alwReassign.toLowerCase() === 't') {
                    $log.info("The Reassign button is enabled");
                    this.isReassignDisabled = false;
                } else {
                    $log.info("The Reassign button is NOT enabled");
                    this.isReassignDisabled = true;
                }

                //The "Process" button is enabled if the same conditions are met and if allowProcWcl = 'T'.
                if (data.ncStatus.toLowerCase() === "wcl"
                    && data.ncType.restrictCls.toLowerCase() === 'f'
                    && lodash.includes(data.secApprGroups, data.ncWhoResp)
                    && data.allowProcWcl.toLowerCase() === 't') {
                    $log.info("The Process button is enabled");
                    this.isProcessDisabled = false;
                } else {
                    $log.info("The Process button is NOT enabled");
                    this.isProcessDisabled = true;
                }

                return response;
            }).then(response => {
                var loginId = dataService.getUser().getLoginId();
                var data = response.data;
                //Next Lock nonconformance record with the 'Nonconformances/Lock' server method.
                //Get the ncsn value from NonconformCloseResponseDTO response and loginId and businessUnit from the current logged in user.

                // nonconformanceLock(attachmentGrp, businessUnit, loginId, message, ncsn, ncnumber) {
                dataService.nonconformanceLock(null, data.businessUnit, loginId, data.message, data.ncsn, data.ncnumber)
                    .then(lockResponse => {
                        $log.info("nonconformanceLock", lockResponse);
                        if (lockResponse.data.success) {
                            $log.info("nonconformanceLock success", lockResponse);
                        } else {
                            $log.error("nonconformanceLock success", lockResponse);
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
            $state.go('app.nonconformance.ncheader');
        };
        this.clickSave = () => {
            $log.info('showclickSaveHeader');
            $state.go('app.nonconformance.nclist');
        };
        this.clickProcess = () => {
            $log.info('clickProcess');
            //When the user presses the "Process" button, call the ProcessToClose server method.
            //  If the response success value is "F" then display the errorMessage value.
            //      Do not navigate to the Nonconformance Status screen.
            //  If success = 'T' then,
            //      Unlock the nonconformance before
            //      navigating back to the Nonconformance Status list screen.


            //$state.go('app.nonconformance.ncsecuritygrouploginid');
        };
        this.clickAllocateDeallocate = () => {
            $log.info('clickAllocateDeallocate');
            $state.go('app.nonconformance.ncserialnumbersallocatecreate');
        };

        this.clickFirst = () => {
            $log.info('clickFirst');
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
            $log.info('clickCancel');
            $state.go('app.nonconformance.nctaskplan', { ncNumber: this.ncNumber, ncStatus: this.ncStatus, allowEditKeyTaskData: 'T' });
        };
    }
}

export default NcClosureController;
