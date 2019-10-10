package pages.SupplierManagementModule;

import java.util.List;

import org.openqa.selenium.By;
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
	private static final String retrieve_DeliveryRating="Delivery Rating #xpath=//label[contains(text(),'RI Delivery Rating')]/../following-sibling::div/input";
	private static final String retrieve_QualityRating="Quality Rating #xpath=//label[contains(text(),'RI Quality Rating')]/../following-sibling::div/input";
	
	public RatingHistoryPage(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
	}
	
	public void clickFirstDataInGridTable()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public int retrieveColumnPositionInRatingHistory(String columnName) {
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return columnIndex;
		}
	}
	
	public String retrieveValueInRatingTable(String columnName,int columnIndex) {
		String cellValue=null;
		try {
			String xpathselectedRowValue="//div[@id='smRatingHistoryGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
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
	
	
	public String[] retrieveGroupOfValuesInRatingHistory(String columnName,int columnIndex, int numberOfData) {
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
			return specificColumnValues;
		}
	}
	
	
	public void verifyProcessMonthlyResultPage()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void retrieveCheckedInProcessType()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void retrieveMonthInProcessMonthly()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void retrieveYearInProcessMonthly()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void retrieveFromDateInProcessMonthly()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void retrieveToDateInProcessMonthly()
	{
		testStepInfo("[Start]: "+getMethodName());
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
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void clickTabInProcessMonthly(String tabName)
	{
		try {
			String xpathTabName="\""+tabName+"\" #xpath=//ul[@class='nav nav-tabs']/li/a[normalize-space(text())='"+tabName+"']";
			if(isElementPresent(xpathTabName)) {
				clickOn(xpathTabName);
			}
			else {
				testStepFailed("\""+tabName+"\" fail to display in tab of Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void verifyActiveTabInProcessMonthly(String tabName)
	{
		try {
			String xpathTabName="\""+tabName+"\" #xpath=//ul[@class='nav nav-tabs']/li[@class='active']/a[normalize-space(text())='"+tabName+"']";
			if(isElementPresent(xpathTabName)) {
				testStepPassed("\""+tabName+"\" tab active in Process Monthly page");
			}
			else {
				testStepFailed("\""+tabName+"\" tab not active in Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void getPieces(String labelName)
	{
		try {
			String xpathPieces=null;
			String xpathLabelName=labelName.replace("% ", "");
			if(labelName.contains("%") && labelName.toLowerCase().contains("On Time".toLowerCase())) {
				List<WebElement> labelOnTime=driver.findElements(By.xpath("//label[contains(text(),'"+xpathLabelName+"')]/../following-sibling::div[1]/input"));
				if(labelOnTime.size()==1) {
					xpathPieces="Pieces for \""+labelName+"\" #xpath=//label[contains(text(),'"+xpathLabelName+"')]/../following-sibling::div[1]/input";
				}
				else if(labelOnTime.size()==2) {
					xpathPieces="Pieces for \""+labelName+"\" #xpath=(//label[contains(text(),'"+xpathLabelName+"')]/../following-sibling::div[1]/input)[2]";
				}
			}
			else if(labelName.contains("%")){
				xpathPieces="Pieces for \""+labelName+"\" #xpath=(//label[contains(text(),'"+xpathLabelName+"')]/../following-sibling::div[1]/input)[2]";
			}
			else {
				xpathPieces="Pieces for \""+labelName+"\" #xpath=//label[text()='"+xpathLabelName+"']/../following-sibling::div[1]/input";
			}
			if(isElementPresent(xpathPieces)) {
				testStepPassed("Pieces : \""+getAttributeValue(xpathPieces, "value")+"\" for \""+xpathLabelName+"\" in Process Monthly page ");
			}
			else {
				testStepFailed("Pieces for \""+labelName+"\" fail to display in Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void getLots(String labelName)
	{
		try {
			String xpathPieces=null;
			String xpathLabelName=labelName.replace("% ", "");
			if(labelName.contains("%") && labelName.toLowerCase().contains("On Time".toLowerCase())) {
				xpathPieces="Pieces for \""+labelName+"\" #xpath=//label[contains(text(),'"+xpathLabelName+"')]/../following-sibling::div[2]/input";
			}
			else if(labelName.contains("%")){
				xpathPieces="Pieces for \""+labelName+"\" #xpath=(//label[contains(text(),'"+xpathLabelName+"')]/../following-sibling::div[2]/input)[2]";
			}
			else {
				xpathPieces="Pieces for \""+labelName+"\" #xpath=//label[text()='"+xpathLabelName+"']/../following-sibling::div[2]/input";
			}
//			String xpathPieces="Lots for \""+labelName+"\" #xpath=//label[text()='"+xpathLabelName+"']/../following-sibling::div[2]/input";
			if(isElementPresent(xpathPieces)) {
				testStepPassed("Lots : \""+getAttributeValue(xpathPieces, "value")+"\" for \""+labelName+"\" in Process Monthly page ");
			}
			else {
				testStepFailed("Lots for \""+labelName+"\" fail to display in Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void getDeliveryRating()
	{
		try {
			if(isElementPresent(retrieve_DeliveryRating)) {
				testStepPassed("Delivery Rating : "+getAttributeValue(retrieve_DeliveryRating, "value")+" is displayed in Process Monthly page");
			}
			else {
				testStepFailed("Delivery Rating fail to display in Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void getQualityRating()
	{
		try {
			if(isElementPresent(retrieve_QualityRating)) {
				testStepPassed("Quality Rating : "+getAttributeValue(retrieve_QualityRating, "value")+" is displayed in Process Monthly page");
			}
			else {
				testStepFailed("Quality Rating fail to display in Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public int getColumnHeaderValueInAllMonthsTab(String columnName)
	{
		int colLocation=0,colIter;
		try {
			List<WebElement> columnNames=driver.findElements(By.xpath("//div[@class='col-sm-12']/div[@class='col-sm-1']/label"));
			if(columnNames.size()!=0) {
				for(colIter=0;colIter<columnNames.size();colIter++) {
					if(columnNames.get(colIter).getAttribute("innerHTML").trim().equalsIgnoreCase(columnName.trim())) {
						testStepInfo(columnName+" present in column index : "+(colIter+1)+" in Blended rating");
						colLocation=colIter+1;
						break;
					}
					else {
						if(colIter==(columnNames.size()-1)) {
							testStepFailed(columnName+" column fail to display below Blended Rating");
						}
					}
				}
			}
			else {
				testStepFailed("Columns failed to display below Blended Rating");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return colLocation;
	}
	
	public void getRowValueInAllMonthsTab(String rowName,String columnName,int index)
	{
		try {
			String xpathRowNameValue=rowName+" value in "+index+"  #xpath=//label[text()='"+rowName+"']/../following-sibling::div["+index+"]/input";
			if(isElementPresent(xpathRowNameValue)) {
//				getAttributeValue(xpathRowNameValue, "value");
				testStepPassed(rowName+" value in "+columnName+" column : "+getAttributeValue(xpathRowNameValue, "value"));
			}
			else {
				testStepFailed(rowName+" value in "+columnName+" column fail to display under Process Monthly Results page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public void getGridValueInProcessMonthlyTab(String labelName)
	{
		try {
			String xpathCurrMonAct=labelName+" under Current Monthly Activity #xpath=//label[text()='"+labelName+"']/../following-sibling::div[1]/input";
			if(isElementPresent(xpathCurrMonAct)) {
				testStepPassed(labelName+" value : "+getAttributeValue(xpathCurrMonAct, "value")+" under Process Monthly Results page");
			}
			else {
				testStepFailed(labelName+" fail to display Process Monthly Results page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
	public int getColumnHeaderValueInQualitativeTab(String columnName)
	{
		int colLocation=0,colIter;
		try {
			List<WebElement> columnNames=driver.findElements(By.xpath("//label[text()='Qualitative Indicator Code']/../following-sibling::div[@class='col-sm-2']/label"));
			if(columnNames.size()!=0) {
				for(colIter=0;colIter<columnNames.size();colIter++) {
					if(columnNames.get(colIter).getAttribute("innerHTML").trim().equalsIgnoreCase(columnName.trim())) {
						testStepInfo(columnName+" present in column index : "+(colIter+1)+" in Qualitative tab");
						colLocation=colIter+1;
						break;
					}
					else {
						if(colIter==(columnNames.size()-1)) {
							testStepFailed(columnName+" column fail to display in Qualitative tab");
						}
					}
				}
			}
			else {
				testStepFailed("Columns failed to display below Blended Rating");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return colLocation;
	}
	
	public void getLabelValueDisplayInProcessMonthly(String labelName)
	{
		try {
			String xpathLabelPath=labelName+" in Process Monthly page #xpath=//label[text()='"+labelName+"']/following-sibling::input";
			if(isElementPresent(xpathLabelPath)) {
				testStepPassed(labelName+" value : "+getAttributeValue(xpathLabelPath, "value")+" is Process Monthly page");
			}
			else {
				testStepFailed(labelName+" fail to display in Process Monthly page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
	
}
