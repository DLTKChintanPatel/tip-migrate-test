// LINT_TAG 1B4D75B0DDB9B66C38604F19352304CC10E70292B5799E3FCF3E75A431C40B54
'use strict';
import $log from 'hlog';
import Enums from '../../common/enums';

class dmTypeDomain{
    constructor(){
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.dmType = {};
        this.originalDMType = {};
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

    }

    /**Call on new DM Type creation */
    setDefaults(userData){
        this.dmType = {
            "dmTypePk": 0,
            "dmTypeCode": "",
            "typeDesc": "",
            "typeRestricted": "R",
            "frequencyType": null,
            "frequencyNumber": null,
            "assignAuthOwner": "O",
            "reqReviewScheduled": "F",
            "alwViewObsDoc": "P",
            "alwViewExpReviewDateDoc": "M",
            "alwViewSupersededDoc": "P",
            "promptForCommentsReassign": "T",
            "promptForCommentsReverse": "T",
            "reassignResetEscalation": "F",
            "escNotifyWe": null,
            "escNotifyWa": null,
            "escNotifyWr": null,
            "escNotifyRel": null,
            "escOverdueWe": null,
            "escOverdueWa": null,
            "escOverdueWr": null,
            "escOverdueRel": null,
            "revisedBy": userData.loginId,
            "revisionDate": null,
            "commentsMtsn": null,
            "attachmentGrp": 0,
            "businessUnit": userData.businessUnit,
            "revision": 1,
            "enableLinkedPc": "F",
            "appliesToDmViewer": "F",
            "autoReleaseDoc": "F",
            "autoLinkDoc": "O",
            "autoAssignDocAuthor": "T",
            "autoAssignDocOwner": "",
            "alwVdFromWe": "T",
            "alwVdFromApp": "T",
            "alwVdFromWrel": "T",
            "alwVdFromRel": "T",
            "autoFillTitle": "T",
            "autoSaveDoc": "T",
            "autoProcessFromWe": "F",
            "usingNcTrace": "F",
            "forceReassignComment": "T",
            "forceReverseComment": "T",
            "forcePriorRevSuperseded": "T",
            "rptHeader": null,
            "contractValidate": "O",
            "projectValidate": "O",
            "priorityValidate": "O",
            "lockProjectFld": "F",
            "lockContractFld": "F",
            "lockPriorityFld": "F",
            "pnValidate": "O",
            "lockSupersededFld": "F",
            "useAsFillInTemplate": "T",
            "useDmTypeToCatRel": "T",
            "activateSecdDocManagement": "F",
            "alwProcessPrimaryOnly": "N",
            "alwReleaseSecdOnly": "F",
            "lockReleaseSecdOnly": "F",
            "alwEditPeriodicReview": "M",
            "identifierValidate": "F",
            "titleValidate": "T",
            "referencedocValidate": "F",
            "categoryValidate": "O",
            "documentrevValidate": "F",
            "factoryValidate": "O",
            "editCommentsWoReverse": "T",
            "editKeywordsWoReverse": "T",
            "editParentdocWoReverse": "T",
            "promptForCommentsStatus": "F",
            "activateParallelEmails": "F",
            "alwRvrsFromObs": "T",
            "resetObsStatusToWe": "F",
            "editTitleWoReverse": "T",
            "editIdentifierWoReverse": "T",
            "editAuthorWoReverse": "T",
            "editOwnerWoReverse": "T",
            "editDocRevisionWoReverse": "T",
            "activeViewReleasedNoti":"P"
        }
        this.originalDMType = {};
    }

    setDMType( dmType ) {
        this.dmType = dmType;
        this.originalDMType = angular.copy( dmType );
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }
    
    resetDMType(){
        if(this.originalDMType.typeCode != null){
            this.dmType = angular.copy(this.originalDMType);
        }else{
            this.dmType = {
                autoAssignTaskplanWcl: 'F'
            };
            this.setDefaults();
        }
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }
    //used to set message on save
    setEditedDMType(param, value){
        this.editedDMType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
    }

    setDMTypeAndEditedType(param, value){
        this.dmType[param] = value;
        this.setEditedDMType(param, value);
    }

    //if a param change needs to be called outside the current controller, the method is extended here.
    //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    autoAssignTaskplanWclEdit(){
        if(this.dmType.autoAssignTaskplanWcl == 'F' && this.dmType.assignAuthorAfterTaskplan == 'T'){
            this.setDMTypeAndEditedType('assignAuthorAfterTaskplan', 'F');
        }
    }

    getSaveDMTypeReqDto() {
        let dmTypeReq = {}
        dmTypeReq.dmTypePk = this.dmType.dmTypePk? this.dmType.dmTypePk : 0;
        dmTypeReq.typeCode = this.dmType.typeCode;
        dmTypeReq.typeRev = this.dmType.typeRev;
        dmTypeReq.businessUnit = this.dmType.businessUnit;
        for(var prop in this.dmType){
            if(this.dmType[prop] != this.originalDMType[prop] ){
                dmTypeReq[prop] = this.dmType[prop];
            }
        }
        let params = {
            dmType : dmTypeReq,
            newDMType: dmTypeReq.dmTypePk? false: true
        }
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