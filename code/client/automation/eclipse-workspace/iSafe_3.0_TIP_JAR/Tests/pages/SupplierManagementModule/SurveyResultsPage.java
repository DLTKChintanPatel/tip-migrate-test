package pages.SupplierManagementModule;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class SurveyResultsPage extends ApplicationKeywords{
	
	private static final String field_Comment="\"Comments\" field #xpath=//label[text()='Comments']";
	private static final String btn_Attachment="Attachment button icon #xpath=//div[@class='col-sm-12']//button[@id='attachment-management']";
	private static final String btn_Save="Save button #xpath=//div[@class='fixed-footer-button']//button[text()='Save']";
	private static final String text_CommentField="Comment field #xpath=//label[text()='Comments']/../*[@id='comments']";
	
	public SurveyResultsPage(BaseClass obj) {
		// TODO Auto-generated constructor
		super(obj);
	}
	
	
	public void validateFieldLabelsName(String fieldLabelName) {
		try {
			String xpathFieldLabelName=fieldLabelName+" field #xpath=//input/preceding-sibling::label[text()='"+fieldLabelName+"']";
			if(isElementPresent(xpathFieldLabelName)) {
				testStepPassed("Verified \""+fieldLabelName+"\" field in Survey Result page");
			}
			else {
				testStepFailed("\""+fieldLabelName+"\" field is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void retrieveValueFieldLabelsName(String fieldLabelName) {
		try {
			String xpathFieldLabelName=fieldLabelName+" field #xpath=//label[text()='"+fieldLabelName+"']/following-sibling::input";
			if(isElementPresent(xpathFieldLabelName)) {
				testStepPassed("\""+fieldLabelName+"\" value :\""+getAttributeValue(xpathFieldLabelName, "innerHTML")+"\" in Survey Result page");
			}
			else {
				testStepFailed("\""+fieldLabelName+"\" field value is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void validateCommentFieldLabelName() {
		try {
			if(isElementPresent(field_Comment)) {
				testStepPassed("Verified \"Comments\" field is present in Survey Result page");
			}
			else {
				testStepFailed("\"Comments\" field fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void validateAttachmentButtonIcon() {
		try {
			if(isElementPresent(btn_Attachment)) {
				testStepPassed("Verified icon for attachment button is present in Survey Result Page");
			}
			else {
				testStepFailed("Icon for attachment button fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void enterValueFieldLabelsName(String fieldLabelName,String fieldValue) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String xpathFieldLabelName=fieldLabelName+" value #xpath=//label[text()='"+fieldLabelName+"']/following-sibling::input";
			if(isElementPresent(xpathFieldLabelName)) {
				typeIn(xpathFieldLabelName, fieldValue);
				testStepPassed("Enter \""+fieldValue+"\" in \""+fieldLabelName+"\" field in Survey Result page");
			}
			else {
				testStepFailed("\""+fieldLabelName+"\" field value is fail to display");
			}
		}	
		catch (Exception e) {
			testStepFailed("\""+fieldLabelName+"\" field value is fail to display");
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void checkCertifiedSupplyCheckbox()
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String xpathCheckBox="Certified Supplier #xpath=//label[text()='Certified Supplier']/following-sibling::input";
			if(isElementPresent(xpathCheckBox)) {
				clickOn(xpathCheckBox);
				testStepPassed("Click on \"Certified Supplier\" checkbox in Survey Result page");
			}
			else {
				testStepFailed("\"Certified Supplier\" field is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void clickSaveButton()
	{
		try {
			if(isElementPresent(btn_Save)) {
				clickOn(btn_Save);
			}
			else {
				testStepFailed("Save button is fail to display");
			}
			
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void enterCommentTextfield(String stringComment)
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			if(isElementPresent(text_CommentField)) {
				typeIn(text_CommentField, stringComment);
				testStepPassed("Enter \""+stringComment+"\" in \"Comments\" field in Survey Results page");
			}
			else {
				testStepFailed("\"Comment\" field is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void enterDateinInputBox(String fieldName, String inputValues) {
		try {
			String[] date = inputValues.split("/");
			testStepInfo("[Start]: "+getMethodName());
			for (int index = 0; index < date.length; index++) {
				//typeIn(fieldLabel, date[index]);
				WebElement dateField = driver.findElement(By.xpath("//label[text()='"+fieldName+"']/..//input"));
				dateField.sendKeys(date[index]);
				waitTime(1);
				dateField.sendKeys(Keys.ENTER);
			}
			testStepPassed("Enter \""+inputValues+"\" in \""+fieldName+"\" field in Survey Results page");
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
}
