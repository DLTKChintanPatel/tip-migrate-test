
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQN_1561 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQN_1561(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
	
	public void sm_REQN_1561() {
		try {
			

			obj.driver = driver;

			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String dropdown1WireFrame = retrieve("dropdown1WireFrame");
			String dropdown2WireFrame = retrieve("dropdown2WireFrame");
			String dropdown3= retrieve("dropdown3"); 
			String Value = retrieve("Organization Host");
			String Comments = retrieve("Comments");
			String Value2= retrieve("Rowdata");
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
			supplierManagement.thirddropdown(dropdown3);
			clickOnButton("Find");
			clickOnTab("Part Certification");
			
			supplierManagement.gridvalidation("hostOrganization", Value, Comments,Value2);
		
		}
			
		 catch (Exception e) {
			 testStepFailed("Part Certification addition and comment box check failed:" + e.getMessage());
				e.printStackTrace();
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




	


