package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.NonconformanceModule.Nonconformance.SecurityGroup;

public class SM_REQN_1680 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	SecurityGroup securityGroup;
	 
	 public SM_REQN_1680(BaseClass obj) 
		{
			super(obj);
			this.obj=obj;

		}
	 
	 public void SM_REQN_1680() {
		 try {
			
			 	obj.driver = driver;
				login_logout = new Login_Logout(obj);
				accessControl = new AccessControl(obj);
				nonconformance = new Nonconformance(obj);
				securityGroup = new SecurityGroup(obj);
				
				String loginIdFieldName = retrieve("LoginIdFieldName");
				String username= retrieve("username1");
				String password = retrieve("password1");
				String NC_Type= retrieve("NC_Type");
				String fieldvalue= retrieve("fieldvalue");
				String id = retrieve("id");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");
				accessControl.enterQueryDetails(loginIdFieldName, username);
				clickOnButton("Ok");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Menu Item Access");
				accessControl.clickOnExistingGridColumn("Security Group", "PS_E", "tab_identification");
				accessControl.selectDropdownMenuItemAccessValue("NC");
				clickOnTab("Menu Item Access");
				clickOnButton("Module Setup");
				nonconformance.moduleSetUpSingleCheckBoxTasking("Allow Editing of Detail Task Planning Required Check Box");
				logout();
				login(username, password);
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab("Nonconformance");
				nonconformance.ncActionButtons("New");
				nonconformance.clickOnNonconformanceExistingRowV2("Ok", NC_Type, fieldvalue, id);
				nonconformance.identification();
				nonconformance.createNcTypeIn("defectQty", "1");
				nonconformance.createNcTypeIn("lineQty", "2");
				nonconformance.clickOnDropdownBox("disposition");
				nonconformance.selectDropdownValueinNonconformance("disposition", "A - accept");
				nonconformance.clickOnDropdownBox("processCode");
				nonconformance.selectDropdownValueinNonconformance("processCode", "NO AM - ");
				nonconformance.ncActionButtons("Save");
				
				clickOnButton("Process");
				nonconformance.taskPlanningCheckBox();
				nonconformance.ncActionButtons("Save");
				nonconformance.verifyButtonisEnabled("Task Planning");
				
				
				
				if (obj.testFailure || login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure || securityGroup.testFailure) {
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



