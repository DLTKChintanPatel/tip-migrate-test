package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.SupplierManagementModule.SuppilerManagement;
import pages.SupplierManagementModule.SupplierMaster;

public class SM_REQN_1782 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	SupplierMaster supplierMaster;
	SuppilerManagement supplierManagement;


	public SM_REQN_1782(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sm_REQN_1782()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierMaster = new SupplierMaster(obj);
		supplierManagement = new SuppilerManagement(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String rankValue1 = retrieve("rankValue1");
		String rankValue2 = retrieve("rankValue2");
		String id="smQAContainer";
		waitTime(10);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");	
		supplierManagement.clickOnDropdownBox("-3");
		supplierManagement.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		supplierManagement.clickOnDropdownBox("-2");
		supplierManagement.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		clickOnButton("Find");
		clickOnTab("Qualitative Analysis");
		supplierMaster.chgQualitativeRank(rankValue1,"Rank",id);
		supplierMaster.clickSaveButton();
		supplierMaster.verifyWarningPopUp("Ok","Please enter Rank in between 1 and 100.");
		supplierMaster.chgQualitativeRank(rankValue2,"Rank",id);
		supplierMaster.clickSaveButton();
		supplierMaster.verifyWarningPopUp("Ok","Please enter Rank in between 1 and 100.");



						if(accessControl.testFailure || supplierMaster.testFailure || supplierManagement.testFailure) {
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