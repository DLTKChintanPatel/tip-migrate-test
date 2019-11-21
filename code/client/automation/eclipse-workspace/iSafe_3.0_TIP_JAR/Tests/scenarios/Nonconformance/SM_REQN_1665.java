/***
* 1. [TQ-217][SM_REQN_1665] The Application shall allow portal user to mark task plan as required at a NC status of WPD based on the Menu Item Access module
* 2. [TQ-218][SM_REQN_1666] The Application shall require detail task planning by default, if it is setup to do so.
* 3. [TQ-219][SM_REQN_1668] The Application shall allow supplier to create task plan manually at a status of WPD if the NC Type Disposition is not activated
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


public class SM_REQN_1665 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	CodeMaintenance codeMaintain;
	
	public SM_REQN_1665(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall allow portal user to mark task plan as required at a NC status of WPD based on the Menu Item Access module
	 * Verify that the Application shall require detail task planning by default, if it is setup to do so.
	 * Verify that the Application shall allow supplier to create task plan manually at a status of WPD if the NC Type Disposition is not activated
	 * 
	 */
	public void sM_REQN_1665() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		codeMaintain = new CodeMaintenance(obj);
		
		// Application shall allow portal user to mark task plan as required at a NC status of WPD based on the Menu Item Access module
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "NC", "ncTypeListGridContainer");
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
		accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.findAndClickOnExistingGridColumn("ENGINEER");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.uncheckNCTypeActivationTabCheckbox("Status Activation", "WD - Waiting Disposition");
		ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");

		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Task Code");
		codeMaintain.findTaskCodeListIsEmpty();
		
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
		
		nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
		
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD for NC Type.");
		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDiscrepancyParentId", "Task Planning"), true, "On discrepancy tab Task panning button is not visible.");
		
		//Application shall allow supplier to create task plan manually at a status of WPD if the NC Type Disposition is not activated
		clickOnTab("Discrepancy");
		nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");		
				
		
		// Application shall require detail task planning by default, if it is setup to do so.
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.checkNCTypeActivationTabCheckbox("Status Activation", "WD - Waiting Disposition");
		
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
		
		nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
		
		clickOnButton("Process");
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD for NC Type.");
		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDiscrepancyParentId", "Task Planning"), true, "On discrepancy tab Task panning button is not visible.");
		
		clickOnButton("Process");
		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type.");
		nonConformance.clickOnAddLetterButton();
		clickOnConfigurationButton("Save","pageContent");
		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDispositionId", "Task Planning"), true, "On discrepancy tab Task panning button is not visible.");
		
		// Change back the configurations
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.deselectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.findAndClickOnExistingGridColumn("ENGINEER");
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.deselectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");

		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
