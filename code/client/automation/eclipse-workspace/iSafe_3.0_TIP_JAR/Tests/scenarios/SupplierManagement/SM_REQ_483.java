package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_483 extends ApplicationKeywords 
{
	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQ_483(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void sM_REQ_483(){
		
		try
		{
			obj.driver = driver;
			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			
			String commoditydropdown= retrieve("commoditydropdown");
			String CommodityHeaderName= retrieve("CommodityHeaderName");
			String Approvalstatus= retrieve("Approvalstatus");
			String Approvalheader=retrieve("Approvalheader");
		
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login Id");	
			accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
			clickOnButton("Ok");
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			clickOnButton("Find");
			clickOnButton("Find");
			clickOnGridRow("smListGridContainer", "5");
			clickOnTab("Commodity Status");

			supplierManagement.Addcomoditydropdownandsupplierstatus(commoditydropdown, CommodityHeaderName, Approvalstatus, Approvalheader);
			supplierManagement.addVerify(CommodityHeaderName, Approvalstatus, Approvalheader, commoditydropdown);
			}
		catch (Exception e) {
			testStepFailed("Add functionality not working. ERROR :" + e.getMessage());
			e.printStackTrace();
		}
			if (accessControl.testFailure || supplierManagement.testFailure) {
				this.testFailure = true;
				}
		}	
}
