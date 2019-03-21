package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.AccessControl_MenuItemAccess;
import pages.Login_Logout;

public class TC008_06_GT extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	AccessControl_MenuItemAccess accesscontrol_menuitemaccess;

	public TC008_06_GT(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_GT()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		accesscontrol_menuitemaccess = new AccessControl_MenuItemAccess(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		String secgroup=retrieve("security");
		String supuser=retrieve("user");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab(" LogIn Id ");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		
	/*	//WR-V-35484-0016.01
		testStepInfo("WR-V-35484-0016.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("GT");
		clickOnTab("Menu Item Access");*/
		
		//WR-V-35484-0016.02
		testStepInfo("WR-V-35484-0016.02");
		//clickOnSideTab("Access Control");
		//clickOnAccessControlTab("Menu Item Access");	
	  //  accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.clickOnExistingGridColumn(secgroup, supuser, "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("GT");
		
	/*	//WR-V-35484-0016.09 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0016.09");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0016.10 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.10");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Gage and Tool Setup");
			
		//WR-V-35484-0016.03 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.03");
		accessControl.verifyMenuItemAccessTabPopupGroupName("GT Specific Info");
		
		//WR-V-35484-0016.11 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.11");
		accessControl.verifyMenuItemAccessTabPopupGroupName("General GT Setup");
		
		//WR-V-35484-0016.12 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.12");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Maintain Module Specific Message of the Day");
		
				
		//WR-V-35484-0016.13 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.13");
		accessControl.verifyMenuItemAccessTabPopupGroupName("'GT Master");
		
		
		//WR-V-35484-0016.14 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.14");
		accessControl.verifyCheckboxDefaultingtoTrueInMenuItemAccess("","Allow User to maintain GT Master with \"Recalculate Calibration Due\" Tool Status");
		
		//WR-V-35484-0016.15 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.15");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow User to modify baseline Date for Recalculate Calibration Due");
				
		//WR-V-35484-0016.16 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.16");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of date of Expected Return field'");
						
		//WR-V-35484-0016.17 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.17");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Calibration / Inspection Pass or Fail");
		
		//WR-V-35484-0016.18 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.18");
		accessControl.verifyMenuItemAccessTabPopupGroupName("Property Record Tab");
		
		//WR-V-35484-0016.19 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.19");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Fields in the Inventory Group Box");
		
		//WR-V-35484-0016.20 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.20");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Fields in the Contract Group Box");
		
		
		//WR-V-35484-0016.21 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.21");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit Accounted for During Last Inventory");
		
		//WR-V-35484-0016.22 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.22");
		accessControl.verifyMenuItemAccessTabPopupGroupName("GT Process");
		
		//WR-V-35484-0016.23 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.23");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Calibration / Inspection");
		
		//WR-V-35484-0016.24 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.24");
		accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Closed Calibration");
		
		
		//WR-V-35484-0016.25 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
		testStepInfo("WR-V-35484-0016.25");
	    accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Insert / Edit / Delte of Criteria Steps from existing Started or Completed Calibration/ Preventive Maintenance Inspections");
		
	  //WR-V-35484-0016.26 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	   testStepInfo("WR-V-35484-0016.26");
	   accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Preventive Maintenance");
	    		
	  //WR-V-35484-0016.27 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	   testStepInfo("WR-V-35484-0016.27");
	   accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of Closed Preventive Maintenance");
	    
	 //WR-V-35484-0016.28 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	   testStepInfo("WR-V-35484-0016.28");
	   accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to Print Calibration Certificate");
	   
	 //WR-V-35484-0016.29 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	 testStepInfo("WR-V-35484-0016.29");
	 accessControl.verifyMenuItemAccessTabPopupGroupName("Transactions");
	 
	 //WR-V-35484-0016.30 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	  testStepInfo("WR-V-35484-0016.30");
	  accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Transfer of Tools between Tool Types");
	  
	//WR-V-35484-0016.31 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	 testStepInfo("WR-V-35484-0016.31");
	 accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow user to delete Sub Tools from a Test Station to perform a Partial Inspection");
	  
	 
	//WR-V-35484-0016.32 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	testStepInfo("WR-V-35484-0016.32");
	accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Limit Tool Repair Transactions to Current GT Type");
	
	//WR-V-35484-0016.33 Base Script Developed We want to insert Model Name not yet Tested. Developed on 16/1/2019
	testStepInfo("WR-V-35484-0016.33");
	accessControl.verifyCheckboxDefaultingtoFalseInMenuItemAccess("","Allow Edit of View Transactions");*/
	
	//WR-V-35484-0016.34
	/*testStepInfo("WR-V-35484-0016.34");
	clickOnButton("Module Setup");
	accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Gage and Tool Setup","Maintain Module Specific Message of the Day");
	accessControl.VerifyCheckboxstatus1("Maintain Module Specific Message of the Day","Gage and Tool Setup");
	accessControl.clickOnButton1("Ok","gageAndToolModule");
	clickOnButton("Module Setup");
	accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisFalse("Gage and Tool Setup","Maintain Module Specific Message of the Day");
	accessControl.Selectcheckbox1("Gage and Tool Setup","Maintain Module Specific Message of the Day");
	accessControl.clickOnButton1("Ok","gageAndToolModule");
	
	//WR-V-35484-0016.35
		testStepInfo("WR-V-35484-0016.35"); 
		clickOnButton("Module Setup");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Gage and Tool Setup","Allow Edit of date of Expected Return field");
		accessControl.VerifyCheckboxstatus1("Allow Edit of date of Expected Return field","Gage and Tool Setup");
		accessControl.clickOnButton1("Cancel","gageAndToolModule");
		clickOnButton("Module Setup");
		accesscontrol_menuitemaccess.verifyCheckboxDefaultValueisTrue("Gage and Tool Setup","Allow Edit of date of Expected Return field");
		accessControl.clickOnButton1("Cancel","gageAndToolModule");
		
		*/
	/*	//WR-V-35484-0016.04
				testStepInfo("WR-V-35484-0016.04");
				
				accesscontrol_menuitemaccess.VerifyFieldDisabled("Gage and Tool","1");
	
				//WR-V-35484-0016.06
				testStepInfo("WR-V-35484-0016.06");
				
				accesscontrol_menuitemaccess.VerifyFieldDisabled("Stock Room","1");
				
				
				//WR-V-35484-0016.05
				testStepInfo("WR-V-35484-0016.05");
				accesscontrol_menuitemaccess.VerifyFieldIsImmediateright("Gage and Tool","1");
				
				//WR-V-35484-0016.07
				testStepInfo("WR-V-35484-0016.07");
				accesscontrol_menuitemaccess.VerifyFieldIsImmediateright("Stock Room","1");
				*/

				//WR-V-35484-0016.08
				testStepInfo("WR-V-35484-0016.08");
				accesscontrol_menuitemaccess.VerifyElementPresent("step-backward noMargin");
				accesscontrol_menuitemaccess.VerifyElementPresent("backward noMargin");
				accesscontrol_menuitemaccess.VerifyElementPresent("forward noMargin");
				accesscontrol_menuitemaccess.VerifyElementPresent("step-forward noMargin");
				accesscontrol_menuitemaccess.Verifyalldata("Gage and Tool","DFLT,Default Serialized Gage and Tool");
				accesscontrol_menuitemaccess.Verifyalldata("Stock Room","01,Preventive Maintenance");
				accesscontrol_menuitemaccess.clickforwback("forward noMargin");
				accesscontrol_menuitemaccess.Verifyalldata("Gage and Tool","DFLT,Default Serialized Gage and Tool");
				accesscontrol_menuitemaccess.Verifyalldata("Stock Room","01,Preventive Maintenance");
				
			
				
		
	if(accessControl.testFailure ||accesscontrol_menuitemaccess.testFailure) {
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
