package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_15_MD extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_15_MD(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void menuItemAccess_MD()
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
		//WR-V-35484-0026.01
		testStepInfo("WR-V-35484-0026.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("MD");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0026.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0026.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess();

		if(accessControl.testFailure) {
			this.testFailure = true;
		}

	}
}
