package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_02_AC extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_02_AC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void MenuItemAccessAC()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tableFieldLabel = retrieve("TableFieldLabel");
		String tabelColumndata1 = retrieve("TabelColumndata1");
		String tabelColumndata2 = retrieve("TabelColumndata2");
		String tabelColumndata3 = retrieve("TabelColumndata3");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnTab("Menu Item Access");	
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		accessControl.clickOnMenuItemAccessTab("Menu Item Access");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tableFieldLabel, tabelColumndata1, tabelColumndata2, tabelColumndata3);
		clickOnButton("Module Setup");
		accessControl.verifyMenuItemAccessTabACModulePopup("Login Id Setup Edit Capability");
		accessControl.verifyMenuItemAccessTabACModulePopup("Limit to \"User Control\" Group Box Only");
		accessControl.verifyMenuItemAccessTabACModulePopup("Full Access");
		accessControl.verifyFullAccessRadioisEnabled("col-sm-5","Full Access");
		accessControl.verifyFullAccessCheckboxisEnabled("dx-checkbox-container", "Allow to Schedule and Approve Records for Purge");
		accessControl.clickOnRadioButton("col-sm-7", "col-sm-5", "Full Access");
		accessControl.clickOnOkButtonAccessControl("Ok");
		clickOnButton("Module Setup");
		accessControl.verifyOkButtonSaveChanges("col-sm-7");
		accessControl.clickOnOkButtonAccessControl("Ok");
		clickOnButton("Module Setup");
		accessControl.clickOnRadioButton("col-sm-7", "col-sm-5", "Full Access");
		accessControl.clickOnOkButtonAccessControl("Cancel");
		clickOnButton("Module Setup");
		accessControl.verifyCancelButtontoRestoreChanges("col-sm-5");
		accessControl.clickOnOkButtonAccessControl("Ok");
		
		if(accessControl.testFailure) {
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
