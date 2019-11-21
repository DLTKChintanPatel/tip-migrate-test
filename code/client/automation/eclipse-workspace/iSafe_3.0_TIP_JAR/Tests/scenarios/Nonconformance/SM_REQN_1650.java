/***
 *[TQ-192][SM_REQN_1650] The application shall allow the portal user to process from the status of WPD based on the Menu Item Access Module code = 'NC' Allow to process from PRE is (T)rue
 *
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQN_1650 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	Administration administration;
	
	public SM_REQN_1650(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	/***
	 * Verify the portal user to process from the status of WPD based on the Menu Item Access
	 * Module code = 'NC' Allow to process from PRE is (T)rue
	 * 
	 */
	public void sM_REQN_1650() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);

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
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Process from PRE");		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		selectDropDownValue("Predisposition", "", true);

		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD for NC Type.");
		
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type.");
		
		logout();
		login();
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.deselectNCSetupModalCheckbox("Allow Process from PRE");		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		selectDropDownValue("Predisposition", "", true);

		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD for NC Type.");
		
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type.");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
