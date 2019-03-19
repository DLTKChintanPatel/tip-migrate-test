package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_10_SFE extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_10_SFE(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_SFE()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String mainTitle=retrieve("SFE_Title");
		String subTitle1=retrieve("SFE_SubTitle1");
		String subTitle2=retrieve("SFE_SubTitle2");
		String checkBox1=retrieve("checkBox1");
		String checkBox2=retrieve("checkBox2");
		String checkBox3=retrieve("checkBox3");
		String checkBox4=retrieve("checkBox4");
		String checkBox5=retrieve("checkBox5");
		String checkBox6=retrieve("checkBox6");
		String checkBox7=retrieve("checkBox7");
		String checkBox8=retrieve("checkBox8");
		String checkBox9=retrieve("checkBox9");
		
		String tabelColumndata = retrieve("TabelColumndata");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		
	//WR-V-35484-0021.01
		testStepInfo("WR-V-35484-0021.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("SFE");
		clickOnTab("Menu Item Access");
		
		//WR-V-35484-0021.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0021.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0021.03
		testStepInfo("WR-V-35484-0021.03");
		accessControl.selectDropdownMenuItemAccessValue("SFE");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifySFE_Page(mainTitle);
		
		//WR-V-35484-0021.04
		testStepInfo("WR-V-35484-0021.04");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue_SFE(mainTitle,checkBox1);
		
		//WR-V-35484-0021.05
		testStepInfo("WR-V-35484-0021.05");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue_SFE(mainTitle,checkBox2);
		
		//WR-V-35484-0021.06
		testStepInfo("WR-V-35484-0021.06");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue_SFE(mainTitle,checkBox3);
		
		//WR-V-35484-0021.07
		testStepInfo("WR-V-35484-0021.07");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox4);
		
		//WR-V-35484-0021.08
		testStepInfo("WR-V-35484-0021.08");
		accessControl_MenuItemAccess.verifySFE_SubPage(subTitle1);
		
		//WR-V-35484-0021.09
		testStepInfo("WR-V-35484-0021.09");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox5);
		
		//WR-V-35484-0021.10
		testStepInfo("WR-V-35484-0021.10");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox6);
		
		//WR-V-35484-0021.11
		testStepInfo("WR-V-35484-0021.11");
		accessControl_MenuItemAccess.verifySFE_SubPage(subTitle2);
		
		//WR-V-35484-0021.12
		testStepInfo("WR-V-35484-0021.12");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox7);
		
		//WR-V-35484-0021.13
		testStepInfo("WR-V-35484-0021.13");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox8);
		
		//WR-V-35484-0021.14
		testStepInfo("WR-V-35484-0021.14");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox9);
		
		//WR-V-35484-0021.15
		testStepInfo("WR-V-35484-0021.15");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Ok", "shopFloorExecutionModule");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Ok", "shopFloorExecutionModule");
		
		//WR-V-35484-0021.16
		testStepInfo("WR-V-35484-0021.16");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Cancel", "shopFloorExecutionModule");
		
		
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
