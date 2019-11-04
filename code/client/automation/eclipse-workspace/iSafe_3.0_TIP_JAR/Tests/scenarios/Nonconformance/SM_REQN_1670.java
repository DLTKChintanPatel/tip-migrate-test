package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.SecurityGroup;

public class SM_REQN_1670 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	 Nonconformance nonconformance;
	 SecurityGroup securityGroup;
	
	
	 public SM_REQN_1670(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	 
		public void sM_REQN_1670() {
			try {
				
				obj.driver = driver;
				login_logout = new Login_Logout(obj);
				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);
				securityGroup = new SecurityGroup(obj);
				String loginIdFieldName = retrieve("LoginIdFieldName");
				String loginId = retrieve("LoginId");
				String headerName = retrieve("headerName");
				String expectedResult = retrieve("expectedResult");
				String id = retrieve("id");
				String username= retrieve("username");
				String password= retrieve("password");	
				String title = retrieve("title");
				String values = retrieve("values");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails(loginIdFieldName, loginId);
				clickOnButton("Ok");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Menu Item Access");
				filterGridColumn("Security Group", "SUPERUSER");
		        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
				accessControl.selectDropdownMenuItemAccessValue("NC");
				clickOnTab("Menu Item Access");
				clickOnButton("Module Setup");
				securityGroup.moduleSetUpSingleCheckBox(values);
				logout();
				login(username, password);
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
				//nonconformance.queryPoNumber(headerNameNC, expectedResultNC, idNC);
				nonconformance.identification();
				nonconformance.createNcTypeIn("defectQty", "1");
				nonconformance.createNcTypeIn("lineQty", "2");
				nonconformance.clickOnDropdownBox("disposition");
				nonconformance.selectDropdownValueinNonconformance("disposition", "A - accept");
				nonconformance.clickOnDropdownBox("processCode");
				nonconformance.selectDropdownValueinNonconformance("processCode", "NO AM - ");
				nonconformance.selectDropdownValueinNonconformance("causeCode", "CA - Cause Code");
				nonconformance.ncActionButtons("Save");
				clickOnButton("Process");
				clickOnButton("Process");
				clickOnButton("Process");
				clickOnButton("Process");
				nonconformance.getTextNc(title);

				if(obj.testFailure ||login_logout.testFailure|| accessControl.testFailure || nonconformance.testFailure ) {
					this.testFailure = true;
				}
			} catch (Exception e) {
				e.printStackTrace();
			}
		}
			
		public void login() {


			try {
				login_logout = new Login_Logout(obj);
				login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
				if (login_logout.testFailure) {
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
				if (login_logout.testFailure) {
					this.testFailure = true;
				}
			} catch (Exception e) {
				testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
				e.printStackTrace();
			}


}

}