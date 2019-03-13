package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_923 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	public SM_REQ_923(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	public void sM_REQ_923() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
	
     
		
		/*String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		*/
		
		login("presup1","presup1");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		
		String NC_type = retrieve("nctype");
		String NCsummary = retrieve("NCsummary");
		String Ponumber = retrieve("Ponumber");
		String lotqty = retrieve("lotqty");
		String DrawingNumber = retrieve("DrawingNumber");
		String PoLinenumber = retrieve("PoLinenumber");
		
		String defectcode = retrieve("defectcode");
		String Quantity = retrieve("Quantity");
		String predisposition = retrieve("predisposition");
		String processcode = retrieve("processcode");
		String referencedesignator = retrieve("referencedesignator");
		String predisposition1 = retrieve("predisposition1");
		String predisposition2 = retrieve("predisposition2");
		nonconformance.CreateNC_MandatoryFieldsInIdentificationTab(NC_type, NCsummary, Ponumber, lotqty, DrawingNumber, PoLinenumber);

		nonconformance.PredispositionValidation( defectcode, Quantity, predisposition, processcode, referencedesignator, predisposition1, predisposition2);
		logout();
		
		if (login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure) {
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
