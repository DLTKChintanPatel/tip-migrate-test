package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.SupplierMaster;

public class SQM_35371_0501 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	QueryPage queryPage;
	SupplierMaster supplierMaster;
	
	public SQM_35371_0501(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void sQM_35371_0501()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		queryPage = new QueryPage(obj);
		supplierMaster = new SupplierMaster(obj);

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");	
		queryPage.selectDropdownValueinSuppilerManagement("-3","NC Number");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Equals");
		supplierMaster.enterTextData("vm.element.dataSource[vm.element.bindValue]", "NC00001221");
		clickOnButton("Find");
		
		clickOnTab("Approvals");
		nonconformance.addQueryDetails();
		nonconformance.verifyDataAddedInGrid("Responsible for Approval", "admin", "ncApprovalsView");
		nonconformance.clickOnNonconformanceExistingRow("Responsible for Approval", "admin", "ncApprovalsView");
		clickOnButton("Mark As Approved");
		nonconformance.verifyMarkAsApprovePrompt();
		
		if(accessControl.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}
