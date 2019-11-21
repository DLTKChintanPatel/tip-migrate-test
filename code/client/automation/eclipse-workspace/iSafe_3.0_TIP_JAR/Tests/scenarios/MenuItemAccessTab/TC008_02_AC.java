package scenarios.MenuItemAccessTab;

import java.util.concurrent.TimeUnit;

import iSAFE.GOR;
import org.junit.rules.Timeout;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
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
	
	
	public void menuItemAccess_AC()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");


		String[] securityGroupList;
		clickOnSideTab(GOR.accessControlMenu);
		clickOnAccessControlTab(GOR.loginIDSubMenu);
		accessControl.enterQueryDetails(AccessControl.loginIdFieldName, getConfigProperty("UserName"));
		clickOnButton(AccessControl.loginIdOkButton);
		clickOnTab(AccessControl.securityGroupListTab);
		securityGroupList = getAllGridColumnValue(AccessControl.loginIdSecurityGroupListGridContainer, AccessControl.loginIdSecurityGroupColumn);

		clickOnSideTab(GOR.accessControlMenu);
		clickOnAccessControlTab(GOR.menuItemAccessSubMenu);
		filterGridColumn(AccessControl_MenuItemAccess.securityGroupColumn, securityGroupList[0]);
		clickOnGridRow(AccessControl.divIDSecurityGroupListGrid, securityGroupList[0], false);

		//WR-V-35484-0011.01
		testStepInfo("WR-V-35484-0011.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0011.02
		testStepInfo("WR-V-35484-0011.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess();
		
		//WR-V-35484-0011.04
		testStepInfo("WR-V-35484-0011.04");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Access Control Setup");
		
		//WR-V-35484-0011.05
		testStepInfo("WR-V-35484-0011.05");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("Login Id Setup Edit Capability");
		
		//WR-V-35484-0011.06
		testStepInfo("WR-V-35484-0011.06");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("Limit to \"User Control\" Group Box Only");
		accessControl.verifyMenuItemAccessTabModulefieldHeader("Full Access");
		
		//WR-V-35484-0011.07
		testStepInfo("WR-V-35484-0011.07");
		accessControl.verifyFullAccessRadioisEnabled("col-sm-5","Full Access");
		
		//WR-V-35484-0011.08
		testStepInfo("WR-V-35484-0011.08");
		accessControl.verifyFullAccessCheckboxisEnabled("dx-checkbox-container", "Allow to Schedule and Approve Records for Purge");
		
		//WR-V-35484-0011.09
		testStepInfo("WR-V-35484-0011.09");
		accessControl.clickOnRadioButton("col-sm-7", "col-sm-5", "Limit to \"User Control\" Group Box Only");
		accessControl.clickOnButtonAccessControl("Ok");
		clickOnButton("Module Setup");
		accessControl.verifyOkButtonSaveChanges("col-sm-7");

		//WR-V-35484-0011.10
		testStepInfo("WR-V-35484-0011.10");
		accessControl.clickOnRadioButton("col-sm-7", "col-sm-5", "Full Access");
		accessControl.clickOnButtonAccessControl("Cancel");
		clickOnButton("Module Setup");
		accessControl.verifyCancelButtontoRestoreChanges("col-sm-5");
		accessControl.clickOnButtonAccessControl("Ok");
		
		//To make full access default. In above we can modify the radio buttons. so it may cause some changes in application. for that we make Full Access default.
		clickOnButton("Module Setup");
		accessControl.clickOnRadioButton("col-sm-7", "col-sm-5", "Full Access");
		accessControl.clickOnButtonAccessControl("Ok");
		waitTime(5);
		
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
