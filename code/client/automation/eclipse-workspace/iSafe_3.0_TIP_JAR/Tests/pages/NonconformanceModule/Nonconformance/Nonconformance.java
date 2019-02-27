package pages.NonconformanceModule.Nonconformance;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Nonconformance extends ApplicationKeywords {
	
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	public static final String drp_nonConformanceCategory="NonConformance Category Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdown')]//select)[1]";
	private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
	private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
	public static final String drp_nonConformanceCategory_SearchOptions="NonConformance Category Search Options Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdownOper')]//select)[1]";
	public static final String nc_Popup_Ok_Button = "Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']/button[text()='Ok']";
	
	private static final String droplocation = "Drop location#xpath=//div[@class='tipitem ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty']";
	private static final String Processcode = "Process code#xpath=//div[@class='col-sm-12 has-feedback']/label[text()='Process Code']";
	private static final String Saveconfiguration_btn = "Saveconfiguration_btn#xpath=//button[text()='Save Configuration']";
	private static final String Save_btn = "Save button in pop up#xpath=//div[text()='Yes']//parent::button[@data-dismiss='modal']";
	private static final String location = "location#xpath=//div[@class='tipitem margin-betn-divs ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty'][1]";
	private static final String lockIcon = "lock icon#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//child::div[@class='ng-scope']//child::i[@title='Locked - Locked Parameter']";
	private static final String New_NC_btn = "New button in NonConfirmance#xpath=//i[@class='glyphicon glyphicon-plus noMargin']//parent::button[@class='btn ng-scope']";
	private static final String NC_tytpe = "NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='VR']";
	private static final String OK_btn = "OK button in NonConfirmance#xpath=//button[@ng-click='vm.ncTypeSelectCancelClick()']//following-sibling::button[text()='Ok']";
	private static final String Releasenumber_txt = "Release number field value in NonConfirmance#xpath=//input[@id='releaseNum']";
	private static final String POnumberField_DotsIcon = "PO number field dots icon in NonConfirmance#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
	private static final String Query_btn = "Query button  in NonConfirmance#xpath=//div[@id='poNumberQuery']//button[@title='Query']";
	private static final String Po_number = "PONumber in Find Po Numberpopup#xpath=//table//tbody//tr//td[text()='18551']";
	private static final String OK_btn_FindPO = "OK button  in  Find Po Numberpopup#xpath=//div[@id='poNumberQuery']//button[@title='Ok']";
	private static final String Save_NC_btn = "Save button in NonConfirmance#xpath=//i[@class='glyphicon glyphicon-ok noMargin']//parent::button[@class='btn ng-scope']";
	
	public Nonconformance(BaseClass obj) {

		super(obj);
	}
	
	
	public void verifyButtonisDisabled(String fieldLabel, String id) {
		WebElement button = driver.findElement(By.xpath("//div[@id='" + id + "']//button[normalize-space()='"+fieldLabel+"']"));
		if (!button.isEnabled()) {
			testStepPassed(fieldLabel + " button is disabled. Application shall allow a user to view only");
		} else {
			testStepFailed(fieldLabel + " button is not disabled. Application shall allow to edit");
		}
	}

	/*public static void scrollTo(WebElement ele) {	
		try {	
			WebElement element = ele;
				((JavascriptExecutor)driver).executeScript("arguments[0].scrollIntoView({behavior: \"instant\", block: \"start\", inline: \"start\"});"element);
				Thread.sleep(500);
			} 
	              catch (Exception e) {
				e.printStackTrace();		
	}	
	}
	*/
	public void clickOnNonconformanceExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='" + id + "']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
							+ rowindex + "]//td[" + coloumnheaderIndex + "]";
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]//td[" + coloumnheaderIndex + "]"))
							.getText();
					if (!actualResult.equals("")) {
						clickOn(ColumnField);
						clickOn(ColumnField);
						
						break;
					} else {
						JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver
								.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
										+ rowindex + "]//td[" + coloumnheaderIndex + "]"));
						js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					}
				}
			} else {
				testStepFailed("No row may be present in grid containing table");
			}
		}

		catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	
	public void SaveConfigurationButton() {
		try {
		
		
		if(isElementPresent(Saveconfiguration_btn)) {
			clickOnSpecialElement(Saveconfiguration_btn);
			//clickOn(Saveconfiguration_btn);
			testStepPassed("Button is present");
		}
			else {
				testStepFailed("Button is not present");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	
	}
	
	
	
	public void isButtonPresent(String btn) {
		
		try {
		
		
		if(isElementPresent(btn)) {
			testStepPassed("Button is present");
		}
			else {
				testStepFailed("Button is not present");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	
	}
	
	
	
	public void ScrollUp() {

		try {
	 WebElement element = driver.findElement(By.xpath("//i[@class='glyphicon glyphicon-plus noMargin']//parent::button[@class='btn ng-scope']"));
					((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
					Thread.sleep(500);			
	} catch (Exception e) 
	{				
	e.printStackTrace();			
	}		
	}
	
	public void NC_clickonTabs(String tab) {
		try {
		
			String tabname="Tab Text#xpath=//a[@title='"+tab+"']";
				if(isElementPresent(tabname)) {
			clickOnSpecialElement(tabname);
			testStepPassed(tabname+"tab is present");
		}
			else {
				testStepFailed(tabname+"tab is not present");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void LockIconstatus() {
	//	getAttributeValue(lockIcon,class);
		String LockIcon_status=getAttributeValue(lockIcon,"class");
		if(LockIcon_status.contains("inactive")) {
			testStepInfo("PO Number field Lock icon status is Inactive");
		}
		else {
			clickOn(lockIcon);
			SaveConfigurationButton();
		}
	}
	
	public void LockPoNumberField() {
		//	getAttributeValue(lockIcon,class);
			String LockIcon_status=getAttributeValue(lockIcon,"class");
			if(LockIcon_status.contains("inactive")) {
				clickOn(lockIcon);
				
				testStepInfo("PO Number field is locked");
			}
			else if(LockIcon_status.contains("active")) {
				
				
				testStepInfo("PO Number field is locked");
			}
			else {
				testStepFailed("Test Step Failed:: Po Number field is not there");
				
			}
		}
	
	public void DragandDrop() {
		try {
		
		
		if(isElementPresent(Processcode)) {
			dragAndDrop(Processcode, droplocation);
			testStepPassed("Drag and drop performed");
		}
			else {
				testStepFailed("Drag and drop not performed");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	public void CreateNewNC() {

		try {
			if(isElementPresent(New_NC_btn)){
				clickOn(New_NC_btn);
				testStepPassed("Click on New NC button is  performed");
				waitForElement(NC_tytpe);
				clickOn(NC_tytpe);
				clickOnSpecialElement(OK_btn);
			}
				else {
					testStepFailed("Click on New NC button is Failed");
				}
			}catch (Exception e) {
				e.printStackTrace();
			}
		
	}
	public void	CreateNewNC_VerifyNCType(String ExpectedNCType){
		try {
			
			if(isElementPresent(New_NC_btn)){
				clickOn(New_NC_btn);
				testStepPassed("Click on New NC button is  performed");
				waitForElement(NC_tytpe);
				clickOn(NC_tytpe);
				String NCType = getText(NC_tytpe);
				
				if(NCType.equals(ExpectedNCType)) {
					 testStepPassed("Sucessfully verified the NCType "+NCType);
				 }
				 else {
					 testStepFailed("Expected NCType is not displayed "+NCType);
				 }
				
				clickOnSpecialElement(OK_btn);
			}
			
				else {
					testStepFailed("Click on New NC button is Failed");
				}
			}catch (Exception e) {
				e.printStackTrace();
			}
	
	}
	public void Select_NC_Type(String nctypevalue ) {
		try {
		String NCtype=	"NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='"+nctypevalue+"']";
		if(isElementPresent(NCtype)) {
			clickOn(NCtype);
		   testStepPassed("Selected NCtype");
		}
		else {
			testStepFailed("Failed to select NCType");
		}
	}
		catch(Exception e) {
         e.printStackTrace();
}
	}
	
  /* public void ReleaseNumberFieldValidation() {
		try {
			

		String releasenumber =getAttributeValue(Releasenumber_txt, "value");
	     int Releasenum=Integer.parseInt(releasenumber);
		 if(Releasenum==0) {
		    testStepPassed("The Default value in release number field is "+Releasenum);
		 }
		 else {
			testStepFailed("The Default value in release number field is "+Releasenum);
		 }
	}
	  catch(Exception e) {
		  e.printStackTrace();
	  }
	  }
*/	
	public void ReleaseNumberValidation() {
		try {
			

		String releasenumber =getAttributeValue(Releasenumber_txt, "value");
		int Releasenum=Integer.parseInt(releasenumber);
		 if(Releasenum==0) {
		    testStepPassed("The Default value in release number field is "+Releasenum);
		 }
		 else {
			testStepFailed("The Default value in release number field is "+Releasenum);
		 }
	}
		catch(Exception e) {
         e.printStackTrace();
}
	}
	
	public void SelectPONumber() {
		clickOn(POnumberField_DotsIcon);
		clickOn(Query_btn);
		clickOn(Po_number);
		clickOn(OK_btn_FindPO);
	//	clickOn(Save_NC_btn);
		
		
	}
	public void DragandDropRevert() {
		try {
		
		
		if(isElementPresent(Processcode)) {
			dragAndDrop(Processcode, location);
			testStepPassed("Drag and drop performed");
		}
			else {
				testStepFailed("Drag and drop not performed");
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	
	public void GetText(String headerName, String id, String expectedResult) {
		boolean flag = false;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id,table, tableHeader, headerName);
			int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
			List < WebElement > tableRows = getTableRows(table, tableHeader);
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow: tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowIndex+"]//td[" + coloumnheaderIndex + "]")).getText();
					if (actualResult.equals(expectedResult)) {
						testStepPassed("" + actualResult + " is displayed");
						flag = true;
						break;
					}
				}
			} else {
				testStepFailed("No data present in the column");
			}
			if (!flag) {
				testStepFailed("" + expectedResult + "is not displayed in the list table, Instead we get [" + actualResult + "]");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
	public void promptCheck() {
		try {
			String popUpText = "Pop Up Text#xpath=//div[@id='infoMess']//div[@class='modal-body ng-binding']";
		
			if(isElementDisplayed(popUpText) && isElementDisplayed(yesButton) && isElementDisplayed(noButton)) {
				testStepPassed("Text and Buttons are present");
			}else {
				testStepFailed("Text and Buttons are not present");
			}
			
			
			
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void selectNonConformanceCategory(String nonConformanceCategory) 
	{
		try {
			selectFromDropdown(drp_nonConformanceCategory, nonConformanceCategory);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectNonConformanceCategorySearchOptions(String nonConformanceCategorySearchOptions) 
	{
		try {
			selectFromDropdown(drp_nonConformanceCategory_SearchOptions, nonConformanceCategorySearchOptions);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}
	
	 

	public void insertOrDeleteButton(String action) {
		try {
			String btn_deleteYes = "Delete Yes#xpath=//span[text()='Yes']";
			String addDeleteButton = "Add Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
			clickOn(addDeleteButton);
			if(action.equalsIgnoreCase("minus")) {
				clickOn(btn_deleteYes);
			}else {
				writeToLogFile("INFO", "Inserted Row");
			}
		}
		catch (Exception e) {
			e.printStackTrace();
		}		
	}
	public void clickOnNcPopupOkButton(){
		
		try {
			clickOn(nc_Popup_Ok_Button);
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		
	}
public void clickOnNCPopupSaveBtn(){
		
		try {
			if(isElementPresent(Save_btn)) {
			clickOn(Save_btn);
			testStepPassed("Sucessfully clicked on save btn in pop up");
		}
			else {
				testStepFailed("Faile dto click on save button in pop up");
			}
		}
		
		catch(Exception e) {
			e.printStackTrace();
		}
		
	}
	
	public void VerifyElement() {
	 try {
		 if(isElementPresent(Processcode)) {
			 testStepFailed("Verification Sucessfull");
		 }
		 else {
			 testStepFailed("Verification Un-Sucessfull");
		 }
	 }
	 catch(Exception e) {
		e.printStackTrace();
	 }
		
	}
	

	public void typeInSummaryBox(String id, String fieldValue){
		String summaryBox = "Summary textBox#xpath=//textarea[@id='"+id+"']";
		try {
			typeIn(summaryBox, fieldValue);
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		
	}
}
