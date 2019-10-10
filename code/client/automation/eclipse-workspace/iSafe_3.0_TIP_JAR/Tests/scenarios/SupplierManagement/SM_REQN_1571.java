package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.PartStatus;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1571 extends ApplicationKeywords{
	

	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	SupplierManagement supplierManagement;
	
	PartStatus partstatus;

	public SM_REQN_1571(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQN_1571() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj);
		supplierManagement =new SupplierManagement(obj);
		partstatus = new PartStatus(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String suppilerName = retrieve("SuppilerName");
		String loginId = retrieve("LoginId");

//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("LogIn Id");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnButton("Find");
		filterGridColumn("Supplier", SupplierMaster.supplier);
		clickOnGridRow("smListGridContainer", "1");
		clickOnTab("Part Status");
		supplierManagement.navigatedTabCheck("Part Status");
		/* Following two steps will fail because application is not allowing to set PART Status Effective From and PART Status Effective To in the grid */
		supplierManagement.verifyPartStatusEffectiveToFromEditable("SMPartStatusParentId",retrieve("fromDate"),"PART Status Effective From");
		supplierManagement.verifyPartStatusEffectiveToFromEditable("SMPartStatusParentId",retrieve("toDate"),"PART Status Effective To");
		
		
		if (supplierManagement.testFailure) {
			this.testFailure = true;
		}
	}
}
