/***
* [TQ-210][SM_REQ_983] The Application shall have ability to use NC type to disposition code relation.
*
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_983 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_983(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify the ability to use NC type to disposition code relation
	 * 
	 */
	public void sM_REQ_983() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "RI", "ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.checkbeforeProcessingFollowingStatus("Disposition Code", "Use NC Type to Disposition Code Relation");
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnTab("Disposition Code Relation");
		ncSetup.deleteAllExistingDataFromCodeRelationTable("disp");
		ncSetup.insertMultipleCodeNCType("disp", "RR", "ENO");

		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		selectDropDownValue("Predisposition", "", true);
		selectDropDownValue("Predisposition", "", true);
		assertEquals(nonConformance.getNcStatus(), "NEW", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), "RR - Remove and Replace", "Given disposition value is not on the dropdown.");

		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), "RR - Remove and Replace", "Given disposition value is not on the dropdown.");
		
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to SPR for NC Type Defect Code.");
		assertEquals(getSelectedTextFromDropDown("Predisposition"), "RR - Remove and Replace", "Given disposition value is not on the dropdown.");
				
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.UncheckbeforeProcessingFollowingStatus("Disposition Code", "Use NC Type to Disposition Code Relation");
		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
