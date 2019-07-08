package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1654 extends ApplicationKeywords {
	
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	public SM_REQN_1654(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQN_1654() {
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
		//String PoLinenumber = retrieve("PoLinenumber");
		
		String defectcode = retrieve("defectcode");
		String Quantity = retrieve("Quantity");
		String NonconfDescription=retrieve("NonconfDescription");
		String predisposition = retrieve("predisposition");
		String processcode = retrieve("processcode");
	//	String referencedesignator = retrieve("referencedesignator");
		String causecode = retrieve("causecode");
		
		
		String defectcode1 = retrieve("defectcode1");
		String Quantity1 = retrieve("Quantity1");
		String NonconfDescription1=retrieve("NonconfDescription1");
		String predisposition1 = retrieve("predisposition1");
		String processcode1 = retrieve("processcode1");
		//String referencedesignator1 = retrieve("referencedesignator1");
		String causecode1 = retrieve("causecode1");
		
		nonconformance.CreateNC_MandatoryFieldsInIdentificationTab1(NC_type, NCsummary, Ponumber, lotqty, DrawingNumber);
		nonconformance.selectDropdownValueinNonconformance("defectCode",defectcode.trim());
		nonconformance.selectDropdownValueinNonconformance("disposition",predisposition.trim());
		nonconformance.selectDropdownValueinNonconformance("processCode",processcode.trim());
		nonconformance.selectDropdownValueinNonconformance("causeCode",causecode.trim());
		
		nonconformance.enterDatainTextFields("lineQty",Quantity);
		nonconformance.enterDatainTextFields("ncDesc",NonconfDescription);
		
		
		
		//nonconformance.FillMandatoryFieldsInDiscrepancyTab1( defectcode, Quantity, predisposition, processcode, referencedesignator);
		nonconformance.clickonSaveIcon();
		String title1 = retrieve("title1");
		String title2 = retrieve("title2");
		//String title3 = retrieve("title3");
		//String title4 = retrieve("title4");
		nonconformance.validate_Status( title1);
		nonconformance.ChangeStatus();
		nonconformance.validate_Status( title2);
		nonconformance.LetterGroupVerificationIn_DiscrepancyAfterPlus1();
		//nonconformance.FillMandatoryFieldsInDiscrepancyTab1( defectcode, Quantity, predisposition, processcode, referencedesignator);
		
		nonconformance.selectDropdownValueinNonconformance("defectCode",defectcode1.trim());
		nonconformance.selectDropdownValueinNonconformance("disposition",predisposition1.trim());
		nonconformance.selectDropdownValueinNonconformance("processCode",processcode1.trim());
		nonconformance.selectDropdownValueinNonconformance("causeCode",causecode1.trim());
		
		nonconformance.enterDatainTextFields("lineQty",Quantity1);
		nonconformance.enterDatainTextFields("ncDesc",NonconfDescription1);
		String Forwardbtnclass = retrieve("Forwardbtnclass");
		String Backwardbtnclass = retrieve("Backwardbtnclass");
		nonconformance.clickonForward_backwardbutton1(Backwardbtnclass);
		nonconformance.clickonForward_backwardbutton1(Forwardbtnclass);
		String RevisedByField_id = retrieve("RevisedByField_id");
		String Revisedbyexpected = retrieve("Revisedbyexpected");
		nonconformance.RevisedBy_Daterevised_Validation(RevisedByField_id,Revisedbyexpected);
	    String DaterevisedField_id= retrieve("DaterevisedField_id");
		String DateRevisedexpected = retrieve("DateRevisedexpected");
	    nonconformance.RevisedBy_Daterevised_Validation(DaterevisedField_id,DateRevisedexpected);
	    
	    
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