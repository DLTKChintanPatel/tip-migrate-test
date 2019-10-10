package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.SupplierManagementModule.*;
import pages.Administration;

public class SM_REQ_480 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Administration administration;

	public SM_REQ_480(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQ_480() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		administration = new Administration(obj);
		
		testStepInfo("The Application shall display comments in text box for each record.");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		selectFromSettingsDropDown("Change Business Unit");
		administration.clickOnExistingBusinessUnitRow("Business Unit", "Submit", "submitBU");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		supplierMaster.verifyCommentsTextbox("Commodity Status");

		if (accessControl.testFailure || supplierMaster.testFailure) {
			this.testFailure = true;
		}
	}
}
