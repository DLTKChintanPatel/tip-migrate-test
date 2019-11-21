/***
* [TQ-143][SM_REQ_942] The Application shall allow portal user to mark task plan as required at a NC status of WPD based on the Menu Item Access module = NC, Module Setup parameter " Allow editing of Detail Task Planning Required Checkbox being checked
* [TQ-144][SM_REQ_961] The Application shall require detail task planning by default, if it is setup to do so.
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_942_961 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_942_961(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	/***
	 * Verify that the Portal user would be able to mark the Task Plan as required at the NC Status of WPD
	 * 
	 */
	public void sM_REQ_942_961() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		
		// Enable Task Required Button and verify the button exists in Discrepancy tab 
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");

		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDiscrepancyParentId", "Task Planning"), true, "On discrepancy tab Task panning button is not visible.");
		
		logout();
		login();
		
		// Disable Task Required Button and verify the button doesnot exists in Discrepancy tab
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.deselectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");

		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDiscrepancyParentId", "Task Planning"), false, "On discrepancy tab Task panning button is not visible.");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
