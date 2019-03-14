		package scenarios.Nonconformance;
		
		
		import baseClass.BaseClass;
		import iSAFE.ApplicationKeywords;
		import pages.AccessControl;
		import pages.Administration;
		import pages.Login_Logout;
		import pages.NonconformanceModule.Nonconformance.*;
		
		
		public class SQM_35371_0451 extends ApplicationKeywords {
			BaseClass obj;
			AccessControl accessControl;
			Login_Logout login_logout;
			Administration administration;
			Nonconformance nonConformance;
	
			public SQM_35371_0451(BaseClass obj) 
			{
				super(obj);
				this.obj=obj;		
			}
		
		
			public void sQM_35371_0451(){		
				obj.driver = driver;
				accessControl = new AccessControl(obj);
				nonConformance = new Nonconformance(obj);
				String linequant = retrieve("Line_quantity");
				String defquan= retrieve("defect_quantity");	
		
				String loginIdFieldName = retrieve("LoginIdFieldName");
				String loginId = retrieve("LoginId");
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("LogIn Id");	
				accessControl.enterQueryDetails(loginIdFieldName, loginId);
				clickOnButton("Ok");	
		
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(" NC Type Setup ");
				clickOnTab("Activation");
				clickOnTab("Auto Assign");
				nonConformance.verifyApprovalbuyercheckbox("Author");
			//	nonConformance.verifyApprovalbuyercheckbox("Buyer");
			//	nonConformance.verifyApprovalbuyercheckbox("Planner");
		
		
				clickOnSideTab("Nonconformance");
				clickOnAccessControlTab(" Nonconformance ");
				clickOnConfigurationButton("New", "ncPageContainer");
				nonConformance.clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
				nonConformance.enterText("Lot","1" );	
				clickOnConfigurationButton("Save","ncPageContainer");
				waitTime(5);		
				nonConformance.clickOnSaveButton("Save");
				waitTime(5);	
				nonConformance.enterDatainTextField("lineQty", linequant);
				nonConformance.enterDatainTextField("defectQty",defquan);
				nonConformance.selectDropdownValueinNonconformance("disposition","MRB - mrb");
				nonConformance.selectDropdownValueinNonconformance("processCode","PROCESS LBU - process code");
				nonConformance.selectDropdownValueinNonconformance("causeCode","ARL - air leak");
				nonConformance.enterDatainTextFields("ncDesc", "Testing");		
				clickOnConfigurationButton("Save", "ncPageContainer");	
		
		
				clickOnButton("Process");
				waitTime(5);
				nonConformance.disableCheckbox("detailTaskPlanReq");		
				clickOnButton("Process");
				waitTime(5);
				clickOnButton("Process");
				waitTime(5);
				clickOnButton("Process");
				waitTime(5);
				nonConformance.insertOrDeleteButton("plus");
				waitTime(2);
				nonConformance.disableCheckbox("detailTaskPlanReq");		
				clickOnConfigurationButton("Save", "ncPageContainer");	
				clickOnButton("Process");
				waitTime(5);
				nonConformance.addprocessQueryDetails();
		
		
				//nonConformance.AddQueryUser();
				String val=nonConformance.AddQueryUser();	
				//nonConformance.AddQueryUser();
				nonConformance.verifyUserCanEditinWPDStatus("Status","WA");
				nonConformance.verifyUserCanEditinWPDStatus("Assigned To",val);
				//nonConformance.verifyUserWA(val);
		
				if (nonConformance.testFailure || obj.testFailure) {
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
