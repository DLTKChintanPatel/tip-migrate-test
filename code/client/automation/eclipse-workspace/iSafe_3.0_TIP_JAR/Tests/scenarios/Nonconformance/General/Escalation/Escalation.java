/***
 * [TQ-274][SM_REQN_1699] The Application shall set the Escalation fields based on the NC Type parameters when the Assigned to field is populated
 * [TQ-277][SM_REQN_1702] The Application shall provide the ability to establish a "Date Action Due" value for each task Plan row
 * [TQ-293][SM_REQ_1002] The Application shall change escalation date on NC process based on setup.
 * [TQ-308][SM_REQN_1719] The Application shall set the "Date Next Escalation Due" date when the Portal User selects the Create function using the NC Type "Warn User" value for status "NEW"
 * [TQ-305][SM_REQN_1716] The Application shall use the NC Type Escalation Parameters when determining the Date Next Escalation Due
 * [TQ-322][SM_REQN_1733] The Application shall calculate "Date Next Escalation Due" at status "WCA" using the "System Date" plus the NC Type "Warn User" value at status "WCA" when the process function is selected and the after status = 'WCA'
 * [TQ-319][SM_REQN_1730] The Application shall not calculate "Date Next Escalation Due" at status "SPR" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
 * [TQ-320][SM_REQN_1731] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCA' using the NC Type "Warn User" value for status "WCA"
 * [TQ-321][SM_REQN_1732] The Application shall not set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCA' if no NC Type "Warn User" value at status "WCA" exist
 * [TQ-323][SM_REQN_1734] The Application shall calculate "Date Next Escalation Due" at status "WCA" using the "Current System Date" plus the NC Type "Warn User" value at status "WCA" when the "Reassign" function is selected and the NC Type parameter
 * [TQ-328][SM_REQN_1739] The Application shall calculate "Date Next Escalation Due" at status "WPD" using the "Date Created" plus the NC Type "Warn User" value at status "WPD"
 * [TQ-329][SM_REQN_1740] The Application shall calculate "Date Next Escalation Due" at status "WPD" using the "Current System Date" plus the NC Type "Warn User" value at status "WPD" when the "Reassign" function is selected and the NC Type parameter
 * [TQ-316][SM_REQN_1727] The Application shall calculate "Date Next Escalation Due" at status "SPR" using the "Date Created" plus the NC Type "Warn User" value at status "SPR"
 * [TQ-314][SM_REQN_1724] The Application shall not calculate "Date Next Escalation Due" at status "NEW" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
 * [TQ-312][SM_REQN_1722] The Application shall calculate "Date Next Escalation Due" at status "NEW" using the "Current System Date" plus the NC Type "Warn User" value at status "NEW"
 * [TQ-332][SM_REQN_1743] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WD' using the NC Type "Warn User" value for status "WD"
 * [TQ-334][SM_REQN_1745] The Application shall calculate "Date Next Escalation Due" at status "WD" using the "Date Created" plus the NC Type "Warn User" value at status "WD"
 * [TQ-335][SM_REQN_1746] The Application shall calculate "Date Next Escalation Due" at status "WD" using the "Current System Date" plus the NC Type "Warn User" value at status "WD" when the "Reassign" function is selected and the NC Type parameter
 * [TQ-340][SM_REQN_1751] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
 * [TQ-341][SM_REQN_1752] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter
 * [TQ-342][SM_REQN_1753] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCL'
 * [TQ-343][SM_REQN_1754] The Application shall not calculate 'Date Next Escalation Due' at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
 * [TQ-333][SM_REQN_1744] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WD' if no NC Type 'Warn User' value at status 'WD' exist
 * [TQ-325][SM_REQN_1736] The Application shall not calculate 'Date Next Escalation Due' at status 'WCA' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
 * [TQ-326][SM_REQN_1737] The Application shall set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WPD' using the NC Type 'Warn User' value for status 'WPD'
 * [TQ-327][SM_REQN_1738] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WPD' if no NC Type 'Warn User' value at status 'WPD' exist
 * [TQ-330][SM_REQN_1741] The Application shall not set the "Date Next Escalation Due" date when the Portal User selects the "Reassign" function if no NC Type "Warn User" value exists at status "WPD"
 * [TQ-331][SM_REQN_1742] The Application shall not calculate "Date Next Escalation Due" at status "WPD" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
 * [TQ-336][SM_REQN_1747] The Application shall not set the "Date Next Escalation Due" date when the Portal User selects the "Reassign" function if no NC Type "Warn User" value exists at status "WD"
 * [TQ-397][SQM_35371_0461] The Application shall use the NC Type 'Warn User' Escalation Parameters when determining the Date Next Escalation Due for status WA
 * [TQ-400][SQM_35371_0464] The Application shall not set the 'Date Next Escalation Due' date when Reassigning to the first Approval Row if no NC Type 'Warn User' value at status 'WA' exist
 * [TQ-401][SQM_35371_0465] The Application shall calculate 'Date Next Escalation Due' at status 'WA' using the 'system date' plus the NC Type 'Warn User' value at status 'WA' for any Reassign change at status WA
 * [TQ-337][SM_REQN_1748] The Application shall not calculate "Date Next Escalation Due" at status "WD" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
 * [TQ-338][SM_REQN_1749] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCL' using the NC Type "Warn User" value for status "WCL"
 * [TQ-339][SM_REQN_1750] The Application shall not set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCL' if no NC Type "Warn User" value at status "WCL" exist
 * [TQ-324][SM_REQN_1735] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCA'
 * [TQ-318][SM_REQN_1729] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'SPR'
 * [TQ-317][SM_REQN_1728] The Application shall calculate 'Date Next Escalation Due' at status 'SPR'
 * [TQ-433][SQM_35371_0520] The Application shall set the 'Date Next Escalation Due' date when the system processes the NC and the after NC status = 'WCA' using the NC Type 'Warn User' value for status 'WCA'
 * [TQ-435][SQM_35371_0522] The Application shall calculate 'Date Next Escalation Due' at status 'WCA' using the 'Date processed' plus the NC Type 'Warn User' value at status 'WCA'
 * [TQ-439][SQM_35371_0526] The Application shall set the 'Date Next Escalation Due' date when the Approvals are complete and the system processes the NC and the after NC status = 'WCL' using the NC Type 'Warn User' value for status 'WCL'
 * [TQ-403][SQM_35371_0466] The Application shall calculate 'Date Next Escalation Due' at status 'WA' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WA' when the 'Reassign' function is selected and the NC Type parameter
 * [TQ-347][SM_REQN_1758] The Application shall set the "Next Escalation Date "when the required Task and Inspection check boxes are unchecked on the currently selected Task Plan Row
 * [TQ-348][SM_REQN_1759] The Application shall calculate "Next Escalation Date" at status "WCL" using the "Date Action Due" using the NC Type Task Plan "Warn User" value that could be a negative value when the Portal User assigns loginID
 * [TQ-311][SM_REQN_1721] The Application shall calculate 'Date Next Escalation Due' at status 'NEW' using the 'Date Created' plus the NC Type 'Warn User' value at status 'NEW'
 * [TQ-313][SM_REQN_1723] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'NEW'
 * [TQ-315][SM_REQN_1726] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'SPR' if no NC Type 'Warn User' value at status 'SPR' exist
 * [TQ-350][SM_REQN_1761] The Application shall not set the "Next Escalation Date" date when the Portal User changes the "Assigned to" value if no NC Type Task Plan "Warn User" value exists
 * [TQ-441][SQM_35371_0528] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
 * [TQ-434][SQM_35371_0521] The Application shall not set the 'Date Next Escalation Due' date when the system processes a NC and the after NC status = 'WCA' if no NC Type 'Warn User' value at status 'WCA' exist
 * [TQ-438][SQM_35371_0525] The Application shall not Reassign the NC when processing to the next activated status of 'WCL' if no NC Type Auto_Assign value are set for status 'WCL'
 * [TQ-440][SQM_35371_0527] The Application shall not set the 'Date Next Escalation Due' date when the system processes a NC and the after NC status = 'WCL' if no NC Type 'Warn User' value at status 'WCL' exist
 * [TQ-304][SM_REQN_1715] The Application shall clear the 'Last Escalation ID' when the 'Reassign' function is selected regardless of NC Status
 * [TQ-395][SQM_35371_0459] The Application shall clear the 'Last Escalation ID' when the NC Status changes to 'WA'
 * [TQ-405][SQM_35371_0468] The Application shall not calculate 'Date Next Escalation Due' at status 'WA' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
 * [TQ-404][SQM_35371_0467] The Application shall not set the 'Date Next Escalation Due' date when the user selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WA'
 * [TQ-346][SM_REQN_1757] The Application shall clear the "Next Escalation Date" when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
 * [TQ-447][SQM_35371_0534] The Application shall clear the 'Date Next Escalation Due' date when auto_processing from 'WA' to 'CLS'
 * [TQ-448][SQM_35371_0535] The Application shall clear the 'Date Next Escalation Due' date when the system auto_processes a NC from 'WA' to 'CLS'
 * [TQ-349][SM_REQN_1760] The Application shall calculate 'Next Escalation Date' at status 'WCL' using the 'Date Extended' if populated and not the 'Date Action Due' using the NC Type Task Plan 'Warn User' value that could be a negative value
 * [TQ-344][SM_REQN_1755] The Application shall clear the 'Last Escalation ID' when the 'Assigned to' value is changed to a new ID on the Currently Selected Task Plan Row
 * [TQ-411][SQM_35371_0484] The Application shall not allow a user to set the 'N/A for Approval' to (T)rue for any approval row derived from a Disposition code where the 'Do Not allow NC Approval to be marked N/A' is enabled
 * [TQ-345][SM_REQN_1756] The Application shall clear the 'Last Escalation ID' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
 * [TQ-420][SQM_35371_0498] The Application shall prompt the user upon successful Login ID Validation 'Do you want to mark as 'Approved' the line assigned to ….. (Current value from the 'Responsible for Approval' column
 * [TQ-428][SQM_35371_0514] The Application shall change the NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is enabled
 * [TQ-309][SM_REQN_1720] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the Create function if no NC Type 'Warn User' value at status 'NEW' exist
 */
