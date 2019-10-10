package pages.SupplierManagementModule;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import net.sourceforge.htmlunit.corejs.javascript.ast.CatchClause;

public class SuppilerManagement extends ApplicationKeywords {

	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	public static final String  Addbutton="Add button in commodity status#xpath=//div[contains(@id,'ParentId')]//span[@class='glyphicon glyphicon-plus']";
	public static final String commoditytable="Id of the commodity table #xpath=//div[@id='SMListParentId']";
	public static final String countrows="Getting the count of rows #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]";
	public static final String savebutton="Saving the added commodity #xpath=//*[@name='button' and text()='Save']";


	public SuppilerManagement(BaseClass obj) {
		super(obj);

	}


	public void clickOnField(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
		clickOn(btn_tabName);
	}	


	public void clickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) {
						clickOn(ColumnField);
						clickOn(ColumnField);
						Actions action = new Actions(driver);
						WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
						action.doubleClick(ele).build().perform();
						break;
					}
					else
					{
						JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
						js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					}
				}
			}
			else {
				testStepFailed("No row may be present in grid containing table");
			}
		}

		catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void navigatedTabCheck(String tabName)
	{
		String tab = ""+tabName+"#xpath=//li[@class='ng-scope active']/a[normalize-space()='"+tabName+"']";
		try
		{
			if(isElementDisplayed(tab))
			{
				testStepPassed("Navigated to " + tabName +" tab successfully");
			}
			else
			{
				testStepFailed("Not Navigated to " + tabName +" tab");
			}
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed(tabName +" tab is Missing");
		}
	}


	public void verifyFieldisDisabled(String fieldLabel) {

		try {
			String[] fieldValues = fieldLabel.split(",");
			for (String fieldValue: fieldValues) {
				String attributeValue = findWebElement("//label[text()='"+fieldValue+"']/parent::div/input[@type='text']").getAttribute("readonly");
				if(attributeValue.equals("readonly")) {
					testStepPassed("The field is disabled as we expected");

				}
				else {
					testStepFailed("Description for SR Category fail to display");

				}
			}
		}
		catch (Exception e) {
		}
	}



	public void manipulation() {
		try {
			clickOn(Addbutton);
		}
		catch(Exception e)
		{
			testStepFailed("Add Button Failed");
			System.out.println(e);
		}


	}

	public void clickOnDropdownBox(String id) {
		try {
			String dropdownXpath = "Dropdown Box#xpath=//select[@id='"+id+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectDropdownValueinSuppilerManagement(String id, String fieldName) {

		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}


	public void addDropdownandsupplierstatus(String dropdown,String headerName,String partNumberHeaderName, String id, String expectedResult) {
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int columncount = getTableColumnIndex(table,tableHeader,headerName);		
			int rowindex = getTableRowIndexs(id, tableHeader, partNumberHeaderName,expectedResult);
			String rowheader="Selecting header #xpath=	//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]/td["+columncount+"]";
			String commodropdown="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+dropdown+"']";
			clickOn(rowheader);
			clickOn(rowheader);
			clickOn(commodropdown);
		}
		catch(Exception e) {
			testStepFailed("addDropdownandsupplierstatus");
			e.printStackTrace();
		}	
	}

	public void saveButton()
	{
		try {
			clickOn(savebutton);
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Fail in click save Button");

		}
	}


	public void deleteYesNo(String value)
	{
		try {
			List<WebElement> popUpInstance= driver.findElements(By.xpath("//*[@class='dx-item dx-toolbar-item dx-toolbar-button']//span[text()='Yes']"));
			for(int instanceIter=popUpInstance.size()-1;instanceIter>=0;instanceIter--) {
				for(int popUpIter=popUpInstance.size()-1;popUpIter>=0;popUpIter--) {
					if(popUpInstance.get(popUpIter).isDisplayed()) {
						waitTime(2);
						JavascriptExecutor clickYes=(JavascriptExecutor) driver;
						clickYes.executeScript("arguments[0].click();",popUpInstance.get(popUpIter) );
						popUpInstance= driver.findElements(By.xpath("//*[@class='dx-item dx-toolbar-item dx-toolbar-button']//span[text()='Yes']"));
						break;
					}
				}
			}

			waitTime(5);

		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed to select Yes/No");		}
	}

	public void singleClickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
		String ColumnField = null;
		String actualResult = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		try {
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) {
						clickOn(ColumnField);
						break;
					}
					else
					{
						JavascriptExecutor js = (JavascriptExecutor) driver;
						WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
						js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					}
				}
			}
			else {
				testStepFailed("No row may be present in grid containing table");
			}
		}

		catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	public void insertOrDeleteButton(String action) {
		try {
			String addDeleteButton = "Add/Minus Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
			waitTime(5);
			clickOn(addDeleteButton);
		}
		catch(Exception e)
		{
			testStepFailed("Delete operation failed");
			System.out.println(e);
		}
	}

	public void datasizeVerification(String gridName,int size)
	{
		List<WebElement> element = driver.findElements(By.xpath("//div[@id='SMPartStatusParentId']//div[@class='dx-datagrid-rowsview dx-scrollable dx-visibility-change-handler dx-scrollable-both dx-scrollable-simulated dx-scrollable-customizable-scrollbars']//tr"));
		int gridValuesize  = element.size()-1;
		int datacolumnsize =size;
		if(gridValuesize == datacolumnsize)
		{
			testStepInfo("List as been Verified");
		}
		else
		{
			testStepFailed("List Mismatching");
		}
	}

	public void multiselectPartyStatus()
	{
		try
		{
			String multiCheckBox = "MultiCheckBox #xpath=//input[@id='multipleSelection']";
			clickOn(multiCheckBox);
			String multicheck = "Multicheck #xpath=//div[@id='SMPartStatusParentId']//tr[contains(@class,'dx-header-row')]/td/div[@aria-checked]";
			clickOn(multicheck);
			testStepPassed("Multiselect operation is successfull");
		}
		catch (Exception e) {
			testStepFailed("Failed to Multiselect");
		}
	}

	public void selectbytext(String textValue)
	{
		String text = "'"+textValue+" #xpath=//div[text()='"+textValue+"']";
		clickOn(text);
	}

	public void statusconfirmation(String value)
	{try
	{

		String statusValue = "Status Confirmation #xpath=//label[text()='Status']/../../parent::div/../div[@class='modal-footer']/button/div[normalize-space()='"+value+"']";
		clickOn(statusValue);
	}
	catch (Exception e) {
		testStepFailed("Failed to accept the Massupadte");
		// TODO: handle exception
	}
	}

	public void deleteDetailsinGrid()
	{
		List<WebElement> element = driver.findElements(By.xpath("//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']"));
		int gridValuesize  = element.size();
		int elementsize = 0;
		if(gridValuesize == 0)
		{
			testStepInfo("No Data to Delete");
		}
		else
		{
			String multiCheckBox = "MultiCheckBox #xpath=//input[@id='multipleSelection']";	
			clickOn(multiCheckBox);
			String multicheck = "Multicheck #xpath=//div[@id='SMPartStatusParentId']//tr[contains(@class,'dx-header-row')]/td/div[@aria-checked]";
			clickOn(multicheck);
			List<WebElement> element1 = driver.findElements(By.xpath("//div[@id='SMPartStatusParentId']//tbody[@role='presentation']//span[@class='dx-checkbox-icon']"));	
			elementsize = element1.size();
			String actualheaderName;
			String exceptedHeaderName;
		}
		insertOrDeleteButton("minus");
		for(int j= 1 ; j<elementsize;j++)
		{
			deleteYesNo("Yes");
			waitTime(5);

		}

	}


	public void multiselectPartyStatus(int size)
	{
		List<WebElement> element = driver.findElements(By.xpath("//td[@class='dx-command-select dx-editor-cell dx-editor-inline-block dx-cell-focus-disabled']"));	
		int elementsize = element.size();

		String actualheaderName;
		String exceptedHeaderName;
		if(elementsize>size)
		{ 
			int valuebreak = size;
			for(int checkBoxIndex=1;checkBoxIndex<=valuebreak;checkBoxIndex++)
			{
				element.get(checkBoxIndex).click();
			}
		}
	}

	public void massupdateDropDown()
	{
		try
		{
			String dropDown = "MassUpdate Dropdown #xpath=//select[@id='multiStatus']";
			selectFromDropdown(dropDown, "DISAPPROVE");
		}
		catch (Exception e) {
			// TODO: handle exception
			System.out.println(e);
			testStepFailed("Failed to select dropdown values under Massupdate dropdown");
		}
	}


	public void headerValueChecksPartStatusSection(String headersubValue)
	{
		try {
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals("Supplier Status"))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			List<WebElement> headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='"+headersubValue+"']"));
			int subValueSize = headercolumnsubValue.size();
			int actualsize = 0;
			for(int j=0;j<subValueSize;j++)
			{
				String value = headersubValue;
				if(headercolumnsubValue.get(j).getText().equals(value))
				{
					actualsize++;
				}
				else
				{
					testStepFailed("Fails to update in all status");
				}

				if(actualsize == subValueSize)
				{
					testStepPassed("Successfull Updated in all Status fields");
				}
			}

		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}
	}



	public void verifyDataPresentDeletesSubTierValue()
	{
		try {
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals("Tier"))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			List<WebElement> headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
			int subValueSize = headercolumnsubValue.size();
			int actualsize = 0;
			if(isElementPresent("#xpath=//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']")) {
				for(int j=0;j<subValueSize;j++)
				{
					if(headercolumnsubValue.get(j).getText().equals("1"))
					{
						actualsize++;
					}
					else
					{
						testStepFailed("Fails to update in all status");
					}
				}
				for(WebElement ele:headercolumnsubValue) {
					testStepInfo("Click On: First Data");
					ele.click();
					break;
				}
				insertOrDeleteButton("minus");
				deleteYesNo("yes");
				List<WebElement> headercolumnsubValues = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
				int updateListSize = headercolumnsubValues.size();
				if(updateListSize == subValueSize-1)
				{
					testStepPassed("Successfully verified that the Application allows internal user to remove the 'Sub-tier Association'");
				}else {
					testStepFailed("Failed to verify that the application allows internal user to remove the 'Sub-tier' Association");
				}
			}else {
				testStepFailed("Failed to find data inside the table and unable to insert data as it is disabled");
				testStepInfo("Work around: Since there is no data present inside we are just switching tabs so that data is loaded");
				clickOnTab("Associated Documents");
				clickOnTab("Associated Sub-tiers");
				headerIndexDetector = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-datagrid-headers']//td"));
				size = headerIndexDetector.size();
				actualSizebfe =0;
				for(int i = 0;i<size;i++)
				{
					if(headerIndexDetector.get(i).getText().equals("Tier"))
					{
						break;
					}
					else
					{
						actualSizebfe++;
					}
				}
				headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
				subValueSize = headercolumnsubValue.size();
				if(subValueSize==0) {
					testStepFailed("After Navigating couldnt find data so the test case gets skipped");
					return;
				}

				for(int j=0;j<subValueSize;j++)
				{
					if(headercolumnsubValue.get(j).getText().equals("1"))
					{
						actualsize++;
					}
					else
					{
						testStepFailed("Fails to update in all status");
					}

				}
				for(WebElement ele:headercolumnsubValue) {
					testStepInfo("Click On: First Data");
					ele.click();
					break;
				}
				insertOrDeleteButton("minus");
				deleteYesNo("yes");
				List<WebElement> headercolumnsubValues = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
				int updateListSize = headercolumnsubValues.size();
				if(updateListSize == subValueSize-1)
				{
					testStepPassed("Successfully verified that the Application allows internal user to remove the 'Sub-tier Association'");
				}else {
					testStepFailed("Failed to verify that the application allows internal user to remove the 'Sub-tier' Association");
				}
			}
		}catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}
	}	

	public void headerValueChecksdrpValueChanged(String header,String partNumber,String changedValue)
	{
		try {
			//String headerIndexDecector123 = "Header #xpath=//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td";
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals(header))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			//D-PART-MBU
			String txt_changeValue = "Changed Drop Value#xpath=//div[@id='smPartStatusGridContainer']//div[@class='dx-scrollable-wrapper']//td['4'][text()='"+partNumber+"']/following-sibling::td//input[contains(@role,'combobox')]";
			String subValue = getText(txt_changeValue);


			if(subValue == changedValue)
			{
				testStepPassed("Successfully verified the value has been changed");
			}else {
				testStepFailed("Failed to verify the value is changed or not");
			}

		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}

	}

	public void clickOnExistingBusinessUnitRow(String headerName, String fieldLabel, String id) {
		String table_ChangeBusinessUnit="Table #xpath=//div[@id='selectBU']";
		String ColumnField = null;
		String actualResult = null;
		String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + fieldLabel + "')]";
		try {
			List < WebElement > tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					ColumnField = " Column#xpath=//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]")).getText();
					if (!actualResult.contains(" ")) {
						clickOnSpecialElement(ColumnField);
						clickOnSpecialElement(Buttonxpath);
						//			clickOn(ColumnField);
						//			clickOn(Buttonxpath);
						break;
					} else {
						testStepFailed("The field is be contains no any value");
					}
				}
			} else {
				testStepFailed("No row is be present in grid containing table");
			}
		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	public void clickonAccessDropdownOption(String dropdownValue) {
		String actualResult = null;
		try {
			
				actualResult = "Dropdown Value#xpath=//select[@ng-model='vm.defaultAccessType']/option[@label='"+dropdownValue+"']";
				if (isElementDisplayed(actualResult)) {
					clickOn(actualResult);
					testStepPassed(dropdownValue + " is Dropdown Option is clicked");
				} else {
					testStepFailed("The field is already contains some data");
				}
			
		} catch (Exception e) {
			testStepFailed("Validate dropdown functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	
}