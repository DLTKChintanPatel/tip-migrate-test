package pages;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl_MenuItemAccess extends ApplicationKeywords {
	public AccessControl_MenuItemAccess(BaseClass obj) {

		super(obj);

	}
    private static final String ModuleSetup_btn="Module setup button#xpath=//div[@class='col-md-2']//button[text()='Module Setup']";
	private static final String AuditmangementsetupForm_Headertxt="Audit mangement setup Form Headertxt#xpath=//div[@class='modal-header']//h3[text()='Audit Management Setup']";
	private static final String tooltype_txt="tool type Field in gage and tool#xpath=//div//fieldset[@class='scheduler-border']/legend[text()='GT Specific Info']/../div/following::div[@class='col-sm-3 col-md-3 text-right']/label[@title='Stock Room']/../following-sibling::div[@class='col-sm-2 col-md-2']/input[@type='text' and @disabled='disabled']";
	
	public void verifySNCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
		testStepInfo("[Start]: "+getMethodName());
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
		testStepInfo("[End]: "+getMethodName());
		}
	
	
	
	
		public void verifySNCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
			testStepInfo("[Start]: "+getMethodName());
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
			testStepInfo("[Start]: "+getMethodName());
		}
	
	
		public void moduleSNOksaving(String popUpHeaderName, String checkboxValue,String title) {
			testStepInfo("[Start]: "+getMethodName());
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
			testStepInfo("[End]: "+getMethodName());
			}
	
	
	
		public void moduleSNreset(String popUpHeaderName, String checkboxValue,String title) {
			testStepInfo("[Start]: "+getMethodName());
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
			testStepInfo("[Start]: "+getMethodName());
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
		testStepInfo("[Start]: "+getMethodName());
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
		testStepInfo("[End]: "+getMethodName());
	}

	
	public void verifySPC_Page(String text) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String xpath = "Page Title#xpath=//b[contains(text(),'"+text+"')]";
			if (isElementPresent(xpath)) {
				testStepPassed("Statistical Process Control Setup is successfully launched");
				
			} else {
				testStepFailed("Statistical Process Control Setup is not launched");

			}
			
		} catch (Exception e) {
			testStepFailed("Statistical Process Control Setup is not found");
			
		}
		testStepInfo("[End]: "+getMethodName());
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
		testStepInfo("[Start]: "+getMethodName());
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
		testStepInfo("[End]: "+getMethodName());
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

	public void verifyCheckboxDefaultValueisFalse_SFE(String popUpHeaderName, String checkboxValue) {
		testStepInfo("[Start]: "+getMethodName());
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
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_tabName = "Tab name#xpath=//h5/child::b[text()=' Statistical Process Control ']/../parent::div/..//label[normalize-space()='"+checkboxText+"']/div | //b[normalize-space()='General SFE Setup']/../..//label[normalize-space()='"+checkboxText+"']/div | //b[normalize-space()='Supplier Rating Setup']/../..//label[normalize-space()='"+checkboxText+"']/div";
				 {

				clickOn(btn_tabName);
				testStepInfo("Checkbox is clicked");

				}


	}catch(Exception e) {
		e.getMessage();
		testStepFailed(e.getMessage());
	}
		testStepInfo("[End]: "+getMethodName());
}
	
	public void verifyMenuItemAccessTabPopupGroupName(String popupMessages) {
		try {
			String popupMessage = "Popup Message#xpath=//legend[text()='" + popupMessages + "'] | //h5[text()='"+popupMessages+"']";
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

	public void ClickOnModuleSetUp_btn(){
		try {
			if(isElementPresent(ModuleSetup_btn)) {
				clickOn(ModuleSetup_btn);
				testStepPassed("Succesfully got clicked on Module set up button");
			}
			else {
				testStepFailed("Failed to click on module set up button");
			}
		}
		catch(Exception e){
			e.printStackTrace();
			testStepFailed("Exception occured while clicking on module set up button");
		}
	}
	
	
	public void verifyCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
		testStepInfo("[Start]: "+getMethodName());
		String checkbox = "Checkbox#xpath=//*[normalize-space()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox'] | //*[normalize-space()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
	try {

		String check = waitAndGetElementByPresence(checkbox, 0).getAttribute("aria-checked");
		moveToElement(checkbox);
		if(check.equalsIgnoreCase("true")) {
			testStepPassed(checkboxValue+" checkbox is default to true");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not default to true");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
		testStepInfo("[End]: "+getMethodName());
	}
	
	public void VerifyFieldDisabled(String value,String i) {
		testStepInfo("[Start]: "+getMethodName());
	try{
		String loc ="field in GT specific info#xpath=(//fieldset[@class='scheduler-border']//label[normalize-space()='"+value+"']/../following-sibling::div/input[@disabled='disabled' and @type='text'])['"+i+"']";
		String val= findWebElement(loc).getAttribute("disabled");
		//String val=getAttributeValue(loc, "disabled");
	if(val.equalsIgnoreCase("true")) {
		testStepPassed("The field is disabled");
	}
	else {
		testStepFailed("Field is enabled");
	}
	}
	catch(Exception e) {
		e.printStackTrace();
		testStepFailed(e.getMessage());
	}
		testStepInfo("[End]: "+getMethodName());
	}
	public void VerifyFieldIsImmediateright(String value,String i) {
		testStepInfo("[Start]: "+getMethodName());
		try{
			String loc ="field in GT specific info#xpath=(//fieldset[@class='scheduler-border']//label[normalize-space()='"+value+"']/../following-sibling::div/input[@disabled='disabled' and @type='text'])['"+i+"']";
			//String val= findWebElement(loc).getAttribute("disabled");
			//String val=getAttributeValue(loc, "disabled");
		if(isElementPresent(loc)) {
			testStepPassed("The field is next to the "+value+"");
		}
		else {
			testStepFailed("Field is is not next to "+value+"");
		}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		testStepInfo("[End]: "+getMethodName());
		}
	
	public void VerifyElementPresent(String arrow) {
		testStepInfo("[Start]: "+getMethodName());
		try {
		String ele ="field in GT specific info#xpath=//fieldset[@class='scheduler-border']//legend[normalize-space()='GT Specific Info']/..//i[@class='glyphicon glyphicon-"+ arrow +"']";
		if(isElementPresent(ele)) {
			testStepPassed("The field is next to the "+arrow+"");
		}
		else {
			testStepFailed("Field is is not next to "+arrow+"");
		}
		
		}
		catch (Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}
	
	

	
	public void verifyCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
		testStepInfo("[Start]: "+getMethodName());
		String checkbox = "Checkbox#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox'] | //*[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";

		try {
		String check = waitAndGetElementByPresence(checkbox, 0).getAttribute("aria-checked");
			moveToElement(checkbox);
		if(check.equalsIgnoreCase("false")) {
			testStepPassed(checkboxValue+" checkbox is default to false");
		}
		else {
			testStepFailed(checkboxValue+" checkbox is not default to false");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
		testStepInfo("[End]: "+getMethodName());
	}
	public void Validatetext() {
		try {
			waitTime(2);
			String text=getText(AuditmangementsetupForm_Headertxt);
			if(text.equalsIgnoreCase("Audit Management Setup")) {
				testStepPassed("Audit management set up form launched succesfully");
			}
			else {
				testStepFailed("Failed to launch Audit management set up form");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Exception occured while launching Audit management set up form");
		}
	}
	
	
	
	
	public void Verifyalldata(String value,String expectedval) {
		testStepInfo("[Start]: "+getMethodName());
		boolean flag = false;
		try{
		
			String [] expectedValues = expectedval.split(",");
			for(String data : expectedValues) {
				List<WebElement> elements =driver.findElements(By.xpath("//fieldset[@class='scheduler-border']//label[normalize-space()='"+value+"']/../following-sibling::div/input[@disabled='disabled' and @type='text']"));
				 for (WebElement element : elements) {
					 String val=element.getAttribute("value");
					 if(val.equalsIgnoreCase(data)) {
						 
						 testStepPassed(" The "+val+" is correctly presented  ");
						 flag = true;
						 break;
		                
			            }
					 else {
						 flag = false;
						 
					 }
				
				}
			}
			if(flag = false) {
				testStepFailed("The "+expectedValues+"  are not there ");
			}
	
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
		}
	
	public void clickforwback(String arrow) {
		testStepInfo("[Start]: "+getMethodName());
		try {
		WebElement  ele =driver.findElement(By.xpath("//fieldset[@class='scheduler-border']//legend[normalize-space()='GT Specific Info']/..//i[@class='glyphicon glyphicon-"+ arrow +"']"));
		if(ele.isDisplayed()) {
			ele.click();
			testStepPassed("The field is next to the "+arrow+"");
		}
		else {
			testStepFailed("Field is is not next to "+arrow+"");
		}
		
		}
		catch (Exception e) {
			e.printStackTrace();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}
	
	public void verifyCheckboxvalueAutomaticallyChanged(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox'] | //*[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox'] ";
		moveToElement(checkbox);
		try {
		String check = findWebElement(checkbox).getAttribute("aria-checked");
		
		if(check.equalsIgnoreCase("false")) {
			testStepPassed(checkboxValue+" checkbox will automatically unchecked");
		}
		else {
			testStepFailed(checkboxValue+" checkbox will not be automatically unchecked");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
	}
	
	public void verifyCheckboxisDisabled(String popUpHeaderName, String checkboxValue) {
		testStepInfo("[Start]: "+getMethodName());
		String checkbox = "Checkbox#xpath=//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox' and @aria-disabld='true'] | //*[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox' and @aria-disabled='true']";
		try {
			moveToElement(checkbox);
		//String check = findWebElement(checkbox).getAttribute("aria-checked");
		WebElement checkboxs = driver.findElement(By.xpath("//*[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox' and @aria-disabled='true'] | //*[text()='"+popUpHeaderName+"']/../parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox' and @aria-disabled='true']"));
		
		if(isElementPresent(checkbox)) {
			testStepPassed(checkboxValue+" checkbox will automatically disabled as Expected");
		}
		else {
			testStepFailed(checkboxValue+" checkbox will not be automatically disabled");
		}
	}
	catch (Exception e) {
		testStepFailed(e.getMessage());
	}
		testStepInfo("[End]: "+getMethodName());
}

	public void clickOnSRCheckBox(String legendName, String checkboxName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String btn_tabName = "Checkbox#xpath=//b[normalize-space()='"+legendName+"']/../..//label[normalize-space()='"+ checkboxName +"']//div[@class='dx-checkbox-container']";
			{

				clickOn(btn_tabName);
				testStepInfo("Checkbox is clicked");

			}


		}catch(Exception e) {
			e.getMessage();
			testStepFailed(e.getMessage());
		}
		testStepInfo("[End]: "+getMethodName());
	}
}