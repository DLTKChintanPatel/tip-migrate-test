package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl_MenuItemAccess extends ApplicationKeywords {
	public AccessControl_MenuItemAccess(BaseClass obj) {

		super(obj);

	}
	public void verifySNCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h5[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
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
	
	
	
	
		public void verifySNCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h5[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
		try {
		String check = findWebElement(checkbox).getAttribute("aria-checked");
		if(check.equalsIgnoreCase("false")) {
			moveToElement(checkbox);			
		testStepPassed(checkboxValue+" checkbox is defaulty to false");
		}
		else {
			moveToElement(checkbox);			
		testStepFailed(checkboxValue+" checkbox is not defaulty to false");
		}
		}
		catch (Exception e) {
		testStepFailed(e.getMessage());
		}
		}
	
	
		public void moduleSNOksaving(String popUpHeaderName, String checkboxValue,String title) {
			try {

		   String checkbox = "Checkbox#xpath=//h5[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";			
		   String check = findWebElement(checkbox).getAttribute("aria-checked");
		       if(check.equalsIgnoreCase("true")) {
			clickOn(checkbox);
			String Button = "Ok Button#xpath=//div[@id='snPwadminModule']//button[text()='" + title + "']";
			moveToElement(Button);			
			clickOnSpecialElement(Button);	
			testStepPassed(" Check box is "+ title+" Selected ");
			}
			else  {
				testStepFailed(" Ok button "+ title+" is Unselected ");
				
			       }
			  } 
			catch (Exception e) {
			e.printStackTrace();
			}
			}
	
	
	
		public void moduleSNreset(String popUpHeaderName, String checkboxValue,String title) {
			try {

		   String checkbox = "Checkbox#xpath=//h5[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";			
		   String check = findWebElement(checkbox).getAttribute("aria-checked");
		       if(check.equalsIgnoreCase("false")) {
			clickOn(checkbox);
			String Button = "Ok Button#xpath=//div[@id='snPwadminModule']//button[text()='" + title + "']";
			clickOnSpecialElement(Button);	
			testStepPassed(" Check box is "+ title+" selected ");
			}
			else  {
				testStepFailed(" Cancel button  is "+ title+" Unselected ");
				
			       }
			  } 
			catch (Exception e) {
			e.printStackTrace();
			}
			}
	
		
		
		public void movetoOK(String title) {
			try {
       //div[@id='snPwadminModule']//button[@id='okButton']
		    String Button = "Ok Button#xpath=//div[@id='snPwadminModule']//button[text()='" + title + "']";
            moveToElement(Button);				
	        testStepPassed("moved to ok button ");
	        waitTime(3);
			}
			
			catch (Exception e) {
				testStepFailed("Not moved to ok ");
			e.printStackTrace();
			}
			}
public void moduleSetUpSingleCheckBox(String values) {
		try {
			
			String checkbox ="Checking the checkbox #xpath=(//label[normalize-space()='"+values+"'])[7]//span[@class='dx-checkbox-icon']";
			testStepInfo(checkbox);
			
			if (isCheckBoxSelected(checkbox)) {
				testStepInfo("Checkbox is already selected");
			

			} else {

				
				clickOn(checkbox);
			}
			
			

			
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void clickOnButton(String buttonName, String id) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='"+id+"']//button[text()='"+buttonName+"']";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
		}

	}

	
	public void verifySPC_Page(String text) {
		try {
			String xpath = "Page Title#xpath=//div[@class='modal-header']//h5//b[contains(text(),'"+text+"')]";
			if (isElementPresent(xpath)) {
				testStepPassed("Statistical Process Control Setup is successfully launched");
				
			} else {
				testStepFailed("Statistical Process Control Setup is not launched");

			}
			
		} catch (Exception e) {
			testStepFailed("Statistical Process Control Setup is not found");
			
		}

	}
	
	public void verifySFE_Page(String text) {
		try {
			String xpath = "Page Title#xpath=//div[@class='modal-header']//h5[contains(text(),'"+text+"')]";
			if (isElementPresent(xpath)) {
				testStepPassed("Shop Floor Execution Setup is successfully launched");
				
			} else {
				testStepFailed("Shop Floor Execution Setup is not launched");

			}
			
		} catch (Exception e) {
			testStepFailed("Shop Floor Execution Setup is not found");
			
		}

	}
	
	public void verifySFE_SubPage(String text) {
		try {
			String xpath = "Page Title#xpath=//b[normalize-space()='"+text+"']";
			if (isElementPresent(xpath)) {
				testStepPassed("Shop Floor Execution Setup is successfully launched");
				
			} else {
				testStepFailed("Shop Floor Execution Setup is not launched");

			}
			
		} catch (Exception e) {
			testStepFailed("Shop Floor Execution Setup is not found");
			
		}

	}
	
	public void verifyCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h5/child::b[normalize-space()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div";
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
	
	public void verifyCheckboxDefaultValueisTrue_SFE(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h5[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div";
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
		String checkbox = "Checkbox#xpath=//h5/child::b[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div";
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
	
	public void verifyCheckboxDefaultValueisFalse_SFE(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h5[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div";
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
	public void clickOnCheckBox(String checkboxText) {
		try {
				String btn_tabName = "Tab name#xpath=//h5/child::b[text()=' Statistical Process Control ']/../parent::div/..//label[normalize-space()='"+checkboxText+"']/div";
				 {
					
				clickOn(btn_tabName);
				testStepInfo("Checkbox is clicked");
				
				}
			
		
	}catch(Exception e) {
		e.getMessage();
		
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