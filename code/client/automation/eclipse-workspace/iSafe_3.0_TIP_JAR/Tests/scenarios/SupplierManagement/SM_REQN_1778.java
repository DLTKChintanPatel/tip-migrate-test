package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1778 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;

	public SM_REQN_1778(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQN_1778()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		supplierManagement.clickonAccessDropdownOption("V");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		supplierManagement.clickonAccessDropdownOption("V");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", supplierMaster.supplier);
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Status");
	    accessControl.verifyButtonisDisabledInSM();

//	    Revert Back
		logout();
		login();
	    clickOnSideTab("Access Control");
	    clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
	    accessControl.selectDropdownMenuItemAccessValue("SR");
	    clickOnTab("Menu Item Access");
	    supplierManagement.clickonAccessDropdownOption("E");
	    clickOnButton("Default All");
	    clickOnAccessControlButton("Save","tab_identification");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		supplierManagement.clickonAccessDropdownOption("E");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");

		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}