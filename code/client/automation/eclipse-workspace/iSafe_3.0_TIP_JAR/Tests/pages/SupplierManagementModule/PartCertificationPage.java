package pages.SupplierManagementModule;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class PartCertificationPage extends ApplicationKeywords{
	
	private static final String btn_AddButton="\"+\" icon #xpath=//div[@id='SMListParentId']//button/span[@class='glyphicon glyphicon-plus']";
	private static final String btn_MinusButton="\"-\" icon #xpath=//button/span[@class='glyphicon glyphicon-minus']";
	private static final String btn_RemoveButton="\"x\" icon #xpath=//button/span[@class='glyphicon glyphicon-remove']";
	private static final String text_CertRevCode="Cert Rev Code #xpath=//label[text()='Cert Rev Code']/../following-sibling::div/input";
	private static final String checkBox_ClearExistingCert="Cert Rev Code checkbox #xpath=//label[text()='Clear Existing Cert Rev Code']/../following-sibling::div/input";
	
	public PartCertificationPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public int retrieveColumnPositionInPartCertificationTable(String columnName) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smPartCertificationGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in Supplier table");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
//				testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in Supplier table");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in Supplier table");
					}
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnIndex;
	}
	
	
	public int retrieveExpectedValueInPartCertificationTable(String columnName,int columnIndex,String rowTextValue,String columnName2,int columnIndex2,String rowTextValue2) {
		int rowValue=0;
		try {
			int listIteration=0;
			String xpathselectedRowValue="//div[@id='smPartCertificationGridContainer']//tr[contains(@class,'dx-data-row')]/td["+columnIndex+"]";
			String xpathselectedRowValue2="//div[@id='smPartCertificationGridContainer']//tr[contains(@class,'dx-data-row')]/td["+columnIndex2+"]";
			List<WebElement> selectedRowValue2=driver.findElements(By.xpath(xpathselectedRowValue2));
			List<WebElement> selectedRowValue=driver.findElementsByXPath(xpathselectedRowValue);
			for(listIteration=0;listIteration<selectedRowValue.size();listIteration++) {
				System.out.println(selectedRowValue.get(listIteration).getText());
				if(selectedRowValue.get(listIteration).getText().equalsIgnoreCase(rowTextValue) && selectedRowValue2.get(listIteration).getText().equalsIgnoreCase(rowTextValue2)) {
					testStepPassed("Value for \""+columnName+"\" with index \""+columnIndex+"\" is :"+selectedRowValue.get(listIteration).getText());
					testStepPassed("Value for \""+columnName2+"\" with index \""+columnIndex2+"\" is :"+selectedRowValue2.get(listIteration).getText());
					rowValue=listIteration + 1;
					break;
				}
				else {
					if(listIteration==((selectedRowValue.size())-1)) {
						testStepFailed("Value for \""+columnName+"\" with index \""+columnIndex+"\" and Value for \""+columnName2+"\" with index \""+columnIndex2+"\" is not exist");
					}
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return rowValue;
	}
	
	public void clickSpecificRowDataInGridTable(int rowToBeSelect)
	{
		try {
			String xpathSpecifiedRow="\""+rowToBeSelect+"\" row in Grid Supplier Master Part Certifications page #xpath=//div[@id='smPartCertificationGridContainer']//tr[contains(@class,'dx-data-row')]["+rowToBeSelect+"]/td[1]";
			if(isElementPresent(xpathSpecifiedRow)) {
				clickOnSpecialElement(xpathSpecifiedRow);
			}
			else {
				testStepFailed("Row \""+rowToBeSelect+"\" is fail to display in grid Supplier Master");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Data in grid Supplier Master is fail to display");
			e.printStackTrace();
		}
	}

	
	public String retrieveValueInPartCertificationTable(String columnName,int columnIndex) {
		String cellValue=null;
		try {
			String xpathselectedRowValue="//div[@id='smPartCertificationGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
			WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
			if(selectedRowValue.isDisplayed()) {
				cellValue=selectedRowValue.getText();
				testStepPassed("Value for \""+columnName+"\" with index \""+columnIndex+"\" is :"+selectedRowValue.getAttribute("innerHTML"));
			}
			else {
				testStepFailed("Value for \""+columnName+"\" with index \""+columnIndex+"\" is not exist");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return cellValue;
	}
	
	public void clickOnButton(String buttonName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='partNumberFindForm']//button[normalize-space()='" + buttonName + "']";
//			clickOnSpecialElement(buttonXpath);
			if (isElementDisplayed(buttonXpath)) {
				clickOnElement(buttonXpath, false, true);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}
	
	public void clickAdditionButtonAboveGrid() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			if(isElementPresent(btn_AddButton)) {
				clickOn(btn_AddButton);
			}
			else {
				testStepFailed("\"+\" icon fail to display in Part Certification tab");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.getStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void clickMinusButtonAboveGrid() {
		try {
			if(isElementPresent(btn_MinusButton)) {
				clickOn(btn_MinusButton);
			}
			else {
				testStepFailed("\"-\" icon fail to display in Part Certification tab");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.getStackTrace();
		}
	}
	
	public void clickRemoveButtonAboveGrid() {
		try {
			if(isElementPresent(btn_RemoveButton)) {
				clickOn(btn_RemoveButton);
			}
			else {
				testStepFailed("\"x\" icon fail to display in Part Certification tab");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.getStackTrace();
		}
	}
	
	public int retrieveColumnHeaderInPartNumberDialogWindow(String headerName)
	{
		int headerIteration=0,columnLocation=0;
		try {
			String xpathTableHeader="//h5[text()='Find Part Number']/../following-sibling::div[@class='modal-body']//div[@class='dx-datagrid-headers']//td/div[3]";
			List<WebElement> columnHeaderName=driver.findElements(By.xpath(xpathTableHeader));
			if(columnHeaderName.size()!=0) {
				for(headerIteration=0;headerIteration<columnHeaderName.size();headerIteration++) {
					if(columnHeaderName.get(headerIteration).getText().trim().equalsIgnoreCase(headerName)) {
						columnLocation=headerIteration+2;
						testStepInfo("\""+headerName+"\" is present in column index : "+(headerIteration+2));
						break;
					}
					else {
						if(headerIteration==(columnHeaderName.size()-1)) {
							testStepFailed("\""+headerName+"\" fail to display in Find Part Number pop-up window");
						}
					}
				}
			}
			else {
				testStepFailed("\"Find Part Number\" pop-up window fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnLocation;
	}
	
	public void clickCheckBoxInPartNumberDialogWindow(String rowValue,String columnHeader,int columnIndex)
	{
		try {
			int listIteration=0;
			String xpathRowValue="//h5[text()='Find Part Number']/../following-sibling::div[@class='modal-body']//div[contains(@class,'dx-datagrid-rowsview')]//tr/td["+columnIndex+"]";
			List<WebElement> columnRowValue=driver.findElements(By.xpath(xpathRowValue));
			if(columnRowValue.size()!=0) {
				for(listIteration=0;listIteration<columnRowValue.size();listIteration++) {
					if(rowValue.trim().equalsIgnoreCase(columnRowValue.get(listIteration).getText().trim())) {
						WebElement clickCorresCheckBox= columnRowValue.get(listIteration).findElement(By.xpath("./preceding-sibling::td[1]/div/input"));
						if(clickCorresCheckBox.isDisplayed()) {
							clickCorresCheckBox.click();
							testStepPassed("\""+rowValue+"\" checkbox is checked to display in index: "+(listIteration+1));
							break;
						}
						else {
							testStepFailed("\""+rowValue+"\" checkbox is failed to display in index: "+(listIteration+1));
						}
					}
					else {
						if(listIteration==(columnRowValue.size()-1)) {
							testStepFailed("No data display in Find Part Number pop-up window");
						}
					}
				}
			}
			else {
				testStepFailed("Part number is failed to display in Find Part Number pop-up window");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public String clickFirstCheckBoxInPartNumberDialogWindow(int columnIndex)
	{
		String retrievePartNumber=null;
		try {
			int listIteration=0;
			String xpathRowValue="//h5[text()='Find Part Number']/../following-sibling::div[@class='modal-body']//div[contains(@class,'dx-datagrid-rowsview')]//tr/td[2]";
			List<WebElement> columnRowValue=driver.findElements(By.xpath(xpathRowValue));
			if(columnRowValue.size()!=0) {
				for(listIteration=0;listIteration<columnRowValue.size();listIteration++) {
					WebElement clickCorresCheckBox= columnRowValue.get(listIteration).findElement(By.xpath("./preceding-sibling::td[1]/div/input"));
					if(clickCorresCheckBox.isEnabled()) {
						retrievePartNumber= columnRowValue.get(listIteration).getText();
						JavascriptExecutor js = (JavascriptExecutor)driver;
						js.executeScript("arguments[0].click();", clickCorresCheckBox);
//						clickCorresCheckBox.click();
						testStepPassed("\""+columnRowValue.get(listIteration).getText()+"\" checkbox is checked and row index: "+(listIteration+1));
						break;
					}
					else {
						if(listIteration==(columnRowValue.size()-1)) {
							testStepFailed("Checkbox is failed to display in index: "+(listIteration+1));
						}
					}
				}
			}
			else {
				testStepFailed("Part number is failed to display in Find Part Number pop-up window");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return retrievePartNumber;
	}
	
	public void clickButtonOnHostPopUpWindow(String labelName)
	{
		try {
			String xpathButton="\""+labelName+"\" in Mass Update pop-up window #xpath=//div[@id='massUpdate']//button/div[contains(text(),'"+labelName+"')]";
			if(isElementPresent(xpathButton)) {
				clickOn(xpathButton);
			}
			else {
				testStepFailed("\""+labelName+"\" fail to display in Mass Update pop-up window");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void selectHostOrganization(String dropDownValue)
	{
		try {
			String xpathDropDownOfHostOrganization="Drop down of Host Organization #xpath=//select[@id='hostOrganization']";
			if(isElementPresent(xpathDropDownOfHostOrganization)) {
//				Select dropDownHostOrg=(Select) driver.findElement(By.id("hostOrganization"));
				selectFromDropdown(xpathDropDownOfHostOrganization,dropDownValue);
			}
			else {
				testStepFailed("Drop down for Host organization fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void displayDropDownListHostOrganization()
	{
		try {
			String xpathDropDownOfHostOrganization="Drop down of Host Organization #xpath=//select[@id='hostOrganization']";
			if(isElementPresent(xpathDropDownOfHostOrganization)) {
				Select dropDownHostOrg=new Select(driver.findElement(By.xpath("//select[@id='hostOrganization']")));
				List<WebElement> dropDownList=dropDownHostOrg.getOptions();
				if(dropDownList.size()!=0) {
					for(int dropDownIteration=0;dropDownIteration<dropDownList.size();dropDownIteration++) {
						testStepPassed("The list display below Host Organization : "+dropDownList.get(dropDownIteration).getText());
					}
				}
				else {
					testStepFailed("No list available below Host Organization");
				}
			}
			else {
				testStepFailed("Drop down for Host organization fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public String selectFirstDropDownListHostOrganization()
	{
		String hostOrganizationName=null;
		try {
			String xpathDropDownOfHostOrganization="Drop down of Host Organization #xpath=//select[@id='hostOrganization']";
			if(isElementPresent(xpathDropDownOfHostOrganization)) {
				Select dropDownHostOrg=new Select (driver.findElement(By.id("hostOrganization")));
				List<WebElement> dropDownList=dropDownHostOrg.getOptions();
				if(dropDownList.size()!=0) {
					for(int dropDownIteration=0;dropDownIteration<dropDownList.size();dropDownIteration++) {
							hostOrganizationName=dropDownList.get(dropDownIteration).getText();
							if(hostOrganizationName.isEmpty()) {
								continue;
							}
							clickOn(xpathDropDownOfHostOrganization);
							clickOn("\""+hostOrganizationName+"\" #xpath=//select[@id='hostOrganization']/option[text()='"+hostOrganizationName+"']");
							clickOn(xpathDropDownOfHostOrganization);
//							dropDownHostOrg.selectByValue(hostOrganizationName);
//							JavascriptExecutor js = (JavascriptExecutor)driver;
//							js.executeScript("arguments[0].click();", dropDownHostOrg.selectByValue(dropDownList.get(dropDownIteration)));
							testStepPassed("Selected drop down value in Host Organization : "+dropDownList.get(dropDownIteration).getText());
							break;
					}
				}
				else {
					testStepFailed("No list available below Host Organization");
				}
			}
			else {
				testStepFailed("Drop down for Host organization fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return hostOrganizationName;
	}
	
	public void enterCertRevCodeField(String textField)
	{
		try {
			if(isElementPresent(text_CertRevCode)) {
				typeIn(text_CertRevCode, textField);
			}
			else {
				testStepFailed("Text field for \"Cert Rev Code\" fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void clickClearExistCertRevCodeCheckBox()
	{
		try {
			if (isElementPresent(checkBox_ClearExistingCert)) {
				clickOn(checkBox_ClearExistingCert);
			}
			else {
				testStepFailed("Checkbox for \"Clear Exist Cert Rev Code\" fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
}
