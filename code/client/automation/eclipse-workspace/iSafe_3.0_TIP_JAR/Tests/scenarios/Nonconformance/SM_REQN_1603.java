package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.SupplierManagementModule.SupplierManagement;

public class SM_REQN_1603 extends ApplicationKeywords{

	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
    Nonconformance nonconformance;
    SupplierManagement supplierManagement;
    
    
	public SM_REQN_1603(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
    

	public void sM_REQN_1603(){
		
		try {
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			nonconformance = new Nonconformance(obj);
			supplierManagement = new SupplierManagement(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String headerName = retrieve("headerName");
			String expectedResult = retrieve("expectedResult");
			String id= retrieve("id");
			
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("LogIn Id");	
			accessControl.enterQueryDetails(loginIdFieldName, loginId);
			clickOnButton("Ok");
			
			clickOnSideTab("Nonconformance");
			clickOnAccessControlTab(" Nonconformance ");
			nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);

			nonconformance.identification();
			nonconformance.disperency();

			supplierManagement.clickOnDropdownBox("-3");
			supplierManagement.selectDropdownValueinSuppilerManagement("-3","NC Number");
			
			supplierManagement.clickOnDropdownBox("-2");
			supplierManagement.selectDropdownValueinSuppilerManagement("-2","Ends with");	
			nonconformance.thirddropdown();
			clickOnButton("Find");
			nonconformance.updationAndVerification(loginId);
			
			if(accessControl.testFailure || nonconformance.testFailure || supplierManagement.testFailure) {
				this.testFailure = true;
			}
			
			
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}



}
	
	

