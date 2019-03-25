package DataCreation.pages;

import org.openqa.selenium.By;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class LoginID_Tabs extends ApplicationKeywords{

	public LoginID_Tabs(BaseClass obj) {
		super(obj);
	}

	public void loginTab_FieldEntry(String label,String labelValue) {
		//id = reporting
		try {
			String field = " "+label+ " #xpath=//div[@id='reporting']//label[text()='"+label+"']/../following-sibling::div[1]/input";
			//div[@id='reporting']//label[text()='Login ID']/../following-sibling::div[contains(@style,'padding-left: 0;')][2]
			//driver.findElement(By.xpath("//div[@id='reporting']//label[text()='"+label+"']/../following-sibling::div[1]")).isDisplayed();
			if(isElementDisplayed(field))
			{
				clickOn(field);
				typeIn(field,labelValue);
			}
			else
			{
				testStepFailed("Element not Found");

			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.getMessage();
		}
	}

	public void popupEntries(String FieldLabelName,String FieldValue) {
		try {
			String fields =""+FieldLabelName+ " #xpath=//label[text()='"+FieldLabelName+"']/../following-sibling::div[1]/input";
			typeIn(fields, FieldValue);
			testStepPassed("Successfully Entered the Value "+FieldValue+" in the "+FieldLabelName+" Field");
		}catch (Exception e) {
			testStepFailed("Failed to Enter the "+FieldLabelName+" Value");
		}
	}

	public void popupMessageVerification(String messageContent)
	{
		try {
			String msg = "Popup Message #xpath=//div[@id='pageContent']//div[@id='successUpdate']//div[normalize-space()='"+messageContent+"']";
			if(isElementDisplayed(msg))
			{
				testStepPassed("Popup Message is Verified as Excepted "+messageContent);
			}else
			{
				testStepFailed("Popup Message is Mismatched");
			}
		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Popup Message Failed");
		}
	}

}
