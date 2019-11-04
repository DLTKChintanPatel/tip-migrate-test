package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_495 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	public SM_REQ_495(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_495() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		supplierMaster.clickOnDropdownBox("-3");
		supplierMaster.selectDropdownValueinSuppilerManagement("-3", "Commodity Code");
		supplierMaster.clickOnDropdownBox("-2");
		supplierMaster.selectDropdownValueinSuppilerManagement("-2", "Which is not blank");
		clickOnButton("Find");
		clickOnTab("Commodity Status");

		int noOfRecords=15;
		for(int i=1;i<=noOfRecords;i++)
		{	
				supplierMaster.insertOrDeleteButton("plus");
				supplierMaster.clickOnCommodityDropdownBoxIcon("dx-dropdowneditor-icon");
				supplierMaster.clickOnCommodityDropdownBox(""+i+"");
				supplierMaster.clickOnCommodityTab("4" );
				supplierMaster.clickOnCommodityDropdownBoxIcon("dx-dropdowneditor-icon");
				supplierMaster.clickOnCommodityDropdownBox(""+i+"");
				supplierMaster.clickOnCommodityTab("3" );
		}
	
	
	clickOnButton("Save");
	supplierMaster.calGridcontainingRecords(noOfRecords);



	if (login_logout.testFailure || accessControl.testFailure || supplierMaster.testFailure) {
		this.testFailure = true;
		}
	}
}