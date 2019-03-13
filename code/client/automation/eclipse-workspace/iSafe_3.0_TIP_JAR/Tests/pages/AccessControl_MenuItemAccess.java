package pages;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl_MenuItemAccess extends ApplicationKeywords {

	public AccessControl_MenuItemAccess(BaseClass obj) {
		super(obj);

	}

	public void verifyCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
	try {
		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("true")) {
			testStepPassed(checkboxValue+" checkbox is defaulty to true");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not defaulty to true");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
	}
	
	public void verifyCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
	try {
		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("false")) {
			testStepPassed(checkboxValue+" checkbox is defaulty to false");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not defaulty to false");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
	}
	
	public void verifyMenuItemAccessTabPopupGroupName(String popupMessages) {
		try {
			String popupMessage = "Popup Message#xpath=//legend[text()='" + popupMessages + "']";
			WebElement MenuItemAccesspopup = findWebElement(popupMessage);
			String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
			if (popupMessages.equals(popupMessageMenuItemAccess)) {

				testStepPassed(popupMessages + " is Displayed");
			} else {
				testStepFailed(popupMessages + " is not Displayed");
			}

		}
		catch (Exception e) {
			testStepFailed(e.getMessage());
			}
		}
		
}