package scenarios.Nonconformance.General.Escalation;

import automationFramework.GenericKeywords;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class Escalation extends ApplicationKeywords {

    BaseClass obj;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;
    AccessControl accessControl;
    String userName;
    String[] nonWorkingDays = GenericKeywords.getConfigProperty("DefaultNonWorkingDays").split(",");

    public Escalation(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Validate the NC's "Date Next Escalation Due" is generated based on the Action Date plus the number of days for Warn User.
     */
    public void sM_REQN_1699() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;
        String actualFutureDate;
        String expectedFutureDate;

        //TEST1: Confirm that the NC's "Date Next Escalation Due" was  generated based on the Action Date plus the number of days for Warn User
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
	    clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "NEW", "1");
        nonConformance.setValueIntoEscalationTabSpecificField("Escalation", "NEW", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        expectedFutureDate = getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "yyyy-MM-dd", nonWorkingDays);
        actualFutureDate = nonConformance.getTextFromInputField("Date Next Escalation Due");
        assertEquals(actualFutureDate, expectedFutureDate, "Next Escalation Due date is not selected as expected");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "NEW");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    public void sM_REQN_1702() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String currentDate;

        //TEST1: Confirm that the Task Planning Task row's Date Action Due would be entered and displayed correctly.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        waitForLoadingSpinner();
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Require An Action Due Date for Any Task that is Assigned to a Loginid", false);
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);

        // Reverting back "Require An Action Due Date for Any Task that is Assigned to a Loginid" checkbox status
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        waitForLoadingSpinner();
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Require An Action Due Date for Any Task that is Assigned to a Loginid", true);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-293][SM_REQ_1002] The Application shall change escalation date on NC process based on setup.
     */
    public void sM_REQ_1002() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1:  In Nonconform History confirm that the Next  Escalation Date would calculate = Current Action Date + Warn User Days.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCL", "1");
        nonConformance.setValueIntoEscalationTabSpecificField("Escalation", "WCL", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        ncNumber = nonConformance.GetStatus("NC Number");
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "WCL");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate the Application shall set the "Date Next Escalation Due" date when the Portal User selects the Create function using the NC Type "Warn User" value for status "NEW"
     */
    public void sM_REQN_1719() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's "Date Next Escalation Due" was updated based on the Action Date (date created, processed, reversed or reassigned) plus the number of days for Warn User at Status: NEW.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "NEW", "1");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "NEW");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        ncNumber = nonConformance.GetStatus("NC Number");


        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || obj.testFailure || ncTypeSetup.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate the Application shall use the NC Type Escalation Parameters when determining the Date Next Escalation Due
     */
    public void sM_REQN_1716() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's "Date Next Escalation Due" was  calculate based on the Action Date (date created, processed, reversed or reassigned) plus the number of days for Escalation.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueInSpecificField("Warn User", "1", true);
        nonConformance.setValueInSpecificField("Escalation", "1", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        ncNumber = nonConformance.GetStatus("NC Number");
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.clearSpecificInputField("Warn User", true);
        nonConformance.clearSpecificInputField("Escalation", true);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall calculate "Date Next Escalation Due" at status "WCA" using the "System Date" plus the NC Type "Warn User" value at status "WCA" when the process function is selected and the after status = 'WCA'
     */
    public void sM_REQN_1733() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC’s "Date Next Escalation Due" was updated at the point of Processing, based on the "System Date" plus the NC Type's number of days for Warn User at Status: WCA.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCA", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        ncNumber = nonConformance.GetStatus("NC Number");
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCA");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "NEW");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Verify NC's "Date Next Escalation Due" would not update at Status: SPR, due to NC Type Parameter: "When Reassigning This Document Type, Reset Escalation Information" checkbox being disabled.
     */
    public void sM_REQN_1730() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        clickOnButton("Reassign");
        clickOnDots("Assignee LoginID/Approval Group");
        clickOnConfigurationButton("Query", "findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "NC", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Verify NC’s "Date Next Escalation Due" was updated based on the Date Created plus the number of days for Warn User at Status: WCA
     * NC's "Date Next Escalation Due" would not be updated due to the number of days for Warn User not existing at Status: WCA.
     */
    public void sM_REQN_1731() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;

        /* START: [TQ-320][SM_REQN_1731] */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCA", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "NC", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        /* Revert back NC Type Setup Settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCA");
        clickOnConfigurationButton("Save","pageContent");
        /* END: [TQ-320][SM_REQN_1731] */

        /* START: [TQ-321][SM_REQN_1732] */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "NC", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/d/yyyy"), "Date Next Escalation Due grid column value should be current date");
        /* END: [TQ-321][SM_REQN_1732] */

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Verify The "Date Next Escalation Due" would be calculated equal to the "Current System Date" plus the NC Type "Warn User" value at status "WCA" when the "Reassign" function is selected and the NC Type Parameter: "When Reassigning This Document Type, Reset Escalation Information" checkbox is enabled.
     */
    public void sM_REQN_1734() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");

        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCA", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        clickOnButton("Reassign");
        clickOnDots("Assignee LoginID/Approval Group");
        clickOnConfigurationButton("Query", "findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        /* Revert back NC Type Setup Settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCA");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-332][SM_REQN_1743] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WD' using the NC Type "Warn User" value for status "WD"
     * [TQ-334][SM_REQN_1745] The Application shall calculate "Date Next Escalation Due" at status "WD" using the "Date Created" plus the NC Type "Warn User" value at status "WD"
     * [TQ-335][SM_REQN_1746] The Application shall calculate "Date Next Escalation Due" at status "WD" using the "Current System Date" plus the NC Type "Warn User" value at status "WD" when the "Reassign" function is selected and the NC Type parameter
     */
    public void sM_REQN_1743() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String futureDateValue;
        String secondUsername;
        String currentDate;
        String ncNumber;
        String ncType;

        //TEST1: Verify "Date Next Escalation Due" at status "WD" using the "Date Created" plus the NC Type "Warn User" value at status "WD"
        //TEST1: Verify "Date Next Escalation Due" at status "WD" using the "Current System Date" plus the NC Type "Warn User" value at status "WD" when the "Reassign" function is selected and the NC Type parameter
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WD", "1");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("When Reassigning NC, Reset Escalation Information", true);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnButton("Reassign");
        secondUsername = getConfigProperty("secondUsername");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", secondUsername, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok", "reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        currentDate = nonConformance.getCurrentDate("yyyy-MM-dd");
        futureDateValue = getFutureDate(1, "yyyy-MM-dd");
        if (futureDateValue.equals(textFieldValue) || currentDate.equals(textFieldValue)){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due: "+textFieldValue+" is not same as expected future date: "+futureDateValue);
        }

        //Revert back WD of Warn User
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WD");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-320][SM_REQN_1731] Verify NC’s "Date Next Escalation Due" was updated based on the Date Created plus the number of days for Warn User at Status: WPD.
     * [TQ-321][SM_REQN_1732] Verify The "Date Next Escalation Due" would be calculated equal to the "Current System Date" plus the NC Type "Warn User" value at status "WPD" when the "Reassign" function is selected and the NC Type Parameter: "When Reassigning This Document Type, Reset Escalation Information" checkbox is enabled.
     */
    public void sM_REQN_1739() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WPD", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        clickOnButton("Reassign");
        clickOnDots("Assignee LoginID/Approval Group");
        clickOnConfigurationButton("Query", "findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        /* Revert back NC Type Setup Settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WPD");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall calculate "Date Next Escalation Due" at status "NEW" using the "Current System Date" plus the NC Type "Warn User" value at status "NEW"
     */
    public void sM_REQN_1722() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;

        //TEST1: The "Date Next Escalation Due" would be calculated equal to the "Current System Date" plus the NC Type "Warn User" value at status "NEW" when the "Reassign" function is selected and the NC Type Parameter: "When Reassigning This Document Type, Reset Escalation Information" checkbox is enabled.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        nonConformance.verifySelectDeselectCheckbox("Force Reassignment Comment", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Revert back NC Type Setup Settings
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
//        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        nonConformance.verifySelectDeselectCheckbox("Force Reassignment Comment", true);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall not calculate "Date Next Escalation Due" at status "NEW" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
     */
    public void sM_REQN_1724() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;

        //TEST1: The "Date Next Escalation Due" would be calculated equal to the "Current System Date" plus the NC Type "Warn User" value at status "NEW" when the "Reassign" function is selected and the NC Type Parameter: "When Reassigning This Document Type, Reset Escalation Information" checkbox is enabled.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        nonConformance.verifySelectDeselectCheckbox("Force Reassignment Comment", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        waitForLoadingSpinner();
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), "", "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall calculate "Date Next Escalation Due" at status "SPR" using the "Date Created" plus the NC Type "Warn User" value at status "SPR"
     */
    public void sM_REQN_1727() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC’s "Date Next Escalation Due" was updated based on the Date Created plus the number of days for Warn User at Status: SPR.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "SPR", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        ncNumber = nonConformance.GetStatus("NC Number");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [SM_REQN_1751] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
     * [SM_REQN_1752] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter
     */
    public void sM_REQN_1751() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String futureDateValue;
        String secondUsername;
        String currentDate;
        String ncNumber;
        String ncType;

        //TEST1: Verify 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
        //TEST1: Verify 'Date Next Escalation Due' at status 'WCL' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCL", "1");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("When Reassigning NC, Reset Escalation Information", true);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnButton("Reassign");
        secondUsername = getConfigProperty("secondUsername");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", secondUsername, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok", "reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        currentDate = nonConformance.getCurrentDate("yyyy-MM-dd");
        futureDateValue = getFutureDate(1, "yyyy-MM-dd");
        if (futureDateValue.equals(textFieldValue) || currentDate.equals(textFieldValue)){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due: " + textFieldValue + " is not same as expected future date: " + futureDateValue);
        }

        //Revert back WCL of Warn User
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-342][SM_REQN_1753] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCL'
     * [TQ-343][SM_REQN_1754] The Application shall not calculate 'Date Next Escalation Due' at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
     */
    public void sM_REQN_1753() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String secondUsername;
        String ncNumber;
        String ncType;

        //TEST1: Verify 'Date Next Escalation Due' date is not set when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCL'
        //TEST1: Verify 'Date Next Escalation Due' date is not calculate at status 'WCL' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("When Reassigning NC, Reset Escalation Information", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnButton("Reassign");
        secondUsername = getConfigProperty("secondUsername");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", secondUsername, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok", "reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WCL", "NC number is not at :'" + ncNumber + "' is not at WCL status, current status is :'" + ncStatus + "'");
        if (textFieldValue.equals("")){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due value is :'" + textFieldValue + "' but it should be empty");
        }

        //Revert back WCL of Warn User
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("When Reassigning NC, Reset Escalation Information", true);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-333][SM_REQN_1744] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WD' if no NC Type 'Warn User' value at status 'WD' exist
     */
    public void sM_REQN_1744() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;
        String ncType;

        //TEST1: Verify 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WD' if no NC Type 'Warn User' value at status 'WD' exist
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WD");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WD", "NC number is not at :'" + ncNumber + "' is not at WD status, current status is :'" + ncStatus + "'");
        if (textFieldValue.equals("")){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due value is :'" + textFieldValue + "' but it should be empty");
        }

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall not calculate 'Date Next Escalation Due' at status 'WCA' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
     */
    public void sM_REQN_1736() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;

        //TEST1: The "Date Next Escalation Due" would be calculated equal to the "Current System Date" plus the NC Type "Warn User" value at status "NEW" when the "Reassign" function is selected and the NC Type Parameter: "When Reassigning This Document Type, Reset Escalation Information" checkbox is enabled.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        nonConformance.verifySelectDeselectCheckbox("Force Reassignment Comment", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be tomorrows date");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WPD' using the NC Type 'Warn User' value for status 'WPD'
     */
    public void sM_REQN_1737() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC’s 'Date Next Escalation Due' was updated based on the Date Created plus the number of days for Warn User at Status: WPD.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WPD", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WPD");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * Validate The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'WPD' if no NC Type 'Warn User' value at status 'WPD' exist
     */
    public void sM_REQN_1738() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's 'Date Next Escalation Due' would not be updated due to the number of days for Warn User not existing at Status: WPD.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WPD");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [SM_REQN_1741] The Application shall not set the "Date Next Escalation Due" date when the Portal User selects the "Reassign" function if no NC Type "Warn User" value exists at status "WPD"
     */
    public void sM_REQN_1741() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;
        String ncType = retrieve("NC_Type");

        /* Verify NC's "Date Next Escalation Due" would not be updated due to the number of days for Warn User not existing at Status: WPD. */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WPD");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [SM_REQN_1742] The Application shall not calculate "Date Next Escalation Due" at status "WPD" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
     */
    public void sM_REQN_1742() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");

        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        clickOnButton("Reassign");
        clickOnDots("Assignee LoginID/Approval Group");
        clickOnConfigurationButton("Query", "findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), "", "Date Next Escalation Due grid column value should be empty");

        /* Revert back NC Type Setup Settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [SM_REQN_1747] The Application shall not set the "Date Next Escalation Due" date when the Portal User selects the "Reassign" function if no NC Type "Warn User" value exists at status "WD"
     */
    public void sM_REQN_1747() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");

        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WD");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-397][SQM_35371_0461] The Application shall use the NC Type 'Warn User' Escalation Parameters when determining the Date Next Escalation Due for status WA
     * [TQ-401][SQM_35371_0465] The Application shall calculate 'Date Next Escalation Due' at status 'WA' using the 'system date' plus the NC Type 'Warn User' value at status 'WA' for any Reassign change at status WA
     * [TQ-395][SQM_35371_0459] The Application shall clear the 'Last Escalation ID' when the NC Status changes to 'WA'
     */
    public void sM_REQN_35371_0461() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String futureDateValue;
        String currentDate;
        String ncNumber;
        String ncType;

        //TEST1: Verify 'Warn User' Escalation Parameters when determining the Date Next Escalation Due for status WA
        //TEST1: Verify 'Date Next Escalation Due' at status 'WA' using the 'system date' plus the NC Type 'Warn User' value at status 'WA' for any Reassign change at status WA
        // Start: [TQ-395][SQM_35371_0459]
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WA", "1");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        assertEquals(nonConformance.getTextFromInputField("Last Escalation ID", true), "", "Date Next Escalation Due grid column value should be empty");
        // End: [TQ-395][SQM_35371_0459]
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WA", "Expected NC is 'WA' but found '" + ncStatus + "'");
        currentDate = nonConformance.getCurrentDate("yyyy-MM-dd");
        futureDateValue = getFutureDate(1, "yyyy-MM-dd");
        if (futureDateValue.equals(textFieldValue) || currentDate.equals(textFieldValue)){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due: " + textFieldValue + " is not same as expected future date: " + futureDateValue);
        }

        //Revert back WA of Warn User
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WA");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-400][SQM_35371_0464] The Application shall not set the 'Date Next Escalation Due' date when Reassigning to the first Approval Row if no NC Type 'Warn User' value at status 'WA' exist
     */
    public void sM_REQN_35371_0464() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;
        String ncType;

        //TEST1: Verify 'Date Next Escalation Due' date when Reassigning to the first Approval Row if no NC Type 'Warn User' value at status 'WA' exist
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WA");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WA", "Expected NC is 'WA' but found '" + ncStatus + "'");
        if (textFieldValue.equals("")){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due value is :'" + textFieldValue + "' but it should be empty");
        }

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [SM_REQN_1748] The Application shall not calculate "Date Next Escalation Due" at status "WD" when the "Reassign" function is selected and the NC Type parameter "When Reassigning This Document Type, Reset Escalation Information" is unchecked (F)alse
     */
    public void sM_REQN_1748() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.checkbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        clickOnButton("Reassign");
        clickOnDots("Assignee LoginID/Approval Group");
        clickOnConfigurationButton("Query", "findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), "", "Date Next Escalation Due grid column value should be empty");

        /* Revert back NC Type Setup Settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        ncTypeSetup.UncheckbeforeProcessingFollowingStatus("Reassignment", "When Reassigning NC, Reset Escalation Information");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-338][SM_REQN_1749] The Application shall set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCL' using the NC Type "Warn User" value for status "WCL"
     * [TQ-339][SM_REQN_1750] The Application shall not set the "Date Next Escalation Due" date when the Portal User processes a NC and the after NC status = 'WCL' if no NC Type "Warn User" value at status "WCL" exist
     */
    public void sM_REQN_1749() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;
        String ncType = retrieve("NC_Type");

        /* START: [TQ-338][SM_REQN_1749] */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCL", "1");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        /* Reverting back Escalation field value */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        clickOnConfigurationButton("Save","pageContent");
        /* END: [TQ-338][SM_REQN_1749] */

        /* START: [TQ-339][SM_REQN_1750] */
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");
        /* END: [TQ-339][SM_REQN_1750] */

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-324][SM_REQN_1735] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WCA'
     */
    public void sM_REQN_1735() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String  ncNumber;
        String actualDate;
        String expectedDate;

        //TEST1: Confirm that the NC's 'Date Next Escalation Due' would not be updated due to the number of days for Warn User not existing at Status: WCA.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCA");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        expectedDate = "";
        actualDate = nonConformance.getTextFromInputField("Date Next Escalation Due");
        assertEquals(actualDate, expectedDate, "Next Escalation Due date is not selected as expected");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-318][SM_REQN_1729] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'SPR'
     * [TQ-315][SM_REQN_1726] The Application shall not set the 'Date Next Escalation Due' date when the Portal User processes a NC and the after NC status = 'SPR' if no NC Type 'Warn User' value at status 'SPR' exist
     */
    public void sM_REQN_1729() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's "Date Next Escalation Due" would not be updated due to the number of days for Warn User not existing at Status: SPR.
        // Start: [TQ-318][SM_REQN_1729], [TQ-315][SM_REQN_1726]
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");
        // End: [TQ-315][SM_REQN_1726]

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        waitForLoadingSpinner();
        clickOnTab("Discrepancy");
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be current date");
        // End: [TQ-318][SM_REQN_1729]

        if (nonConformance.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-317][SM_REQN_1728] The Application shall calculate 'Date Next Escalation Due' at status 'SPR'
     */
    public void sM_REQN_1728() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;

        //TEST1: The 'Date Next Escalation Due' would be calculated equal to the 'Current System Date' plus the NC Type 'Warn User' value at status 'SPR' when the 'Reassign function is selected and the NC Type Parameter: 'When Reassigning This Document Type, Reset Escalation Information' checkbox is enabled.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");

        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", true);
        nonConformance.verifySelectDeselectCheckbox("Force Reassignment Comment", false);
        clickOnConfigurationButton("Save","pageContent");

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-433][SQM_35371_0520] The Application shall set the 'Date Next Escalation Due' date when the system processes the NC and the after NC status = 'WCA' using the NC Type 'Warn User' value for status 'WCA'
     * [TQ-435][SQM_35371_0522] The Application shall calculate 'Date Next Escalation Due' at status 'WCA' using the 'Date processed' plus the NC Type 'Warn User' value at status 'WCA'
     * [TQ-439][SQM_35371_0526] The Application shall set the 'Date Next Escalation Due' date when the Approvals are complete and the system processes the NC and the after NC status = 'WCL' using the NC Type 'Warn User' value for status 'WCL'
     * [TQ-403][SQM_35371_0466] The Application shall calculate 'Date Next Escalation Due' at status 'WA' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WA' when the 'Reassign' function is selected and the NC Type parameter
     */
    public void sM_REQN_35371_0520() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String futureDateValue;
        String currentDate;
        String ncNumber;
        String ncType;

        //TEST1: Verify 'Date Next Escalation Due' at status 'WCA' using the 'Date processed' plus the NC Type 'Warn User' value at status 'WCA'
        //TEST1: Verify 'Date Next Escalation Due' date when the Approvals are complete and the system processes the NC and the after NC status = 'WCL' using the NC Type 'Warn User' value for status 'WCL'
        //TEST1: Verify 'Date Next Escalation Due' at status 'WA' using the 'Current System Date' plus the NC Type 'Warn User' value at status 'WA' when the 'Reassign' function is selected and the NC Type parameter
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCL", "1");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WCL", "Expected NC is 'WCL' but found '" + ncStatus + "'");
        currentDate = nonConformance.getCurrentDate("yyyy-MM-dd");
        futureDateValue = getFutureDate(1, "yyyy-MM-dd");
        if (futureDateValue.equals(textFieldValue) || currentDate.equals(textFieldValue)){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due: " + textFieldValue + " is not same as expected future date: " + futureDateValue);
        }

        //Revert back WCL of Warn User
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-347][SM_REQN_1758] The Application shall set the "Next Escalation Date "when the required Task and Inspection check boxes are unchecked on the currently selected Task Plan Row
     * [TQ-348][SM_REQN_1759] The Application shall calculate "Next Escalation Date" at status "WCL" using the "Date Action Due" using the NC Type Task Plan "Warn User" value that could be a negative value when the Portal User assigns loginID
     * [TQ-441][SQM_35371_0528] The Application shall calculate 'Date Next Escalation Due' at status 'WCL' using the 'Date Created' plus the NC Type 'Warn User' value at status 'WCL'
     */
    public void sM_REQN_1758() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "WCL", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.clickOnTaskPlanningOkButton();
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        /* Revert back NC Type Setup settings */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-311][SM_REQN_1721] The Application shall calculate 'Date Next Escalation Due' at status 'NEW' using the 'Date Created' plus the NC Type 'Warn User' value at status 'NEW'
     */
    public void sM_REQN_1721() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's 'Date Next Escalation Due' was updated based on the Action Date (date created, processed, reversed or reassigned) plus the number of days for Warn User at status: NEW.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);

		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setValueIntoEscalationTabSpecificField("Warn User", "NEW", "1");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        nonConformance.setValueInSpecificField("Date Next Escalation Due", getFutureDate(3, "MM/dd/yyyy"));
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        waitForLoadingSpinner();
        clickOnTab("Identification");

        clickOnButton("Reverse");
        nonConformance.setDocumentReversalComments("Test Automation");
        clickOnAccessControlButton("Ok", "documentReversalMess");
        nonConformance.verifyNcStatus("NEW");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getExpectedWorkingDay(getCurrentDate("yyyy-MM-dd"), 1, "M/d/yyyy", nonWorkingDays), "Date Next Escalation Due grid column value should be next working day");

        // Reverting back Escalation field value
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-313][SM_REQN_1723] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'NEW'
     * [TQ-309][SM_REQN_1720] The Application shall not set the 'Date Next Escalation Due' date when the Portal User selects the Create function if no NC Type 'Warn User' value at status 'NEW' exist
     */
    public void sM_REQN_1723() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's 'Date Next Escalation Due' would not be updated due to the number of days for Warn User not existing at Status: NEW.

        //Start: [TQ-313][SM_REQN_1723]
        //Start: [TQ-309][SM_REQN_1720]
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        clickOnConfigurationButton("Save","pageContent");
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), "", "Date Next Escalation Due grid column value should be empty");
        //End: [TQ-309][SM_REQN_1720]

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        waitForLoadingSpinner();
        clickOnTab("Identification");

        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), "", "Date Next Escalation Due grid column value should be empty");
        //End: [TQ-313][SM_REQN_1723]

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-350][SM_REQN_1761] The Application shall not set the "Next Escalation Date" date when the Portal User changes the "Assigned to" value if no NC Type Task Plan "Warn User" value exists
     */
    public void sM_REQN_1761() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "NEW");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "SPR");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");

        /* Revert back NC Type Setup settings*/
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type",ncType,"ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-396][SQM_35371_0460] The Application shall clear the 'Last Escalation ID' whenever the NC is reassigned for each 'Reassign' update as part of the WA process
     */
    public void sQM_35371_0460() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", "indium", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Last Escalation ID"), "", "Last Escalation ID grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-434][SQM_35371_0521] The Application shall not set the 'Date Next Escalation Due' date when the system processes a NC and the after NC status = 'WCA' if no NC Type 'Warn User' value at status 'WCA' exist
     * [TQ-438][SQM_35371_0525] The Application shall not Reassign the NC when processing to the next activated status of 'WCL' if no NC Type Auto_Assign value are set for status 'WCL'
     * [TQ-440][SQM_35371_0527] The Application shall not set the 'Date Next Escalation Due' date when the system processes a NC and the after NC status = 'WCL' if no NC Type 'Warn User' value at status 'WCL' exist
     */
    public void sM_REQN_35371_0521() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String userName;
        String ncNumber;
        String ncType;
        String assignedTo;
        String WCLassignee;

        //TEST1: Verify 'Date Next Escalation Due' date is not set when the system processes a NC and the after NC status = 'WCA' if no NC Type 'Warn User' value at status 'WCA' exist
        //TEST1: Verify 'Date Next Escalation Due' date is not set when the system processes a NC and the after NC status = 'WCL' if no NC Type 'Warn User' value at status 'WCL' exist
        //TEST1: Verify NC is not reassigned when processing to the next activated status of 'WCL' if no NC Type Auto_Assign value are set for status 'WCL'
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        clickOnTab("Auto Assign");
        WCLassignee = nonConformance.getTextFromInputField("WCL", true);
        nonConformance.clearSpecificInputField("WCL", true);
        clickOnConfigurationButton("Save","pageContent");
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCA");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WCL");
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");

        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        assertEquals(textFieldValue, "", "Date Next Escalation Due: " + textFieldValue + " value at WCA step is not empty, but is should be empty");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WCA", "Expected NC is 'WCA' but found '" + ncStatus + "'");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        nonConformance.verifyNcStatus("WCA");
        clickOnTab("Cause/Corrective Action", false);
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        assignedTo = nonConformance.GetStatus("Assigned To");
        assertEquals(userName, assignedTo, "'Assigned To:' "+ assignedTo + "value is same as expected one: '"+userName+"'");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WCL", "Expected NC is 'WCL' but found '" + ncStatus + "'");
        assertEquals(textFieldValue, "", "Date Next Escalation Due: " + textFieldValue + " value at WCL step is not empty, but is should be empty");

        //Revert back WCL Assginee
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        clickOnTab("Auto Assign");
        nonConformance.setValueInSpecificField("WCL", WCLassignee, true);
        clickOnConfigurationButton("Save","pageContent");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-304][SM_REQN_1715] The Application shall clear the 'Last Escalation ID' when the 'Reassign' function is selected regardless of NC Status
     */
    public void sM_REQN_1715() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;

        //TEST1: Confirm that the NC's 'Last Escalation ID' was 'cleared'.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        waitForLoadingSpinner();
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Last Escalation ID", userName, true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        waitForLoadingSpinner();
        clickOnTab("Identification");
        clickOnButton("Reassign");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        nonConformance.clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        clickOnTab("Result", false);
        assertEquals(nonConformance.getTextFromInputField("Last Escalation ID", true), "", "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-405][SQM_35371_0468] The Application shall not calculate 'Date Next Escalation Due' at status 'WA' when the 'Reassign' function is selected and the NC Type parameter 'When Reassigning This Document Type, Reset Escalation Information' is unchecked (F)alse
     */
    public void sQM_35371_0468() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;
        String ncType;

        //TEST1: 'Date Next Escalation Due' should not be set.
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Reset Escalation Information", false);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");

        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be current date");
        clickOnTab("Result", false);
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WA", "Expected NC is 'WA' but found '" + ncStatus + "'");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-404][SQM_35371_0467] The Application shall not set the 'Date Next Escalation Due' date when the user selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WA'
     */
    public void sQM_35371_0467() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber;
        String ncType;

        //TEST1: 'Date Next Escalation Due' date should not set when the user selects the 'Reassign' function if no NC Type 'Warn User' value exists at status 'WA'
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WA");
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Void / Revision / Reassignment");
        nonConformance.verifySelectDeselectCheckbox("When Reassigning NC, Prompt User for Comment Input", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");

        clickOnButton("Reassign");
        userName = getConfigProperty("UserName");
        nonConformance.setValueInSpecificField("Assignee LoginID/Approval Group", userName, true);
        nonConformance.enterDataincommentField("reassignCmntTextArea","This NC have been reassigned for automation testing purpose.");
        clickOnConfigurationButton("Ok","reassignModel");
        if (waitForElementToBePresent(Nonconformance.warningMessNcOkButtonXpath, 5)) {
            nonConformance.clickOnConfigurationButton("Ok", "warningMessNc");
        }
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WA", "Expected NC is 'WA' but found '" + ncStatus + "'");
        assertEquals(textFieldValue, "", "Date Next Escalation Due: " + textFieldValue + " value at WCL step is not empty, but is should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-346][SM_REQN_1757] The Application shall clear the 'Next Escalation Date' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
     */
    public void sM_REQN_1757() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncNumber;
        String ncType;
        String currentDate;

        //TEST1: 'Next Escalation Date' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        nonConformance.setZeroInEscalationTabSpecificInputField("Warn User", "WPD");
        nonConformance.setZeroInEscalationTabSpecificInputField("Escalation", "WPD");
        nonConformance.clearSpecificInputField("Warn User", true);
        nonConformance.clearSpecificInputField("Escalation", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        ncNumber = nonConformance.GetStatus("NC Number");
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Extended", currentDate);
        nonConformance.setValueIntoResultsField("Testing Result Comment");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnAccessControlButton("Ok", "NCTaskPlanParentId");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        assertEquals(textFieldValue, "", "Date Next Escalation Due: " + textFieldValue + " value at WPD step is not empty, but is should be empty");

        //Revert back "Detail Task Planning Required" checkbox
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || accessControl.testFailure ||obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-447][SQM_35371_0534] The Application shall clear the 'Date Next Escalation Due' date when auto_processing from 'WA' to 'CLS'
     */
    public void sQM_35371_0534() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(getGridColumnValue("gridListContainer", "Date Next Escalation Due"), getCurrentDate("M/dd/yyyy"), "Date Next Escalation Due grid column value should be empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-448][SQM_35371_0535] The Application shall clear the 'Date Next Escalation Due' date when the system auto_processes a NC from 'WA' to 'CLS'
     */
    public void sQM_35371_0535() {
        obj.driver = driver;
        ncTypeSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        String ncNumber;
        String ncType = retrieve("NC_Type");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
        ncTypeSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("CLS");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        clickOnButton("Ok", false);
        assertEquals(nonConformance.verifyGridIsEmpty("gridListContainer"), true, "Expected Escalation Grid is not empty");

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-344][SM_REQN_1755] The Application shall clear the 'Last Escalation ID' when the 'Assigned to' value is changed to a new ID on the Currently Selected Task Plan Row
     * [TQ-349][SM_REQN_1760] The Application shall calculate 'Next Escalation Date' at status 'WCL' using the 'Date Extended' if populated and not the 'Date Action Due' using the NC Type Task Plan 'Warn User' value that could be a negative value
     */
    public void sM_REQN_1760() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncNumber, ncType, currentDate, futureDateValue;

        //TEST1: Verify 'Next Escalation Date' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
        //TEST1: Verify 'Last Escalation ID' when the 'Assigned to' value is changed to a new ID on the Currently Selected Task Plan Row
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        clickOnConfigurationButton("Save","pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("secondUsername"), true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Extended", currentDate);
        nonConformance.setValueIntoResultsField("Testing Result Comment");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnAccessControlButton("Ok", "NCTaskPlanParentId");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WCL", "Expected NC is 'WCL' but found '" + ncStatus + "'");
        String LEID = nonConformance.getTextFromInputField("Last Escalation ID", true);
        assertEquals(LEID, "", "Expected Last Escalation ID should be empty but found '" + LEID + "'");
        currentDate = nonConformance.getCurrentDate("yyyy-MM-dd");
        futureDateValue = getFutureDate(1, "yyyy-MM-dd");
        if (futureDateValue.equals(textFieldValue) || currentDate.equals(textFieldValue)){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due: " + textFieldValue + " is not same as expected future date: " + futureDateValue);
        }


        //Revert back 'Detail Task Planning Required'
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || accessControl.testFailure|| obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-411][SQM_35371_0484] The Application shall not allow a user to set the 'N/A for Approval' to (T)rue for any approval row derived from a Disposition code where the 'Do Not allow NC Approval to be marked N/A' is enabled
     */
    @SuppressWarnings("static-access")
	public void sMQ_35371_0484() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        accessControl = new AccessControl(obj);
        String ncType, predispositionValue, dispositionCode;

        //TEST1: 'Next Escalation Date' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Disposition Code Relation");
        dispositionCode = getGridColumnValue("ncTypeDispCodeRelationListGridContainer", "Disposition Code");
        predispositionValue = dispositionCode + " - " + getGridColumnValue("ncTypeDispCodeRelationListGridContainer", "Description");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Disposition Code");
        nonConformance.setValueInSpecificField("Disposition Code", dispositionCode);
        nonConformance.clickOnAccessControlButton("Ok", "print-view-container");
        clickOnTab("Disposition Code");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Force Creation of Failure Chain on New Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Do Not allow NC Approval to be marked N/A", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", predispositionValue, false);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCA");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        if (nonConformance.iSSpecficPopUpDisplayed("View Person/Approval Group", nonConformance.divIDfindAssigneeModel, true) == true){
            nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
            clickOnConfigurationButton("Query","findAssigneeQuery");
            clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        }
        if(nonConformance.iSSpecficPopUpDisplayed("Select Login Id to assign", nonConformance.divIDloginIdModal, true)== true){
            nonConformance.clickOnConfigurationButton("Ok", "loginIdModal");
        }
        nonConformance.verifyNcStatus("WA");
        nonConformance.isButtonDisabled("Mark Not Applicable");

        //Revert back 'Detail Task Planning Required' and 'Detail Task Planning Required'
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Disposition Code");
        nonConformance.setValueInSpecificField("Disposition Code", dispositionCode);
        nonConformance.clickOnAccessControlButton("Ok", "print-view-container");
        clickOnTab("Disposition Code");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Do Not allow NC Approval to be marked N/A", false);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || accessControl.testFailure|| obj.testFailure) {
            this.testFailure = true;
        }
    }

    /***
     * [TQ-345][SM_REQN_1756] The Application shall clear the 'Last Escalation ID' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
     * [TQ-420][SQM_35371_0498] The Application shall prompt the user upon successful Login ID Validation 'Do you want to mark as 'Approved' the line assigned to ….. (Current value from the 'Responsible for Approval' column
     * [TQ-428][SQM_35371_0514] The Application shall change the NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is enabled
     */
    @SuppressWarnings("static-access")
	public void sM_REQN_1756() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String ncNumber, ncType, currentDate, approvalGroup;

        //TEST1: Verify 'Last Escalation ID' when the required Task and Inspection check boxes are satisficed on the currently selected Task Plan Row
        //TEST1: Verify 'Do you want to mark as 'Approved' the line assigned to' prompt
        //TEST1: Verify NC status from 'WA' to 'WCA' if the WCA status is activated in the NC type and the NC type parameter 'Move Cause / Corrective Action Status Between Approvals and Closure' is enabled
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Move Cause / Corrective Action Status Between Approvals and Closure", true);
        clickOnConfigurationButton("Save","pageContent");
        clickOnTab("Approval Group");
        approvalGroup = ncTypeSetup.getColumnValueFromApprovalGroupGrid( "Approval Group");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("SPR");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("secondUsername"), true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Extended", currentDate);
        nonConformance.setValueIntoResultsField("Testing Result Comment");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnAccessControlButton("Ok", "NCTaskPlanParentId");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.ChangeStatus();
        if (nonConformance.iSSpecficPopUpDisplayed("View Person/Approval Group", nonConformance.divIDfindAssigneeModel, true) == true){
            nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
            clickOnConfigurationButton("Query","findAssigneeQuery");
            clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        }
        if(nonConformance.iSSpecficPopUpDisplayed("Select Login Id to assign", nonConformance.divIDloginIdModal, true)== true){
            nonConformance.clickOnConfigurationButton("Ok", "loginIdModal");
        }
        nonConformance.verifyNcStatus("WA");
        clickOnButton("Mark As Approved");
        nonConformance.iSSpecificPopUpMessageVisible("Do you want to mark as 'Approved' the line assigned to "+ approvalGroup +" ?", "markAsApproval");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCA");
        ncNumber = nonConformance.GetStatus("NC Number");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", ncType, false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result", false);
        String ncStatus = nonConformance.getTextFromInputField("Status");
        assertEquals(ncStatus, "WCA", "Expected NC is 'WCA' but found '" + ncStatus + "'");
        String LEID = nonConformance.getTextFromInputField("Last Escalation ID", true);
        assertEquals(LEID, "", "Expected Last Escalation ID should be empty but found '" + LEID + "'");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");

        nonConformance.verifyNcStatus("WCA");
        clickOnTab("Cause/Corrective Action", false);
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("WCL");
        nonConformance.ChangeStatus();
        nonConformance.verifyNcStatus("CLS");
        nonConformance.iSSpecificButtonEnabled("Reverse");

        //Revert back 'Detail Task Planning Required'
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        ncType = retrieve("NC_Type");
        filterGridColumn("NC Type", ncType);
        nonConformance.clickOnNCListGridRowItem(ncType, false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Move Cause / Corrective Action Status Between Approvals and Closure", false);

        if (nonConformance.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}