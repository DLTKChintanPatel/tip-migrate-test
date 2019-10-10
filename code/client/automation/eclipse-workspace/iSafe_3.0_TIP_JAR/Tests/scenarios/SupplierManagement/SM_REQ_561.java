package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.*;

public class SM_REQ_561 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;
	Nonconformance nonconformance;

	public SM_REQ_561(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sM_REQ_561() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		nonconformance =  new Nonconformance(obj);

		obj.clickOnSideTab("Supplier Management");
		obj.clickOnAccessControlTab("Supplier Master");	
		obj.clickOnButton("Find");
		filterGridColumn("Supplier Name","Supplier 1");
		nonconformance.clickOnGridFirstRow("smListGridContainer");
		obj.clickOnTab("Status Update");
		supplierMaster.elementIsClickable("SMListParentId", "Supplier Status");

		if(accessControl.testFailure || supplierMaster.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
	}
}
