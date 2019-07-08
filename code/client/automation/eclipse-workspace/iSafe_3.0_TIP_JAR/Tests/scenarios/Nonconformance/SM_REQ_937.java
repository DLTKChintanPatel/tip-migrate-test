package scenarios.Nonconformance;



import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQ_937 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup nc_Type_Setup;


	public SM_REQ_937(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_937() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		nc_Type_Setup =new NC_Type_Setup(obj);
		
		String txt_Lot=retrieve("Lot ");
		String txt_LotValue=retrieve("Lot_Value");
		
		String txt_Nonconform=retrieve("Nonconforming");
		String txt_NonconformValue=retrieve("Nonconform_value");
		
		String txt_Quantity=retrieve("Quantity");
		String txt_QuantityValue=retrieve("Quantity_value");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		clickOnConfigurationButton("New", "pageContent");
		nonConformance.clickOnExistingGridColumn("NC Type", "VR","ncTypeListGridContainer");
		nc_Type_Setup.clickOnNcTypeOkButton("Ok");
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		
		nonConformance.LetterGetText("ncLetter");
		//nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		nonConformance.clickOnDispositiomDrop("MRB - mrb");
		nonConformance.clickOnProcessCodeDrop("A - B");
	
		nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPlusInNc();
		nonConformance.LetterGetText("ncLetter");
		nonConformance.clickOnDispositiomDrop("MRB - mrb");
		nonConformance.clickOnProcessCodeDrop("A - B");
		nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPlusInNc();
		nonConformance.LetterGetText("ncLetter");
		nonConformance.clickOnDispositiomDrop("MRB - mrb");
		nonConformance.clickOnProcessCodeDrop("A - B");
		nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnButton("Process");
		clickOnButton("Process");
		clickOnButton("Process");
	    clickOnButton("Process");
	    nonConformance.clickOnPlusInNc();
	    nonConformance.letterDropdown("","A");
	    nonConformance.letterDropdown("","B");
	    nonConformance.letterDropdown("","C");
	   /* nonConformance.clickOnSelectLetterDropdown("A");
	    nonConformance.clickOnSelectLetterDropdown("B");
	    nonConformance.clickOnSelectLetterDropdown("C");
		*/
		
		
		
		
		if (accessControl.testFailure || setup.testFailure|| nonConformance.testFailure ) {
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
