package pages.SupplierManagementModule;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;

import java.util.List;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class QueryPage extends ApplicationKeywords {

	private static final String validate_SupplierTableDataExist = "Verify Data exist in table #xpath=//td/div[text()='Supplier']/../../../../../../following-sibling::div//tbody[@role='presentation']/tr";
	private static final String glyphicon_SiteNavigation="Glyphicon to open Site Navigation tool #xpath=//a[@class='open-detail']/i";
	private static final String glyphicon_StepBackward="Glyphicon to Step Backword #xpath=//i[contains(@class,'glyphicon-step-backward')]";
	private static final String glyphicon_ChevronLeft="Glyphicon to Step Left once #xpath=//i[contains(@class,'glyphicon-chevron-left')]";
	private static final String glyphicon_ChevronRight="Glyphicon to Step Right once #xpath=//i[contains(@class,'glyphicon-chevron-right')]";
	private static final String glyphicon_StepForward="Glyphicon to Step Forward #xpath=//i[contains(@class,'glyphicon-step-forward')]";
	private static final String text_SupplierInSiteNavigation="\"Supplier\" value #xpath=//label[normalize-space(text())='Supplier:']/following-sibling::span[contains(@class,'ng-binding')]";
	private static final String text_SiteInSiteNavigation="\"Site\" value #xpath=//div[normalize-space(text())='Site Code:']/span[contains(@class,'ng-binding')]";
	private static final String clickFirstRowInGridSupplierMaster="First row in Grid Supplier Master Query page #xpath=//div[@id='smListGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[1]";
	private static final String verify_SiteNavigationDisplay="Site Navifation tool #xpath=//h4[@class='page-title']/div/p[contains(text(),'MRP Status:')]";
	private static final String verify_SupplierWithIconInSiteNavigation="Supplier with icon in Site navigation #xpath=//label[contains(text(),'Supplier:')]/preceding-sibling::span/img";
	private static final String btn_Export="Export button #xpath=//i[contains(@class,'dx-icon-export-to')]";
	private static final String btn_ExportAllData="Export All Data #xpath=//span[text()='Export all data']";
	private static final String btn_ExportSelectedData="Export Selected Data #xpath=//span[text()='Export selected rows']";

	public QueryPage(BaseClass obj) {
		super(obj);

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
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void enterDatainInputBox(String id, String inputData) {
		try {
			String textbox = "Textbox#xpath=//div[@id='"+id+"']//input[@type='text']";
			typeIn(textbox, inputData);

		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}


	public void verifyGridContainingData(String fieldName, String id) {
		try {

			String gridRow = "grid data is present#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]";
			if (isElementPresent(gridRow)) {
				testStepPassed("Internal User is allow to query recored by using "+fieldName+"");

			} else {
				testStepFailed("Internal User is not allow to query recored by using "+fieldName+"");



			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

//	public void verifyDropdownValueisVisible() {
//		try {
//
//			String dropdown = "Dropdown#xpath=//div[@class='col-xs-12']/select/option";
//			List <>
//		}
//		catch(Exception e) {
//			e.printStackTrace();
//		}
//		
//	}

	public void verifyValuesInTableExist()
	{
		try {
			waitTime(5);
			if(isElementPresent(validate_SupplierTableDataExist)) {
				testStepPassed("Values present in Supplier table :"+driver.findElementsByXPath("//td/div[text()='Supplier']/../../../../../../following-sibling::div//tbody[@role='presentation']/tr").size());
			}
			else {
				testStepFailed("Values in supplier table is empty");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Values in supplier table is empty");
			e.printStackTrace();
		}
	}

	public int retrieveColumnPositionInSupplierTable(String columnName) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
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


	public int retrieveNonZeroValueInSupplierTable(String columnName,int columnIndex) {
		int rowValue=0;
		try {
			int listIteration=0;
			String xpathselectedRowValue="//div[@id='smListGridContainer']//tr[contains(@class,'dx-data-row')]/td["+columnIndex+"]";
			List<WebElement> selectedRowValue=driver.findElementsByXPath(xpathselectedRowValue);
			for(listIteration=0;listIteration<selectedRowValue.size();listIteration++) {
				System.out.println(selectedRowValue.get(listIteration).getText());
				if(selectedRowValue.get(listIteration).getText().equalsIgnoreCase(" ")) {
					continue;
				}
				else if(Double.parseDouble(selectedRowValue.get(listIteration).getText())!=0) {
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


	public String retrieveValueInSupplierTable(String columnName,int columnIndex) {
		String cellValue=null;
		try {
			String xpathselectedRowValue="//div[@id='smListGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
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


	public void clickSpecificRowDataInGridTable(int rowToBeSelect)
	{
		try {
			String xpathSpecifiedRow="\""+rowToBeSelect+"\" row in Grid Supplier Master Query page #xpath=//div[@id='smListGridContainer']//tr[contains(@class,'dx-data-row')]["+rowToBeSelect+"]/td[1]";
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


	public void clickFirstDataInGridTable()
	{
		try {
			testStepInfo("[Start]: "+getMethodName());
			if(isElementPresent(clickFirstRowInGridSupplierMaster)) {
				clickOn(clickFirstRowInGridSupplierMaster);
			}
			else {
				testStepFailed("Data in grid Supplier Master is fail to display");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Data in grid Supplier Master is fail to display");
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public String[] retrieveGroupOfValuesInSupplierTable(String columnName,int columnIndex, int numberOfData) {
		String[] specificColumnValues = new String[numberOfData];
		try {
			int gridIteration=0;
			String xpathselectedRowValue="//div[@id='smListGridContainer']//tr[contains(@class,'dx-data-row')]/td["+columnIndex+"]";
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
			// TODO: handle exception
			e.printStackTrace();
		}
		return specificColumnValues;
	}

	public void selectDescriptionDropDownForSRCategory(String optionDescriptionValue) {
		try {
			if(isElementPresent("Description for SR Category #xpath=//div[@class='col-xs-12']/select")) {
				Select labelSRCategory=new Select(driver.findElement(By.xpath("//div[@class='col-xs-12']/select")));
				labelSRCategory.selectByValue("string:"+optionDescriptionValue);
				testStepPassed("Select \""+optionDescriptionValue+"\" Description for SR Category");
			}
			else {
				testStepFailed("Description for SR Category fail to display");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void clickGlyphiconToOpenSiteNavigationTool()
	{
		try {
			if(isElementPresent(glyphicon_SiteNavigation)) {
				clickOn(glyphicon_SiteNavigation);
			}
			else {
				testStepFailed("Glyphicon to open Site Navigation tool is fail to display in Query page");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void clickGlyphiconToStepBackward()
	{
		try {
			if(isElementPresent(glyphicon_StepBackward)) {
				clickOn(glyphicon_StepBackward);
			}
			else {
				testStepFailed("Glyphicon to Step Backward fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void clickGlyphiconToStepForward()
	{
		try {
			if(isElementPresent(glyphicon_StepForward)) {
				clickOn(glyphicon_StepForward);
			}
			else {
				testStepFailed("Glyphicon to Step Forward fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void clickGlyphiconToStepLeftOnce()
	{
		try {
			if(isElementPresent(glyphicon_ChevronLeft)) {
				clickOn(glyphicon_ChevronLeft);
			}
			else {
				testStepFailed("Glyphicon to Step Left for one time is fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void clickGlyphiconToStepRightOnce()
	{
		try {
			if(isElementPresent(glyphicon_ChevronRight)) {
				clickOn(glyphicon_ChevronRight);
			}
			else {
				testStepFailed("Glyphicon to Step Right for one time is fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public String getSupplierInSiteNavigationTool()
	{
		String textSupplierName=null;
		try {
			if(isElementPresent(text_SupplierInSiteNavigation)) {
				textSupplierName=getAttributeValue(text_SupplierInSiteNavigation, "innerHTML");
				testStepPassed("\"Supplier\" value :\""+textSupplierName+"\" in Site Navigation tool");
			}
			else {
				testStepFailed("\"Supplier\" text field in Site Navigation tool is fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return textSupplierName;
	}

	public String getSiteInSiteNavigationTool()
	{
		String textSiteName=null;
		try {
			if(isElementPresent(text_SiteInSiteNavigation)) {
				textSiteName=getAttributeValue(text_SiteInSiteNavigation, "innerHTML");
				testStepPassed("\"Site\" value :\""+textSiteName+"\" in Site Navigation tool");
			}
			else {
				testStepFailed("\"Site\" text field in Site Navigation tool is fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return textSiteName;
	}

	public void verifySiteNavigationPresent() {
		try {
			if(isElementPresent(verify_SiteNavigationDisplay)) {
				testStepPassed("Site Navigation tool display in Query page");
			}
			else {
				testStepFailed("Site Navigation tool fail to display in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void verifySupplierWithIconInSiteNavigationPresent() {
		try {
			if(isElementPresent(verify_SupplierWithIconInSiteNavigation)) {
				testStepPassed("Supplier with icon display under Site Navigation tool in Query page");
			}
			else {
				testStepFailed("Supplier with icon fail to display under Site Navigation tool in Query pagee");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void validateSiteNavigationRefresh(int numberOfIteration) {
		try {
			boolean flagRefresh=false;
			String previousValue=null;
			String currentValue=null;
			int iterRefresh=0;
			for(iterRefresh=0;iterRefresh<numberOfIteration;iterRefresh++) {
				currentValue=getSupplierInSiteNavigationTool();
				testStepInfo("Site value:"+currentValue+" for number of Right click: "+(iterRefresh+1)+" from initial");
				if(iterRefresh!=0 && !(previousValue.equals(currentValue))) {
					flagRefresh=true;
				}
				clickGlyphiconToStepRightOnce();
				waitTime(1);
				previousValue=currentValue;
			}
			if(flagRefresh) {
				testStepPassed("Site Navigation tool refreshes while Right shift button is clicked for "+numberOfIteration+" hit");
			}
			else {
				testStepFailed("Site Navigation tool fail to refresh while Right shift button is clicked for "+numberOfIteration+" hits");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}

	public void validateSiteNavigationIsNotFocus()
	{
		try {
			String prevTextSupplier=null,newTextSupplier=null;
			String prevTextSiteCode=null,newTextSiteCode=null;
			prevTextSupplier=getSupplierInSiteNavigationTool();
			prevTextSiteCode=getSiteInSiteNavigationTool();
			clickGlyphiconToStepForward();
			newTextSupplier=getSupplierInSiteNavigationTool();
			validateActualWithExpected(prevTextSupplier, newTextSupplier);
			newTextSiteCode=getSiteInSiteNavigationTool();
			validateActualWithExpected(prevTextSiteCode, newTextSiteCode);
			clickGlyphiconToStepLeftOnce();
			newTextSupplier=getSupplierInSiteNavigationTool();
			validateActualWithExpected(prevTextSupplier, newTextSupplier);
			newTextSiteCode=getSiteInSiteNavigationTool();
			validateActualWithExpected(prevTextSiteCode, newTextSiteCode);
			clickGlyphiconToStepRightOnce();
			newTextSupplier=getSupplierInSiteNavigationTool();
			validateActualWithExpected(prevTextSupplier, newTextSupplier);
			newTextSiteCode=getSiteInSiteNavigationTool();
			validateActualWithExpected(prevTextSiteCode, newTextSiteCode);
			clickGlyphiconToStepBackward();
			newTextSupplier=getSupplierInSiteNavigationTool();
			validateActualWithExpected(prevTextSupplier, newTextSupplier);
			newTextSiteCode=getSiteInSiteNavigationTool();
			validateActualWithExpected(prevTextSiteCode, newTextSiteCode);
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}


	public void clickExportButton()
	{
		try {
			testStepInfo("[Start]: "+getMethodName());
			if(isElementPresent(btn_Export)) {
				clickOn(btn_Export);
			}
			else {
				testStepFailed("\"Export\" button fail to display in Query page");
			}
		}
		catch (Exception e) {
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickExportAllDataButton()
	{
		try {
			testStepInfo("[Start]: "+getMethodName());
			if(isElementPresent(btn_ExportAllData)) {
				clickOn(btn_ExportAllData);
			}
			else {
				testStepFailed("\"Export all data\" button fail to display under \"Export\" button in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void clickExportSelectedDataButton()
	{
		try {
			if(isElementPresent(btn_ExportSelectedData)) {
				clickOn(btn_ExportSelectedData);
			}
			else {
				testStepFailed("\"Export selected rows\" button fail to display under \"Export\" button in Query page");
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
}
