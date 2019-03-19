package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_13_SR extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_13_SR(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_SR()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		String title=retrieve("title");
		String checkBox1=retrieve("checkBox1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		
		//WR-V-35484-0024.01
		testStepInfo("WR-V-35484-0024.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0024.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0024.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0024.03
		testStepInfo("WR-V-35484-0024.03");
		accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(title, checkBox1);
		
		//WR-V-35484-0024.04
		testStepInfo("WR-V-35484-0024.04");
		/*accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");*/
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Ok", "supplierRatingModule");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Ok", "supplierRatingModule");
		
		//WR-V-35484-0024.05
		testStepInfo("WR-V-35484-0024.05");
		/*accessControl.selectDropdownMenuItemAccessValue("SR");
		clickOnTab("Menu Item Access");*/
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Cancel", "supplierRatingModule");
		
		
		
		
		if(accessControl.testFailure || accessControl_MenuItemAccess.testFailure) {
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
