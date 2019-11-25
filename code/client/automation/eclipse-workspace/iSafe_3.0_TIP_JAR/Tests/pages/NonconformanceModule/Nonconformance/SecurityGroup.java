package pages.NonconformanceModule.Nonconformance;


import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class SecurityGroup extends ApplicationKeywords{

	
	public SecurityGroup(BaseClass obj) {
		super(obj);

	}

private static final String Securitygroup_txt ="Security group textbox#xpath=//div[@class='equal-margin has-feedback']//label[@title='Security Group']//following-sibling::input[@type='text']";
private static final String ok_btn ="Ok button in security group#xpath=//button[text()='Ok']";
private static final String NCTypeRel_tab ="NC Type Relation tab in security group#xpath=//a[@title='NC Type Relation']";
private static final String NcTypeRelation_Checkbox ="check box in NC Type Relation tab in security group#xpath=//table//tbody[@role='presentation']//tr[@aria-rowindex='1']//td[@aria-colindex='3']/div";
private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
private static final String Dropdown_field_NCType ="Click on dropdown field in NCType in  security group#xpath=//table//tbody//tr//td[@class='dx-editor-cell dx-focused']/div/div/div/div/input[@class='dx-texteditor-input']";
private static final String Dropdown_Icon_NCType ="Click on dropdown in NCType in  security group#xpath=//input[@class='dx-texteditor-input']";


public void TypeInSecurityGroup(String Securitygroup) {
	typeIn(Securitygroup_txt,Securitygroup);
	clickOn(ok_btn);
}
public void verify_checkboxStatus() {
	 final String Checkbox ="AllowFindProcessFormChkBox in security page#xpath=//div[@id='itarAllowFindProcessFormChkBox']";
	try {
   String val=  getAttributeValue(Checkbox, "aria-checked");
		
		if(val.equalsIgnoreCase("mixed")) {
			clickOn(Checkbox);
			String val1=getAttributeValue(Checkbox, "aria-checked");
			testStepPassed("AllowFindProcessFormChkBox is selected and the status is"+val1);
		}
		else if(val.equalsIgnoreCase("false")){
	    clickOn(Checkbox);
	    waitTime(2);
	    clickOn(Checkbox);
	    String val1=getAttributeValue(Checkbox, "aria-checked");
		testStepPassed("AllowFindProcessFormChkBox is selected and the status is"+val1);
		}
		else {
			String val1=getAttributeValue(Checkbox, "aria-checked");
			testStepPassed("AllowFindProcessFormChkBox is selected by default and the status is"+val1);
		}
	}
	catch(Exception e) {
		e.printStackTrace();
		testStepFailed("Failed to select the checkbox");
	}
}
public void CreateNC_TypeRelation() {
	if(isElementPresent(NCTypeRel_tab)) {
	clickOn(NCTypeRel_tab);
	testStepPassed("Successfully clicked on NC Type relation tab");
	}
	else {
		testStepFailed("Failed to click on NC Type Relation tab");
	}
}

public void SelectFromDropDownNCType() {
	try {
		clickOn(Dropdown_field_NCType);
		//clickOn(Dropdown_Icon_NCType);
		waitForElement(Dropdown_Icon_NCType);
		selectFromDropdown(Dropdown_Icon_NCType, "VR");
	}
	catch(Exception e) {
		e.printStackTrace();
	}
}

public void CheckboxInNCTypeRelation(String id,String headerName, String expectedResult, String ncHeaderName) {
	String table = "table#xpath=//div[@id='"+id+"']";
	try {
 	int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
 	int rowindex = getTableRowIndexs(id, tableHeader, ncHeaderName, expectedResult);
	String NcTypeRelation_Checkbox= "check box in NC Type Relation tab in security group#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+columnIndex+"]/div";
    clickOn(NcTypeRelation_Checkbox);
	}
	catch(Exception e) {
	e.printStackTrace();
	}
}

public void moduleSetUpSingleCheckBox(String values) {
	try {
		
		String checkbox ="Checking the checkbox #xpath=//label[normalize-space()='"+values+"']//span[@class='dx-checkbox-icon']";
		testStepInfo(checkbox);
		
		if (isCheckBoxSelected(checkbox)) {
			testStepInfo("Checkbox is already selected");
		

		} else {

			
			clickOn(checkbox);
		}
		
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();

		
		
	} catch (Exception e) {
		e.printStackTrace();
	}
}



public void moduleSetUpSingleCheckBoxTasking(String values) {
	try {		
		testStepInfo("[Start]: "+getMethodName());
		WebElement checkbox =driver.findElement(By.xpath("//label[normalize-space()='"+values+"']/div"));
		if (checkbox.isEnabled()) {
			testStepInfo("Checkbox is already selected");
		} else {			
			checkbox.click();
		}		
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
		js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
		scrollBar.click();
	} catch (Exception e) {
		e.printStackTrace();
		testStepFailed("moduleSetUpSingleCheckBoxTasking method failed");
	}finally {
		testStepInfo("[End]: "+getMethodName());
	}
}

}
