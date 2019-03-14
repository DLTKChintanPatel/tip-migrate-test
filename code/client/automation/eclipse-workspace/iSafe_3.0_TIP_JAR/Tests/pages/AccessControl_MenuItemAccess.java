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
		
		
	
	
	
	
	
	
	
	

}
