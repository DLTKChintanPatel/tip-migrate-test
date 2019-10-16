/***
 * [TQ-142][SM_REQ_936] The Application shall allow the portal user to remove the highest letter from NC if no additional data exist such as Disposition and Closure records at a NC status = NEW only
 */
package scenarios.Nonconformance;

import org.testng.Assert;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQ_936 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_936(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	/***
	 * Verify that the System displays a warning that the Portal user would not be able to delete the NC Letter: A, as it is not the highest Letter on the NC.
	 * Verify that the Portal user would be able to delete the highest letter from the NC.
	 */
	public void sM_REQ_936() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String expectedHighestLetter = "";
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		waitLoadingSpinExist();
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		waitLoadingSpinExist();
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		clickOnConfigurationButton("Save","ncPageContainer");
		waitLoadingSpinExist();
		nonConformance.clickOnPopupSave();
		waitLoadingSpinExist();
		nonConformance.clickOnAddLetterButton();
		waitLoadingSpinExist();
		nonConformance.clickOnAddLetterButton();
		waitLoadingSpinExist();
		expectedHighestLetter = nonConformance.getTextFromInputField("Highest Letter");
		Assert.assertEquals(expectedHighestLetter,"C", "Highest Letter value should be C");
		nonConformance.clickOnDeleteLetterButton();
		waitLoadingSpinExist();
		nonConformance.clickOnFirstLetterButton();
		waitLoadingSpinExist();
		nonConformance.clickOnDeleteLetterButton();
		waitLoadingSpinExist();
		nonConformance.iSSpecificPopUpMessageVisible("Cannot delete this line item as there are other line items with higher letter. You must first delete all line items with a higher letter before you can delete this one.");
		nonConformance.clickInWarningMessageButton("Ok", "");

		if (nonConformance.testFailure) {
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
