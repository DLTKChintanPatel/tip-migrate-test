// LINT_TAG 9C83801C2D853223FE9D97B6B77E748604F58E095DDE7C59A46FD17745598A66
'use strict';
import $log from 'hlog';

class ncTypeSetupHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    ncTypeHistoryList(request){
        return this.dataService.ncTypeHistoryList(request).then(result => result.data);
    }

    getNcTypeHistoryListGridColumns(lang){
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'typeAdmin',
                "caption":   lang.ADMINISTRATOR
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'typePrePopup',
                "caption":   lang.PRE_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'typeDisPopup',
                "caption":   lang.DIS_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'typePurchPopup',
                "caption":   lang.PURCHASING_CLOSURE
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'purchPopupScreen',
            //     "caption":   lang.PURCH_POPUP_SCREEN
            // },
            {
                "alignment": 'center',
                "dataField": 'typeClsPopup',
                "caption":   lang.CLS_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'typeCaPopup',
                "caption":   lang.CA_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'typeQePopup',
                "caption":   lang.TYPE_QE_PRE
            },
            {
                "alignment": 'center',
                "dataField": 'typeQeDis',
                "caption":   lang.TYPE_QE_DIS
            },
            {
                "alignment": 'center',
                "dataField": 'typeQeAppr',
                "caption":   lang.TYPE_QE_APPR
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang.PRODUCTION_OR_RECEIVING
            },
            {
                "alignment": 'center',
                "dataField": 'dfltApprGrpWpd',
                "caption":   lang.WPD_DEFAULT_APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'activatePre',
                "caption":   lang.ACTIVATE_PRE
            },
            {
                "alignment": 'center',
                "dataField": 'activateNca',
                "caption":   lang.ACTIVATE_NCA
            },
            {
                "alignment": 'center',
                "dataField": 'activateDis',
                "caption":   lang.ACTIVATE_DIS
            },
            {
                "alignment": 'center',
                "dataField": 'activateApp',
                "caption":   lang.ACTIVATE_APP
            },
            {
                "alignment": 'center',
                "dataField": 'activateCls',
                "caption":   lang.ACTIVATE_CLS
            },
            {
                "alignment": 'center',
                "dataField": 'activateSpr',
                "caption":   lang.ACTIVATE_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'dfltApprGrpWcl',
                "caption":   lang.WCL_DEFAULT_APPROVAL_GROUP
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'typeSrRate',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'typeSrRate',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            {
                "alignment": 'center',
                "dataField": 'typeSpecTitle',
                "caption":   lang.TYPE_SPEC_TITLE
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'revDate',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'pnValidate',
                "caption":   lang.PART_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'rNmbrValidate',
                "caption":   lang.RECEIVER_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'contractValidate',
                "caption":   lang.CONTRACT_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'projectValidate',
                "caption":   lang.PROJECT_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityValidate',
                "caption":   lang.PRIORITY_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'snValidate',
                "caption":   lang.SUPPLIER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'wcValidate',
                "caption":   lang.WORK_CENTER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'woValidate',
                "caption":   lang.WORK_ORDER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockProjectFld',
                "caption":   lang.SKIP_PROJECT_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'lockContractFld',
                "caption":   lang.SKIP_CONTRACT_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'lockPriorityFld',
                "caption":   lang.SKIP_PRIORITY_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'lockDateCreFld',
                "caption":   lang.SKIP_DATE_CRE_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'lockBuyerFld',
                "caption":   lang.SKIP_BUYER_FIELD
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lockProgramFld',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            {
                "alignment": 'center',
                "dataField": 'lockPnFldSpr',
                "caption":   lang.SKIP_PN_FIELD_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'lockPnFldGen',
                "caption":   lang.SKIP_PN_FIELD_GEN
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lockPoFld',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lockSupplierFld',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lockWorkCntrFld',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromPre',
                "caption":   lang.ALLOW_VOID_FROM_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromSpr',
                "caption":   lang.ALLOW_VOID_FROM_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromCca',
                "caption":   lang.ALLOW_VOID_FROM_CCA
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromDis',
                "caption":   lang.ALLOW_VOID_FROM_WD
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromApp',
                "caption":   lang.ALLOW_VOID_FROM_WA
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromWcl',
                "caption":   lang.ALLOW_VOID_FROM_WCL
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromCls',
                "caption":   lang.ALLOW_VOID_FROM_CLS
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcSpr',
                "caption":   lang.FILL_CC_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'fillDisSpr',
                "caption":   lang.FILL_DIS_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcWpd',
                "caption":   lang.FILL_CC_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'fillDisWpd',
                "caption":   lang.FILL_DIS_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'historyDuration',
                "caption":   lang.HISTORY_DURATION
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'dfltSupvr',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            {
                "alignment": 'center',
                "dataField": 'forceCcPre',
                "caption":   lang.FORCE_CC_PRE
            },
            {
                "alignment": 'center',
                "dataField": 'forceDisPre',
                "caption":   lang.FORCE_DIS_PRE
            },
            {
                "alignment": 'center',
                "dataField": 'varifyLIC',
                "caption":   lang.VARIFY_L_I_C
            },
            {
                "alignment": 'center',
                "dataField": 'dfltApprGrpWca',
                "caption":   lang.WCA_DEAFULT_APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'ncrGenrateDflt',
                "caption":   lang.NC_GENERATE_DFLT
            },
            {
                "alignment": 'center',
                "dataField": 'pventClsWOpnCa',
                "caption":   lang.PREVENT_CLD_WITH_OPEN_CA
            },
            {
                "alignment": 'center',
                "dataField": 'moveCcaToCls',
                "caption":   lang.MOVE_CCA_TO_CLS
            },
            {
                "alignment": 'center',
                "dataField": 'whoAssignBy',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'pcAsPlanCode',
                "caption":   lang.PC_AS_PLAN_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncShowCcDesc',
                "caption":   lang.NC_SHOW_CC_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'ncShowCaDesc',
                "caption":   lang.NC_SHOW_CA_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'ncShowDisDesc',
                "caption":   lang.NC_SHOW_DIS_DESC
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'usingCaTrace',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            {
                "alignment": 'center',
                "dataField": 'alwRvrsFromCls',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fctryCdValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'alwVdFromNew',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'childDocType',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // },
            // -------------------------------------------------------------------------------------------------
            {
                "alignment": 'center',
                "dataField": 'fillDefNew',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDisNew',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcNew',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefWpd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefSpr',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcWca',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillCaWca',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcWd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDisWd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'locNcLotQty',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'multiSnCls',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoProcessCls',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'dfltApprGrpWd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'rvrsCmntPrmpt',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useCcToTypeRel',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useFactoryToDef',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltPrePop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltCaPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltDisPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltClsPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'forceDefectQty',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltNewPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'typeIdnPopup',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltIdnPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyIdnPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyPrePop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyCaPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyDisPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyClsPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useFctryStdDsp',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'mfgValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockMfgFld',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyNew',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueNew',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifySpr',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueSpr',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWca',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWca',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWpd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWpd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWa',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWa',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWcl',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWcl',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'reasCmntPrmpt',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'operValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockOperFld',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'ncShowDefDesc',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockPlannerFld',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSn',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSpc',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'programValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printIdnPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printPrePop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printCaPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printDisPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printClsPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printPurPop',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'printLabels',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'processValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockProcessFld',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useDefToTypRel',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useDisToTypRel',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useSerialFromSn',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'locationValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockLocationFld',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'allowZeroSplit',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useDefectLocRel',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefLocNew',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefLocWpd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefLocSpr',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'defLocValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'locDefLocFld',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'dispPnValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'forceNcSummary',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCh',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'srUseNctypeStatus',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'srCauseCodeUsedFromTab',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumberValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockCustomerNumber',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'resetEscIfReassign',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToMultipleNc',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useContractToLocation',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'useContractToProgram',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToMassProcess',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToMassReverse',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToExternal',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorSpr',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWca',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWpd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWd',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWa',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWcl',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'alwChargeSupplierCauseCode',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'buyerValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'plannerValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRevValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'enditemSnValidate',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'forceSerialUse',
                "caption":   lang.TYPE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'unlockWoFromSn',
                "caption":   lang.TYPE_CLASSIFICATION
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new ncTypeSetupHistoryService(dataService);
    }
}

ncTypeSetupHistoryService.factory.$inject = ['dataService'];
export default ncTypeSetupHistoryService;