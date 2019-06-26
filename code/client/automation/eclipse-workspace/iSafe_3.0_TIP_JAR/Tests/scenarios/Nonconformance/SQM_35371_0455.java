package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SQM_35371_0455  extends ApplicationKeywords{

	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	//Setup setup;
	Nonconformance nonConformance;
	
	 private static final String thrdots="threedots #xpath=(//i[@class='fa fa-ellipsis-v'])[1]";
	 	private static final String reassign="button #xpath=//div[@id='ncPageContainer']//button[text()='Reassign']";


	public SQM_35371_0455(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	
	public void sQM_35371_0455() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");

		//login("presup1","presup1");
		clickOnSideTab("Nonconformance");
clickOnAccessControlTab("Nonconformance ");
		
		String  NCtype = retrieve("NCtype");
		String  NCsummary = retrieve("NCsummary");
		String  Ponumber = retrieve("Ponumber");
		String  lotqty = retrieve("lotqty");
		String  DrawingNumber = retrieve("DrawingNumber");
		//String  PoLinenumber = retrieve("PoLinenumber");
		nonConformance. CreateNC_MandatoryFieldsInIdentificationTab1(NCtype, NCsummary, Ponumber, lotqty, DrawingNumber);
		String defectcode= retrieve("defectcode");
		String predispositioncode= retrieve("predispositioncode");
		String processcode= retrieve("processcode");
		String Cautioncode= retrieve("Cautioncode");
		
		String quantity= retrieve("quantity");
		String NonconfDescription= retrieve("NonconfDescription");
        
		
		nonConformance.selectDropdownValueinNonconformance("defectCode",defectcode.trim());
		nonConformance.selectDropdownValueinNonconformance("disposition",predispositioncode.trim());
		nonConformance.selectDropdownValueinNonconformance("processCode",processcode.trim());
		nonConformance.selectDropdownValueinNonconformance("causeCode",Cautioncode.trim());
		
		nonConformance.Enterquantity(quantity.trim());
		 nonConformance.enterDatainTextFields("ncDesc",NonconfDescription.trim());
		nonConformance.SaveIcon();
		
		
		nonConformance.ChangeStatus();
		nonConformance.disableCheckbox("detailTaskPlanReq");
		nonConformance.ChangeStatus();
		nonConformance.ChangeStatus();
		nonConformance.ChangeStatus();
		
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.disableCheckbox("detailTaskPlanReq");
		nonConformance.SaveIcon();
		nonConformance.ChangeStatus();
		nonConformance.addprocessQueryDetails();
		clickOn(reassign);
		clickOn(thrdots);
			String val=nonConformance.AddQueryUser();	
		nonConformance.verifyUserCanEditinWPDStatus("Status","WA");
      	nonConformance.verifyUserCanEditinWPDStatus("AssignedTo",val);
		//nonConformance.verifyUserWA(val);
		//logout();
		
		
		if (accessControl.testFailure /*|| login_logout.testFailure*/|| nonConformance.testFailure ) {
			this.testFailure = true;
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
