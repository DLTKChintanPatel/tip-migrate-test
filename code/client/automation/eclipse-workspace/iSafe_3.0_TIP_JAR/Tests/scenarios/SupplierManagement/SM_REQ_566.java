package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQ_566 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	SupplierManagement SupplierManagement;
	Nonconformance nonconformance;

	public SM_REQ_566(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_566() 
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =new SupplierMaster(obj);
		SupplierManagement = new SupplierManagement(obj);
		nonconformance = new Nonconformance(obj);

		String username = getConfigProperty("UserName"); 
		String password = getConfigProperty("Password");
		String loginId = retrieve("LoginId");

		login(username,password);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		nonconformance.selectQueryConditionOption("Equals");
		nonconformance.insertDataInSearchField(supplierMaster.supplier.toUpperCase());
		clickOnButton("Find");
		verifytheSpecifiedTabisAvailable("Status Update");
		navigatetoSpecificTabinSupplyManagement("Status Update");
		verifytheSpecifiedTabisSelectedandinActiveState("Status Update");
		String[] statusrecordlist = getAllGridColumnValue("smSupplierStatusGridContainer", "Site Code");
		int statusrecordlistCount = statusrecordlist.length;
		SupplierManagement.clickOnPlusInSm();
		selectDropdownValueIntoGridColumnFirstRow("smSupplierStatusGridContainer", "Supplier Status", "APPROVED");
		setValueIntoGridColumnFirstRow("smSupplierStatusGridContainer", "Reason Status Changed", getRandomString(4));
		SupplierManagement.verifyMRPStatusandMRPDescriptionisinDisableStatus();
		SupplierManagement.verifyMRPStatusandMRPDescriptionValueisAutoFilled();
		SupplierManagement.verifyReasonStatusChangedTextboxisDisplayed();
		SupplierManagement.verifyStatusUpdateRecordAddedSuccesfully(statusrecordlistCount);

		if ( accessControl.testFailure || SupplierManagement.testFailure || nonconformance.testFailure || supplierMaster.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}	
}
