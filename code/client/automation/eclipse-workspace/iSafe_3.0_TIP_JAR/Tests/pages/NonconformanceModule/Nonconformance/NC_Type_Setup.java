package pages.NonconformanceModule.Nonconformance;

import java.util.List;


import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class NC_Type_Setup extends ApplicationKeywords{

	public NC_Type_Setup (BaseClass obj) {
		super(obj);
	}
	private static final String btn_new = "Add Letter#xpath=//div[@id='NCDiscrepancyParentId']//button[contains(@ng-click,'Add')]";
	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String defectCodeRelationTable = "List Table Rows of defect code relation tab#xpath=//nctypesetupdefectcoderelation//div[@class='dx-datagrid-content']//tbody/tr";
	private static final String deleteBtnDefectCodeRelationTab = "Delete Button of defect code relation tab#xpath=//nctypesetupdefectcoderelation//button[@title = 'Delete']";
	private static final String saveBtnDefectCodeRelationTab = "Save Button of defect code relation tab#xpath=//nctypesetupdefectcoderelation//button[@title = 'Save']";
	private static final String addBtnDefectCodeRelationTab = "Add Button of defect code relation tab#xpath=//nctypesetupdefectcoderelation//div[@class='pull-right']//button[@title = 'New']";
	private static final String selectDropdownDefectCodeRelationTab = "Dropdown Option of defect code relation tab#xpath=//nctypesetupdefectcoderelation//div[@class='dx-datagrid-content']//tbody/tr/td";
	
	private static final String dispositionCodeRelationTable = "List Table Rows of disposition code relation tab#xpath=//nctypesetupdispcoderelation//div[@class='dx-datagrid-content']//tbody/tr";
	private static final String deleteBtnDispositionCodeRelationTab = "Delete Button of disposition code relation tab#xpath=//nctypesetupdispcoderelation//button[@title = 'Delete']";
	private static final String saveBtnDispositionCodeRelationTab = "Save Button of disposition code relation tab#xpath=//nctypesetupdispcoderelation//button[@title = 'Save']";
	private static final String addBtnDispositionCodeRelationTab = "Add Button of disposition code relation tab#xpath=//nctypesetupdispcoderelation//div[@class='pull-right']//button[@title = 'New']";
	private static final String selectDropdownDispositionCodeRelationTab = "Dropdown Option of disposition code relation tab#xpath=//nctypesetupdispcoderelation//div[@class='dx-datagrid-content']//tbody/tr/td";
	
	private static final String openCloseAdminPaneAnchorBtn = "Side Pane Open Close Button#id=openCloseAdminPaneAnchor";
	private static final String rightPaneDroplocation = "Drop location#xpath=//div[@class='tipitem ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty']";
	private static final String leftPaneDroplocation = "location#xpath=//div[@class='tipitem margin-betn-divs ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty'][1]";

	public static final String divIDApprovalGroupGrid = "approvalGroupNcTypeListGridContainer";
	public static final String divIDdefectCodeListGridContainer = "defectCodeListGridContainer";
	public static final String divIDncTypeListGridContainer = "ncTypeListGridContainer";
	public static final String divIDPageContent = "pageContent";

	//Tab names
	public static final String UIConfigurationTab = "UI Configuration";

	//Field Names
	public static final String partRevisionField = "Part Revision";

	//Label UI configuration icons
	public static final String lockIcon = "lock";

	//Button names
	public static final String saveButton = "Save";

	public void setLabelVerifications(String table,String labelName,String iconName)
	{
		String statusOfIcon = "inactive";
		boolean labelconfirmation = false;
		boolean labelMandatoryConfiramation = false;

		String labelCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']";

		if(isElementPresent(labelCheck))
		{
			testStepPassed(""+labelName+" is Present");
			labelconfirmation = true;
		}
		else
		{
			testStepFailed("Label is missing");
		}
		if(labelconfirmation = true)
		{ //eye //active
			String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope "+statusOfIcon+"')]";
			if(isElementPresent(labelMandatoryCheck))
			{
				labelMandatoryConfiramation = true;
			}
			else {
				testStepFailed("Mandatory Icon is not Present");
			}
			if(labelMandatoryConfiramation = false)
			{
				clickOn(labelMandatoryCheck);
			}

		}
	}

	/***
	 * Click on the Select Label UI Configuration Icons
	 * @param labelName label name
	 * @param iconName icon name
	 */
	public void SelectLabelUIConfigurationMIcons(String labelName,String iconName)
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String labelMandatoryCheck = "'" + labelName + "'label icon locator #xpath=//label[normalize-space()='" + labelName + "']/../..//i[contains(@class,'fa fa-"+iconName+" ng-scope')]";
			String existingfieldValue = waitAndGetElementByPresence(labelMandatoryCheck,0).getAttribute("class");
			if(existingfieldValue.equals("fa fa-" + iconName + " ng-scope active"))
			{
				testStepPassed("'" + iconName + " icon is already checked for '"+labelName+"' field");
			}
			else if(existingfieldValue.equals("fa fa-" + iconName + " ng-scope inactive"))
			{
				clickOnElement(labelMandatoryCheck, true, false);
				testStepPassed("'" + iconName + " icon is successfully checked for '"+labelName+"' field");
			}
			else
			{
				testStepFailed("'"+iconName+"' icon is missing for '"+labelName+"' field");
			}
		}
		catch (Exception e) {
			testStepFailed("Failed to change'"+iconName+"' icon for '"+labelName+"' field");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click on the deSelect Label UI Configuration Icons
	 * @param labelName label name
	 * @param iconName icon name
	 */
	public void deSelectLabelUIConfigurationMIcons(String labelName,String iconName)
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String labelMandatoryCheck = "'" + labelName + "'label icon locator #xpath=//label[normalize-space()='" + labelName + "']/../..//i[contains(@class,'fa fa-"+iconName+" ng-scope')]";
			String existingfieldValue = waitAndGetElementByPresence(labelMandatoryCheck,0).getAttribute("class");
			System.out.println("Class: "+existingfieldValue);
			if (existingfieldValue.equals("fa fa-" + iconName + " ng-scope inactive")) {
				testStepPassed("'" + iconName + "' icon is already unchecked for '"+labelName+"' field");
			}
			else if (existingfieldValue.equals("fa fa-" + iconName + " ng-scope active")) {
				clickOnElement(labelMandatoryCheck, true, false);
				testStepPassed("'" + iconName + "' icon is successfully unchecked for '"+labelName+"' field");
			}
			else{
				testStepFailed("'"+iconName+"' icon is missing for '"+labelName+"' field");
			}
		}
		catch (Exception e) {
			testStepFailed("Failed to change'"+iconName+"' icon for '"+labelName+"' field");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Click on the warningkOk button
	 */
	public void warningkOk()
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String warningOk = "Warning Ok #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-dialog']//button[@ng-click='vm.warningClickOk()']";
			clickOnElement(warningOk, false, true);
		}
		catch (Exception e) {
			testStepFailed("Failed to click Warning");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	/***
	 * type some text in text field for NC module 
	 * Updated on 25-06-2019
	 * @param labelName
	 * @param uisortableValue
	 * @param inputValue
	 */
	public void typeInputLabel(String labelName , String uisortableValue , String inputValue)
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			setValueInToElement(inputField, inputValue, false);
			testStepPassed("Successfully Enter the Value in the Input Field for '" + labelName + "'");
		}
		catch (Exception e) {
			testStepFailed("Failed to Enter the Value in the Input Field for '" + labelName + "'");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	
	/***
	 * Find the field with the label name and verify whether it is mandatory or not 
	 * Updated on 15-09-2019
	 * @param labelName
	 */
	@SuppressWarnings("finally")
	public boolean labelFieldMandatoryVerifications(String labelName)
	{
		boolean labelIsMandatory = true;
		testStepInfo("[Start]: "+getMethodName());
		try {

			String labelCheck = ""+labelName+"+ check #xpath=//label[text()='"+labelName+"']/parent::div/span[@class='required']";
			moveToTheElement("//label[normalize-space()='" + labelName + "']");
			if(isElementPresent(labelCheck))
			{
				testStepPassed(""+labelName+" is Mandatory as Excepted");
			}
			else
			{
				labelIsMandatory = false;
				testStepFailed(""+labelName+" Label is not Mandatory");
			}
		}
		catch (Exception e) {
			testStepFailed("Fails to check Mandatory Fields");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
			return labelIsMandatory;
		}
	}

	public void labelDropdownSelection(String labelName , String uisortableValue,int dropdownIndex){
		try {
			WebElement dropDown = driver.findElement(By.xpath("//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div//select"));
			org.openqa.selenium.support.ui.Select dropDownValue  = new org.openqa.selenium.support.ui.Select(dropDown);
			dropDownValue.selectByIndex(dropdownIndex);
			testStepPassed("Dropdown Value Selected");
		} catch (Exception e) {
			testStepFailed("Failed to select DropDownvalue in "+labelName);
		}
	}
	
	public void ClickYesorNo(String value)
	{
		String status = "#xpath=//div[@id='warnOnUnSavedData']//button/div[text()='"+value+"']";
		try
		{
			if(isElementPresent(status))
			{
				clickOn(status);
				testStepPassed(value+" is Clicked");
			}else
			{
				testStepFailed("Failed to click "+value);
			}
		}catch (Exception e) {
			testStepFailed("Failed to click "+value);
		}
	}

	public void UncheckbeforeProcessingFollowingStatus(String groupBoxValue,String mandatoryCheckBox) {
		try {
			String setMandatoryFieldGroupBoxisCheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input";
			WebElement checkbox = waitAndGetElementByPresence(setMandatoryFieldGroupBoxisCheck, 0);
			if(!(checkbox.isSelected()))
			{
				testStepInfo(mandatoryCheckBox+ " is Already UnChecked");
			}else
			{
				clickOnElement(setMandatoryFieldGroupBoxisCheck, true, false);
				testStepPassed("Successfully Unchecked "+mandatoryCheckBox);
			}

		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed to uncheck"+mandatoryCheckBox);
		}
	}

	public void checkbeforeProcessingFollowingStatus(String groupBoxValue,String mandatoryCheckBox)//Status NEW
	{
		try {
			String setMandatoryFieldGroupBoxisCheck = " "+groupBoxValue+ "GroupBox #xpath=//legend[@class='scheduler-border ng-binding' and text()='"+groupBoxValue+"']/parent::fieldset//label[text()='"+mandatoryCheckBox+"']/../input"; //cont /../input
			WebElement checkbox = waitAndGetElementByPresence(setMandatoryFieldGroupBoxisCheck, 0);
			if(checkbox.isSelected())
			{
				testStepInfo(mandatoryCheckBox+ " is Already Checked");
			}else
			{
				clickOnElement(setMandatoryFieldGroupBoxisCheck, true, false);
				testStepPassed("Successfully Checked "+mandatoryCheckBox);
			}

		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed to Check"+mandatoryCheckBox);
		}
	}

	public void verifyinputFieldData(String labelName , String uisortableValue , String inputValue)
	{
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			String fieldValue = findWebElement(inputField).getAttribute("value");
			if(fieldValue.equalsIgnoreCase(inputValue)){
				testStepPassed(""+fieldValue+" is Displayed in "+labelName+"");
			}
			else {
				testStepFailed(""+fieldValue+" is not Displayed in "+labelName+"");
			}
		}
		catch (Exception e) {
			testStepFailed("Failed to Enter the Value in the Input Field");
			// TODO: handle exception
		}
	}
	
	public void checkorUnchecktheLabel(String labelName,String uisortableValue,String checkorUncheck)
	{
		try {
			String uncheck = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input[contains(@class,'ng-empty')]/../input |//div[@ui-sortable='vm.sortableOptionssortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea[contains(@class,'ng-empty')]/../textarea";
			String check = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input[contains(@class,'ng-not-empty')]/../input |//div[@ui-sortable='vm.sortableOptionssortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea[contains(@class,'ng-not-empty')]/../textarea";
			String value = checkorUncheck.toLowerCase();
			switch (value) {
			case "check" :
				try {
					if(isElementPresent(check))
					{
						testStepInfo(labelName+ " is Already Checked");
					}else
					{
						clickOn(uncheck);
						testStepPassed("Successfully Checked "+labelName);
					}

				} catch (Exception e) {
					// TODO: handle exception
					testStepFailed("Failed to Check"+labelName);
				}
				break;
			case "uncheck" :
				try {
					if(isElementPresent(uncheck))
					{
						testStepInfo(labelName+ " is Already Unchecked");
					}else
					{
						clickOn(check);
						testStepPassed("Successfully Checked "+labelName);
					}

				} catch (Exception e) {
					// TODO: handle exception
					testStepFailed("Failed to Check"+labelName);
				}
				break;
			default:
				break;
			}
		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Failed to check the Label");
		}
	}
	
	public void clickOnNcTypeOkButton(String buttonName) {
		try {
			String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/parent::div/div[@class='modal-footer']/button[text()='"+buttonName+"']";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
			} else {
				testStepFailed("[" + buttonName + "] button is not available");
			}
		} catch (Exception e) {
			testStepFailed("Click on button [" + buttonName + "]");
		}

	}
	
	public void clickOnTripleDot(String fieldLabel) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String tripleDot = "Triple Dot#xpath=//label[text()='"+fieldLabel+"']/following-sibling::input/parent::div/span/i[@class='fa fa-ellipsis-v']";
			clickOnElement(tripleDot, false, true);
			testStepPassed(fieldLabel+" input field triple dot is clicked");
		}
		catch (Exception e) {
			testStepFailed(e.getMessage());
			testStepFailed("No any triple dot is available for "+fieldLabel+"");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	public void enterFindForminputData(String findformID,String fieldName, String inputData) {
		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//div[@id='"+findformID+"']//label[text()='"+fieldName+"']/../following-sibling::div//input[@type='text']";
			typeIn(fieldXpath, inputData);

		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
		}
	}
	
	public void clickOnfirstRowinFindForm(String findformId, int index) {
		String table = "Table#xpath=//div[@id='"+findformId+"']";
		try {
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
			String tablefirstRow = "Table Row#xpath=//div[@id='"+findformId+"']//tr[contains(@class,'dx-data-row')]["+index+"]/td[2]";
			if(isElementDisplayed(tablefirstRow)) {
				clickOnSpecialElement(tablefirstRow);
				testStepPassed("Table First row is clicked");
			}
			else {
				testStepFailed("No any expected row is displayed in findform");
			}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
	
	public void clickOnfirstRowinFindForm(String findformId) {
		String table = "Table#xpath=//div[@id='"+findformId+"']";
		try {
			List < WebElement > tableRows = getTableRows(table, tableRow);
			if (!tableRows.isEmpty()) {
			String tablefirstRow = "Table Row#xpath=//div[@id='"+findformId+"']//tr[contains(@class,'dx-data-row')][1]/td[2]";
			if(isElementDisplayed(tablefirstRow)) {
				clickOnSpecialElement(tablefirstRow);
				testStepPassed("Table First row is clicked");
			}
			else {
				testStepFailed("No any expected row is displayed in findform");
			}
			} else {
				testStepFailed("No data present in the column");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}
	}
		
	public void clickOnAddLetter() {
		try {
			clickOn(btn_new);
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
	}

	public void getTextFieldValue(String labelName , String uisortableValue , String expectedValue) {
		try {
			WebElement element= driver.findElement(By.id("//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea"));  
			 String val=element.getAttribute("innerText");
			 if(expectedValue.contains(val)) {
				 testStepPassed("Successfully verified that the given value is present");
			 }else {
				 testStepFailed("Failed to verify whether the given value is present");
			 }
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
	}
	
	public void subTabCodeUsage(String subTabName)
	{
		testStepInfo("[Start]: "+getMethodName());
		String subTab =""+subTabName+" #xpath=//nctypesetup[@class='ng-scope ng-isolate-scope']/div[@class='white-bk']/div/ui-view//a[normalize-space()='" + subTabName + "']";
		try {
			clickOnElement(subTab, true, true);
			testStepPassed("Successfully clicked on the '"+subTabName+"' sub-tab");
		} catch (Exception e) {
			testStepFailed("Failed to click on the '"+subTabName+"' sub-tab");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyUserCanAllowEditinSPR(String labelName , String uisortableValue,String fieldValue, String existingFieldValue) {
		try {
	
			typeInputLabel(labelName, uisortableValue, fieldValue);
			if(!existingFieldValue.equalsIgnoreCase(fieldValue)) {
				testStepPassed("Portal user can allow to edit in SPR process");

			}
			else {
				testStepFailed("Portal user can't allow to edit in SPR process");
			}
		} catch (Exception e) {
			testStepFailed("Failed to select DropDownvalue in "+labelName);
		}
		
	}
	
	/***
	 * find the field value 
	 * 
	 * @param labelName
	 * @param uisortableValue
	 * @return
	 */
	public String existingFieldValue(String labelName , String uisortableValue) {
		String existingfieldValue = null;
		try {
			
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			existingfieldValue = findWebElement(inputField).getAttribute("value");
			if(isElementDisplayed(inputField)) {
				testStepPassed(existingfieldValue+" value is already displayed in "+labelName+" field");
			}
			else {
				testStepFailed(existingfieldValue+" value is not displayed in "+labelName+" field");
			}
		} catch (Exception e) {
			testStepFailed("No any "+labelName+" field is displayed in this page");
		}
		return existingfieldValue;

	}
	
	/***
	 * Verify the field value with the actual value
	 * 
	 * @param labelName
	 * @param uisortableValue
	 * @param actualValue
	 * @return
	 */
	public String getExistingFieldValue(String labelName , String uisortableValue, String actualValue) {
		String existingfieldValue = null;
		try {
			String inputField = ""+labelName+" #xpath=//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/input |//div[@ui-sortable='vm.sortableOptions"+uisortableValue+"']//following-sibling::label[text()='"+labelName+"']/parent::div/textarea";
			existingfieldValue = findWebElement(inputField).getAttribute("value");
			
			if(actualValue.contentEquals(existingfieldValue)){
				testStepPassed(existingfieldValue+" value matched with the actual value and displayed in "+labelName+" field");
			}
			else {
				testStepFailed(existingfieldValue+" value is not matched with the actual value or not displayed in "+labelName+" field");
			}
		} catch (Exception e) {
			testStepFailed("No any "+labelName+" field is displayed in this page");
		}
		return existingfieldValue;

	}
	
	/***
	 * Get the list of Label name visible in UI Configuration Page.
	 *
	 * @param table
	 * @return labelsUIConfig
	 */
	public String[] listOfVisibleLabelsUIConfiguration(String table) {
		try {
			String divCheck = "Grab all div elements under Config View #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']/div";			
			if(isElementPresent(divCheck))
			{
				testStepPassed(""+table+" is Present");
				List<WebElement> labels = findWebElements(divCheck);
				int countLabel = labels.size();
				String[] labelsUIConfig= new String[countLabel];
				int temp = 1;
				for (WebElement webElement : labels) {
					if(temp == (countLabel))
						break;
					String labelCheck = "Grab all label elements under Config View #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']/div[" + temp + "]/tipqaui/div/div/div/label";
					labelsUIConfig[temp] = findWebElement(labelCheck).getText();
					temp = temp + 1;					
				}
//				for(String tempLabel : labelsUIConfig)
//					writeToLogFile("Info", tempLabel);
				return labelsUIConfig;
			}
			else
			{
				testStepFailed("Label is missing");
			}
		}
		catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed in UnSelecting Mandatory Label Icon");
		}
		return null;
	}
	
	/***
	 * Get the list of Label name visible in NC Module Page.
	 * 
	 * @param table
	 * @return
	 */
	public String[] listOfVisibleLabelsNCModule(String table) {
		try {
			String divCheck = "Grab all div elements under Config View #xpath=//div[@id ='tab_identification']//div[@ui-sortable='vm.sortableOptions"+table+"']/div";			
			if(isElementPresent(divCheck))
			{
				testStepPassed(""+table+" is Present");
				List<WebElement> labels = findWebElements(divCheck);
				int countLabel = labels.size();
				String[] labelsUIConfig= new String[countLabel];
				int temp = 1;
				for (WebElement webElement : labels) {
					if(temp == (countLabel))
						break;
					String labelCheck = "Grab all label elements under Config View #xpath=//div[@id ='tab_identification']//div[@ui-sortable='vm.sortableOptions"+table+"']/div[" + temp + "]/tipqaui/div/div/div/label";
					labelsUIConfig[temp] = findWebElement(labelCheck).getText();
					temp = temp + 1;
				}
				return labelsUIConfig;
			}
			else
			{
				testStepFailed("Label is missing");
			}
		}
		catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Failed in UnSelecting Mandatory Label Icon");
		}
		return null;
	}
	
	/***
	 * Verify the field value between UI Config list and NC Module list
	 * 
	 * @param uiConfigLabel
	 * @param ncModuleLabel
	 */
	public void verifyVisibleListsFromTwoString(String[] uiConfigLabel, String[] ncModuleLabel) {
		int result = 1;
		try {
			for(String labels : uiConfigLabel)
			{
				if (labels != null) {

					for(String subLabels : ncModuleLabel)
					{
						if(subLabels != null)
						{
							result = labels.compareTo(subLabels);
							if(result == 0)
							{
								break;
							}
						}
					}
					if(result == 0)
					{
						testStepPassed("Label is found on NC module: " + labels);
					}
					else
					{
						testStepFailed("Label is missing on NC module: " + labels);
					}
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Label is missing on NC module");
		}
	}
	
	/***
	 * Check the checkbox for NC type activation tab
	 * @param legendTitleName
	 * @param checkboxName
	 */
	public void checkNCTypeActivationTabCheckbox(String legendTitleName, String checkboxName) {
		try {
			String checkbx_Btn = "Check box name in activation tab#xpath=//legend[@title='" + legendTitleName + "']//..//label[text()='"+checkboxName+"']//..//input";
			if(!isCheckBoxSelected(checkbx_Btn))
			{
				clickOn(checkbx_Btn);
				testStepInfo(checkboxName + " Checkbox is clicked");
			}
			else 
			{
				testStepInfo(checkboxName + " Checkbox is already selected");
			}
		}catch(Exception e) {
			e.getMessage();
			testStepFailed("Checkbox not found.");
		}
	}
	
	/***
	 * Uncheck the checkbox for NC type activation tab
	 * @param legendTitleName
	 * @param checkboxName
	 */
	public void uncheckNCTypeActivationTabCheckbox(String legendTitleName, String checkboxName) {
		try {
			waitTime(2);
			String checkbx_Btn = "Check box name in activation tab#xpath=//legend[@title='" + legendTitleName + "']//..//label[text()='"+checkboxName+"']//..//input";
			if(isCheckBoxSelected(checkbx_Btn))
			{
				clickOn(checkbx_Btn);
				testStepInfo(checkboxName + " Checkbox is clicked to uncheck.");
			}
			else 
			{
				testStepInfo(checkboxName + " Checkbox is already unchecked");
			}
		}catch(Exception e) {
			e.getMessage();
			testStepFailed("Checkbox not found.");
		}
	}
	
	/***
	 * Enable or disable Specific field by drag and drop
	 * @param fieldName
	 * @param enableField
	 */
	public void enableDisableFieldByDragAndDrop(String fieldName, boolean enableField) {
		testStepInfo("[Start]: "+getMethodName());
		String fieldXpath = ""+fieldName+"#xpath=//label[normalize-space()= '" + fieldName + "']";
		try {
			clickOn(openCloseAdminPaneAnchorBtn);
			if (waitForElementToBeVisible(fieldXpath, 60)) {
				moveToElement(fieldXpath);
				if (enableField) {
					dragAndDrop(fieldXpath, leftPaneDroplocation);
				}
				else {
					dragAndDrop(fieldXpath, rightPaneDroplocation);
				}
				testStepPassed("Drag and drop performed");
			} else {
				testStepFailed("Drag and drop not performed");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}
	
	/***
	 * Delete All data from code relation table
	 * new implementation 09-07-2019
	 *  
	 */
	public void deleteAllExistingDataFromCodeRelationTable(String codeTabName) {
	   	 try {
	   		String itemCount = "List Table Rows of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//div[@class='dx-datagrid-content']//tbody/tr";
	   		String warningYesButton = "Warning Yes button#xpath=//span[@class='dx-button-text'] [text() = 'Yes']";
	   		String deleteBtnDefectCodeRelationTab = "Delete Button of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//button[@title = 'Delete']";
	   		if(isElementDisplayed(itemCount)){
	   			int itemNumber = findWebElements(itemCount).size() - 2;
	   			for(int i = 0; i < itemNumber; i++)
	   			{
	   				clickOnElement(deleteBtnDefectCodeRelationTab, true, true);
	   				clickOnElement(warningYesButton, true, true);
	   			}
	   			testStepPassed("Clear all data from the table.");
	  		}
	  		else {
	  			testStepFailed("Unable to Clear all data from the table.");  	 			
	 		}
	   	 }catch (Exception e) {
	 			e.printStackTrace();
	 			testStepFailed("Unable to find delete button");
	   	 }
	}
	
	/***
	 * Insert A Test Code 
	 * new implementation 09-07-2019
	 *  
	 */
	public void insertCodeNCType(String codeTabName, String codeName) {
	   	 try {	
	   		String defectedCode = "Option of " + codeTabName + " code #xpath=//div[@class='dx-scrollview-content']//div[@class='dx-item dx-list-item']//div[text()='" + codeName +"']";
	   		String addBtnDefectCodeRelationTab = "Add Button of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//div[@class='pull-right']//button[@title = 'New']";
	   		String selectDropdownDefectCodeRelationTab = "Dropdown Option of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//div[@class='dx-datagrid-content']//tbody/tr/td";
	   		String saveBtnDefectCodeRelationTab = "Save Button of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//button[@title = 'Save']";
	   		if(isElementDisplayed(addBtnDefectCodeRelationTab)){	 
	   			clickOnElement(addBtnDefectCodeRelationTab, true, true);
	   			clickOnElement(selectDropdownDefectCodeRelationTab, true, true);
	   			clickOnElement(selectDropdownDefectCodeRelationTab, false, true);
	   			clickOnElement(defectedCode, true, true);	   			
	   			clickOnElement(saveBtnDefectCodeRelationTab, true, true);
	   			testStepPassed("Able to add new " + codeTabName + " code.");
	  		}
	  		else {
	  			testStepFailed("Unable to add new " + codeTabName + " code.");  	 			
	 		}
	   	 }catch (Exception e) {
	 			e.printStackTrace();
	 			testStepFailed("Unable to find to add new " + codeTabName + " code");
	   	 }
	}
	
	/***
	 * Insert Multiple Test Code 
	 * new implementation 11-07-2019
	 *  
	 */
	public void insertMultipleCodeNCType(String codeTabName, String codeName1, String codeName2) {
	   	 try {	
	   		String targeted1stCodeName = "Option of " + codeTabName + " code #xpath=//div[@class='dx-scrollview-content']//div[@class='dx-item dx-list-item']//div[text()='" + codeName1 +"']";
	   		String targeted2ndCodeName = "Option of " + codeTabName + " code #xpath=//div[@class='dx-scrollview-content']//div[@class='dx-item dx-list-item']//div[text()='" + codeName2 +"']";
	   		String addBtnCodeRelationTab = "Add Button of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//div[@class='pull-right']//button[@title = 'New']";
	   		String selectDropdownFor1stCodeRelationTab = "Dropdown Option of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//div[@class='dx-datagrid-content']//tbody/tr[1]/td";
	   		String selectDropdownFor2ndCodeRelationTab = "Dropdown Option of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//div[@class='dx-datagrid-content']//tbody/tr[2]/td";
	   		String saveBtnCodeRelationTab = "Save Button of " + codeTabName + " code relation tab#xpath=//nctypesetup" + codeTabName + "coderelation//button[@title = 'Save']";
	   		if(isElementDisplayed(addBtnCodeRelationTab)){	 
	   			clickOn(addBtnCodeRelationTab);
	   			clickOn(selectDropdownFor1stCodeRelationTab);
	   			waitForLoadingSpinner(10);
	   			clickOn(selectDropdownFor1stCodeRelationTab);
	   			waitForLoadingSpinner(10);
	   			clickOn(targeted1stCodeName);
	   			waitForLoadingSpinner(10);
	   			clickOn(saveBtnCodeRelationTab);
	   			waitForLoadingSpinner(10);
	   			testStepPassed("Able to add new " + codeTabName + " code.");
	  		}
	  		else {
	  			testStepFailed("Unable to add new " + codeTabName + " code.");  	 			
	 		}
	   		if(isElementDisplayed(addBtnCodeRelationTab)){	 
	   			clickOn(addBtnCodeRelationTab);
	   			clickOn(selectDropdownFor2ndCodeRelationTab);
	   			waitForLoadingSpinner(10);
	   			clickOn(selectDropdownFor2ndCodeRelationTab);
	   			clickOn(targeted2ndCodeName);	   			
	   			clickOn(saveBtnCodeRelationTab);
	   			testStepPassed("Able to add new " + codeTabName + " code.");
	  		}
	  		else {
	  			testStepFailed("Unable to add new " + codeTabName + " code.");  	 			
	 		}
	   	 }catch (Exception e) {
	 			e.printStackTrace();
	 			testStepFailed("Unable to find to add new " + codeTabName + " code");
	   	 }
	}

	/***
	 * Select/Deselect checkbox with checkbox name
	 * @param checkboxName
	 * @param selectStatus
	 */
	public void verifySelectDeselectCheckboxInNCSetup(String checkboxName, boolean selectStatus) {
		testStepInfo("[Start]: "+getMethodName());
		boolean flag = false;
		WebElement checkbox = null;
		try {
			String checkbox_locator = checkboxName+"Checkbox in NC Type Setup#xpath=//label[normalize-space()=\"" + checkboxName + "\"]/..//input[@type='checkbox']";
			checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
			if (checkbox.isSelected() == selectStatus) {
				if (checkbox.isSelected()) {
					testStepPassed(checkboxName + " Checkbox was already selected");
				}
				else{
					testStepPassed(checkboxName + " Checkbox was already unselected");
				}
			}
			else {
				clickOnElement(checkbox_locator, true, false);
				testStepPassed("Changing Status of "+checkboxName+" Checkbox.");
				flag = true;
			}
			if(flag) {
				waitForLoadingSpinner();
				clickOnConfigurationButton("Save", "pageContent");
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(checkboxName+ " Checkbox is not there");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	/***
	 * Select/Deselect checkbox with checkbox name
	 * @param checkboxName
	 * @param selectStatus
	 */
	public void verifySelectDeselectCheckboxInColumnChooser(String checkboxName, boolean selectStatus) {
		testStepInfo("[Start]: "+getMethodName());
		WebElement checkbox = null;
		try {
			String checkbox_locator = checkboxName+"Checkbox in NC Type Setup#xpath=//span[normalize-space()=\"" + checkboxName + "\"]/../../../div[1]//input";
			String closeColumnChooser = "#xpath=//div[@aria-label='close']";
			checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
			if (checkbox.getAttribute("value").equals("true") == selectStatus) {
				if (checkbox.isSelected()) {
					testStepPassed(checkboxName + " Checkbox was already selected");
				}
				else{
					testStepPassed(checkboxName + " Checkbox was already unselected");
				}
			}
			else {
				clickOnElement(checkbox_locator+"/..//span", true, false);
				testStepPassed("Changing Status of "+checkboxName+" Checkbox.");
			}
			waitForLoadingSpinner();
			clickOnElement(closeColumnChooser, true, false);
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(checkboxName+ " Checkbox is not there");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}
	
	/***
	 * Delete All data from approval group table
	 * new implementation 23-07-2019
	 *  
	 */
	public void deleteAllExistingDataFromApprovalGroupTable() {
	   	 try {
	   		String itemCount = "List Table Rows of approval group tab#xpath=//div[@id='approvalGroupNcTypeListGridContainer']//div[@class='dx-datagrid-content']//tbody//tr";
	   		String warningYesButton = "Warning Yes button#xpath=//span[@class='dx-button-text'] [text() = 'Yes']";
	   		String deleteBtnDefectCodeRelationTab = "Delete Button of approval group tab#xpath=//nctypesetupapprovalgroup//button[@title = 'Delete']";
	   		if(isElementDisplayed(itemCount)){
	   			int itemNumber = findWebElements(itemCount).size() - 1;
	   			for(int i = 0; i < itemNumber; i++)
	   			{
	   				clickOn(deleteBtnDefectCodeRelationTab);
	   				waitForLoadingSpinner(60);
	   				clickOn(warningYesButton);
					waitForLoadingSpinner(60);
	   			}
	   			testStepPassed("Clear all data from the table.");
	  		}
	  		else {
	  			testStepFailed("Unable to Clear all data from the table.");  	 			
	 		}
	   	 }catch (Exception e) {
	 			e.printStackTrace();
	 			testStepFailed("Unable to find delete button");
	   	 }
	}
	
	/***
	 * Insert A Disposition group
	 * new implementation 23-07-2019
	 *  
	 */
	public void insertDispositionCodeAppGroup(String dispositionName, String approvalGroup) {
	   	 try {	
	   		String defectedCode = "Option of approval group #xpath=//div[@class='dx-scrollview-content']//div[@class='dx-item dx-list-item']//div[text()='" + dispositionName +"']";
	   		String addBtnDefectCodeRelationTab = "Add Button of approval tab#xpath=//nctypesetupapprovalgroup//div[@class='pull-right']//button[@title = 'New']";
	   		String selectDropdownDefectCodeRelationTab = "Dropdown Option of approval tab#xpath=//div[@id='approvalGroupNcTypeListGridContainer']//div[@class='dx-datagrid-content']//tbody//tr[1]/td[1]";
	   		String saveBtnDefectCodeRelationTab = "Save Button approval tab#xpath=//nctypesetupapprovalgroup//button[@title = 'Save']";
	   		if(isElementDisplayed(addBtnDefectCodeRelationTab)){	 
	   			clickOn(addBtnDefectCodeRelationTab);
	   			clickOn(selectDropdownDefectCodeRelationTab);
	   			waitForLoadingSpinner(10);
	   			clickOn(selectDropdownDefectCodeRelationTab);
	   			clickOn(defectedCode);	
	   			clickOnApprovalGroupGridFirstRowIcon("Approval Group");
	   			enterFindForminputData("findAssigneeQuery", "Approval Group", approvalGroup);
	   			clickOnConfigurationButton("Query", "findAssigneeQuery");
	   			waitForLoadingSpinner();
	   			clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
	   			clickOn(saveBtnDefectCodeRelationTab);
				waitForLoadingSpinner();
	   			testStepPassed("Able to add new " + dispositionName + " code.");
	  		}
	  		else {
	  			testStepFailed("Unable to add new " + dispositionName + " code.");  	 			
	 		}
	   	 }catch (Exception e) {
	 			e.printStackTrace();
	 			testStepFailed("Unable to find to add new " + dispositionName + " code");
	   	 }
	}

	/***
	 * click On approval group grid first row icon
	 * @param columnName
	 */
	public void clickOnApprovalGroupGridFirstRowIcon(String columnName) {
		clickOnGridColumnFirstRowIcon(divIDApprovalGroupGrid, columnName, false);
	}

	/***
	 * Get column valu from approval group Grid first row
	 * @param columnName
	 */
	public String getColumnValueFromApprovalGroupGrid(String columnName) {
		return getGridColumnValue(divIDApprovalGroupGrid, columnName);
	}

	/***
	 * Select Deselect Checkbox With Handling PopUp Message
	 * @param checkboxName Checkbox name
	 * @param selectStatus Check/Uncheck status
	 * @param yesNoButtonName Warning message Yes No button name
	 * @param divId Yes No button div id
	 */
	public void verifySelectDeselectCheckboxWithHandlingPopUpMessage(String checkboxName, boolean selectStatus, String yesNoButtonName, String divId) {
		testStepInfo("[Start]: "+getMethodName());
		boolean flag = false;
		WebElement checkbox = null;
		try {
			String checkbox_locator = checkboxName+" Checkbox in NC Type Setup#xpath=//label[normalize-space()='" + checkboxName + "']/..//input[@type='checkbox']";
			checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
			if (checkbox.isSelected() == selectStatus) {
				if (checkbox.isSelected()) {
					testStepPassed(checkboxName + " Checkbox was already selected");
				}
				else{
					testStepPassed(checkboxName + " Checkbox was already unselected");
				}
			}
			else {
				clickOnElement(checkbox_locator, true, true);
				testStepPassed("Changing Status of "+checkboxName+" Checkbox.");
				flag = true;
			}
			if(flag) {
				clickOnConfigurationButton(yesNoButtonName, divId);
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(checkboxName+ " Checkbox is not there");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	/***
	 * Setect deselect Defect Code Relation grid column all row checkbox
	 * @param selectStatus
	 */
	public void selectDeselectDefectCodeRelationCodeGridColumnAllRowCheckbox(boolean selectStatus){
		selectDeselectGridColumnAllRowCheckbox(divIDdefectCodeListGridContainer, selectStatus);
	}
}



