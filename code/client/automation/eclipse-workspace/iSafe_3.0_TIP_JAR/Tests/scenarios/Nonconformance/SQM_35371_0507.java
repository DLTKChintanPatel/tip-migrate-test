package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.Administration;

public class SQM_35371_0507 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	SupplierManagement supplierManagement;
	Administration administration;
	SupplierMaster supplierMaster;
	QueryPage queryPage;
	
	public SQM_35371_0507(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String btn_Comment = "Comments Button#xpath=//button[text()='Comments']";

	public void sQM_35371_0507()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		administration = new Administration(obj);
		supplierMaster = new SupplierMaster(obj);
		queryPage = new QueryPage(obj);

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Approvals","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Approvals","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");

		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		queryPage.selectDropdownValueinSuppilerManagement("-3","NC Status");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Contained in List");
		queryPage.selectDescriptionDropDownForSRCategory("WA");
		clickOnButton("Find");
		nonconformance.clickOnNonconformanceExistingRow("Status", "WA", "ncListGridContainer");
		clickOnTab("Approvals");
		nonconformance.isButtonPresent(btn_Comment);
		clickOnButton("Comments");
		nonconformance.verifyCommentModelDisplayed();
		
		if(accessControl.testFailure||nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}
