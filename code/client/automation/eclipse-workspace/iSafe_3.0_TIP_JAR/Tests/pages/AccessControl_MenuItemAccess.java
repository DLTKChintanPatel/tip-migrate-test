package pages;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl_MenuItemAccess extends ApplicationKeywords {
    public AccessControl_MenuItemAccess(BaseClass obj) {

        super(obj);

    }

    // [Start]: Module Drop-down
    public static final String moduleDropdown = "Module";
    // [End]: Module Drop-down

    // [Start]: Menu Item Access tab
    public static final String menuItemAccessTab = "Menu Item Access";
    // [End]: Menu Item Access tab

    // [Start]: Grid columns in Security Group Tab
    public static final String securityGroupColumn = "Security Group";
    // [End]: Menu Item Access tab

    // [Start]: Module Setup button
    public static final String moduleSetupButton = "Module Setup";
    // [End]: Module Setup button

    // [Start]: Menu Item Access modals
    public static final String auditManagementSetupPopUp = "Audit Management Setup";
    public static final String correctiveActionSetupPopUp = "Corrective Action Setup";
    public static final String complaintHandlingSetupPopUp = "Complaint Handling Setup";
    public static final String inProcessInspectionSetupPopUp = "In-Process Inspection Setup";
    public static final String nonconformanceSetupPopUp = "Nonconformance Setup";
    public static final String receivingInspectionSetupPopUp = "Receiving Inspection Setup";
    public static final String shopFloorExecutionSetupPopUp = "Shop Floor Execution Setup";
    public static final String sNTestandInspectionSetupPopUp = "SN Test and Inspection Setup";
    public static final String statisticalProcessControlSetupPopUp = "Statistical Process Control";
    public static final String supplierRatingSetupSetupPopUp = "Supplier Rating Setup";
    public static final String trainingManagementSetupSetupPopUp = "Training Management Setup";
    public static final String documentManagementSetupPopUp = "Document Management Setup";
    // [End]: Menu Item Access modals

    // [Start]: Elements inside Menu Item Access modals
    public static final String maintainModuleSpecificMessageoftheDayCheckbox = "Maintain Module Specific Message of the Day";
    public static final String allowAudittobeCompletedCheckbox = "Allow Audit to be Completed";
    public static final String allowReverseReviseforstatusesotherthanclosedCheckbox = "Allow Reverse / Revise for statuses other than closed";
    public static final String allowReverseReviseforstatusClosedCheckbox = "Allow Reverse / Revise for status Closed";
    public static final String allowDeleteOnlyforStatusofNewCheckbox = "Allow Delete Only for Status of New";
    public static final String allowDeleteOnlyforAnyStatusCheckbox = "Allow Delete Only for Any Status";
    public static final String allowEditOnlyiftheAuditisAssignedTotheCurrentUserCheckbox = "Allow Edit Only if the Audit is Assigned To the Current User";
    public static final String allowInsertEditDeleteofCriteriaStepsfromExistingStartedorCompletedAuditsCheckbox = "Allow Insert/ Edit / Delete of Criteria Steps from Existing Started or Completed Audits";
    public static final String allowProcessReporttobePrintedPreviewedCheckbox = "Allow Process Report to be Printed/Previewed";
    public static final String allowProcessDataGridtobeExportedPrintedCheckbox = "Allow Process Data Grid to be Exported / Printed";
    public static final String allowUsertoApproveanAuditCheckbox = "Allow User to Approve an Audit";
    public static final String allowUsertoUnapproveanAuditCheckbox = "Allow User to Unapprove an Audit";
    public static final String allowUsertoViewtheSupplierStatusfromtheAuditResultScreenCheckbox = "Allow user to View the Supplier Status from the Audit Result Screen";
    public static final String allowUsertoEdittheSupplierStatusfromtheAuditResultScreenCheckbox = "Allow user to Edit the Supplier Status from the Audit Result Screen";
    public static final String allowEditofCompletedAuditsCheckbox = "Allow Edit of Completed Audits";
    public static final String allowCreationofCADocuementsCheckbox = "Allow Creation of CA Docuements";
    public static final String allowFRACASRecordIdentificationandReportingCheckbox = "Allow FRACAS Record Identification and Reporting";
    public static final String allowMassEmailingfromCAProcessCheckbox = "Allow Mass Emailing from CA Process";
    public static final String allowUserswithEditCapabilityAccesstoAllUnlockedFieldselseeditinglimitedtoContainmentOnlyCheckbox = "Allow Users with Edit Capability Access to All Unlocked Fields, else editing limited to Containment Only";
    public static final String allowusertoeditDateContainmentDueCheckbox = "Allow user to edit Date Containment Due";
    public static final String allowusertoeditDateResponseDueCheckbox = "Allow user to edit Date Response Due";
    public static final String allowUsertoEditDateExtendedCheckbox = "Allow user to edit Date Extended";
    public static final String allowUsertoEditDateActionDueCheckbox = "Allow user to edit Date Action Due";
    public static final String allowPreFillingofClosureCommentsCheckbox = "Allow Pre-Filling of Closure Comments";
    public static final String allowusertoeditandmaintainFirstPassYieldInformationCheckbox = "Allow user to edit and maintain First Pass Yield Information";
    public static final String allowUsertoEdittheCAAssociatedDocumentsGridCheckbox = "Allow user to edit the CA Associated Documents Grid";
    public static final String allowUsertoEdittheRiskAssessmentEnhancedCASectionCheckbox = "Allow user to edit the Risk Assessment Enhanced CA Section";
    public static final String allowRequirementstobeAddedCheckbox = "Allow Requirements to be added";
    public static final String allowApprovalOverridetoMarkasNotApplicableCheckbox = "Allow Approval Override to Mark as Not Applicable";
    public static final String allowReassignCheckbox = "Allow Reassign";
    public static final String allowReverseReviseforStatusofClosedCheckbox = "Allow Reverse / Revise for status of closed";
    public static final String allowClearingofDataWhenReversingCheckbox = "Allow Clearing of Data When Reversing";
    public static final String allowEditWithoutReversingforStatusOtherthanClosedCheckbox = "Allow Edit Without Reversing for Status(es) other than Closed";
    public static final String allowEditWithoutReversingforStatusofClosedCheckbox = "Allow Edit Without Reversing for Status of Closed";
    public static final String allowSelectionofCCEmailLoginIDWhenReassigningaDocumentCheckbox = "Allow Selection of CC... Email Login ID When Reassigning a Document";
    public static final String AllowEditofKeyTaskPlanningAtWFLCheckbox = "Allow Edit of Key Task Planning at WFL";
    public static final String allowProcessandExecutionoftheTasPlanatstatusofWCACheckbox = "Allow process and execution of the Task Plan at status of WCA";
    public static final String allowEditingofDetailTaskPlanningRequiredCheckboxontheWCAtabCheckbox = "Allow Editing of Detail Task Planning Required Checkbox on the WCA tab";
    public static final String allowAddDeleteandSequencingofTaskPlanCheckbox = "Allow Add, Delete and Sequencing of Task Plan";
    public static final String allowProcessfromNEWCheckbox = "Allow Process from NEW";
    public static final String allowProcessfromWCACheckbox = "Allow Process from WCA";
    public static final String allowProcessfromWFLCheckbox = "Allow Process from WFL";
    public static final String allowProcessfromWCLCheckbox = "Allow Process from WCL";
    public static final String allowSubscriptionofDocumentstoCurrentlyLoggedInUserOnlyCheckbox = "Allow Subscription of Documents to Currently Logged In User Only";
    public static final String allowSubscriptionofDocumentstoAnyLoginIDCheckbox = "Allow Subscription of Documents to Any Login ID";
    public static final String allowMassCommentsinCACheckbox = "Allow Mass Comments in CA";
    public static final String allowCreationofCHDocumentsCheckbox = "Allow Creation of CH Documents";
    public static final String allowEditWithoutReversingCheckbox = "Allow Edit Without Reversing";
    public static final String allowProcessfromWCCheckbox = "Allow Process from WC";
    public static final String allowProcessfromWECheckbox = "Allow Process from WE";
    public static final String allowEditofClosedInspectionsWiththeExceptionofQuantitiesontheLotResultsTabCheckbox = "Allow Edit of Closed Inspections With the Exception of Quantities on the Lot Results Tab";
    public static final String allowEditofInspectionCriteriaCodelinesforClosedInspectionswhereCriteriaStatusisCompleteCheckbox = "Allow Edit of Inspection Criteria Code lines for Closed Inspections where Criteria Status is Complete";
    public static final String allowEditofQuantitiesforClosedInspectionsontheLotResultsTabCheckbox = "Allow Edit of Quantities for Closed Inspections on the Lot Results Tab";
    public static final String allowEditofSerialNumbersforClosedInspectionsontheLotResultsTabCheckbox = "Allow Edit of Serial Numbers for Closed Inspections on the Lot Results Tab";
    public static final String allowUseofTemplatesontheNewInProcessSettingsScreenCheckbox = "Allow Use of Templates on the New In Process Settings Screen";
    public static final String allowInsertEditDeleteofCriteriaStepsfromExistingStartedorCompletedInspectionsCheckbox = "Allow Insert/Edit/Delete of Criteria Steps from Existing Started or Completed Inspections";
    public static final String allowEditingofKeyDataCheckbox = "Allow Editing of Key Data";
    public static final String allowUserstoCheckOutInspectionsofOfflineCheckbox = "Allow Users to Check Out Inspections of Offline";
    public static final String allowOfflineLockedRecordstobeUnlockedCheckbox = "Allow Offline Locked Records to be Unlocked";
    public static final String allowusertocreateaTraceableConfigurationfromanInspectiontransactionCheckbox = "Allow user to create a Traceable Configuration from an Inspection transaction";
    public static final String allowusertoupdateaTraceableConfigurationfromanInspectiontransactionCheckbox = "Allow user to update a Traceable Configuration from an Inspection transaction";
    public static final String allowViewEditofStartedCompletedInspectionsperformedbyotherthanthecurrentlyloggedinUserCheckbox = "Allow View/Edit of Started/Completed Inspections performed by other than the currently logged in User";
    public static final String allowEditingoftheInspectedbyFieldontheLotResultsTabCheckbox = "Allow Editing of the Inspected by Field on the Lot Results Tab";
    public static final String allowInspectionstobeCompletedCheckbox = "Allow Inspections to be Completed";
    public static final String allowuserstouncheckFAICompleteFlagonapreviouslysatisfiedPartialCriteriaCheckbox = "Allow users to uncheck FAI Complete Flag on a previously satisfied (Partial) Criteria";
    public static final String allowuserstoReverseanInProcessInspectionCheckbox = "Allow users to Reverse an In-Process Inspection";
    public static final String allowUsertocheckFirstArticleInspectionCompleteCheckbox = "Allow user to check First Article Inspection Complete";
    public static final String allowCreationofNCdocumentsCheckbox = "Allow Creation of NC documents";
    public static final String supervisorApprovalRequiredCheckbox = "Supervisor Approval Required";
    public static final String alowFRACASRecordIdentificationandReportingCheckbox = "Alow FRACAS Record Identification and Reporting";
    public static final String allowUseofTemplatesontheNCProcessScreenCheckbox = "Allow Use of Templates on the NC Process Screen";
    public static final String allowPhysicalAccountabilityProcessingCheckbox = "Allow Physical Accountability Processing";
    public static final String allowusertolinknewIPInspectiontoexistingNCCheckbox = "Allow user to link new IP Inspection to existing NC";
    public static final String allowtoMarkDispositionManagerActionCompleteCheckbox = "Allow to Mark Disposition Manager Action Complete";
    public static final String allowusertoupdateaserializedconfigurationwhenNCTypeallowsintegrationCheckbox = "Allow user to update a serialized configuration when NC Type allows integration";
    public static final String allowPreFillingofCauseCorrectiveActionCommentsCheckbox = "Allow Pre-Filling of Cause / Corrective Action Comments";
    public static final String allowtoMarkDispositionManagerInspectionCompleteCheckbox = "Allow to Mark Disposition Manager Inspection Complete";
    public static final String allowMaintenanceoftheNCPriorityFieldCheckbox = "Allow Maintenance of the NC Priority Field";
    public static final String allowVisibilitytothePurchasingDetailButtonCheckbox = "Allow Visibility to the Purchasing Detail Button";
    public static final String allowMassCommentsinNConCreateTabCheckbox = "Allow Mass Comments in NC on Create Tab";
    public static final String allowCreationofMultipleNCsCheckbox = "Allow Creation of Multiple NCs";
    public static final String allowSplitNCatCreateCheckbox = "Allow Split NC at Create";
    public static final String allowusertoviewDispositonTabpriortothestatusofWCLCheckbox = "Allow user to view Dispositon Tab prior to the status of WCL";
    public static final String allowMassEmailingfromNCProcessCheckbox = "Allow Mass Emailing from NC Process";
    public static final String allowProcessofMultipleNCsCheckbox = "Allow Process of Multiple NCs";
    public static final String allowSplitNCatDispositionCheckbox = "Allow Split NC at Disposition";
    public static final String allowReverseofMultipleNCsCheckbox = "Allow Reverse of Multiple NCs";
    public static final String allowCopyingofNCsCheckbox = "Allow Copying of NCs";
    public static final String allowProcessfromPRECheckbox = "Allow Process from PRE";
    public static final String allowProcessfromDISCheckbox = "Allow Process from DIS";
    public static final String allowEditingofDetailTaskPlanningRequiredCheckBoxCheckbox = "Allow Editing of Detail Task Planning Required Check Box";
    public static final String allowtoUnmarkTaskInspectionCompleteCheckbox = "Allow to Unmark Task / Inspection Complete";
    public static final String allowtoMarkTaskCompleteCheckbox = "Allow to Mark Task Complete";
    public static final String allowtoMarkInspectionCompleteCheckbox = "Allow to Mark Inspection Complete";
    public static final String allowEditingofNCTaskPlanningTasksoutofSequenceCheckbox = "Allow Editing of NC Task Planning Tasks out of Sequence";
    public static final String allowEditingofTaskCodeDescriptioninanNCTaskPlanningTemplateCheckbox = "Allow Editing of Task Code Description in an NC Task Planning Template";
    public static final String allowEditingofTaskCodeDescriptioninanNCTaskPlanCheckbox = "Allow Editing of Task Code Description in an NC Task Plan";
    public static final String allowusertomarkTaskInspectionCompleteiftheyarenottheAssignedToLoginIDApprovalGroupCheckbox = "Allow user to mark Task / Inspection Complete if they are not the Assigned To Login ID / Approval Group";
    public static final String allowUsertoAddModifyAssignedTofieldCheckbox = "Allow User to Add/Modify Assigned To field";
    public static final String alloweditofkeytaskplanningdataonlyatWCLCheckbox = "Allow edit of key task planning data only at WCL";
    public static final String noAccessRadioButton = "No Access";
    public static final String notRequiredRadioButton = "Not Required";
    public static final String allowtoRecordSourceInspectionCheckbox = "Allow to Record Source Inspection";
    public static final String allowReverseofInspectionsfromtheReceivingInspectionScreenCheckbox = "Allow Reverse of Inspections from the Receiving Inspection Screen";
    public static final String allowEditofRTVCheckbox = "Allow Edit of RTV";
    public static final String allowEditofScrapCheckbox = "Allow Edit of Scrap";
    public static final String allowEditofDestroyedinTestCheckbox = "Allow Edit of Destroyed in Test";
    public static final String allowEditofNCRCheckbox = "Allow Edit of NCR";
    public static final String allowUpdateofQuantitiesfromtheReceivingInspectionMaintenanceScreenCheckbox = "Allow Update of Quantities from the Receiving Inspection Maintenance Screen";
    public static final String allowMassUpdateofMasterRelationRecordCheckbox = "Allow Mass Update of Master Relation Record";
    public static final String allowabilitytoAddRemoveaQualityClausefromaPOLineItemCheckbox = "Allow ability to Add/Remove a Quality Clause from a PO/Line Item";
    public static final String allowUseofTemplatesontheSetInspectionParametersScreenCheckbox = "Allow Use of Templates on the Set Inspection Parameters Screen";
    public static final String allowReProcessforAutomationforselectedReceiversCheckbox = "Allow \"Re-Process for Automation\" for selected Receivers";
    public static final String allowusertocreateaconfigurationfromaninspectiontransactionCheckbox = "Allow user to create a configuration from an inspection transaction";
    public static final String allowusertoupdateaconfigurationfromaninspectiontransactionCheckbox = "Allow user to update a configuration from an inspection transaction";
    public static final String allowviewingofWorkOrderNotesontheSFEProcessScreenCheckbox = "Allow viewing of Work Order Notes on the SFE Process Screen";
    public static final String allowviewingofrelatedNonconformancesontheSFEProcessScreenCheckbox = "Allow viewing of related Nonconformances on the SFE Process Screen";
    public static final String allowusertoviewallTimeChargesagainstaWorkOrderCheckbox = "Allow user to view all Time Charges against a Work Order";
    public static final String byDepartmentCheckbox = "By Department";
    public static final String supervisedByCheckbox = "Supervised By";
    public static final String inspectionCheckbox = "Inspection";
    public static final String manufacturingCheckbox = "Manufacturing";
    public static final String otherCheckbox = "Other";
    public static final String allowDeleteofanUpperLevelTraceableConfigurationCheckbox = "Allow Delete of an Upper Level Traceable Configuration";
    public static final String allowDeleteofaLowerLevelTraceableConfigurationRelationCheckbox = "Allow Delete of a Lower Level Traceable Configuration Relation";
    public static final String prompttoUsetheTraceableBOMStandardWhenCreatingaTraceableConfigurationCheckbox = "Prompt to Use the Traceable BOM Standard When Creating a Traceable Configuration";
    public static final String allowTraceabilityMethodtobeChangedonLowerLevelTraceableConfigurationCheckbox = "Allow Traceability Method to be Changed on Lower Level Traceable Configuration";
    public static final String allowSerialNumberstobeUnassignedCheckbox = "Allow Serial Numbers to be Unassigned";
    public static final String allowusertomodifytheDateConfigurationEffectivefieldwhencreatingaDateEffectiveConfigurationCheckbox = "Allow user to modify the Date Configuration Effective field when creating a Date Effective Configuration";
    public static final String allowusertoeditAllowRevisionDifferencefieldinSNTraceableConfigurationCheckbox = "Allow user to edit Allow Revision Difference field in SN Traceable Configuration";
    public static final String allowusertoeditDesignRevisionfieldinSNTraceableConfigurationCheckbox = "Allow user to edit Design Revision field in SN Traceable Configuration";
    public static final String allowusertoCompleteaTraceableConfigurationCheckbox = "Allow user to Complete a Traceable Configuration";
    public static final String allowusertoperformaDeviceApprovalonaTraceableConfigurationCheckbox = "Allow user to perform a Device Approval on a Traceable Configuration";
    public static final String forcePasswordRevalidationwhenperformingDeviceHistoryApprovalCheckbox = "Force Password Revalidation when performing Device History Approval";
    public static final String allowusertoModifyKeyDataonaTraceableConfigurationCheckbox = "Allow user to Modify Key Data on a Traceable Configuration";
    public static final String allowNonTraceabilityfieldstobeChangedonaTraceableConfigurationCheckbox = "Allow Non-Traceability fields to be Changed on a Traceable Configuration";
    public static final String allowusertocreateanewTraceableConfigurationCheckbox = "Allow user to create a new Traceable Configuration";
    public static final String allowusertoRefreshPartRevisiononLowerLevelTraceableConfigurationCheckbox = "Allow user to Refresh Part Revision on Lower Level Traceable Configuration";
    public static final String allowusertoModifyKeyDataonaTraceableBOMCheckbox = "Allow user to Modify Key Data on a Traceable BOM";
    public static final String allowusertoCopyaTraceableBOMCheckbox = "Allow user to Copy a Traceable BOM";
    public static final String allowusertoperformLowerLevelConfigurationConfirmationCheckbox = "Allow user to perform Lower Level Configuration Confirmation";
    public static final String allowusertoinsertlowerlevelcomponentrecordsintoaTraceableConfigurationCheckbox = "Allow user to insert lower level component records into a Traceable Configuration";
    public static final String allowUsertoviewDeviceHistorypriortoConfigurationCompleteCheckbox = "Allow User to view Device History prior to Configuration Complete";
    public static final String allowusertovieweditSecurityControlledDataCheckbox = "Allow user to view/edit Security Controlled Data";
    public static final String allowusertoaccessLimitedOperationCodeConfigurationsCheckbox = "Allow user to access Limited Operation Code Configurations";
    public static final String allowusertoAddManualSerialNumberifItemMasterAutoGenerateSerialNumbersFromScreenisselectedCheckbox = "Allow user to Add Manual Serial Number(s) if Item Master Auto Generate Serial Numbers From Screen is selected";
    public static final String okButtonText = "Ok";
    public static final String okButtonId = "okButton";
    public static final String allowUserToReCalculateControlLimitsCheckbox = "Allow user to Re-Calculate Control Limits";
    public static final String allowCreationOfNewDocumentsCheckbox = "Allow Creation of New Documents";
    public static final String allowDocumentsCheckInOutCheckbox = "Allow Documents Check In / Out";
    public static final String allowUndoOfCheckOutCheckbox = "Allow Undo of Check Out";
    public static final String allowDocumentsToBeMarkedObsoleteCheckbox = "Allow Documents to be marked Obsolete";
    public static final String allowReverseReviseForStatusesOtherThanReleasedCheckbox = "Allow Reverse / Revise for statuses other than Released";
    public static final String allowReverseReviseForStatusOfReleasedCheckbox = "Allow Reverse / Revise for status of Released";
    public static final String allowObsoleteVoidDocumentsToBePrintedPreviewedCheckbox = "Allow Obsolete / Void Documents to be Printed / Previewed";
    public static final String allowSupersededDocumentsToBePrintedPreviewedCheckbox = "Allow Superseded Documents to be Printed / Previewed";
    // [End]: Elements inside Menu Item Access modals

    // [Start]: AC Menu Items Page Locators
    private static final String ModuleSetup_btn = "Module setup button#xpath=//div[@class='col-md-2']//button[text()='Module Setup']";
    private static final String AuditmangementsetupForm_Headertxt = "Audit mangement setup Form Headertxt#xpath=//div[@class='modal-header']//h3[text()='Audit Management Setup']";
    private static final String tooltype_txt = "tool type Field in gage and tool#xpath=//div//fieldset[@class='scheduler-border']/legend[text()='GT Specific Info']/../div/following::div[@class='col-sm-3 col-md-3 text-right']/label[@title='Stock Room']/../following-sibling::div[@class='col-sm-2 col-md-2']/input[@type='text' and @disabled='disabled']";
    public static final String auditManagementModuleDivId = "auditManagementModule";
    public static final String correctiveActionModuleDivId = "correctiveActionModule";
    public static final String complaintHandlingModuleDivId = "complaintHandlingModule";
    public static final String inProcessInspectionModuleDivId = "inProcessInspectionModule";
    public static final String nonConformanceModuleDivId = "nonConformanceModule";
    public static final String receivingInspectionModuleDivId = "receivingInspectionModule";
    public static final String shopFloorExecutionModuleDivId = "shopFloorExecutionModule";
    public static final String snPwadminModuleDivId = "snPwadminModule";
    public static final String statisticalProcessControlModuleDivId = "statisticalProcessControlModule";
    public static final String supplierRatingModuleDivId = "supplierRatingModule";
    public static final String trainingManagementModuleDivId = "trainingManagementModule";
    public static final String documentManagementModuleDivId = "documentManagementModule";
    // [End]: AC Menu Items Page Locators


    public void verifySNCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//h5[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                testStepPassed(checkboxValue + " checkbox is defaulty to true");
            } else {
                testStepFailed(checkboxValue + " checkbox is not defaulty to true");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }


    public void verifySNCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//h5[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                moveToElement(checkbox);
                testStepPassed(checkboxValue + " checkbox is defaulty to false");
            } else {
                moveToElement(checkbox);
                testStepFailed(checkboxValue + " checkbox is not defaulty to false");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[Start]: " + getMethodName());
    }


    public void moduleSNOksaving(String popUpHeaderName, String checkboxValue, String title) {
        testStepInfo("[Start]: " + getMethodName());
        try {

            String checkbox = "Checkbox#xpath=//h5[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                clickOn(checkbox);
                String Button = "Ok Button#xpath=//div[@id='snPwadminModule']//button[text()='" + title + "']";
                moveToElement(Button);
                clickOnSpecialElement(Button);
                testStepPassed(" Check box is " + title + " Selected ");
            } else {
                testStepFailed(" Ok button " + title + " is Unselected ");

            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        testStepInfo("[End]: " + getMethodName());
    }


    public void moduleSNreset(String popUpHeaderName, String checkboxValue, String title) {
        testStepInfo("[Start]: " + getMethodName());
        try {

            String checkbox = "Checkbox#xpath=//h5[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                clickOn(checkbox);
                String Button = "Ok Button#xpath=//div[@id='snPwadminModule']//button[text()='" + title + "']";
                clickOnSpecialElement(Button);
                testStepPassed(" Check box is " + title + " selected ");
            } else {
                testStepFailed(" Cancel button  is " + title + " Unselected ");

            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        testStepInfo("[Start]: " + getMethodName());
    }


    public void movetoOK(String title) {
        try {
            //div[@id='snPwadminModule']//button[@id='okButton']
            String Button = "Ok Button#xpath=//div[@id='snPwadminModule']//button[text()='" + title + "']";
            moveToElement(Button);
            testStepPassed("moved to ok button ");
            waitTime(3);
        } catch (Exception e) {
            testStepFailed("Not moved to ok ");
            e.printStackTrace();
        }
    }

    public void moduleSetUpSingleCheckBox(String values) {
        try {

            String checkbox = "Checking the checkbox #xpath=(//label[normalize-space()='" + values + "'])[7]//span[@class='dx-checkbox-icon']";
            testStepInfo(checkbox);

            if (isCheckBoxSelected(checkbox)) {
                testStepInfo("Checkbox is already selected");


            } else {


                clickOn(checkbox);
            }


        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnButton(String buttonName, String id) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + id + "']//button[text()='" + buttonName + "']";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }
        testStepInfo("[End]: " + getMethodName());
    }


    public void verifySPC_Page(String text) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String xpath = "Page Title#xpath=//b[contains(text(),'" + text + "')]";
            if (isElementPresent(xpath)) {
                testStepPassed("Statistical Process Control Setup is successfully launched");

            } else {
                testStepFailed("Statistical Process Control Setup is not launched");

            }

        } catch (Exception e) {
            testStepFailed("Statistical Process Control Setup is not found");

        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void verifySFE_Page(String text) {
        try {
            String xpath = "Page Title#xpath=//div[@class='modal-header']//h5[contains(text(),'" + text + "')]";
            if (isElementPresent(xpath)) {
                testStepPassed("Shop Floor Execution Setup is successfully launched");

            } else {
                testStepFailed("Shop Floor Execution Setup is not launched");

            }

        } catch (Exception e) {
            testStepFailed("Shop Floor Execution Setup is not found");

        }

    }

    public void verifySFE_SubPage(String text) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String xpath = "Page Title#xpath=//b[normalize-space()='" + text + "']";
            if (isElementPresent(xpath)) {
                testStepPassed("Shop Floor Execution Setup is successfully launched");

            } else {
                testStepFailed("Shop Floor Execution Setup is not launched");

            }

        } catch (Exception e) {
            testStepFailed("Shop Floor Execution Setup is not found");

        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void verifyCheckboxDefaultValueisTrue_SFE(String popUpHeaderName, String checkboxValue) {
        String checkbox = "Checkbox#xpath=//h5[text()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space()='" + checkboxValue + "']/div";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                testStepPassed(checkboxValue + " checkbox is defaulty to true");

            } else {
                testStepFailed(checkboxValue + " checkbox is not defaulty to true");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void verifyCheckboxDefaultValueisFalse_SFE(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//h5[text()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space()='" + checkboxValue + "']/div";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                testStepPassed(checkboxValue + " checkbox is defaulty to false");
            } else {
                testStepFailed(checkboxValue + " checkbox is not defaulty to false");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void clickOnCheckBox(String checkboxText) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String btn_tabName = "Tab name#xpath=//h5/child::b[text()=' Statistical Process Control ']/../parent::div/..//label[normalize-space()='" + checkboxText + "']/div | //b[normalize-space()='General SFE Setup']/../..//label[normalize-space()='" + checkboxText + "']/div | //b[normalize-space()='Supplier Rating Setup']/../..//label[normalize-space()='" + checkboxText + "']/div";
            {

                clickOn(btn_tabName);
                testStepInfo("Checkbox is clicked");

            }


        } catch (Exception e) {
            e.getMessage();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void verifyMenuItemAccessTabPopupGroupName(String popupMessages) {
        try {
            String popupMessage = "Popup Message#xpath=//legend[text()='" + popupMessages + "'] | //h5[text()='" + popupMessages + "']";
            WebElement MenuItemAccesspopup = findWebElement(popupMessage);
            String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
            if (popupMessages.equals(popupMessageMenuItemAccess)) {

                testStepPassed(popupMessages + " is Displayed");
            } else {
                testStepFailed(popupMessages + " is not Displayed");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void ClickOnModuleSetUp_btn() {
        try {
            if (isElementPresent(ModuleSetup_btn)) {
                clickOn(ModuleSetup_btn);
                testStepPassed("Succesfully got clicked on Module set up button");
            } else {
                testStepFailed("Failed to click on module set up button");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Exception occured while clicking on module set up button");
        }
    }


    public void verifyCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//*[normalize-space()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxValue.toLowerCase() + "']/div[@role='checkbox'] | //*[normalize-space()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxValue.toLowerCase() + "']/div[@role='checkbox']";
        try {

            String check = waitAndGetElementByPresence(checkbox, 0).getAttribute("aria-checked");
            moveToElement(checkbox);
            if (check.equalsIgnoreCase("true")) {
                testStepPassed("'" + checkboxValue + "' checkbox is default to true");
            } else {
                testStepFailed("'" + checkboxValue + "' checkbox is not default to true");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void VerifyFieldDisabled(String value, String i) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String loc = "field in GT specific info#xpath=(//fieldset[@class='scheduler-border']//label[normalize-space()='" + value + "']/../following-sibling::div/input[@disabled='disabled' and @type='text'])['" + i + "']";
            String val = findWebElement(loc).getAttribute("disabled");
            //String val=getAttributeValue(loc, "disabled");
            if (val.equalsIgnoreCase("true")) {
                testStepPassed("The field is disabled");
            } else {
                testStepFailed("Field is enabled");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void VerifyFieldIsImmediateright(String value, String i) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String loc = "field in GT specific info#xpath=(//fieldset[@class='scheduler-border']//label[normalize-space()='" + value + "']/../following-sibling::div/input[@disabled='disabled' and @type='text'])['" + i + "']";
            //String val= findWebElement(loc).getAttribute("disabled");
            //String val=getAttributeValue(loc, "disabled");
            if (isElementPresent(loc)) {
                testStepPassed("The field is next to the " + value + "");
            } else {
                testStepFailed("Field is is not next to " + value + "");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void VerifyElementPresent(String arrow) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String ele = "field in GT specific info#xpath=//fieldset[@class='scheduler-border']//legend[normalize-space()='GT Specific Info']/..//i[@class='glyphicon glyphicon-" + arrow + "']";
            if (isElementPresent(ele)) {
                testStepPassed("The field is next to the " + arrow + "");
            } else {
                testStepFailed("Field is is not next to " + arrow + "");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }


    public void verifyCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//*[normalize-space()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxValue.toLowerCase() + "']/div[@role='checkbox'] | //*[normalize-space()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxValue.toLowerCase() + "']/div[@role='checkbox']";

        try {
            String check = waitAndGetElementByPresence(checkbox, 0).getAttribute("aria-checked");
            moveToElement(checkbox);
            if (check.equalsIgnoreCase("false")) {
                testStepPassed(checkboxValue + " checkbox is default to false");
            } else {
                testStepFailed(checkboxValue + " checkbox is not default to false");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void Validatetext() {
        try {
            waitTime(2);
            String text = getText(AuditmangementsetupForm_Headertxt);
            if (text.equalsIgnoreCase("Audit Management Setup")) {
                testStepPassed("Audit management set up form launched succesfully");
            } else {
                testStepFailed("Failed to launch Audit management set up form");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Exception occured while launching Audit management set up form");
        }
    }


    public void Verifyalldata(String value, String expectedval) {
        testStepInfo("[Start]: " + getMethodName());
        boolean flag = false;
        try {

            String[] expectedValues = expectedval.split(",");
            for (String data : expectedValues) {
                List<WebElement> elements = driver.findElements(By.xpath("//fieldset[@class='scheduler-border']//label[normalize-space()='" + value + "']/../following-sibling::div/input[@disabled='disabled' and @type='text']"));
                for (WebElement element : elements) {
                    String val = element.getAttribute("value");
                    if (val.equalsIgnoreCase(data)) {

                        testStepPassed(" The " + val + " is correctly presented  ");
                        flag = true;
                        break;

                    } else {
                        flag = false;

                    }

                }
            }
            if (flag = false) {
                testStepFailed("The " + expectedValues + "  are not there ");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void clickforwback(String arrow) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            WebElement ele = driver.findElement(By.xpath("//fieldset[@class='scheduler-border']//legend[normalize-space()='GT Specific Info']/..//i[@class='glyphicon glyphicon-" + arrow + "']"));
            if (ele.isDisplayed()) {
                ele.click();
                testStepPassed("The field is next to the " + arrow + "");
            } else {
                testStepFailed("Field is is not next to " + arrow + "");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void verifyCheckboxvalueAutomaticallyChanged(String popUpHeaderName, String checkboxValue) {
        String checkbox = "Checkbox#xpath=//*[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox'] | //*[text()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox'] ";
        moveToElement(checkbox);
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");

            if (check.equalsIgnoreCase("false")) {
                testStepPassed(checkboxValue + " checkbox will automatically unchecked");
            } else {
                testStepFailed(checkboxValue + " checkbox will not be automatically unchecked");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void verifyCheckboxisDisabled(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//*[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox' and @aria-disabld='true'] | //*[text()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox' and @aria-disabled='true']";
        try {
            moveToElement(checkbox);
            //String check = findWebElement(checkbox).getAttribute("aria-checked");
            WebElement checkboxs = driver.findElement(By.xpath("//*[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox' and @aria-disabled='true'] | //*[text()='" + popUpHeaderName + "']/../parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox' and @aria-disabled='true']"));

            if (isElementPresent(checkbox)) {
                testStepPassed(checkboxValue + " checkbox will automatically disabled as Expected");
            } else {
                testStepFailed(checkboxValue + " checkbox will not be automatically disabled");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    public void clickOnSRCheckBox(String legendName, String checkboxName) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            String btn_tabName = "Checkbox#xpath=//b[normalize-space()='" + legendName + "']/../..//label[normalize-space()='" + checkboxName + "']//div[@class='dx-checkbox-container']";
            {

                clickOn(btn_tabName);
                testStepInfo("Checkbox is clicked");

            }


        } catch (Exception e) {
            e.getMessage();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }

    /***
     * Select select or deselect checkbox in Audit Management Setup pop-up by expected true/false parameter
     * @param popUpHeaderName pop header name
     * @param checkboxLabel check box label
     * @param checkboxValue check box value
     */
    public void checkUncheckCheckboxbyProvidedParameter(String popUpHeaderName, String checkboxLabel, String checkboxValue) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = "Checkbox#xpath=//*[normalize-space(text())='"+popUpHeaderName+"']/../../..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxLabel.toLowerCase() + "']/div";

        try {
            moveToElement(checkbox);
            String check = waitAndGetElementByPresence(checkbox, 0).getAttribute("aria-checked");
            if (check.equalsIgnoreCase(checkboxValue)) {
                testStepPassed("'"+ checkboxLabel + "' checkbox is default set to '" + checkboxValue + "'");
            } else {
                clickOn(checkbox);
                testStepPassed("'"+ checkboxLabel + "' checkbox is set to '" + checkboxValue + "'" );
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: " + getMethodName());
    }
}
