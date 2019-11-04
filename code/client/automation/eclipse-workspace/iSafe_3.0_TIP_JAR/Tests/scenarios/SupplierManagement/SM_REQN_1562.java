package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQN_1562  extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	SupplierManagement	supplierManagement;
	Nonconformance nonconformance;
	SupplierMaster supplierMaster;

	public SM_REQN_1562(BaseClass obj)
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQN_1562() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement = new SupplierManagement(obj);
		nonconformance = new Nonconformance(obj);
		supplierMaster = new SupplierMaster(obj);

		String loginId = retrieve("LoginId");
		String Value = retrieve("Organization Host");
		String Comments = retrieve("Comments");
		String Value2= retrieve("Rowdata");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails("LogIn Id", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		nonconformance.selectQueryConditionOption("Equals");
		nonconformance.insertDataInSearchField(supplierMaster.supplier.toUpperCase());
		clickOnButton("Find");
		clickOnGridRow("smListGridContainer", "", true);
		clickOnTab("Part Certification");
		supplierManagement.addpart(Value, Value2, Comments);

		if ( accessControl.testFailure || supplierManagement.testFailure || nonconformance.testFailure || supplierMaster.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}