package pages.SupplierManagementModule;

import java.util.List;

import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AssociatedDocumentsPage extends ApplicationKeywords{
	
	private static final String clickFirstRowInGridAssociatedDocuments="First row value in Grid in Associated Documents page #xpath=//div[@id='smAssociatedDocumentsGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	
	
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
					testStepInfo("\""+columnName+"\" Associated Documents grid");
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
}
