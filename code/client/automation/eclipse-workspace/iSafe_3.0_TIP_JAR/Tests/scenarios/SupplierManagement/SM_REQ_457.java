package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.*;

public class SM_REQ_457 extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierMaster supplierMaster;

	public SM_REQ_457(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	

	public void sM_REQ_457() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster =  new SupplierMaster(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		//String expected = retrieve("Expected");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");	
		waitTime(5);
		clickOnButton("Find");
		waitTime(5);
		clickOnTab("General");
		supplierMaster.navigatedTabCheck("General");
		clickOnTab("Address");
		supplierMaster.navigatedTabCheck("Address");
		clickOnTab("Rating History");
		supplierMaster.navigatedTabCheck("Rating History");
		clickOnTab("Survey Results");
		supplierMaster.navigatedTabCheck("Survey Results");
		clickOnTab("Qualitative Analysis");
		supplierMaster.navigatedTabCheck("Qualitative Analysis");
		clickOnTab("Supplier Recovery");
		supplierMaster.navigatedTabCheck("Supplier Recovery");
		clickOnTab("Process Capability");
		supplierMaster.navigatedTabCheck("Process Capability");
		clickOnTab("Current Rating");
		supplierMaster.navigatedTabCheck("Current Rating");
		clickOnTab("Status Update");
		supplierMaster.navigatedTabCheck("Status Update");
		clickOnTab("Report Setup");
		supplierMaster.navigatedTabCheck("Report Setup");
		clickOnTab("Part Status");
		supplierMaster.navigatedTabCheck("Part Status");
		clickOnTab("Commodity Status");
		supplierMaster.navigatedTabCheck("Commodity Status");
		clickOnTab("Part Certification");
		supplierMaster.navigatedTabCheck("Part Certification");
		clickOnTab("Associated Documents");
		supplierMaster.navigatedTabCheck("Associated Documents");
		clickOnTab("Associated Sub-tiers");
		supplierMaster.navigatedTabCheck("Associated Sub-tiers");

		
		
		if(accessControl.testFailure || supplierMaster.testFailure) {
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
