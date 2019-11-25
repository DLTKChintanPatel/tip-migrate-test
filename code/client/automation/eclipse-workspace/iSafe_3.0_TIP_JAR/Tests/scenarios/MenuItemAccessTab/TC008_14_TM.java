package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_14_TM extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_14_TM(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void menuItemAccess_TM()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String logInId = retrieve("logIn Id");
		String fieldValue = retrieve("FieldValue");
	//	String tabelColumndata = retrieve("TabelColumndata");
		String pageTitle = "Training Management Setup";
	//String titilevalues = retrieve("values");
		String contents = retrieve("contents");
		String action = retrieve("action");
		String values1 = retrieve("values1");
		
		String option1 = retrieve("option1");
		String option2 = retrieve("option2");
		String option3 = retrieve("option3");
		String value2 = retrieve("value2");
		String subtitle= retrieve("subtitle");
		String checkbox1= retrieve("checkbox1");
		String checkbox2= retrieve("checkbox2");
		String checkbox3= retrieve("checkbox3");
		String checkbox4= retrieve("checkbox4");
		String checkbox5= retrieve("checkbox5");
		String action1 = retrieve("action1");
		String id = retrieve("id");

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

		//WR-V-35484-0025.01
		testStepInfo("WR-V-35484-0025.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("TM");
		clickOnTab("Menu Item Access");

		
		//WR-V-35484-0025.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0025.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess();



		// Vasanth 12/03/2019

		//WR-V-35484-0025.03 12/03/2019
		testStepInfo("WR-V-35484-0025.03");
		clickOnButton("Module Setup");
		accessControl.verifyPageTitles(pageTitle, id, action);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.04 12/03.2019
		testStepInfo("WR-V-35484-0025.04");
		clickOnButton("Module Setup");
//		accessControl.verifyPageTitles(pageTitle, id, action);
		accessControl.checkBoxOptions(contents);
		accessControl.okAndCancelButton(id, action);
		waitForLoadingSpinner();


		//WR-V-35484-0025.05 12/03/2019
		testStepInfo("WR-V-35484-0025.05");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(pageTitle, contents);



		//WR-V-35484-0025.06 12/03/2019
		testStepInfo("WR-V-35484-0025.06");
//		clickOnButton("Module Setup");
		accessControl.contentTitle(values1);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.07 12/03/2019
		testStepInfo("WR-V-35484-0025.07");
//		clickOnButton("Module Setup");
		accessControl.personalMasterOptions(option1, option2, option3);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.08 12/03/2019
		testStepInfo("WR-V-35484-0025.08");
//		clickOnButton("Module Setup");
		accessControl.defaultCheckBox(value2);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();
		
		//WR-V-35484-0025.09 12/03/2019
		testStepInfo("WR-V-35484-0025.09");
//		clickOnButton("Module Setup");
		accessControl.contentTitle(subtitle);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.10 12/03/2019
		testStepInfo("WR-V-35484-0025.10");
//		clickOnButton("Module Setup");
		accessControl.checkBoxOptions(checkbox1);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.11 12/03/2019
		testStepInfo("WR-V-35484-0025.11");
//		clickOnButton("Module Setup");
		accessControl.checkBoxOptions(checkbox2);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		// WR-V-35484-0025.12  12/03/2019
		testStepInfo("WR-V-35484-0025.12");
//		clickOnButton("Module Setup");
		accessControl.checkBoxOptions(checkbox3);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.13 12/03/2019
		testStepInfo("WR-V-35484-0025.13");
//		clickOnButton("Module Setup");
		accessControl.checkBoxOptions(checkbox4);
//		accessControl.okAndCancelButton(id, action);
//		waitForLoadingSpinner();

		//WR-V-35484-0025.14 12/03/2019
		testStepInfo("WR-V-35484-0025.14");
//		clickOnButton("Module Setup");
		accessControl.checkBoxOptions(checkbox5);
		accessControl.okAndCancelButton(id, action);
		waitForLoadingSpinner();

		//WR-V-35484-0025.15 12/03/2019
		testStepInfo("WR-V-35484-0025.15");
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action, id);
		waitForLoadingSpinner();
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBox(contents, action, id);


		//WR-V-35484-0025.16 12/03/2019
		testStepInfo("WR-V-35484-0025.16");
		clickOnButton("Module Setup");
		accessControl.moduleSetUpSingleCheckBoxUnCheck(contents, action1, id);
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue(pageTitle, contents);
		
		if(accessControl.testFailure || accessControl_MenuItemAccess.testFailure) {
			this.testFailure = true;
		}
	}
}
