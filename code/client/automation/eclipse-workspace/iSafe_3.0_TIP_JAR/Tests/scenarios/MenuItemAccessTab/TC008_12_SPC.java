package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_12_SPC extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_12_SPC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_SPC()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		String title=retrieve("title");
		String title1=retrieve("title1");
		String checkBox1=retrieve("checkBox1");
		String checkBox2=retrieve("checkBox2");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
	clickOnAccessControlTab("Menu Item Access");	
		
		//WR-V-35484-0023.01
		testStepInfo("WR-V-35484-0023.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("SPC");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0023.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0023.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
	
		//WR-V-35484-0023.03
		testStepInfo("WR-V-35484-0023.03");
		/*accessControl.selectDropdownMenuItemAccessValue("SPC");
		clickOnTab("Menu Item Access");*/
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifySPC_Page("Statistical Process Control");
		
		
		//WR-V-35484-0023.04
		testStepInfo("WR-V-35484-0023.04");
		/*accessControl.selectDropdownMenuItemAccessValue("SPC");
		clickOnTab("Menu Item Access");*/
		//clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(" Statistical Process Control ","Maintain Module Specific Message of the Day");
		
		//WR-V-35484-0023.05
		testStepInfo("WR-V-35484-0023.05");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse(" Statistical Process Control ","Allow user to Re-Calculate Control Limits");
		
		//WR-V-35484-0023.06
		testStepInfo("WR-V-35484-0023.06");
		accessControl_MenuItemAccess.clickOnCheckBox("Maintain Module Specific Message of the Day");
		accessControl_MenuItemAccess.clickOnButton("Ok", "statisticalProcessControlModule");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox("Maintain Module Specific Message of the Day");
		accessControl_MenuItemAccess.clickOnButton("Ok","statisticalProcessControlModule");
		
		//WR-V-35484-0023.07
		testStepInfo("WR-V-35484-0023.07");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox("Maintain Module Specific Message of the Day");
		accessControl_MenuItemAccess.clickOnButton("Cancel","statisticalProcessControlModule");
		
		if(accessControl.testFailure||accessControl_MenuItemAccess.testFailure) {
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
