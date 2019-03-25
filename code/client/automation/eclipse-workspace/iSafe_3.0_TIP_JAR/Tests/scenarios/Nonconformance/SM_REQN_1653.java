package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1653 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	public SM_REQN_1653(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	public void sM_REQN_1653() {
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
		
		//login("presup1","presup1");
		login("indium","indium");
		nonconformance.DispositioncodeDataCreation( "SET", "SET",  "SEE_Desc",  "A", "RR"); 
	/*clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
       
		String NC_type = retrieve("nctype");
		String NCsummary = retrieve("NCsummary");
		String Ponumber = retrieve("Ponumber");
		String lotqty = retrieve("lotqty");
		String DrawingNumber = retrieve("DrawingNumber");
		//String PoLinenumber = retrieve("PoLinenumber");
		
		String defectcode = retrieve("defectcode");
		String Quantity = retrieve("Quantity");
		String predisposition = retrieve("predisposition");
		String processcode = retrieve("processcode");
		String referencedesignator = retrieve("referencedesignator");
		String causecode = retrieve("causecode");
		String NonconfDescription = retrieve("NonconfDescription");
		nonconformance.CreateNC_MandatoryFieldsInIdentificationTab1(NC_type, NCsummary, Ponumber, lotqty, DrawingNumber);
		nonconformance.LetterGroupVerificationIn_DiscrepancyBeforePlus1();
		for(int i=0;i<=2;i++) {
			nonconformance.FillMandatoryFieldsInDiscrepancyTab1( defectcode, Quantity, predisposition, processcode, referencedesignator,NonconfDescription,causecode);
			nonconformance.clickonSaveIcon();
			if(i!=2) {
			nonconformance.LetterGroupVerificationIn_DiscrepancyAfterPlus1();
		}
		}
		String title1 = retrieve("title1");
		String title2 = retrieve("title2");
		String title3 = retrieve("title3");
		//String title4 = retrieve("title4");
		nonconformance.validate_Status( title1);
		nonconformance.ChangeStatus();
		nonconformance.validate_Status( title2);
		nonconformance.ChangeStatus();
		nonconformance.validate_Status( title3);
		//nonconformance.ChangeStatus();
		//nonconformance.validate_Status( title4);
		//nonconformance.ChangeStatus();
		nonconformance.LetterFieldValidation_by_clickingForward_Backword_btn();
		
		logout();
*/		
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


