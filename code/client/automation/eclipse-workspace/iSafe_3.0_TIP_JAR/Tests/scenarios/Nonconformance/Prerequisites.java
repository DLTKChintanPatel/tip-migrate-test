package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class Prerequisites extends ApplicationKeywords {

    BaseClass obj;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;
    AccessControl accessControl;

    public Prerequisites(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    public void prerequisites() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        accessControl =new AccessControl(obj);

        String[] iconList = new String[] {"shield", "eye", "check-circle-o", "lock"};
        String[] labelNameList = new String[] {"PO Number", "PO Line Number", "Release Number", "Part Number"};
        String[] allowVoidFromStatusList = new String[] {"NEW", "WPD", "SPR", "WCA", "WD", "WA", "WCL", "CLS"};

        clickOnSideTab("Nonconformance");
        // For NC Type (RI)
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", "RI");
        nonConformance.clickOnNCListGridRowItem("RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Move Cause / Corrective Action Status Between Approvals and Closure", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Allocate all Serial Numbers when Processing to WCL", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Activate Disposition Manager", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Assign NC to the Author when all Task Code(s) are marked Task Complete", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Auto Assign");
        nonConformance.clearSpecificInputField("SPR", true);
        nonConformance.clearSpecificInputField("WCA", true);
        nonConformance.clearSpecificInputField("WPD", true);
        nonConformance.clearSpecificInputField("WD", true);
        nonConformance.clearSpecificInputField("WCL", true);

        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "SPR", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WPD", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WD", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCL", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Code Usage");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Defect Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Defect Location");
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Predisposition");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Process Code");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Defect Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Defect Location");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Predisposition");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Process Code");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Defect Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Defect Location");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Predisposition");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Process Code");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WCA", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WCA", "Corrective Action");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WD", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WD", "Disposition Code");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnTab("Validation");
        selectDropDownValue("Applies to", "C", false);
        selectDropDownValue("Require Discrepancy Description", "N", false, true);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnTab("UI Configuration");
        for (String label : labelNameList) {
            for (String icon : iconList) {
                ncTypeSetup.deSelectLabelUIConfigurationMIcons(label, icon);
            }
        }
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Void / Revision / Reassignment");
        for (String status : allowVoidFromStatusList){
            ncTypeSetup.checkbeforeProcessingFollowingStatus("Allow Void from Status", status);
        }
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Prompt User for Comment Input");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "Force Reassignment Comment");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        // For NC Type (NC)
        clickOnTab("NC Type List");
        filterGridColumn("NC Type", "NC");
        nonConformance.clickOnNCListGridRowItem("NC", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Move Cause / Corrective Action Status Between Approvals and Closure", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Allocate all Serial Numbers when Processing to WCL", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Activate Disposition Manager", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Assign NC to the Author when all Task Code(s) are marked Task Complete", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Auto Assign");
        nonConformance.clearSpecificInputField("SPR", true);
        nonConformance.clearSpecificInputField("WCA", true);
        nonConformance.clearSpecificInputField("WPD", true);
        nonConformance.clearSpecificInputField("WD", true);
        nonConformance.clearSpecificInputField("WCL", true);

        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "SPR", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WPD", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WD", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WA", false);
        nonConformance.verifySelectDeselectAlternativeAssignmentCheckbox("Author", "WCL", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Code Usage");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Defect Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Defect Location");
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Status NEW", "Predisposition");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status NEW", "Process Code");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Defect Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Defect Location");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Predisposition");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WPD", "Process Code");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Defect Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Defect Location");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Predisposition");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status SPR", "Process Code");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WCA", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WCA", "Corrective Action");

        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WD", "Cause Code");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Status WD", "Disposition Code");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnTab("Validation");
        selectDropDownValue("Applies to", "C", false);
        selectDropDownValue("Require Discrepancy Description", "N", false, true);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnTab("UI Configuration");
        for (String label : labelNameList) {
            for (String icon : iconList) {
                ncTypeSetup.deSelectLabelUIConfigurationMIcons(label, icon);
            }
        }
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Void / Revision / Reassignment");
        for (String status : allowVoidFromStatusList){
            ncTypeSetup.checkbeforeProcessingFollowingStatus("Allow Void from Status", status);
        }
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        // Deleting existing calendars
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Work Day");
        accessControl.setValueIntoSearchCalendarFromTextfield(getCurrentDate("MM/dd/yyyy"));
        clickOnAccessControlButton("Query","tab_identification");
        accessControl.deleteExistingCalendars();

        // Module setup
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Creation of NC documents", false);
        accessControl.selectNCSetupModalCheckbox("Allow Requirements to be Added", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box", false);
        accessControl.selectNCSetupModalCheckbox("Allow to Unmark Task / Inspection Complete", false);
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete", false);
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Inspection Complete", false);
        accessControl.selectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of NC Task Planning Tasks out of Sequence", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Task Code Description in an NC Task Planning Template", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Task Code Description in an NC Task Plan", false);
        accessControl.selectNCSetupModalCheckbox("Allow user to mark Task / Inspection Complete if they are not the Assigned To Login ID / Approval Group", false);
        accessControl.selectNCSetupModalCheckbox("Allow User to Add/Modify Assigned To field", false);
        accessControl.deselectNCSetupModalCheckbox("Allow edit of key task planning data only at WCL", false);
        accessControl.deselectNCSetupModalCheckbox("Allow Split NC at Create", true);

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Creation of NC documents", false);
        accessControl.selectNCSetupModalCheckbox("Allow Requirements to be Added", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box", false);
        accessControl.selectNCSetupModalCheckbox("Allow to Unmark Task / Inspection Complete", false);
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete", false);
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Inspection Complete", false);
        accessControl.selectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of NC Task Planning Tasks out of Sequence", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Task Code Description in an NC Task Planning Template", false);
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Task Code Description in an NC Task Plan", false);
        accessControl.selectNCSetupModalCheckbox("Allow user to mark Task / Inspection Complete if they are not the Assigned To Login ID / Approval Group", false);
        accessControl.selectNCSetupModalCheckbox("Allow User to Add/Modify Assigned To field", false);
        accessControl.deselectNCSetupModalCheckbox("Allow edit of key task planning data only at WCL", true);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure || accessControl.testFailure) {
            this.testFailure = true;
        }
    }
}
