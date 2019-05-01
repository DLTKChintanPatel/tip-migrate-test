// LINT_TAG 18C3EE9A28F546102F73C296CB36156B3F857921726D6FCFC7FC6A678041A360
'use strict';
import $log from 'hlog';
import Enums from '../../common/enums';

class gtTypeDomain{
    constructor(){
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.gtType = {};
        this.originalGTType = {};
        this.editedGTType = {};
        this.gtTypeHist = {};
        this.gtTypeNameList = [];
        this.edited = false;
        this.dispositionCodeList = [];
        this.processReportList = [];
        this.causeCodeList = [];
        this.defectCodeList = [];
        this.disCodeList = [];
        this.originalGridData = [];
        this.gtTypeListGridData = [];

    }

    /**Call on new DM Type creation */
    setDefaults(userData){
        this.gtType = {
            "gtTypePk": 0,
            "typeCode": "",
            "typeRev": 1,
            "typeDesc": "",
            "typeOrder": null,
            "typeAdmin": null,
            "maintScreen": 0,
            "typePrePopup": 0,
            "typeDisPopup": 0,
            "typePurchPopup": 0,
            "purchPopupScreen": "C",
            "typeClsPopup": 0,
            "typeCaPopup": 0,
            "typeQePre": null,
            "typeQeDis": null,
            "typeQeAppr": null,
            "typeSrClass": "P",
            "dfltApprGrpWpd": null,
            "activatePre": "F",
            "activateNca": "F",
            "activateDis": "F",
            "activateApp": "F",
            "activateCls": "F",
            "activateSpr": "F",
            "dfltApprGrpWcl": null,
            "typeSrRate": "F",
            "typeSpecTitle": null,
            "revDate": null,
            "whoModified": userData.loginId,
            "pnValidate": "O",
            "projectValidate": "O",
            "priorityValidate": "O",
            "snValidate": "O",
            "wcValidate": "O",
            "woValidate": "O",
            "lockProjectFld": "F",
            "lockContractFld": "F",
            "lockPriorityFld": "F",
            "lockDateCreFld": "F",
            "lockBuyerFld": "F",
            "lockProgramFld": "F",
            "lockPnFldSpr": "F",
            "lockPnFldGen": "F",
            "lockPoFld": "F",
            "lockSupplierFld": "F",
            "lockWorkCntrFld": "F",
            "alwVdFromPre": "T",
            "alwVdFromSpr": "T",
            "alwVdFromCca": "T",
            "alwVdFromDis": "T",
            "alwVdFromApp": "T",
            "alwVdFromWcl": "T",
            "alwVdFromCls": "T",
            "fillCcSpr": "F",
            "fillDisSpr": "F",
            "fillCcWpd": "F",
            "fillDisWpd": "F",
            "historyDuration": 0,
            "dfltSupvr": null,
            "forceCcPre": null,
            "forceDisPre": null,
            "verifyLIC": null,
            "dfltApprGrpWca": null,
            "ncrGenrateDflt": null,
            "pventClsWOpnCa": "F",
            "moveCcaToCls": "F",
            "whoAssignBy": null,
            "pcAsPlanCode": null,
            "ncShowCcDesc": "F",
            "ncShowCaDesc": "F",
            "ncShowDisDesc": "F",
            "usingCaTrace": "F",
            "alwRvrsFromCls": "F",
            "factryCdValidate": "O",
            "alwVdFromNew": "T",
            "childDocType": null,
            "fillDefNew": "F",
            "fillDisNew": "T",
            "fillCcNew": "F",
            "fillDefWpd": "F",
            "fillDefSpr": "F",
            "fillCcWca": "F",
            "fillCaWca": "F",
            "fillCcWd": "F",
            "fillDisWd": "F",
            "lockNcLotQty": "F",
            "multiSnCls": "F",
            "autoProcessCls": "F",
            "restrictCls": "F",
            "dfltApprGrpWd": null,
            "rvrsCmntPrmpt": "F",
            "useCcToTypeRel": "F",
            "useFactoryToDef": "F",
            "frcCmpltPrePop": "F",
            "frcCmpltCaPop": "F",
            "frcCmpltDisPop": "F",
            "frcCmpltClsPop": "F",
            "forceDefectQty": "F",
            "frcCmpltNewPop": "F",
            "typeIdnPopup": 0,
            "frcCmpltIdnPop": "F",
            "frcDsplyIdnPop": "F",
            "frcDsplyPrePop": "F",
            "frcDsplyCaPop": "F",
            "frcDsplyDisPop": "F",
            "frcDsplyClsPop": "F",
            "useFctryStdDsp": "F",
            "mfgValidate": "O",
            "lockMfgFld": "F",
            "escNotifyNew": null,
            "escOverdueNew": null,
            "escNotifySpr": null,
            "escOverdueSpr": null,
            "escNotifyWca": null,
            "escOverdueWca": null,
            "escNotifyWpd": null,
            "escOverdueWpd": null,
            "escNotifyWd": null,
            "escOverdueWd": null,
            "escNotifyWa": null,
            "escOverdueWa": null,
            "escNotifyWcl": null,
            "escOverdueWcl": null,
            "reasCmntPrmpt": "F",
            "operValidate": "O",
            "lockOperFld": "F",
            "ncShowDefDesc": "F",
            "lockPlannerFld": "F",
            "appliesToAm": "T",
            "appliesToCa": "T",
            "appliesToGt": "T",
            "appliesToIp": "T",
            "appliesToNc": "T",
            "appliesToRi": "F",
            "appliesToSn": "T",
            "appliesToSpc": "T",
            "programValidate": "O",
            "printIdnPop": "F",
            "printPrePop": "F",
            "printCaPop": "F",
            "printDisPop": "F",
            "printClsPop": "F",
            "printPurPop": "F",
            "printLabels": "F",
            "processValidate": "O",
            "lockProcessFld": "F",
            "useDefToTypRel": "F",
            "useDisToTypRel": "F",
            "useSerialFromSn": "T",
            "locationValidate": "O",
            "lockLocationFld": "F",
            "businessUnit": userData.businessUnit,
            "allowZeroSplit": "F",
            "useDefectLocRel": "F",
            "fillDefLocNew": "F",
            "fillDefLocWpd": "F",
            "fillDefLocSpr": "F",
            "defLocValidate": "O",
            "lockDefLocFld": "F",
            "dispPnValidate": "O",
            "lockDispPnFld": "F",
            "forceNcSummary": "F",
            "appliesToCh": "T",
            "srUseGTTypeStatus": "WCL",
            "srCauseCodeUsedFromTab": "D",
            "customerNumberValidate": "O",
            "lockCustomerNumber": "F",
            "resetEscIfReassign": "F",
            "appliesToMultipleNc": "F",
            "useContractToLocation": "F",
            "useContractToProgram": "F",
            "appliesToMassProcess": "F",
            "appliesToMassReverse": "F",
            "appliesToExternal": "T",
            "autoAssignAuthorSpr": "F",
            "autoAssignAuthorWca": "F",
            "autoAssignAuthorWpd": "F",
            "autoAssignAuthorWd": "F",
            "autoAssignAuthorWa": "F",
            "autoAssignAuthorWcl": "F",
            "alwChargeSupplierCauseCode": "F",
            "buyerValidate": "O",
            "plannerValidate": "O",
            "drawingNumValidate": "O",
            "drawingRevValidate": "O",
            "lotNumValidate": "O",
            "enditemSnValidate": "O",
            "supplierPartValidate": "O",
            "forceSerialUse": "T",
            "unlockWoFromSn": "F",
            "editDefectOnCreateTab": "F",
            "editCauseOnCreateTab": "F",
            "editDispOnCreateTab": "F",
            "editCauseOnCauseTab": "F",
            "editCauseDescOnCauseTab": "F",
            "editCauseOnDispTab": "F",
            "editDispOnDispTab": "F",
            "editDispInstOnDispTab": "F",
            "commentsMtsn": 0,
            "attachmentGrp": 0,
            "forceCompletedRouteSteps": "F",
            "lockDueDate": "F",
            "useFactoryToOperation": "F",
            "editSupplierWoReverse": "F",
            "useTypeToCaTypeRel": "F",
            "editNcDescOnCreateTab": "F",
            "forceProcessPre": null,
            "fillPcNew": "F",
            "fillPcWpd": "F",
            "fillPcSpr": "F",
            "editProcessOnCreateTab": "F",
            "forceCostOfQuality": "F",
            "poNumberValidate": "O",
            "lockPoLineFld": "F",
            "notifyPriorSnPnUsage": "F",
            "dfltSupvrCc": null,
            "dfltApprGrpWcaCc": null,
            "dfltApprGrpWpdCc": null,
            "dfltApprGrpWdCc": null,
            "dfltApprGrpWclCc": null,
            "enablePartCostEvaluation": "F",
            "requireScrapCaAtStatus": "NEW",
            "pieceCostUsed": "TP",
            "partCost": null,
            "appliesToSampling": "F",
            "appliesToPs": "T",
            "validateFracasIdentifier": "O",
            "useProjectToProgram": "F",
            "mustEnterNonconformDesc": "N",
            "editPopupWoReverseId": "F",
            "editPopupWoReverseWpd": "F",
            "editPopupWoReverseWca": "F",
            "editPopupWoReverseWd": "F",
            "editNcPriorityWoReverse": "F",
            "editCaOnCauseTab": "F",
            "editCaDescOnCauseTab": "F",
            "autoAssignBuyerSpr": "F",
            "autoAssignBuyerWca": "F",
            "autoAssignBuyerWpd": "F",
            "autoAssignBuyerWd": "F",
            "autoAssignBuyerWa": "F",
            "autoAssignBuyerWcl": "F",
            "autoAssignPlannerSpr": "F",
            "autoAssignPlannerWca": "F",
            "autoAssignPlannerWpd": "F",
            "autoAssignPlannerWd": "F",
            "autoAssignPlannerWa": "F",
            "autoAssignPlannerWcl": "F",
            "allowCaAssociation": "F",
            "editFactoryWoReverse": "F",
            "allowConfigUpdateRr": "F",
            "allowConfigUpdateNew": "F",
            "allowConfigUpdateWd": "F",
            "allowConfigUpdateWcl": "F",
            "allowPopupPrinting": "T",
            "lockSiteCode": "F",
            "editProcessCodeWoReverse": "F",
            "activateTaskPlanningDis": "F",
            "siteCodeValidate": "O",
            "heatCodeValidate": "O",
            "traceCodeValidate": "O",
            "custNcNumberValidate": "O",
            "failureChainValidate": "O",
            "refDocValidate": "O",
            "appliesToDm": "T",
            "forceReassignComment": "F",
            "forceReverseComment": "F",
            "forceLotCode": "F",
            "forcePartRevision": "F",
            "allowPortalViewWoCause": "F",
            "useDefaultIdent": "T",
            "partCriticalityValidate": "O",
            "lockPartCriticality": "F",
            "useProcessToDefect": "F",
            "reqTaskActionDueDate": "T",
            "statusForTaskEmail": "P",
            "sendTaskEmailAssigned": "T",
            "sendTaskEmailApproved": "F",
            "sendTaskEmailPrior": "F",
            "taskEscNotify": null,
            "taskEscOverdue": null,
            "mustEnterClosureComment": "N",
            "classKGTType": "F",
            "mustEnterTaskResults": "N",
            "partFamilyValidate": "O",
            "useRefdesigCompFromBom": "F",
            "lockWorkSupervisorFld": "F",
            "workSupervisorValidate": "O",
            "promptForTraceability": "T",
            "excessiveReworkGTType": "F",
            "excessiveDeliddingGTType": "F",
            "forceInspectQty": "F",
            "preventDispUseIfRework": "N",
            "physicalAccountability": "F",
            "prevCloseNotCheckedIn": "N",
            "allowConfigUpdateWo": "F",
            "manPartNumValidate": "O",
            "productGroupValidate": "O",
            "productSubGroupValidate": "O",
            "autofillNcdescWithSummary": "F",
            "autoAssignTaskplanWcl": "F",
            "allowMultipleWorkOrders": "F",
            "allowMultipleReceivers": "F",
            "useProgramToProject": "F",
            "assignAuthorAfterTaskplan": "F",
            "mslLevelValidate": "O",
            "unitOfMeasureValidate": "O",
            "salesOrdNumValidate": "O",
            "salesOrdLineNumValidate": "O",
            "notifyAuthorWhenCls": "F",
            "forceReferenceDoc": "F",
            "forceDrawingNum": "F",
            "forceDrawingRev": "F",
            "forceMatchingPart": "N",
            "autoCloseAfterTaskPlan": "F",
            "activateGtFieldSection": "F",
            "gageValidate": "O",
            "lockGageCode": "F",
            "forceReferenceDesig": "F",
            "editProgramCodeWoReverse": "F",
            "restrictTaskComplete": "F",
            "reqAssignBeforeComplete": "N",
            "applyTaskPlanToEntireNc": "F",
            "applyWclComntToEntireNc": "F",
            "invokeTraceControl": "N",
            "activateMultiWoSnInt": "F",
            "adjustNcQtyToWoQty": "F",
            "autoAllocateWoSn": "F",
            "activateMultiRecTraceInt": "F",
            "adjustNcQtyToRiQty": "F",
            "autoAllocateRiSnTrace": "F",
            "activateParallelEmails": "F",
            "bypassStatusWa": "F",
            "consolidateTaskPlan": "F",
            "allowMultiIpPopulate": "F",
            "manageNcApprovedDevice": "F",
            "editDefectLocOnCreateTab": "F",
            "autoAllocateSnAtWcl": "T",
            "stepOrderValidate": "O",
            "stepOrderSubValidate": "O",
            "mustEnterInvestigation": "N",
            "editInvestOnCreateTab": "F",
            "editInvestOnDispTab": "F",
            "editLocationCodeWoReverse": "F",
            "enableApprovalRelation": "F",
            "enableNcHold": "F",
            "activateOutboundWorkflow": "F",
            "activateDispositionManager": "F",
            "dfltDispMngDispCode": null,
            "dispSnValidate": "O",
            "lockDispSnFld": "F",
            "dispRefDesigValidate": "O",
            "subtierSupplierValidate": "N",
            "validateRouting": "N",
            "requireStepOrder": "F",
            "requireStepOrderSub": "F",
            "filterOpcodeFindForm": "F",
            "splitNcWithTaskPlan": "P",
            "binLocationValidate": "O",
            "suppressMrpDispUpdates": "F",
            "validateOnSubassyAppliesTo": "B",
            "rNmbrValidate": "O",
            "isCommentRevised": "F",
            "isAttachmentModified":"F",
            "commentText":"",
            "usingNcTrace": "F",
            "ccPrimaryLocationContact": "F",
            "ccSecondaryLocationContact": "F",
            "ccAlternateLocationContact": "F",
            "calDueOnCkIn": "F",
            "calLabelPrint": "F",
            "calDueBfCkOut": "F",
            "editCalEmployee": "F",
            "calScreenDesc": "F",
            "lockCalStartdate": "F",
            "lockCalDueMaint": "F",
            "lockCalDueRslt": "F",
            "lockNextCalDate": "F",
            "calStdValidate": "O",
            "transOutCaldue": "F",
            "warnIfToolKitEmployee": "F",
            "warnIfToolKitSupplier": "F",
            "warnIfToolKitTransfer": "F",
            "warnDeletingCheckedOut": "F",
            "warnIfToolKitCustomer": "F",
            "allowModDtTaken": "F",
            "reqResultText": "F",
            "categoryValidate": "O",
            "chkOutVCaldue": "F",
            "chkOutVPmdue": "F",
            "chkOutIfCalFail": "F",
            "chkOutVIfCalFail": "F",
            "chkOutCustomerCalDue": "F",
            "chkOutCustIfCalFail": "F",
            "chkOutCustomerPmDue": "F",
            "calcCalibFreqEndOfMonth": "F",
            "certificateReq": "F",
            "clearCalEscDue": "F",
            "clearTransEscDue": "F",
            "completedByValidate": "O",
            "contractValidate": "O",
            "defaultStockRoom": "O",
            "editCompleteDate": "F",
            "editProject": "F",
            "editContract": "F",
            "employeeValidate": "O",
            "employeeValidateTrans": "O",
            "excludeManufacturerSn": "F",
            "fedSupplyCodeValidate": "O",
            "fedSupplyClassValidate": "O",
            "forceAutoSequenceUse": "F",
            "hidePropertyRecordTab": "F",
            "lockInDateCompleted": "F",
            "lockCalDueInSup": "F",
            "manufacturerValidate": "O",
            "poValidate": "O",
            "pmDueBfCkOut": "F",
            "pmDueOnCkIn": "F",
            "procedureValidate": "O",
            "reqNcCalComplete": "F",
            "reqNcClsCalComplete": "F",
            "reqPassFail": "F",
            "sendWarnDirectToEscid": "F",
            "sendProgramNotification": "F",
            "statusRequired": "F",
            "statusValidate": "F",
            "toolMfgOnly": "F",
            "toolFamily": "F",
            "toolFamilyValidate": "F",
            "toolNumbersEntered": "F",
            "toolNumPrefix": "F",
            "toolNumIndex": 0,
            "transOutPmdue": "F",
            "transOutIfCalFail": "F",
            "calDueReq": "F",
            "toolClassValidate": "O",
            "allowNullDateOfReturn": "F",
            "alwPartialTstStationTrans": "P",
            "alwRecToolIfCalFail": "F",
            "alwChkoutLtZero": "F",
            "autoSequenceToolnumbers": "F",
            "calculateToolUsage": "F",
            "calDueOnRecalcStatus": "F",
            "promptPasswd": "F",
            "isNew": true,
        }
        //this.originalGTType = {};
    }

