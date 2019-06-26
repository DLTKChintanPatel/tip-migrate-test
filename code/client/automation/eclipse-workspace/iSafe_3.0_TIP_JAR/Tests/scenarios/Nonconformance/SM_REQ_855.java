
package scenarios.Nonconformance;



import baseClass.BaseClass;

import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQ_855 extends ApplicationKeywords {



	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	


	public SM_REQ_855(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_855() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		setup = new Setup(obj); 
		nonConformance =new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		String txt_Supplier=retrieve("Supplier");
		String txt_SuppValue=retrieve("Supplier_Value");
		
		String txt_Lot=retrieve("Lot ");
		String txt_LotValue=retrieve("Lot_Value");
		
		String txt_Nonconform=retrieve("Nonconforming");
		String txt_NonconformValue=retrieve("Nonconform_value");
		
		//String txt_Quantity=retrieve("Quantity");
		//String txt_QuantityValue=retrieve("Quantity_value");
		
		String expectedResult=retrieve("expectedResult");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance ");
		clickOnConfigurationButton("New", "ncPageContainer");
		//nonConformance.addButton();
		
		accessControl.clickOnExistingGridColumn("NC Type", "RI","ncTypeListGridContainer");
		//clickOnButton("Ok");
		nonConformance.clickOnButton("Ok");
		//nonConformance.enterText(txt_Supplier, txt_SuppValue);
		nonConformance.enterText(txt_Lot, txt_LotValue);
		nonConformance.enterText(txt_Nonconform, txt_NonconformValue);

		
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		waitTime(5);
		nonConformance.clickOnDropDown("DEFECT - Demonstration Defect");
		//nonConformance.enterText(txt_Quantity, txt_QuantityValue);
		clickOnConfigurationButton("Save","ncPageContainer");
		clickOnTab("List");
		nonConformance.verifyDataAddedInNCGrid("NC Number","ncListGridContainer");

		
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