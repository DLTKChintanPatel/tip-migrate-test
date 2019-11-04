package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;

public class SM_REQ_452 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_452(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_452() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String dropdown1  = retrieve("Dropdown1WireFrame");
		String dropdown2  = retrieve("Dropdown2WireFrame");
		String mrpDropdownvalue1 = "Approved";
		String mrpDropdownvalue2 = "Disapproved";
		String mrpDropdownvalue3 = "Unapproved";
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		supplierManagement.selectSupplierCategory(dropdown1);
		supplierManagement.selectSupplierCategorySearchOptions(dropdown2);
		supplierMaster.verifyDropdownValueisVisible("col-xs-12");
		supplierMaster.selectDescriptionDropDown(mrpDropdownvalue1.substring(0,mrpDropdownvalue1.length()-(mrpDropdownvalue1.length() - 1)),"col-xs-12" );
		supplierMaster.verifyDropdownValuesV2(mrpDropdownvalue1,mrpDropdownvalue1.substring(0,mrpDropdownvalue1.length()-(mrpDropdownvalue1.length() - 1) ),"col-xs-12");
		supplierMaster.selectDescriptionDropDown(mrpDropdownvalue2.substring(0,mrpDropdownvalue2.length()-(mrpDropdownvalue2.length() - 1)),"col-xs-12");
		supplierMaster.verifyDropdownValuesV2(mrpDropdownvalue2,mrpDropdownvalue2.substring(0,mrpDropdownvalue2.length()-(mrpDropdownvalue2.length() - 1) ),"col-xs-12");
		supplierMaster.selectDescriptionDropDown(mrpDropdownvalue3.substring(0,mrpDropdownvalue3.length()-(mrpDropdownvalue3.length() - 1)), "col-xs-12" );
		supplierMaster.verifyDropdownValuesV2(mrpDropdownvalue3,mrpDropdownvalue3.substring(0,mrpDropdownvalue3.length()-(mrpDropdownvalue3.length() - 1) ),"col-xs-12");

		if (accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}

	}
}
