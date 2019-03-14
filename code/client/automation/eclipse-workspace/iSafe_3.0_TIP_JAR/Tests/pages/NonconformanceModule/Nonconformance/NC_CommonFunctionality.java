package pages.NonconformanceModule.Nonconformance;

import org.openqa.selenium.By;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class NC_CommonFunctionality extends ApplicationKeywords {
	
	public NC_CommonFunctionality(BaseClass obj) {
		super(obj);
	}
	
	public void enterNC_Type(String fieldName, String value) {
		try {
			String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='"+fieldName+"']/../following-sibling::div//input[@id='ncTypeFld']";
			
			
			
			clickOn(textEnter);
			typeIn(textEnter, value);
			String txt_value = driver.findElement(By.xpath("//label[text()='" + fieldName + "']/../following-sibling::div//input[@id='ncTypeFld']"))
					.getAttribute("value");
			if (txt_value.equalsIgnoreCase(value)) {
				testStepPassed("Successfully text entered in '" + fieldName + "' ");

			} else {
				testStepFailed("Not entered data in '" + fieldName + "' field");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	
	
	
	public void clickOnStatusCheckBox(String checkboxText) {
		try {
				String btn_tabName = "Tab name#xpath=//div[@class='col-md-5']//label[text()='"+checkboxText+"']//..//input";
				if(!isCheckBoxSelected(btn_tabName)) {
					
				clickOn(btn_tabName);
				testStepInfo("checkbox is clicked");
				}else {
					
					testStepInfo("Checkbox is already selected");
				}
		
	}catch(Exception e) {
		e.getMessage();
		
	}
		
		
	}


}
