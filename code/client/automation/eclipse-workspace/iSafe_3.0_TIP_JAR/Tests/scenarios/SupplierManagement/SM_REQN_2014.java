package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQN_2014 extends ApplicationKeywords {

	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierManagement	supplierManagement;

	public SM_REQN_2014(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}

	public void sM_REQN_2014() {
		
		try {
			
			obj.driver = driver;

			accessControl = new AccessControl(obj);
			supplierManagement = new SupplierManagement(obj);
			String loginIdFieldName = retrieve("LoginIdFieldName");
			String loginId = retrieve("LoginId");
			String dropdown1WireFrame = retrieve("dropdown1WireFrame");
			String dropdown2WireFrame = retrieve("dropdown2WireFrame");
			String Value=retrieve("Value");
			String suppliername= retrieve("SupplierHeaderName");
			String Tierheader= retrieve("Tierheader");
			String id=retrieve("Parentid");
			String id1= retrieve("id1");
			String Tier= retrieve("Tier");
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
			//supplierManagement.clickOnSuppilerMasterExistingRow("Supplier Name", "Norris Precision Manufacturing", "smListGridContainer");
			waitTime(5);
			clickOnButton("Find");
			clickOnTab("Associated Sub-tiers");
			supplierManagement.existingdatacheck(suppliername, Tierheader, id);
			supplierManagement.newbutton();
			supplierManagement.popup_query();
		//	supplierManagement.associatesubtierscheck(Value);
			supplierManagement.verifytierdata(Value, suppliername, Tierheader, id);
			supplierManagement.countCheck(id1, Tier);
			
			if (obj.testFailure || login_logout.testFailure || accessControl.testFailure || supplierManagement.testFailure) {
				this.testFailure = true;
			}

			
		} catch (Exception e) {
			testStepFailed("Method failed");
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
