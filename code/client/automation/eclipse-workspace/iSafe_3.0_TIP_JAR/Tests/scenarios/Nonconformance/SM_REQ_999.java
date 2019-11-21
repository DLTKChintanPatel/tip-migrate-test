/***
*[TQ-231][SM_REQ_999] The Application shall have ability to use task plan template at WPD or WD if Task Plan is required
*[TQ-231][SM_REQN_1673] The Application shall allow portal user to insert task plan using task plan template if Task Plan Required is checked (T)rue at a status of WPD if the NC Type Disposition is not activated
*[TQ-233][SM_REQN_1674] The Application shall provide a "Task Planning" button on the Nonconformance and Disposition Tab
*[TQ-234][SM_REQN_1677] The Application shall provide a "Task Planning" button on the Closure Tab
*[TQ-235][SM_REQN_1678] The Application shall enable the Closure Tab Task Planning button if one or more NC Letter "Detail Task Planning Required for this line item" is selected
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


public class SM_REQ_999 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	CodeMaintenance codeMaintain;
	
	public SM_REQ_999(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall have ability to use task plan template at WPD or WD if Task Plan is required
	 * Verify that the Application shall allow portal user to insert task plan using task plan template if Task Plan Required is checked (T)rue at a status of WPD if the NC Type Disposition is not activated
	 * Verify that the Application shall provide a "Task Planning" button on the Nonconformance and Disposition Tab
	 * Verify that the Application shall provide a "Task Planning" button on the Closure Tab
	 * Verify that the Application shall enable the Closure Tab Task Planning button if one or more NC Letter "Detail Task Planning Required for this line item" is selected
	 * 
	 */
	public void sM_REQ_999() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		codeMaintain = new CodeMaintenance(obj);
		
		// Application shall have ability to use task plan template at WPD or WD if Task Plan is required
		// Application shall allow portal user to insert task plan using task plan template if Task Plan Required is checked 
		// (T)rue at a status of WPD if the NC Type Disposition is not activated
		// Application shall provide a "Task Planning" button on the Nonconformance and Disposition Tab 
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
		// Disable the WD status and verify Task Planning button is click-able on WPD state
		ncSetup.uncheckNCTypeActivationTabCheckbox("Status Activation", "WD - Waiting Disposition");
		ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");

		clickOnConfigurationButton("Save", "pageContent");
		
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
		
		// Enable the WD status and verify Task Planning button is click-able on WD state
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.checkNCTypeActivationTabCheckbox("Status Activation", "WD - Waiting Disposition");
		
		clickOnConfigurationButton("Save", "pageContent");
		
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
		clickOnButton("Process");

		assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD for NC Type.");
		nonConformance.clickOnAddLetterButton();
		nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
		clickOnConfigurationButton("Save","ncPageContainer");
		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDispositionId", "Task Planning"), true, "On discrepancy tab Task panning button is not visible.");
		
		// Check Task Planning Button in Closure tab
		clickOnButton("Process");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnTab("Disposition");
		assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL for NC Type.");
		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCClosureId", "Task Planning"), true, "On discrepancy tab Task panning button is not visible.");
		
		// Change back the configurations
		reLogin();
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

		clickOnConfigurationButton("Save", "pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
