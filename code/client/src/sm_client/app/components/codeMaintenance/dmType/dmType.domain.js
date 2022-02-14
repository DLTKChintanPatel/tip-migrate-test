
// LINT_TAG EDC389194F6AE3F5FD5BE974763288A7204E214DA92349F305C60BFCFFB1F29B
'use strict';
import $log from 'hlog';
import Enums from '../../common/enums';

class dmTypeDomain {
    constructor() {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.localizationService = {};
        this.dmType = {};
        this.editedDMType = {};
        this.dmTypeHist = {};
        this.dmTypeNameList = [];
        this.edited = false;
        this.saveDataDisable = true;
        this.dispositionCodeList = [];
        this.processReportList = [];
        this.causeCodeList = [];
        this.defectCodeList = [];
        this.disCodeList = [];
        this.originalGridData = [];
        this.dmTypeListGridData = [];
        this.validNotificationTemplate = true;
        this.allAttachmentBarSettings = [];
        this.saveDataWarningModalActive = false;
    }

    /**Call on new DM Type creation */
    setDefaults(userData) {
        this.dmType = {
            "dmTypePk":                  0,
            "dmTypeCode":                "",
            "typeDesc":                  "",
            "typeRestricted":            "R",
            "frequencyType":             null,
            "frequencyNumber":           null,
            "assignAuthOwner":           "O",
            "reqReviewScheduled":        "F",
            "alwViewObsDoc":             "P",
            "alwViewExpReviewDateDoc":   "M",
            "alwViewSupersededDoc":      "P",
            "promptForCommentsReassign": "F",
            "promptForCommentsReverse":  "F",
            "reassignResetEscalation":   "F",
            "escNotifyWe":               null,
            "escNotifyWa":               null,
            "escNotifyWr":               null,
            "escNotifyRel":              null,
            "escOverdueWe":              null,
            "escOverdueWa":              null,
            "escOverdueWr":              null,
            "escOverdueRel":             null,
            "revisedBy":                 userData.loginId,
            "revisionDate":              new Date(),
            "commentsMtsn":              null,
            "attachmentGrp":             0,
            "businessUnit":              userData.businessUnit,
            "revision":                  1,
            "enableLinkedPc":            "F",
            "appliesToDmViewer":         "F",
            "autoReleaseDoc":            "F",
            "autoLinkDoc":               "O",
            "autoAssignDocAuthor":       "F",
            "autoAssignDocOwner":        "",
            "alwVdFromWe":               "F",
            "alwVdFromApp":              "F",
            "alwVdFromWrel":             "F",
            "alwVdFromRel":              "F",
            "autoFillTitle":             "F",
            "autoSaveDoc":               "F",
            "autoProcessFromWe":         "F",
            "usingNcTrace":              "F",
            "forceReassignComment":      "F",
            "forceReverseComment":       "F",
            "forcePriorRevSuperseded":   "F",
            "rptHeader":                 null,
            "contractValidate":          "O",
            "projectValidate":           "O",
            "priorityValidate":          "O",
            "lockProjectFld":            "F",
            "lockContractFld":           "F",
            "lockPriorityFld":           "F",
            "pnValidate":                "O",
            "lockSupersededFld":         "F",
            "useAsFillInTemplate":       "F",
            "useDmTypeToCatRel":         "F",
            "activateSecdDocManagement": "F",
            "alwProcessPrimaryOnly":     "N",
            "alwReleaseSecdOnly":        "F",
            "lockReleaseSecdOnly":       "F",
            "alwEditPeriodicReview":     "M",
            "identifierValidate":        "F",
            "titleValidate":             "F",
            "referencedocValidate":      "F",
            "categoryValidate":          "O",
            "documentrevValidate":       "F",
            "factoryValidate":           "O",
            "editCommentsWoReverse":     "F",
            "editKeywordsWoReverse":     "F",
            "editParentdocWoReverse":    "F",
            "promptForCommentsStatus":   "F",
            "activateParallelEmails":    "F",
            "alwRvrsFromObs":            "F",
            "resetObsStatusToWe":        "F",
            "editTitleWoReverse":        "F",
            "editIdentifierWoReverse":   "F",
            "editAuthorWoReverse":       "F",
            "editOwnerWoReverse":        "F",
            "editDocRevisionWoReverse":  "F",
            "activeViewReleasedNoti":    "F",
            "requireCompleteCmRecord":   "F",
            "dmTypeExt":                 {
                "useEmailForDm":        userData.businessUnitObj.useEmailForDm,
                "notiTempltWarnUser":   'Default DM Escalation Template',
                "notiTempltEscalation": 'Default DM Escalation Template',
                "notiTempltReassigned": 'Default DM Notification Template',
                "requireCompleteCm":    'F',
                "programValidate":      "O",
                "lockProgramFld":       "F"
            }

        };
    }

    setDMType( dmType ) {
        this.dmType = dmType;
        this.dmTypeOriginal = angular.copy( dmType );
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }

    resetDMType() {
        this.dmType = angular.copy(this.dmTypeOriginal);
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
    }

    //used to set message on save
    setEditedDMType(param, value) {
        this.editedDMType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
    }

    setDMTypeAndEditedType(param, value) {
        this.dmType[param] = value;
        this.setEditedDMType(param, value);
    }

    //if a param change needs to be called outside the current controller, the method is extended here.
    //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    autoAssignTaskplanWclEdit() {
        if (this.dmType.autoAssignTaskplanWcl == 'F' && this.dmType.assignAuthorAfterTaskplan == 'T') {
            this.setDMTypeAndEditedType('assignAuthorAfterTaskplan', 'F');
        }
    }

    getSaveDMTypeReqDto() {
        let dmTypeReq = {};
        dmTypeReq.dmTypePk = this.dmType.dmTypePk ? this.dmType.dmTypePk : 0;
        dmTypeReq.typeCode = this.dmType.typeCode;
        dmTypeReq.typeRev = this.dmType.typeRev;
        dmTypeReq.businessUnit = this.dmType.businessUnit;
        for (var prop in this.dmType) {
            if (this.dmType[prop] != this.originalDMType[prop] ) {
                dmTypeReq[prop] = this.dmType[prop];
            }
        }
        let params = {
            "dmType":    dmTypeReq,
            "newDMType": dmTypeReq.dmTypePk ? false : true
        };
        return params;
    }

    saveDMTypeCallback( savedDMType, newDMType ) {
        this.dmType = savedDMType;
        if ( !newDMType ) {
            this.dmTypeListGridData[this.currentRecordIndex] = savedDMType;
        } else {
            this.dmTypeListGridData.push( savedDMType );
            this.currentRecordIndex = this.dmTypeListGridData.length - 1;
        }
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }

    static factory() {
        return new dmTypeDomain();
    }
}

export default dmTypeDomain;
