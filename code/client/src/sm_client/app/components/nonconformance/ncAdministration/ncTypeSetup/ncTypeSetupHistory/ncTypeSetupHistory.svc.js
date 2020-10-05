// LINT_TAG 90BBECE06D395B10D9C59503FEAAAFE405F587BD88EF4560063440BBAEC55CF0
'use strict';
import $log from 'hlog';

class ncTypeSetupHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    ncTypeHistoryList(request) {
        return this.dataService.ncTypeHistoryList(request).then(result => result.data);
    }

    getNcTypeHistoryListGridColumns(lang) {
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
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang.DATE_REVISED
            },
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
                "caption":   lang.ALLOW_REVERSE_FROM_CLOSE
            },
            {
                "alignment": 'center',
                "dataField": 'fctryCdValidate',
                "caption":   lang.FACTORY_CODE_VALIDATION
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
                "caption":   lang.FILL_DEF_NEW
            },
            {
                "alignment": 'center',
                "dataField": 'fillDisNew',
                "caption":   lang.FILL_PREDIS_NEW
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcNew',
                "caption":   lang.FILL_CAUSE_NEW
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefWpd',
                "caption":   lang.FILL_DEFECT_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefSpr',
                "caption":   lang.FILL_DEFECT_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcWca',
                "caption":   lang.FILL_CAUSE_WCA
            },
            {
                "alignment": 'center',
                "dataField": 'fillCaWca',
                "caption":   lang.FILL_CA_WCA
            },
            {
                "alignment": 'center',
                "dataField": 'fillCcWd',
                "caption":   lang.FILL_CAUSE_WD
            },
            {
                "alignment": 'center',
                "dataField": 'fillDisWd',
                "caption":   lang.FILL_DIS_WD
            },
            {
                "alignment": 'center',
                "dataField": 'lockNcLotQty',
                "caption":   lang.LOCK_LOT_QUANTITY_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'multiSnCls',
                "caption":   lang.ALLOW_SN_TO_BE_CLOSED_MULITPLE_TIMES
            },
            {
                "alignment": 'center',
                "dataField": 'autoProcessCls',
                "caption":   lang.NCTYPE_AUTO_PROCESS_CLS
            },
            {
                "alignment": 'center',
                "dataField": 'dfltApprGrpWd',
                "caption":   lang.DEFAULT_APPROVAL_GROUP_WD
            },
            {
                "alignment": 'center',
                "dataField": 'rvrsCmntPrmpt',
                "caption":   lang.WHEN_REVERSING_THIS_DOC_TYPE_PROMPT_USER_FOR_COMMENT_INPUT
            },
            {
                "alignment": 'center',
                "dataField": 'useCcToTypeRel',
                "caption":   lang.USE_NC_TYPE_TO_CAUSE_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'useFactoryToDef',
                "caption":   lang.USE_FACTORY_TO_DEFECT_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltPrePop',
                "caption":   lang.FORCE_PREDISPOSITION_POPUP_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltCaPop',
                "caption":   lang.FORCE_CA_POPUP_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltDisPop',
                "caption":   lang.FORCE_DISPOSITION_POPUP_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltClsPop',
                "caption":   lang.FORCE_CLOSURE_POPUP_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'forceDefectQty',
                "caption":   lang.REQUIRE_DEFECT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltNewPop',
                "caption":   lang.FORCE_CREATE_POPUP_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'typeIdnPopup',
                "caption":   lang.IDENTIFICATION_POPUP_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frcCmpltIdnPop',
                "caption":   lang.FORCE_IDENTIFICATION_POPUP_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyIdnPop',
                "caption":   lang.AUTO_DISPLAY_IDENTIFICATION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyPrePop',
                "caption":   lang.AUTO_DISPLAY_PREDISPOSITION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyCaPop',
                "caption":   lang.AUTO_DISPLAY_CORRECTIVE_ACTION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyDisPop',
                "caption":   lang.AUTO_DISPLAY_DISPOSITION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'frcDsplyClsPop',
                "caption":   lang.AUTO_DISPLAY_CLOSURE_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'useFctryStdDsp',
                "caption":   lang.USE_FACTORY_TO_DISPOSITION_COMMENTS_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'mfgValidate',
                "caption":   lang.MANUFACTURER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockMfgFld',
                "caption":   lang.LOCK_MANUFACTURER_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyNew',
                "caption":   lang.ESCALATION_WARN_USER_NEW
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueNew',
                "caption":   lang.ESCALATION_NEW
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifySpr',
                "caption":   lang.ESCALATION_WARN_USER_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueSpr',
                "caption":   lang.ESCALATION_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWca',
                "caption":   lang.ESCALATION_WARN_USER_WCA
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWca',
                "caption":   lang.ESCALATION_WCA
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWpd',
                "caption":   lang.ESCALATION_WARN_USER_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWpd',
                "caption":   lang.ESCALATION_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWd',
                "caption":   lang.ESCALATION_WARN_USER_WD
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWd',
                "caption":   lang.ESCALATION_WD
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWa',
                "caption":   lang.ESCALATION_WARN_USER_WA
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWa',
                "caption":   lang.ESCALATION_WA
            },
            {
                "alignment": 'center',
                "dataField": 'escNotifyWcl',
                "caption":   lang.ESCALATION_WARN_USER_WCL
            },
            {
                "alignment": 'center',
                "dataField": 'escOverdueWcl',
                "caption":   lang.ESCALATION_WCL
            },
            {
                "alignment": 'center',
                "dataField": 'reasCmntPrmpt',
                "caption":   lang.WHEN_REASSIGNING_DOCUMENT_PROMPT_USER_FOR_COMMENT_INPUT
            },
            {
                "alignment": 'center',
                "dataField": 'operValidate',
                "caption":   lang.OPERATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockOperFld',
                "caption":   lang.LOCK_OPERATION_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'ncShowDefDesc',
                "caption":   lang.AUTO_FILL_NC_DESC_BASED_ON_DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lockPlannerFld',
                "caption":   lang.LOCK_PLANNER_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   lang.APPLIES_TO_AM
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang.APPLIES_TO_CA
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   lang.APPLIES_TO_GT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   lang.APPLIES_TO_NC
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   lang.APPLIES_TO_RI
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSn',
                "caption":   lang.APPLIES_TO_SN
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSpc',
                "caption":   lang.APPLIES_TO_SPC
            },
            {
                "alignment": 'center',
                "dataField": 'programValidate',
                "caption":   lang.PROGRAM_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'printIdnPop',
                "caption":   lang.PRINT_IDENTIFICATION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'printPrePop',
                "caption":   lang.PRINT_PREDISPOSITION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'printCaPop',
                "caption":   lang.PRINT_CORRECTIVE_ACTION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'printDisPop',
                "caption":   lang.PRINT_DISPOSITION_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'printClsPop',
                "caption":   lang.PRINT_CLOSURE_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'printPurPop',
                "caption":   lang.PRINT_PURCHASING_POPUP
            },
            {
                "alignment": 'center',
                "dataField": 'printLabels',
                "caption":   lang.PRINT_LABELS
            },
            {
                "alignment": 'center',
                "dataField": 'processValidate',
                "caption":   lang.PROCESS_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockProcessFld',
                "caption":   lang.LOCK_PROCESS_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'useDefToTypRel',
                "caption":   lang.USE_NC_TYPE_TO_DEFECT_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'useDisToTypRel',
                "caption":   lang.USE_NC_TYPE_TO_DISPOSITION_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'useSerialFromSn',
                "caption":   lang.NCTYPE_USE_SERIAL_FROM_SN
            },
            {
                "alignment": 'center',
                "dataField": 'locationValidate',
                "caption":   lang.LOCATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockLocationFld',
                "caption":   lang.LOCK_LOCATION_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'allowZeroSplit',
                "caption":   lang.ALLOW_SPLIT_DISPOSITION_WITH_ZERO_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'useDefectLocRel',
                "caption":   lang.USE_DEFECT_LOCATION_TO_DEFECT_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefLocNew',
                "caption":   lang.FILL_DEFECT_LOCATION_NEW
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefLocWpd',
                "caption":   lang.FILL_DEFECT_LOCATION_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'fillDefLocSpr',
                "caption":   lang.FILL_DEFECT_LOCATION_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'defLocValidate',
                "caption":   lang.DEFECT_LOCATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockDefLocFld',
                "caption":   lang.LOCK_DEFECT_LOCATION_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'dispPnValidate',
                "caption":   lang.SUB_PART_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'forceNcSummary',
                "caption":   lang.REQUIRE_SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCh',
                "caption":   lang.APPLIES_TO_CH
            },
            {
                "alignment": 'center',
                "dataField": 'srUseNctypeStatus',
                "caption":   lang.NCTYPE_SR_USE_NC_TYPE_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'srCauseCodeUsedFromTab',
                "caption":   lang.NCTYPE_SR_CAUSE_CODE_USED_FROM_TAB
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumberValidate',
                "caption":   lang.CUSTOMER_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lockCustomerNumber',
                "caption":   lang.LOCK_CUSTOMER_NUMBER_FIELD
            },
            {
                "alignment": 'center',
                "dataField": 'resetEscIfReassign',
                "caption":   lang.WHEN_REASSIGNMENT_THIS_DOCUMENT_TYPE_RESET_ESCALATION_INFORMATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToMultipleNc',
                "caption":   lang.NCTYPE_APPLIES_TO_MULTIPLE_NC
            },
            {
                "alignment": 'center',
                "dataField": 'useContractToLocation',
                "caption":   lang.USE_CONTRACT_TO_LOCATION_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'useContractToProgram',
                "caption":   lang.USE_CONTRACT_TO_PROGRAM_CODE_RELATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToMassProcess',
                "caption":   lang.NCTYPE_APPLIES_TO_MASS_PROCESS
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToMassReverse',
                "caption":   lang.NCTYPE_APPLIES_TO_MASS_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToExternal',
                "caption":   lang.APPLIES_TO_EXTERNAL
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorSpr',
                "caption":   lang.AUTO_ASSIGN_AUTHOR_SPR
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWca',
                "caption":   lang.AUTO_ASSIGN_AUTHOR_WCA
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWpd',
                "caption":   lang.AUTO_ASSIGN_AUTHOR_WPD
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWd',
                "caption":   lang.AUTO_ASSIGN_AUTHOR_WD
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWa',
                "caption":   lang.AUTO_ASSIGN_AUTHOR_WA
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignAuthorWcl',
                "caption":   lang.AUTO_ASSIGN_AUTHOR_WCL
            },
            {
                "alignment": 'center',
                "dataField": 'alwChargeSupplierCauseCode',
                "caption":   lang.NCTYPE_ALW_CHARGE_SUPPLIER_CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'buyerValidate',
                "caption":   lang.BUYER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'plannerValidate',
                "caption":   lang.PLANNER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumValidate',
                "caption":   lang.DRAWING_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRevValidate',
                "caption":   lang.DRAWING_REVISION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumValidate',
                "caption":   lang.LOT_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'enditemSnValidate',
                "caption":   lang.END_ITEM_SN_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'forceSerialUse',
                "caption":   lang.NCTYPE_FORCE_SERIAL_USE
            },
            {
                "alignment": 'center',
                "dataField": 'unlockWoFromSn',
                "caption":   lang.NCTYPE_UNLOCK_WO_FROM_SN
            },
            {
                "alignment": 'center',
                "dataField": 'ncTypeExtHist.discrepancyDesc',
                "caption":   lang.DISCREPANCY_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ncTypeExtHist.dispositionDesc',
                "caption":   lang.DISPOSITION_DESCRIPTION
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new ncTypeSetupHistoryService(dataService);
    }
}

ncTypeSetupHistoryService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupHistoryService;