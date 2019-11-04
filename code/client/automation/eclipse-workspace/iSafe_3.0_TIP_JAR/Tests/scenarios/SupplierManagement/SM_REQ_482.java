package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.SupplierManagementModule.*;;

public class SM_REQ_482  extends ApplicationKeywords {


		BaseClass obj;
		AccessControl accessControl;
		Administration administration;
		SupplierManagement	supplierManagement;

		public SM_REQ_482(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;
		}
		
		public void sM_REQ_482()
		{
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);

			String CommodityHeaderName= retrieve("CommodityHeaderName");
			String Approvalstatus= retrieve("Approvalstatus");
			String Approvalheader=retrieve("Approvalheader");
			String commoditydrpdown = retrieve("commoditydrpdown");
			String anothercommoditydrpdown= retrieve("anothercommoditydrpdown");
			
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login Id");	
			accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
			clickOnButton("Ok");
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			clickOnButton("Find");
			waitForLoadingSpinner();
			clickOnTab("Commodity Status");
			supplierManagement.Addcomoditydropdownandsupplierstatus(commoditydrpdown, CommodityHeaderName, Approvalstatus, Approvalheader);
			supplierManagement.Editcomoditydropdownandsupplierstatus(commoditydrpdown, CommodityHeaderName, Approvalstatus, Approvalheader, anothercommoditydrpdown);
			supplierManagement.delete(CommodityHeaderName, commoditydrpdown);
			
		
			if(accessControl.testFailure || supplierManagement.testFailure) {
				this.testFailure = true;
			}
	}
}
