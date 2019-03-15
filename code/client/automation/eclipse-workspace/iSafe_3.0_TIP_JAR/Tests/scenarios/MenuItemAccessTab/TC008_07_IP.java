package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_07_IP extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	
	public TC008_07_IP(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	
	public void menuItemAccess_IP()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String formName=retrieve("formName");
		String groupName1=retrieve("groupName1");
		String groupName2=retrieve("groupName2");
		String groupName3=retrieve("groupName3");
		String checkBox1=retrieve("checkBox1");
		String checkBox2=retrieve("checkBox2");
		String checkBox3=retrieve("checkBox3");
		String checkBox4=retrieve("checkBox4");
		String checkBox5=retrieve("checkBox5");
		String checkBox6=retrieve("checkBox6");
		String checkBox7=retrieve("checkBox7");
		String checkBox8=retrieve("checkBox8");
		String checkBox9=retrieve("checkBox9");
		String checkBox10=retrieve("checkBox10");
		String checkBox11=retrieve("checkBox11");
		String checkBox12=retrieve("checkBox12");
		String checkBox13=retrieve("checkBox13");
		String checkBox14=retrieve("checkBox14");
		String checkBox15=retrieve("checkBox15");
		String checkBox16=retrieve("checkBox16");
		String checkBox17=retrieve("checkBox17");
		String checkBox18=retrieve("checkBox18");
		String option1=retrieve("option1");
		String option2=retrieve("option2");
		String tabelColumndata = retrieve("TabelColumndata");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");	
		//WR-V-35484-0017.01
		testStepInfo("WR-V-35484-0017.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue(fieldValue);
		clickOnTab("Menu Item Access");
		
		//WR-V-35484-0017.02 Base Script Developed We want to insert Model Name not yet Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0025.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess(tabelColumndata);
		
		//WR-V-35484-0017.03 Base Script Developed We want to insert Model Name not yet Tested. Developed on 17/1/2019
		testStepInfo("WR-V-35484-0017.03");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayedInIP(formName);
		
		
		testStepInfo("WR-V-35484-0017.04");
		accessControl.verifyMenuItemAccessTabPopupGroupNames(groupName1);
		
		
		testStepInfo("WR-V-35484-0017.05");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox1);
		
		
		testStepInfo("WR-V-35484-0017.06");
		accessControl.verifyMenuItemAccessTabPopupGroupNames(groupName2);
		
		
		testStepInfo("WR-V-35484-0017.07");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox2);
		
		
		testStepInfo("WR-V-35484-0017.08");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox3);
		
		
		testStepInfo("WR-V-35484-0017.09");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox4);
		
		
		testStepInfo("WR-V-35484-0017.10");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox5);
		
		
		testStepInfo("WR-V-35484-0017.11");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox6);
				
		
		testStepInfo("WR-V-35484-0017.12");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox7);
				
		
		testStepInfo("WR-V-35484-0017.13");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox8);
				
		
		testStepInfo("WR-V-35484-0017.14");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox9);
		
		testStepInfo("WR-V-35484-0017.15");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox10);
				
		
		testStepInfo("WR-V-35484-0017.16");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox11);
				
		
		testStepInfo("WR-V-35484-0017.17");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox12);
		
		
		testStepInfo("WR-V-35484-0017.18");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox13);
		
		
		testStepInfo("WR-V-35484-0017.19");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox14);
		
		
		testStepInfo("WR-V-35484-0017.20");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox15);
		
		
		testStepInfo("WR-V-35484-0017.21");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox16);
		
		
		testStepInfo("WR-V-35484-0017.22");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox17);
		
		testStepInfo("WR-V-35484-0017.23");
		accessControl.verifyMenuItemAccessTabPopupGroupNames(groupName3);
		
		testStepInfo("WR-V-35484-0017.24");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox18);
		
		testStepInfo("WR-V-35484-0018.25");
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox18);
		accessControl.clickOnCheckbox(formName,checkBox18,option2);
		clickOnButton("Ok");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed(formName);
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox18);
		
		
		testStepInfo("WR-V-35484-0018.26");
		accessControl.verifyCheckboxDefaultValueisTrue(formName,checkBox18);
		accessControl.clickOnCheckbox(formName,checkBox18,option1);
		clickOnButton("Cancel");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed(formName);
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox18);
		accessControl.verifyCheckboxDefaultValueisFalse(formName,checkBox18);
		

		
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