    setGTType( gtType ) {
        this.gtType = gtType;
        this.originalGTType = angular.copy( gtType );
        this.editedGTType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }
    
    resetGTType(){
        if(this.originalGTType.gtype != null){
            this.gtType = angular.copy(this.originalGTType);
        }else{
            this.gtType = {
                autoAssignTaskplanWcl: 'F'
            };
            this.setDefaults();
        }
        this.editedGTType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }
    //used to set message on save
    setEditedGTType(param, value){
        this.editedGTType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
    }

    setRecordEdited(){
        this.saveDataDisable = false;
    }

    setGTTypeAndEditedType(param, value){
        this.gtType[param] = value;
        this.setEditedGTType(param, value);
    }

    //if a param change needs to be called outside the current controller, the method is extended here.
    //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    autoAssignTaskplanWclEdit(){
        if(this.gtType.autoAssignTaskplanWcl == 'F' && this.gtType.assignAuthorAfterTaskplan == 'T'){
            this.setGTTypeAndEditedType('assignAuthorAfterTaskplan', 'F');
        }
    }

    getSaveGTTypeReqDto() {
        let gtTypeReq = {}
        gtTypeReq.gtTypePk = this.gtType.gtTypePk? this.gtType.gtTypePk : 0;
        gtTypeReq.typeCode = this.gtType.typeCode;
        gtTypeReq.typeRev = this.gtType.typeRev;
        gtTypeReq.businessUnit = this.gtType.businessUnit;
        for(var prop in this.gtType){
            if(this.gtType[prop] != this.originalGTType[prop] ){
                gtTypeReq[prop] = this.gtType[prop];
            }
        }
        let params = {
            gtType : gtTypeReq,
            newGTType: gtTypeReq.gtTypePk? false: true
        }
        return params;
    }
    
    saveGTTypeCallback( savedGTType, newGTType ) {
        this.gtType = savedGTType;
        if ( !newGTType ) {
            this.gtTypeListGridData[this.currentRecordIndex] = savedGTType;
        } else {
            this.gtTypeListGridData.push( savedGTType );
            this.currentRecordIndex = this.gtTypeListGridData.length - 1;
        }
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }

    static factory() {
        return new gtTypeDomain();
    }
}

export default gtTypeDomain;