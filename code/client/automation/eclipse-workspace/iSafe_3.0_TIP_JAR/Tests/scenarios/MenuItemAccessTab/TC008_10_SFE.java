package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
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

		String fieldValue = retrieve("FieldValue");
		String mainTitle= "Shop Floor Execution Setup";
		String subTitle1="Work Assignment Privileges";
		String subTitle2="Shop Floor User Personnel Type";
		String checkBox1="Maintain Module Specific Message of the Day";
		String checkBox2="Allow viewing of Work Order Notes on the SFE Process Screen";
		String checkBox3="Allow viewing of related Nonconformances on the SFE Process Screen";
		String checkBox4="Allow user to view all Time Charges against a Work Order";
		String checkBox5="By Department";
		String checkBox6="Supervised By";
		String checkBox7="Inspection";
		String checkBox8="Manufacturing";
		String checkBox9="Other";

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
		
	//WR-V-35484-0021.01
		testStepInfo("WR-V-35484-0021.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("SFE");
		clickOnTab("Menu Item Access");
		
		//WR-V-35484-0021.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0021.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess();
		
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
		accessControl.clickOnCheckbox(mainTitle,checkBox1,"false");
		accessControl_MenuItemAccess.clickOnButton("Ok", "shopFloorExecutionModule");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox1);
		accessControl.clickOnCheckbox(mainTitle,checkBox1,"true");
		accessControl_MenuItemAccess.clickOnButton("Cancel", "shopFloorExecutionModule");

		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisFalse_SFE(mainTitle,checkBox1);
		accessControl.clickOnCheckbox(mainTitle,checkBox1,"true");
		accessControl_MenuItemAccess.clickOnButton("Ok", "shopFloorExecutionModule");
		
		//WR-V-35484-0021.16
		testStepInfo("WR-V-35484-0021.16");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.verifyCheckboxDefaultValueisTrue_SFE(mainTitle,checkBox1);
		accessControl_MenuItemAccess.clickOnButton("Ok", "shopFloorExecutionModule");
		
		
		if(accessControl.testFailure||accessControl_MenuItemAccess.testFailure) {
			this.testFailure = true;
		}
	}
}
