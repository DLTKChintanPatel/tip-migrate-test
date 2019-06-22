package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1658 extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	 Nonconformance nonconformance;
	
	 public SM_REQN_1658(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	 
		public void sM_REQN_1658() {
			
			try {
				
				obj.driver = driver;
				login_logout = new Login_Logout(obj);
				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);	
				String loginIdFieldName = retrieve("LoginIdFieldName");
				String loginId = retrieve("LoginId");
				String headerName = retrieve("headerName");
				String expectedResult = retrieve("expectedResult");
				String id = retrieve("id");
				String username= retrieve("username");
				String password= retrieve("password");	
				
				String values = retrieve("values");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails(loginIdFieldName, loginId);
				clickOnButton("Ok");
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(" NC Type Setup ");
				nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
				clickOnTab("Code Usage");
				nonconformance.codeUsageCheck();
				nonconformance.ncType_ForcecodeUsageMenuOptions(values);
				logout();
				login(username, password);
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				nonconformance.nCAddtionCheckWithLogin(headerName, expectedResult, id);
			//	nonconformance.queryPoNumber(headerNameNC, expectedResultNC, idNC);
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
				nonconformance.ncActionButtons("Save");
				clickOnButton("Process");
				nonconformance.popUpCheck();
				logout();
				login("ex12", "ex12");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails(loginIdFieldName, loginId);
				clickOnButton("Ok");
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(" NC Type Setup ");
				nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
				clickOnTab("Code Usage");
				nonconformance.codeUsageUnCheck();
				nonconformance.ncActionButtons("Save");
				

				
				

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
