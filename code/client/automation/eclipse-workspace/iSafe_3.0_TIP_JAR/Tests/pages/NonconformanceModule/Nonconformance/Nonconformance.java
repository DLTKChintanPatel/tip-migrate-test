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
	
	private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
	private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
	
	public Nonconformance(BaseClass obj) {

		super(obj);
	}
	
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
	

}
