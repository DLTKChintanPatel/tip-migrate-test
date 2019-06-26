package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_919_TC_1  extends ApplicationKeywords{

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	public SM_REQ_919_TC_1(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQ_919_TC_1() {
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
		//login("ex12","ex12");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		String nctype = retrieve("nctype");
		String expectednctype = retrieve("expectednctype");
		nonconformance.CreateNewNC(nctype,expectednctype);
		nonconformance.Verify_NC_Created_Date();
		String lotqty= retrieve("lotqty");
		nonconformance.enterLOT_QTY(lotqty);
		String DrawingNumber= retrieve("DrawingNumber");
		nonconformance.enterDrawingNumber(DrawingNumber);
		nonconformance.SaveandCheckTracebility();
		String NcNum_title= retrieve("NcNum_title");
		String NCnumTitle=nonconformance.GetStatus(NcNum_title);
		System.out.println(NCnumTitle);
		nonconformance.NcType_NCStatus_AssignedTo_Validation("VR0",NCnumTitle);
		
		String NcStatus_title= retrieve("Status_title");
		String NCStatus=nonconformance.GetStatus(NcStatus_title);
		nonconformance.NcType_NCStatus_AssignedTo_Validation(NCStatus,"NEW");
		
		String Assigned_To_title= retrieve("Assigned_To_title");
		String AssignedTo =nonconformance.GetStatus(Assigned_To_title);
		
		nonconformance.NcType_NCStatus_AssignedTo_Validation(AssignedTo,"presup1");
		
		
		
		
		nonconformance.LetterGroupVerificationIn_DiscrepancyBeforePlus();
		nonconformance.LetterGroupVerificationIn_DiscrepancyAfterPlus();
		logout();
		// *********************************** Test 2***********************************
		
		login("presup1","presup1");
		//login("ex12","ex12");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
        
	//	String nctype = retrieve("nctype");
	//	String expectednctype = retrieve("expectednctype");
		nonconformance.CreateNewNC(nctype,expectednctype);
		nonconformance.Verify_NC_Created_Date();
	//	String lotqty= retrieve("lotqty");
		nonconformance.enterLOT_QTY(lotqty);
	//	String DrawingNumber= retrieve("DrawingNumber");
		nonconformance.enterDrawingNumber(DrawingNumber);
		nonconformance.SaveandCheckTracebility();
	//	String NcNum_title= retrieve("NcNum_title");
	//	String NCnumTitle=nonconformance.GetStatus(NcNum_title);
		System.out.println(NCnumTitle);
		nonconformance.NcType_NCStatus_AssignedTo_Validation("VR0",NCnumTitle);
		
	//	String NcStatus_title= retrieve("Status_title");
	//	String NCStatus=nonconformance.GetStatus(NcStatus_title);
		nonconformance.NcType_NCStatus_AssignedTo_Validation(NCStatus,"NEW");
		
	//	String Assigned_To_title= retrieve("Assigned_To_title");
	//	String AssignedTo =nonconformance.GetStatus(Assigned_To_title);
		
		nonconformance.NcType_NCStatus_AssignedTo_Validation(AssignedTo,"presup1");
		
		
		
		
		nonconformance.LetterGroupVerificationIn_DiscrepancyBeforePlus();
		String defectcode= retrieve("defectcode");
		String Quantity= retrieve("Quantity");
		String predisposition= retrieve("predisposition");
		String processcode= retrieve("processcode");
		String referencedesignator= retrieve("referencedesignator");
		nonconformance.FillMandatoryFieldsInDiscrepancyTab( defectcode, Quantity, predisposition, processcode, referencedesignator);
		nonconformance.clickOnSaveIcon();
		nonconformance.LetterGroupVerificationIn_DiscrepancyAfterPlus();
		
		//String processcode= retrieve("processcode");
		
		nonconformance.FillMandatoryFieldsInDiscrepancyTab( defectcode, Quantity, predisposition, processcode, referencedesignator);
		nonconformance.clickOnSaveIcon();
		 
		nonconformance.clickonProcessbtn();
		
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

