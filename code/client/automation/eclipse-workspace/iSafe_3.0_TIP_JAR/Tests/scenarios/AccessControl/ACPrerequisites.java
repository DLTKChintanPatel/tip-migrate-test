package scenarios.AccessControl;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class ACPrerequisites extends ApplicationKeywords {

    private BaseClass obj;

    public ACPrerequisites(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    public void prerequisites() {
        obj.driver = driver;
        NC_Type_Setup ncTypeSetup = new NC_Type_Setup(obj);
        Nonconformance nonConformance = new Nonconformance(obj);
        Administration administration = new Administration(obj);
        AccessControl accessControl = new AccessControl(obj);
        AccessControl_MenuItemAccess accessControl_menuItemAccess = new AccessControl_MenuItemAccess(obj);
        String loginId;
        String[] securityGroupList;

        clickOnSideTab(GOR.accessControlMenu);
        clickOnAccessControlTab(GOR.loginIDSubMenu);
        loginId = getConfigProperty("UserName");
        accessControl.enterQueryDetails(AccessControl.loginIdFieldName, loginId);
        clickOnButton(AccessControl.loginIdOkButton);
        clickOnTab(AccessControl.securityGroupListTab);
        securityGroupList = getAllGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);

        for (String securityGroup : securityGroupList){
            clickOnSideTab(GOR.accessControlMenu);
            clickOnAccessControlTab(GOR.menuItemAccessSubMenu);
            filterGridColumn(AccessControl_MenuItemAccess.securityGroupColumn, securityGroup);
            clickOnGridRow(AccessControl.divIDSecurityGroupListGrid, securityGroup, false);

            //[Start] Prerequisite for TC008_03_AM
            accessControl.selectDropdownMenuItemAccessValue("AM");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnTab(AccessControl_MenuItemAccess.menuItemAccessTab);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowAudittobeCompletedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseforstatusesotherthanclosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseforstatusClosedCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowDeleteOnlyforStatusofNewCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowDeleteOnlyforAnyStatusCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowEditOnlyiftheAuditisAssignedTotheCurrentUserCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowInsertEditDeleteofCriteriaStepsfromExistingStartedorCompletedAuditsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowProcessReporttobePrintedPreviewedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowProcessDataGridtobeExportedPrintedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowUsertoApproveanAuditCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowUsertoUnapproveanAuditCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowUsertoViewtheSupplierStatusfromtheAuditResultScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowUsertoEdittheSupplierStatusfromtheAuditResultScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.auditManagementSetupPopUp, AccessControl_MenuItemAccess.allowEditofCompletedAuditsCheckbox, "true");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.auditManagementModuleDivId);
            //[End] Prerequisite for TC008_03_AM

            //[Start] Prerequisite for TC008_04_CA
            accessControl.selectDropdownMenuItemAccessValue("CA");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowCreationofCADocuementsCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowFRACASRecordIdentificationandReportingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowMassEmailingfromCAProcessCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowUserswithEditCapabilityAccesstoAllUnlockedFieldselseeditinglimitedtoContainmentOnlyCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowusertoeditDateContainmentDueCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowusertoeditDateResponseDueCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowUsertoEditDateExtendedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowUsertoEditDateActionDueCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowPreFillingofClosureCommentsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowusertoeditandmaintainFirstPassYieldInformationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowUsertoEdittheCAAssociatedDocumentsGridCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowUsertoEdittheRiskAssessmentEnhancedCASectionCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowRequirementstobeAddedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowApprovalOverridetoMarkasNotApplicableCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowReassignCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseforstatusesotherthanclosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseforStatusofClosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowClearingofDataWhenReversingCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowEditWithoutReversingforStatusOtherthanClosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowEditWithoutReversingforStatusofClosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowSelectionofCCEmailLoginIDWhenReassigningaDocumentCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessReporttobePrintedPreviewedCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessDataGridtobeExportedPrintedCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.AllowEditofKeyTaskPlanningAtWFLCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessandExecutionoftheTasPlanatstatusofWCACheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowEditingofDetailTaskPlanningRequiredCheckboxontheWCAtabCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowAddDeleteandSequencingofTaskPlanCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromNEWCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCACheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWFLCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCLCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoCurrentlyLoggedInUserOnlyCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoAnyLoginIDCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.correctiveActionSetupPopUp, AccessControl_MenuItemAccess.allowMassCommentsinCACheckbox, "false");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.correctiveActionModuleDivId);
            //[End] Prerequisite for TC008_04_CA

            //[Start] Prerequisite for TC008_05_CH
            accessControl.selectDropdownMenuItemAccessValue("CH");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowCreationofCHDocumentsCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowFRACASRecordIdentificationandReportingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowPreFillingofClosureCommentsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowRequirementstobeAddedCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowApprovalOverridetoMarkasNotApplicableCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowReassignCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseforstatusesotherthanclosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowClearingofDataWhenReversingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowSelectionofCCEmailLoginIDWhenReassigningaDocumentCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowEditWithoutReversingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWECheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCACheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCLCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoCurrentlyLoggedInUserOnlyCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.complaintHandlingSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoAnyLoginIDCheckbox, "false");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.complaintHandlingModuleDivId);
            //[End] Prerequisite for TC008_05_CH

            //[Start] Prerequisite for TC008_07_IP
            accessControl.selectDropdownMenuItemAccessValue("IP");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofClosedInspectionsWiththeExceptionofQuantitiesontheLotResultsTabCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofInspectionCriteriaCodelinesforClosedInspectionswhereCriteriaStatusisCompleteCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofQuantitiesforClosedInspectionsontheLotResultsTabCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofSerialNumbersforClosedInspectionsontheLotResultsTabCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUseofTemplatesontheNewInProcessSettingsScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowInsertEditDeleteofCriteriaStepsfromExistingStartedorCompletedInspectionsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditingofKeyDataCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUserstoCheckOutInspectionsofOfflineCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowOfflineLockedRecordstobeUnlockedCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertocreateaTraceableConfigurationfromanInspectiontransactionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoupdateaTraceableConfigurationfromanInspectiontransactionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowViewEditofStartedCompletedInspectionsperformedbyotherthanthecurrentlyloggedinUserCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditingoftheInspectedbyFieldontheLotResultsTabCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowInspectionstobeCompletedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowuserstouncheckFAICompleteFlagonapreviouslysatisfiedPartialCriteriaCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowuserstoReverseanInProcessInspectionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.inProcessInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUsertocheckFirstArticleInspectionCompleteCheckbox, "false");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.inProcessInspectionModuleDivId);
            //[End] Prerequisite for TC008_07_IP

            //[Start] Prerequisite for TC008_08_NC
            accessControl.selectDropdownMenuItemAccessValue("NC");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowCreationofNCdocumentsCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.supervisorApprovalRequiredCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.alowFRACASRecordIdentificationandReportingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowUseofTemplatesontheNCProcessScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowPhysicalAccountabilityProcessingCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowusertolinknewIPInspectiontoexistingNCCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowtoMarkDispositionManagerActionCompleteCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowusertoupdateaserializedconfigurationwhenNCTypeallowsintegrationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowPreFillingofClosureCommentsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowPreFillingofCauseCorrectiveActionCommentsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowtoMarkDispositionManagerInspectionCompleteCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowRequirementstobeAddedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowApprovalOverridetoMarkasNotApplicableCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowSelectionofCCEmailLoginIDWhenReassigningaDocumentCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowMaintenanceoftheNCPriorityFieldCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditingofKeyDataCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowVisibilitytothePurchasingDetailButtonCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowMassCommentsinNConCreateTabCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowCreationofMultipleNCsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowSplitNCatCreateCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowusertoviewDispositonTabpriortothestatusofWCLCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessReporttobePrintedPreviewedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessDataGridtobeExportedPrintedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowMassEmailingfromNCProcessCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessofMultipleNCsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowSplitNCatDispositionCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowReverseofMultipleNCsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowCopyingofNCsCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromPRECheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCACheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromDISCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowProcessfromWCLCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoCurrentlyLoggedInUserOnlyCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoAnyLoginIDCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditingofDetailTaskPlanningRequiredCheckBoxCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowtoUnmarkTaskInspectionCompleteCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowtoMarkTaskCompleteCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowtoMarkInspectionCompleteCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowAddDeleteandSequencingofTaskPlanCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditingofNCTaskPlanningTasksoutofSequenceCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditingofTaskCodeDescriptioninanNCTaskPlanningTemplateCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditingofTaskCodeDescriptioninanNCTaskPlanCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowusertomarkTaskInspectionCompleteiftheyarenottheAssignedToLoginIDApprovalGroupCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowUsertoAddModifyAssignedTofieldCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.alloweditofkeytaskplanningdataonlyatWCLCheckbox, "false");
            accessControl_menuItemAccess.clickOnRadioButton(AccessControl_MenuItemAccess.noAccessRadioButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowReassignCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditWithoutReversingforStatusOtherthanClosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowEditWithoutReversingforStatusofClosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseforStatusofClosedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.nonconformanceSetupPopUp, AccessControl_MenuItemAccess.allowClearingofDataWhenReversingCheckbox, "true");
            accessControl_menuItemAccess.clickOnRadioButton(AccessControl_MenuItemAccess.notRequiredRadioButton);
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.nonConformanceModuleDivId);
            //[End] Prerequisite for TC008_08_NC

            //[Start] Prerequisite for TC008_09_RI
            accessControl.selectDropdownMenuItemAccessValue("RI");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowtoRecordSourceInspectionCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofClosedInspectionsWiththeExceptionofQuantitiesontheLotResultsTabCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofQuantitiesforClosedInspectionsontheLotResultsTabCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofClosedInspectionsWiththeExceptionofQuantitiesontheLotResultsTabCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofSerialNumbersforClosedInspectionsontheLotResultsTabCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowReverseofInspectionsfromtheReceivingInspectionScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofRTVCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofScrapCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofDestroyedinTestCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditofNCRCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUpdateofQuantitiesfromtheReceivingInspectionMaintenanceScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowEditingofKeyDataCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowInsertEditDeleteofCriteriaStepsfromExistingStartedorCompletedInspectionsCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowMassUpdateofMasterRelationRecordCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowabilitytoAddRemoveaQualityClausefromaPOLineItemCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUseofTemplatesontheSetInspectionParametersScreenCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowReProcessforAutomationforselectedReceiversCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowViewEditofStartedCompletedInspectionsperformedbyotherthanthecurrentlyloggedinUserCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertocreateaconfigurationfromaninspectiontransactionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoupdateaconfigurationfromaninspectiontransactionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.receivingInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUsertocheckFirstArticleInspectionCompleteCheckbox, "true");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.receivingInspectionModuleDivId);
            //[End] Prerequisite for TC008_09_RI

            //[Start] Prerequisite for TC008_10_SFE
            accessControl.selectDropdownMenuItemAccessValue("SFE");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.allowviewingofWorkOrderNotesontheSFEProcessScreenCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.allowviewingofrelatedNonconformancesontheSFEProcessScreenCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.allowusertoviewallTimeChargesagainstaWorkOrderCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.byDepartmentCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.supervisedByCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.inspectionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.manufacturingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.shopFloorExecutionSetupPopUp, AccessControl_MenuItemAccess.otherCheckbox, "false");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.shopFloorExecutionModuleDivId);
            //[End] Prerequisite for TC008_10_SFE

            //[Start] Prerequisite for TC008_11_SN
            accessControl.selectDropdownMenuItemAccessValue("SN");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowDeleteofanUpperLevelTraceableConfigurationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowDeleteofaLowerLevelTraceableConfigurationRelationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.prompttoUsetheTraceableBOMStandardWhenCreatingaTraceableConfigurationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowTraceabilityMethodtobeChangedonLowerLevelTraceableConfigurationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowSerialNumberstobeUnassignedCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertocreateaTraceableConfigurationfromanInspectiontransactionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoupdateaTraceableConfigurationfromanInspectiontransactionCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertomodifytheDateConfigurationEffectivefieldwhencreatingaDateEffectiveConfigurationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoeditAllowRevisionDifferencefieldinSNTraceableConfigurationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoeditDesignRevisionfieldinSNTraceableConfigurationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoCompleteaTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoperformaDeviceApprovalonaTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.forcePasswordRevalidationwhenperformingDeviceHistoryApprovalCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoModifyKeyDataonaTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowNonTraceabilityfieldstobeChangedonaTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertocreateanewTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoRefreshPartRevisiononLowerLevelTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoModifyKeyDataonaTraceableBOMCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoCopyaTraceableBOMCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoperformLowerLevelConfigurationConfirmationCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoinsertlowerlevelcomponentrecordsintoaTraceableConfigurationCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowUsertoviewDeviceHistorypriortoConfigurationCompleteCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertovieweditSecurityControlledDataCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoaccessLimitedOperationCodeConfigurationsCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.allowusertoAddManualSerialNumberifItemMasterAutoGenerateSerialNumbersFromScreenisselectedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.sNTestandInspectionSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.snPwadminModuleDivId);
            //[End] Prerequisite for TC008_11_SN

            //[Start] Prerequisite for TC008_12_SPC
            accessControl.selectDropdownMenuItemAccessValue("SPC");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.statisticalProcessControlSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.statisticalProcessControlSetupPopUp, AccessControl_MenuItemAccess.allowUserToReCalculateControlLimitsCheckbox, "false");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.statisticalProcessControlModuleDivId);
            //[End] Prerequisite for TC008_12_SPC

            //[Start] Prerequisite for TC008_13_SR
            accessControl.selectDropdownMenuItemAccessValue("SR");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.supplierRatingSetupSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.supplierRatingModuleDivId);
            //[End] Prerequisite for TC008_13_SR

            //[Start] Prerequisite for TC008_14_TM
            accessControl.selectDropdownMenuItemAccessValue("TM");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.trainingManagementSetupSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.trainingManagementModuleDivId);
            //[End] Prerequisite for TC008_14_TM

            //[Start] Prerequisite for TC008_16_DM
            accessControl.selectDropdownMenuItemAccessValue("DM");
            clickOnTab(GOR.menuItemAccessSubMenu);
            clickOnButton(AccessControl_MenuItemAccess.moduleSetupButton);
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.maintainModuleSpecificMessageoftheDayCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowCreationOfNewDocumentsCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowDocumentsCheckInOutCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowUndoOfCheckOutCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowDocumentsToBeMarkedObsoleteCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowRequirementstobeAddedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowApprovalOverridetoMarkasNotApplicableCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowReassignCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseForStatusesOtherThanReleasedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowReverseReviseForStatusOfReleasedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowClearingofDataWhenReversingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowSelectionofCCEmailLoginIDWhenReassigningaDocumentCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowEditWithoutReversingCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowProcessReporttobePrintedPreviewedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowObsoleteVoidDocumentsToBePrintedPreviewedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowSupersededDocumentsToBePrintedPreviewedCheckbox, "true");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoCurrentlyLoggedInUserOnlyCheckbox, "false");
            accessControl_menuItemAccess.checkUncheckCheckboxbyProvidedParameter(AccessControl_MenuItemAccess.documentManagementSetupPopUp, AccessControl_MenuItemAccess.allowSubscriptionofDocumentstoAnyLoginIDCheckbox, "false");
            accessControl.clickOnButton1(AccessControl_MenuItemAccess.okButtonText, AccessControl_MenuItemAccess.documentManagementModuleDivId);
            //[End] Prerequisite for TC008_16_DM

            //[Start] Prerequisite for TC009_03_SecurityView
            clickOnSideTab(GOR.accessControlMenu);
            clickOnAccessControlTab(GOR.securityGroupSubMenu);
            administration.enterDatainInputBox(Administration.securityGroupFieldName,securityGroup);
            clickOnButton(Administration.okButton);
            clickOnTab(Administration.securityViewTabName);

            nonConformance.verifySelectDeselectCheckbox(Administration.allowSecurityGroupToUseTheFindPartNumberFunctionCheckbox,true);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowUserToMaintainDashboardConfigurationCheckbox,false);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowSecurityGroupToUseTheFindProcessCodeFunctionCheckbox,true);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowSecurityGroupToViewPrintAttachmentsOrPartNumbersMarkedAsProprietaryOrExportRestrictedCheckbox,false);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowUserToChangeTheIssuingAgencyCodeAndEnterpriseIdentifierDuringUidGenerationCheckbox,false);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowUserToRePrintAPreviouslyPrintedSerialNumberLabelCheckbox,false);
            nonConformance.verifySelectDeselectCheckbox(Administration.enablePartNumberControlViewOnlyCheckbox,false);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowSecurityGroupUserToHoldReleasePartNumbersCheckbox,false);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowUserToPerformRepairAndWorkOrderCloseVerificationCheckbox,true);
            ncTypeSetup.verifySelectDeselectCheckboxInNCSetup(Administration.limitUserToCurrentOperationViaTheWorkOrderStatusScreenWhenLaunchedWithAnOperationAndOrStepSubStepOrderCheckbox,true);
            nonConformance.verifySelectDeselectCheckbox(Administration.allowUserToModifyAlternateOperationcheckboxOnTheRoutingCheckbox,true);
            administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("AM",false);
            administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("GT",false);
            administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("IP",false);
            administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("RI",false);
            clickOnConfigurationButton(Administration.saveButton, Administration.pageContentDivId);
            //[End] Prerequisite for TC009_03_SecurityView
        }

        if (accessControl.testFailure || accessControl_menuItemAccess.testFailure || ncTypeSetup.testFailure || administration.testFailure || nonConformance.testFailure) {
            this.testFailure = true;
        }
    }
}
