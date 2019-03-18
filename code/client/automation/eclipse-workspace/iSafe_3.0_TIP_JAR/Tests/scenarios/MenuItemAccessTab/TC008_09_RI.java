package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_09_RI extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accessControl_MenuItemAccess;

	public TC008_09_RI(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_RI()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accessControl_MenuItemAccess = new AccessControl_MenuItemAccess(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		
		String checkBox=retrieve("checkBox1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		
		//WR-V-35484-0020.01
		testStepInfo("WR-V-35484-0020.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("RI");
		clickOnTab("Menu Item Access");

		//WR-V-35484-0020.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0020.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		
		//WR-V-35484-0020.04 Base Script Developed not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.04");
		accessControl.verifyMenuItemAccessTabPopupGroupName("General RI Setup");
		
		//WR-V-35484-0020.05 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.05");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");

		//WR-V-35484-0020.06 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.06");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow User to Record Source Inspections");

		//WR-V-35484-0020.07 Base Script Developed not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.07");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Receiving inspection Screen");

		//WR-V-35484-0020.08 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.08");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Closed Inspections With the Exception of Quantities on the Lot Results Tab");

		//WR-V-35484-0020.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.09");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Quantities for Closed Inspections on the Lot Results Tab");		

		//WR-V-35484-0020.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.12");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Serial Numbers for Closed Inspections on the Lot Results Tab");		

		//WR-V-35484-0020.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.15");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Reverse of Inspections from the Receiving Inspection Screen");		

		//WR-V-35484-0020.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.16");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of RTV");

		//WR-V-35484-0020.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.17");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Scrap");

		//WR-V-35484-0020.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.18");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow Edit of Destroyed in Test");

		//WR-V-35484-0020.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.19");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of NCR");		

		//WR-V-35484-0020.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.20");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Update of Quantities from the Receiving Inspection Maintenance Screen");		

		//WR-V-35484-0020.21 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.21");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow editing of Key Data");		

		//WR-V-35484-0020.22 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.22");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","'Allow Insert/Edit/Delete of Criteria Steps from Existing Started or Completed Inspections");		

		//WR-V-35484-0020.23 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.23");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Mass Update of Master Relation Record");		

		//WR-V-35484-0020.24 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.24");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow ability to Add/Remove a Quality Clause from a PO/Line Item");

		//WR-V-35484-0020.25 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.25");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Use of Templates on the Set Inspection Parameters Screen");	
		
		//WR-V-35484-0020.26 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.26");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow \"Re-Process for Automation\" for selected Receivers");	
		
		//WR-V-35484-0020.27 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.27");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow View/Edit of Started/Completed Inspections performed by other than the currently logged in User");

		//WR-V-35484-0020.28 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.28");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to create a configuration from an inspection transaction");	
		
		//WR-V-35484-0020.29 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.29");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to update a configuration from an inspection transaction");	
		
		//WR-V-35484-0020.30 Base Script Developed not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.30");
		accessControl.verifyMenuItemAccessTabPopupGroupName("FAI Detail Administration");
		
		//WR-V-35484-0020.31 Base Script Developed We want to insert Model Name not yet Tested. Developed on 14/1/2019
		testStepInfo("WR-V-35484-0020.31");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to check First Article Inspection Complete");	

		
		//WR-V-35484-0020.32
		testStepInfo("WR-V-35484-0020.32");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox);
		accessControl_MenuItemAccess.clickOnButton("Ok","receivingInspectionModule");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox);
		accessControl_MenuItemAccess.clickOnButton("Ok","receivingInspectionModule");
		
		//WR-V-35484-0020.33
		testStepInfo("WR-V-35484-0020.33");
		clickOnButton("Module Setup");
		accessControl_MenuItemAccess.clickOnCheckBox(checkBox);
		accessControl_MenuItemAccess.clickOnButton("Cancel","receivingInspectionModule");
				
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
