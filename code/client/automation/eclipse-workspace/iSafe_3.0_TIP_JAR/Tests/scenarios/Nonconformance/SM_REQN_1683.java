/***
*[TQ-239][SM_REQN_1683] The Application shall provide the ability to insert one or more task plan rows from a task code multi_select list, at the currently selected row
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


public class SM_REQN_1683 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	CodeMaintenance codeMaintain;
	
	public SM_REQN_1683(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall provide the ability to insert one or more task plan rows from a task code multi_select list, at the currently selected row
	 * 
	 */
	public void sM_REQN_1683() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		codeMaintain = new CodeMaintenance(obj);
		
		String[] taskCodeList, taskPlannedCodeList;
				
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
		ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");

		clickOnConfigurationButton("Save", "pageContent");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Task Code");
		codeMaintain.findTaskCodeListIsEmpty();
		taskCodeList = codeMaintain.getTaskCodeList();		
		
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
		
		nonConformance.insertMultipleTaskPlan("NCDiscrepancyParentId", "Task Planning");
		taskPlannedCodeList = nonConformance.getGridFirstColumnItems("ncTaskPlanGridContainer");
		nonConformance.clickOnOkButton();
		
		ncSetup.verifyVisibleListsFromTwoString(taskCodeList, taskPlannedCodeList);
				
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
