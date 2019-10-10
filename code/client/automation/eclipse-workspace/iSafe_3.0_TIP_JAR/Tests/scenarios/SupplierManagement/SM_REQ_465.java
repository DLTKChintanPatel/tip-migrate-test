package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_465 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_465(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_465()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String headerName = retrieve("headerName");
		String comment = retrieve("comment");
		String expectedResult = retrieve("expectedResult");
		String expectedResult1 = retrieve("expectedResult1");
		String id="smProcessCapabilityGridContainer";

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");	
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		clickOnButton("Find");
		
		waitForLoadingSpinner();
		clickOnTab("Process Capability");
		waitForLoadingSpinner();
		clickOnTab("Query");
		waitForLoadingSpinner();
		clickOnTab("Process Capability");
		waitForLoadingSpinner();
		supplierMaster.verifyCommentBoxDisplayed("Comments","vm.commentsText");
		supplierMaster.enterIntoCommentBox("vm.commentsText", comment);
		clickOnConfigurationButton("Save","pageContent");
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult1,id);
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);
		supplierMaster.verifyCommentDisplayed("Comments",comment,"vm.commentsText");
		
		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}