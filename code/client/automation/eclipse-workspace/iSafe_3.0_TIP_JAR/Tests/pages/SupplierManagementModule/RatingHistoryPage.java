package pages.SupplierManagementModule;

import java.util.List;

import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class RatingHistoryPage extends ApplicationKeywords{
	
	private static final String click_SelectedGridCell="First value in Rating History page #xpath=//div[@id='smRatingHistoryGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	private static final String verify_ProcessPage="Process monthly page #xpath=//h4[contains(.,'Process Monthly Results')]";
	private static final String retrieve_checkedProcessValue="Retrieve checked Process type value #xpath=//div[@class='white-bk']//input[@checked='checked']/../../label";
	private static final String retrieve_MonthValue="Retrieve Month value #xpath=//input[@id='ratingMonth']";
	private static final String retrieve_YearValue="Retrieve Year value #xpath=//input[@id='ratingYear']";
	private static final String retrieve_FromDate="Retrieve From date #xpath=//input[@id='fromDate']";
	private static final String retrieve_ToDate="Retrieve To date #xpath=//input[@id='toDate']";
	
	public RatingHistoryPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public void clickFirstDataInGridTable()
	{
		try {
			if(isElementPresent(click_SelectedGridCell)) {
				clickOn(click_SelectedGridCell);
			}
			else {
				testStepFailed("Data in grid fail to display Rating History page of Supplier Master");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			testStepFailed("Data in grid fail to display Rating History page of Supplier Master");
		}
	}
	
	public int retrieveColumnPositionInRatingHistory(String columnName) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smRatingHistoryGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in Rating History page");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
//				testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in Rating History page");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in Rating History page");
					}
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("\""+columnName+"\" failed to display in Rating History page");
			e.printStackTrace();
		}
		return columnIndex;
	}
	
	
	public String[] retrieveGroupOfValuesInRatingHistory(String columnName,int columnIndex, int numberOfData) {
		String[] specificColumnValues = new String[numberOfData];
		int gridIteration=0;
		try {
			String xpathselectedRowValue="//div[@id='smRatingHistoryGridContainer']//tr[contains(@class,'dx-data-row')]/td["+columnIndex+"]";
			List<WebElement> listRowValues=driver.findElementsByXPath(xpathselectedRowValue);
			if(listRowValues.size()!=0 && numberOfData>listRowValues.size()) {
				numberOfData=listRowValues.size();
				testStepInfo("Number of iteration: \""+numberOfData+"\" is changed to grid Size: \""+listRowValues.size()+"\"");
			}
			if(listRowValues.size()==0  || numberOfData>listRowValues.size()) {
				testStepFailed("Number of data to capture :"+ numberOfData+" but grid displays :"+listRowValues.size());
			}
			else {
				for(gridIteration=0;gridIteration<numberOfData;gridIteration++) {
					if(listRowValues.get(gridIteration).isDisplayed()) {
						specificColumnValues[gridIteration]=listRowValues.get(gridIteration).getText();
						testStepPassed("Value for \""+columnName+"\" with column index \""+columnIndex+"\" row index: \""+(gridIteration+1)+"\" is :"+listRowValues.get(gridIteration).getText());
					}
					else {
						testStepFailed("Value for \""+columnName+"\" with column index: \""+columnIndex+"\" row index: \""+(gridIteration+1)+"\" is not exist");
					}
				}
			}
		}
		catch (Exception e) {
			testStepFailed("Value for \""+columnName+"\" with column index: \""+columnIndex+"\" row index: \""+(gridIteration+1)+"\" is not exist");
			// TODO: handle exception
			e.printStackTrace();
		}
		return specificColumnValues;
	}
	
	
	public void verifyProcessMonthlyResultPage()
	{
		try {
			if(isElementPresent(verify_ProcessPage)) {
				testStepPassed("\"Process Monthly Result\" displayed in Rating History page");
			}
			else {
				testStepFailed("\"Process Monthly Result\" fail to display in Rating History page");
			}
		}
		catch (Exception e) {
			testStepFailed("\"Process Monthly Result\" fail to display in Rating History page");
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void retrieveCheckedInProcessType()
	{
		try {
			if(isElementPresent(retrieve_checkedProcessValue)) {
				testStepPassed("Checked Process type :"+getAttributeValue(retrieve_checkedProcessValue, "innerHTML")+" in Process Monthly Results page");
			}
			else {
				testStepFailed("No Process type choosed in Process Monthly Results page");
			}
		}
		catch(Exception e) {
			testStepFailed("No Process type choosed in Process Monthly Results page");
			e.printStackTrace();
		}
	}
	
	public void retrieveMonthInProcessMonthly()
	{
		try {
			if(isElementPresent(retrieve_MonthValue)) {
				testStepPassed("Month field value : "+getAttributeValue(retrieve_MonthValue, "value")+" in Process Monthly Results page");
			}
			else {
				testStepFailed("Month field is empty in Process Monthly Results page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Month field is empty in Process Monthly Results page");
		}
	}
	
	public void retrieveYearInProcessMonthly()
	{
		try {
			if(isElementPresent(retrieve_YearValue)) {
				testStepPassed("Year field value : "+getAttributeValue(retrieve_YearValue, "value")+" in Process Monthly Results page");
			}
			else {
				testStepFailed("Year field is empty in Process Monthly Results page");
			}
		}
		catch (Exception e) {
			testStepFailed("Year field is empty in Process Monthly Results page");
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void retrieveFromDateInProcessMonthly()
	{
		try {
			if(isElementPresent(retrieve_FromDate)) {
				testStepPassed("From Date field value : "+getAttributeValue(retrieve_FromDate, "value")+" in Process Monthly Results page");
			}
			else {
				testStepFailed("From Date field is empty in Process Monthly Results page");
			}
		}
		catch (Exception e) {
			testStepFailed("From Date field is empty in Process Monthly Results page");
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void retrieveToDateInProcessMonthly()
	{
		try {
			if(isElementPresent(retrieve_ToDate)) {
				testStepPassed("To Date field value : "+getAttributeValue(retrieve_ToDate, "value")+" in Process Monthly Results page");
			}
			else {
				testStepFailed("To Date field is empty in Process Monthly Results page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("To Date field is empty in Process Monthly Results page");
			e.printStackTrace();
		}
	}
}
