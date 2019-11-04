package pages.NonconformanceModule.Nonconformance;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class NC_CommonFunctionality extends ApplicationKeywords {
	
	private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String ncTypePlus_Button="Button Plus#xpath=//div[@id='pageContent']//button[@title='New']";
	private static final String NC_Type="Nc_type#xpath=//label[text()='NC Type']/../following-sibling::div//input[@id='ncTypeFld']";
	private static final String ncTypeSaveButton="Button save#xpath=//div[@id='pageContent']//button[@title='Save']";
	private static final String NC_Description="Description#xpath=//label[text()='Description']/../following-sibling::div//input";
	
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
				waitForLoadingSpinner(60);
				testStepInfo("checkbox is clicked");
				}else {
					
					testStepInfo("Checkbox is already selected");
				}
		
	}catch(Exception e) {
		e.getMessage();
		
	}
		
		
	}

	
	public void verifyDataAddedInGrid(String headerName, String expectedResult, String id) {
		String actualResult = null;
		int index = 1;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]")).getText();
					if(actualResult.equals("")) {
						JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]"));
						js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					}
					else if(actualResult.equals(expectedResult)){
						testStepPassed("Data added to the grid successfully");
						break;
					}
					else
					{
						index++;
					}
				}
			}
			else {
				testStepFailed("No row may be present in grid containing table");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void verifyDataNotInGrid(String headerName, String expectedResult, String id) {
		//String columnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					//columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(actualResult.equals("")) {

						testStepPassed("Canceled data not present in grid containing table successfully");
					}
					else {
						testStepFailed("Canceled data present in grid containing table");
					}

				}
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void nC_Type_Creation(String nC_value,String descrip ,String checkboxText) {
		clickOn(ncTypePlus_Button);
		typeIn(NC_Type,nC_value);
		typeIn(NC_Description, descrip);
		clickOnStatusCheckBox(checkboxText);
		clickOn(ncTypeSaveButton);
		clickOnTab("NC Type List");
		verifyDataAddedInGrid("NC Type",nC_value, "ncTypeListGridContainer");
		
	}
}
