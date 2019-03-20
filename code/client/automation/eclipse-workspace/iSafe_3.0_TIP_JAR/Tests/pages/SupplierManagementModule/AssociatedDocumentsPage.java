package pages.SupplierManagementModule;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AssociatedDocumentsPage extends ApplicationKeywords{
	
	private static final String clickFirstRowInGridAssociatedDocuments="First row value in Grid in Associated Documents page #xpath=//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	private static final String btn_SubmitDocuments="Submit Document #xpath=//div[text()='Submit Document(s)']";
	private static final String btn_SelectFiles="Select Files #xpath=//button[text()='Select Files']";
	private static final String btn_Submit="Submit #xpath=//button[text()='Submit']";
	private static final String text_PONumber="PO Number field #xpath=//label[text()='PO Number']/../span/i";
	private static final String clickFirstRowInGridFindPONumber="First row in Grid Supplier Master Find PO Number window #xpath=//div[@id='poNumberListGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	
	public AssociatedDocumentsPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public int retrieveColumnPositionInAssociatedDocuments(String columnName) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in Associated Documents grid");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
//				testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in column index: "+columnIndex+" Associated Documents grid");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in Associated Documents grid");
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


	public void retrieveValueInAssociatedDocuments(String columnName,int columnIndex) {
		try {
			String xpathselectedRowValue="//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
			WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
			if(selectedRowValue.isDisplayed()) {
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
	}
	
	public void clickSpecificRowDataInGridTable(int rowToBeSelect)
	{
		try {
			String xpathSpecifiedRow="\""+rowToBeSelect+"\" row in Associated Documents grid Query page #xpath=//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-data-row')]["+rowToBeSelect+"]/td[1]";
			if(isElementPresent(xpathSpecifiedRow)) {
				clickOnSpecialElement(xpathSpecifiedRow);
			}
			else {
				testStepFailed("Row \""+rowToBeSelect+"\" is fail to display in Associated Documents grid");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Data in grid Supplier Master is fail to display");
			e.printStackTrace();
		}
	}
	
	public String retrieveValueInAssociatedDocumentsTable(String columnName,int columnIndex) {
		String cellValue=null;
		try {
			String xpathselectedRowValue="//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
			WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
			if(selectedRowValue.isEnabled()) {
				cellValue=selectedRowValue.getAttribute("innerHTML");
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
	
	public String retrieveValueInAssociatedDocumentsTable(String columnName,int columnIndex,int rowIndex) {
		String cellValue=null;
		try {
			String xpathselectedRowValue="//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-data-row')]["+rowIndex+"]/td["+columnIndex+"]";
			WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
			if(selectedRowValue.isEnabled()) {
				cellValue=selectedRowValue.getAttribute("innerHTML");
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
	
	public int associatedDocumentsListCount()
	{
		int totalData=0;
		try {
			String xpathAssociatedDocumentsList="//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-data-row')]";
			List<WebElement> rowListValue=driver.findElements(By.xpath(xpathAssociatedDocumentsList));
			totalData=rowListValue.size();
			if(rowListValue.size()!=0) {
				testStepPassed("Total data available in Associated Documents table : "+rowListValue.size());
			}
			else {
				testStepInfo("Total data available in Associated Documents table : "+rowListValue.size());
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return totalData;
	}
	
	public void clickSubmitDocuments()
	{
		try {
			if(isElementPresent(btn_SubmitDocuments)) {
				clickOn(btn_SubmitDocuments);
			}
			else {
				testStepFailed("\"Submit Documents\" is fail to display in Associated Documents");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void clickSelectFiles()
	{
		try {
			if(isElementPresent(btn_SelectFiles)) {
				clickOn(btn_SelectFiles);
			}
			else {
				testStepFailed("\"Select Files\" is fail to display in Associated Documents");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void clickSubmit()
	{
		try {
			if(isElementPresent(btn_Submit)) {
				clickOn(btn_Submit);
			}
			else {
				testStepFailed("\"Submit\" is fail to display in Associated Documents");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void clickFirstDataInGridTable()
	{
		try {
			if(isElementPresent(clickFirstRowInGridAssociatedDocuments)) {
				clickOn(clickFirstRowInGridAssociatedDocuments);
			}
			else {
				testStepFailed("Data in Associated Documents grid fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public String selectFirstDropDownListDocumentType()
	{
		String documentTypeName=null;
		try {
			String xpathDropDownOfDocumentType="Drop down of Document #xpath=//label[text()='Document Type']/following-sibling::select";
			if(isElementPresent(xpathDropDownOfDocumentType)) {
				Select dropDownDocumentType=new Select (driver.findElement(By.xpath("//label[text()='Document Type']/following-sibling::select")));
				List<WebElement> dropDownList=dropDownDocumentType.getOptions();
				if(dropDownList.size()!=0) {
					for(int dropDownIteration=0;dropDownIteration<dropDownList.size();dropDownIteration++) {
						documentTypeName=dropDownList.get(dropDownIteration).getText();
							if(documentTypeName.isEmpty()) {
								continue;
							}
							clickOn(xpathDropDownOfDocumentType);
							clickOn("\""+documentTypeName+"\" #xpath=//label[text()='Document Type']/following-sibling::select/option[text()='"+documentTypeName+"']");
							clickOn(xpathDropDownOfDocumentType);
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
		return documentTypeName;
	}
	
	public String selectDropDownListDocumentType(String documentTypeSelection)
	{
		String documentTypeName=documentTypeSelection;
		try {
			String xpathDropDownOfDocumentType="Drop down of Document #xpath=//label[text()='Document Type']/following-sibling::select";
			if(isElementPresent(xpathDropDownOfDocumentType)) {
				Select dropDownDocumentType=new Select (driver.findElement(By.xpath("//label[text()='Document Type']/following-sibling::select")));
				List<WebElement> dropDownList=dropDownDocumentType.getOptions();
				if(dropDownList.size()!=0) {
					for(int dropDownIteration=0;dropDownIteration<dropDownList.size();dropDownIteration++) {
						if(isElementPresent("\""+documentTypeSelection+"\" #xpath=//label[text()='Document Type']/following-sibling::select/option[text()='"+documentTypeSelection+"']")) {
							clickOn(xpathDropDownOfDocumentType);
							clickOn("\""+documentTypeSelection+"\" #xpath=//label[text()='Document Type']/following-sibling::select/option[text()='"+documentTypeSelection+"']");
							clickOn(xpathDropDownOfDocumentType);
							testStepPassed("Selected drop down value in Host Organization : "+documentTypeSelection);
							break;
						}
						else {
							clickOn(xpathDropDownOfDocumentType);
							testStepFailed("Document Type : \""+documentTypeSelection+"\" is fail to display");
							clickOn(xpathDropDownOfDocumentType);
							break;
						}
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
		return documentTypeName;
	}
	
	
	public void clickPONumberfield()
	{
		try {
			if(isElementPresent(text_PONumber)) {
				clickOn(text_PONumber);
			}
			else {
				testStepFailed("Text field for \"PO Number\" is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public int retrieveColumnHeaderInPONumberDialogWindow(String headerName)
	{
		int headerIteration=0,columnLocation=0;
		try {
			String xpathTableHeader="//h5[text()='Find PO Number']/../following-sibling::div[@class='modal-body']//div[@class='dx-datagrid-headers']//td/div[3]";
			List<WebElement> columnHeaderName=driver.findElements(By.xpath(xpathTableHeader));
			if(columnHeaderName.size()!=0) {
				for(headerIteration=0;headerIteration<columnHeaderName.size();headerIteration++) {
					if(columnHeaderName.get(headerIteration).getText().trim().equalsIgnoreCase(headerName)) {
						columnLocation=headerIteration+1;
						testStepInfo("\""+headerName+"\" is present in column index : "+(headerIteration+1));
						break;
					}
					else {
						if(headerIteration==(columnHeaderName.size()-1)) {
							testStepFailed("\""+headerName+"\" fail to display in Find PO Number pop-up window");
						}
					}
				}
			}
			else {
				testStepFailed("\"Find PO Number\" pop-up window fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnLocation;
	}
	
	public void clickOnButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='poNumberQuery']//button[normalize-space()='" + buttonName + "']";
//			clickOnSpecialElement(buttonXpath);
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
		}

	}
	
	public String retrieveValueInFindPONumberTable(String columnName,int columnIndex) {
		String cellValue=null;
		try {
			String xpathselectedRowValue="//div[@id='poNumberListGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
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
	
	public void clickSpecificRowDataInFindPONumber(int rowToBeSelect)
	{
		try {
			String xpathSpecifiedRow="\""+rowToBeSelect+"\" row in Grid Supplier Master Associated Documents page #xpath=//div[@id='poNumberListGridContainer']//tr[contains(@class,'dx-data-row')]["+rowToBeSelect+"]/td[1]";
			if(isElementPresent(xpathSpecifiedRow)) {
				clickOnSpecialElement(xpathSpecifiedRow);
			}
			else {
				testStepFailed("Row \""+rowToBeSelect+"\" is fail to display in grid Associated Documents page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Data in grid Supplier Master is fail to display");
			e.printStackTrace();
		}
	}
	
	public int retrieveExpectedValueInFindPONumberTable(String columnName,int columnIndex,String rowTextValue) {
		int rowValue=0;
		try {
			int listIteration=0;
			String xpathselectedRowValue="//div[@id='poNumberListGridContainer']//tr[contains(@class,'dx-data-row')]/td["+columnIndex+"]";
			List<WebElement> selectedRowValue=driver.findElementsByXPath(xpathselectedRowValue);
			for(listIteration=0;listIteration<selectedRowValue.size();listIteration++) {
				System.out.println(selectedRowValue.get(listIteration).getText());
				if(selectedRowValue.get(listIteration).getText().equalsIgnoreCase(rowTextValue)) {
					testStepPassed("Value for \""+columnName+"\" with index \""+columnIndex+"\" is :"+selectedRowValue.get(listIteration).getText());
					rowValue=listIteration + 1;
					break;
				}
				else {
					if(listIteration==((selectedRowValue.size())-1)) {
						testStepFailed("Value for \""+columnName+"\" with index \""+columnIndex+"\" is not exist");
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
	
	
	public void clickFirstDataInFindPONumber()
	{
		try {
			if(isElementPresent(clickFirstRowInGridFindPONumber)) {
				clickOn(clickFirstRowInGridFindPONumber);
			}
			else {
				testStepFailed("Data in grid Supplier Master is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Data in grid Supplier Master is fail to display");
			e.printStackTrace();
		}
	}
}
