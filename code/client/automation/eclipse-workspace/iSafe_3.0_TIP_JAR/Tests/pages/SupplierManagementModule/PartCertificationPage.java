package pages.SupplierManagementModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class PartCertificationPage extends ApplicationKeywords{
	
	
	public PartCertificationPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public void clickOnButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='partNumberFindForm']//button[normalize-space()='" + buttonName + "']";
//			clickOnSpecialElement(buttonXpath);
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
		}

	}
	
}
