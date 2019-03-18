package pages;          

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AccessControl_MenuItemAccess extends ApplicationKeywords{

	
	public AccessControl_MenuItemAccess(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	private static final String ModuleSetup_btn="Module setup button#xpath=//div[@class='col-md-2']//button[text()='Module Setup']";
	private static final String AuditmangementsetupForm_Headertxt="Audit mangement setup Form Headertxt#xpath=//div[@class='modal-header']//h3[text()='Audit Management Setup']";
	//private static final String tooltype_txt="tool type Field in gage and tool#xpath=//div//fieldset[@class='scheduler-border']/legend[text()='GT Specific Info']/../div/following::div[@class='col-sm-3 col-md-3 text-right']/label[@title='Stock Room']/../following-sibling::div[@class='col-sm-2 col-md-2']/input[@type='text' and @disabled='disabled']";
	
	//div//fieldset[@class='scheduler-border']/legend[text()='GT Specific Info']/../div/following::div[@class='col-sm-3 col-md-3 text-right']/label[@title='Gage and Tool']/../following-sibling::div[@class='col-sm-2 col-md-2']/input[@type='text' and @disabled='disabled']
	/*public void ClickOnModuleSetUp_btn(){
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
	}*/
	
	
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
	
	public void VerifyFieldDisabled(String value,String i) {
	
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
	}
	}
	public void VerifyFieldIsImmediateright(String value,String i) {
		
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
		}
	
	public void VerifyElementPresent(String arrow) {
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
			
		}
	}
	
	

	
	public void verifyCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
		String checkbox = "Checkbox#xpath=//h3[text()='"+popUpHeaderName+"']/parent::div/..//label[normalize-space()='"+checkboxValue+"']/div[@role='checkbox']";
		moveToElement(checkbox);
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
		}
		}
	
	public void clickforwback(String arrow) {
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
			
		}
	}
	
	
	
	
	
	
	
	
	
	
}
