package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQ_483 extends ApplicationKeywords 
{
	
  

		BaseClass obj;
		AccessControl accessControl;
		Login_Logout login_logout;
		Administration administration;
		SupplierManagement	supplierManagement;

		public SM_REQ_483(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}


		public void sM_REQ_483(){
			
			try {
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String dropdown1WireFrame = retrieve("dropdown1WireFrame");
			String dropdown2WireFrame = retrieve("dropdown2WireFrame");
			String commoditydropdown= retrieve("commoditydropdown");
			String CommodityHeaderName= retrieve("CommodityHeaderName");
			String Approvalstatus= retrieve("Approvalstatus");
			String Approvalheader=retrieve("Approvalheader");
		
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			clickOnSideTab("Supplier Management");
			clickOnAccessControlTab("Supplier Master");
			supplierManagement.clickOnDropdownBox("-3");
			supplierManagement.selectDropdownValueinSuppilerManagement("-3",dropdown1WireFrame);
			supplierManagement.clickOnDropdownBox("-2");
			supplierManagement.selectDropdownValueinSuppilerManagement("-2",dropdown2WireFrame);
			waitTime(3);
			clickOnButton("Find");
			clickOnTab("Commodity Status");
			waitTime(5);
		 	//supplierManagement.manipulation();
			supplierManagement.Addcomoditydropdownandsupplierstatus(commoditydropdown, CommodityHeaderName, Approvalstatus, Approvalheader);
			supplierManagement.addVerify(CommodityHeaderName, Approvalstatus, Approvalheader, commoditydropdown);
	
	
	
			}
			
		 catch (Exception e) {
				testStepFailed("Add functionality not working. ERROR :" + e.getMessage());
				e.printStackTrace();
			}
			
			if (login_logout.testFailure || accessControl.testFailure || supplierManagement.testFailure) {
				this.testFailure = true;
			}
}

		
		public void login() {


			try {
				login_logout = new Login_Logout(obj);
				login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
				if(login_logout.testFailure) {
					this.testFailure = true;
				}
			} catch (Exception e) {
				testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
				e.printStackTrace();
			}

		}

		public void logout() {
			try {
				login_logout = new Login_Logout(obj);
				login_logout.logout();
				if(login_logout.testFailure) {
					this.testFailure = true;
				}
			} catch (Exception e) {
				testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
				e.printStackTrace();
			}

		}
		
		
		
		
}
