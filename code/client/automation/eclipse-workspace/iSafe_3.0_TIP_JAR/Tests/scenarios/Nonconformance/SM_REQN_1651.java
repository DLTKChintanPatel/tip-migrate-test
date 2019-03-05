package scenarios.Nonconformance;
import org.openqa.selenium.By;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1651 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	
	private static final String quantity = "Quantity#xpath=//tr[contains(@class,'dx-data-row')]";
	public SM_REQN_1651(BaseClass obj) {
		super(obj);
		this.obj = obj;
       }
	
	public void sM_REQN_1651() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonConformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		
		
	//	String txt_Lot=retrieve("Lot ");
	//	String txt_LotValue=retrieve("Lot_Value");
		
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
		nonConformance.clickOnButton("Ok");

		//nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText("Lot", "1");
		//input[@id='ncDrawNum']
		nonConformance.enterText("Drawing Number", "10");

		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		waitTime(5);	
		typeIn(quantity, "1");
       // nonConformance.enterDatainTextField("lineQty", "1");
		nonConformance.selectDropdownValueinNonconformance("disposition","MRB - mrb");	
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(5);
        clickOnButton("Process");
        clickOnButton("Process");      
        nonConformance.enterDatainTextField("causeDescription", "Editable");
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.verifyUserCanEditinWPDStatus("Status","WCA");
		nonConformance.verifyEditfielddata("causeDescription", "Editable");	
		if ( accessControl.testFailure || nonConformance.testFailure) {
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


