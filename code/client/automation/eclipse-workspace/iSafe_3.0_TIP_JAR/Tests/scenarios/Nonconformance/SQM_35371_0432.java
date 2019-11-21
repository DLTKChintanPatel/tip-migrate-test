package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SQM_35371_0432  extends ApplicationKeywords{
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
    Nonconformance nonconformance;
    
    
    public SQM_35371_0432(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}
    

	public void sQM_35371_0432(){		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
	//	String linequant = retrieve("Line_quantity");
	//	String defquan= retrieve("defect_quantity");		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");	
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		clickOnTab("Activation");
		nonconformance.verifyCheckbox("WCA - Waiting Corrective Action,SPR - Supervisor Review,WPD - Waiting Predisposition,WD - Waiting Disposition,WA - Waiting Approval,WCL - Waiting Closure");
		clickOnConfigurationButton("Save", "pageContent");
		
		clickOnSideTab("Nonconformance");	
		clickOnAccessControlTab("Nonconformance");	
		clickOnConfigurationButton("New", "ncPageContainer");
		nonconformance.clickOnNonconformanceExistingRow("NC Type", "SR", "NcTypeSelect");
		nonconformance.enterText("Lot","1" );	
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);		
		nonconformance.clickOnSaveButton("Save");
		waitTime(5);	
		nonconformance.enterDatainTextField("lineQty", "1");
		nonconformance.enterDatainTextField("defectQty","1");
		nonconformance.selectDropdownValueinNonconformance("disposition","GRA - sample");
		//nonconformance.selectDropdownValueinNonconformance("processCode","PROCESS LBU - process code");
		//nonconformance.selectDropdownValueinNonconformance("causeCode","ARL - air leak");
		nonconformance.enterDatainTextField("ncDesc", "Testing");		
		clickOnConfigurationButton("Save", "ncPageContainer");	


		clickOnButton("Process");
		waitTime(5);
		//nonconformance.disableCheckbox("detailTaskPlanReq");		
		clickOnButton("Process");
		waitTime(5);
		clickOnButton("Process");
		waitTime(5);
		clickOnButton("Process");
		waitTime(5);
		nonconformance.insertOrDeleteButton("plus");
		waitTime(2);
		nonconformance.disableCheckbox("detailTaskPlanReq");		
		clickOnConfigurationButton("Save", "ncPageContainer");	
		clickOnButton("Process");
		waitTime(5);
	//	nonconformance.addprocessQueryDetails();

		//nonConformance.AddQueryUser();
		//String val=nonconformance.AddQueryUser();	
		//nonConformance.AddQueryUser();
		nonconformance.verifyUserCanEditinWPDStatus("Status","WA");
		nonconformance.verifyUserCanEditinWPDStatus("Assigned To","MENG");
		//nonConformance.verifyUserWA(val);

		if (nonconformance.testFailure || obj.testFailure) {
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
