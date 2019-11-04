
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1464 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierMaster supplierMaster;
	Nonconformance nonconformance;

	public SM_REQN_1464(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1464() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =new SupplierMaster(obj);
		nonconformance = new Nonconformance(obj);

		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		nonconformance.selectQueryConditionOption("Equals");
		nonconformance.insertDataInSearchField(supplierMaster.supplier.toUpperCase());
		clickOnButton("Find");
		clickOnTab("Supplier Recovery");
		supplierMaster.verifyAddButtonisNotDisplayed("glyphicon glyphicon-plus");
		supplierMaster.verifyRemoveButtonisNotDisplayed("glyphicon glyphicon-minus");
		supplierMaster.verifyEditButtonisNotDisplayed("glyphicon glyphicon-remove");

		if (accessControl.testFailure ||supplierMaster.testFailure || nonconformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}




