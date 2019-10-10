package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_466 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierMaster supplierMaster;
	SupplierManagement supplierManagement;
	public SM_REQ_466(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQ_466()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SupplierManagement(obj);

		String headerName = retrieve("headerName");
		String expectedResult = retrieve("expectedResult");
		String comment = retrieve("comment");
		String comment1 = retrieve("comment1");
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
		supplierMaster.verifyCommentSaved("Comments",comment,"vm.commentsText");
		supplierMaster.enterIntoCommentBox("vm.commentsText", comment1);
		clickOnConfigurationButton("Save","pageContent");
		supplierMaster.verifyCommentSaved("Comments",comment1,"vm.commentsText");
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);	
		supplierMaster.clickOnProcessCapabilityExistingRow(headerName,expectedResult,id);
		

		if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}