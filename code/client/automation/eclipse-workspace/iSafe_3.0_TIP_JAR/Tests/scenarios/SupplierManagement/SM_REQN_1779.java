package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.*;

public class SM_REQN_1779 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierManagement supplierManagement;

	public SM_REQN_1779(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sm_REQN_1779()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement = new SupplierManagement(obj);
		administration=new Administration(obj);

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
		supplierManagement.clickonAccessDropdownOption("N");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		supplierManagement.clickonAccessDropdownOption("N");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		administration.verifySideTabNotPresent("Supplier Management");

//		Revert back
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
		
		if(accessControl.testFailure || supplierManagement.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
