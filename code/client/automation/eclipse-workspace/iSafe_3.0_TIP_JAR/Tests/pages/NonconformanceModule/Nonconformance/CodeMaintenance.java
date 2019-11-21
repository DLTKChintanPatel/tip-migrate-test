package pages.NonconformanceModule.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import org.openqa.selenium.WebElement;

public class CodeMaintenance extends ApplicationKeywords {
	
	BaseClass obj;

	//Start: Button names
	public static final String okButton = "Ok";
	public static final String clearButton = "Clear";
	public static final String deleteButton = "Delete";
	public static final String reactivateButton = "Reactivate";
	public static final String addNewButton = "New";
	public static final String saveButton = "Save";
	public static final String yesButton = "Yes";
	//End: Button names

	//End: Field names
	public static final String dispositionCodeLabel = "Disposition Code";
	public static final String descriptionLabel = "Description";
	public static final String commentsLabel = "Comments";
	public static final String taskCodeLabel = "Task Code";
	public static final String dispositionTaskInstructionsLabel = "Disposition Task Instructions";
	//End: Field names

	//Start: Tab names
	public static final String queryTab = "Query";
	public static final String listTab = "List";
	public static final String dispositionCodeTab = "Disposition Code";
	public static final String standardClosureTab = "Standard Closure";
	public static final String standardDispositionTab = "Standard Disposition";
	public static final String taskCodeTab = "Task Code";
	//End: Tab names

    //Start: Checkbox names
    public static final String activeCheckbox = "Active";
    //End: Checkbox names

	//Start: Grid column headers
	public static final String dispositionCodeColumn = "Disposition Code";
	public static final String descriptionColumn = "Description";
	public static final String mrpDispositionCodeColumn =  "MRP Disposition Code";
	public static final String taskCodeColumn = "Task Code";
	//End: Grid column headers

	//Start: divIds
	public static final String divIdPageContent = "pageContent";
	public static final String divIdPrintViewContainer = "print-view-container";
	//End: divIds

	//Start: drop-down names
	public static final String mrpDispositionCodeDropDown = "MRP Disposition Code";
	//End: drop-down names

	//Start: drop-down selections
	public static final String dropDownItemA = "A";
    public static final String dropDownItemD = "D";
	//End: drop-down selections

	//Start: Confirmation messages
	public static final String deleteConfirmationMessage = "Are you sure you wish to delete the selected record?";
	//End: Confirmation messages


	private static final String plusButton = "Button Plus#xpath=//i[@class='glyphicon glyphicon-plus noMargin']//parent::button[@title='New']";
	private static final String saveButtonLocator = "Button Save#xpath=//i[@class='glyphicon glyphicon-ok noMargin']//parent::button[@title='Save']";
	private static final String okButtonLocator = "Button Save#xpath=//button[text() = 'Ok']";
	private static final String divIDTaskCodeGrid = "gridListContainer";
    
    public CodeMaintenance(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Get value from Disposition Code List Grid.
     * @param columnName
     */
    public String getDispositionCodeListGridColumnValue(String columnName) {
        String columnValue = null;
        try {
            columnValue = getGridColumnValue(divIDTaskCodeGrid, columnName);
            testStepPassed("Grid "+columnName+" column value is: "+columnValue+"");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to read "+columnName+" column value");
        }
        return columnValue;
    }
    
    /***
     * Insert a new description code.
     * @param taskCode
     * @param taskDescription
     */
    public void insertATaskCode(String taskCode, String taskDescription) {
        try {
        	String taskCodeTextBox = "Task Code Text Box#xpath=//input[@ng-model = 'vm.record.taskCode']";
        	String taskCodeDescriptionTextBox = "Task Code Description Text Box#xpath=//input[@ng-model = 'vm.record.taskDesc']";
            if(isElementPresent(plusButton)) {
            	findWebElement(plusButton).click();
            	waitForLoadingSpinner(30);
            	typeIn(taskCodeTextBox, taskCode);
            	typeIn(taskCodeDescriptionTextBox, taskDescription);
            	findWebElement(saveButtonLocator).click();
            	waitForLoadingSpinner(30);
            	testStepPassed("New Task Code has been added.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to insert "+taskCode+" into code value");
        }
    }
    
    /***
     * Find task code list if not empty insert a task code
     * 
     */
    public void findTaskCodeListIsEmpty() {
    	try {
    		String tableData = "Table list of TaskCode#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr";
    		findWebElement(okButtonLocator).click();
    		waitForLoadingSpinner(60);
    		waitTime(5);
    		waitForElementToBePresent(tableData, 60);    		
    		int listItem = findWebElements(tableData).size();
    		if(listItem < 2)
    		{
    			insertATaskCode("Testing001", "Enosis Testing");
    			testStepPassed("Task Code list is empty and inserted a task code.");
    		}
    		else
    			testStepPassed("Task Code list is not empty.");
    			
    	}catch(Exception e) {
    		e.printStackTrace();
            testStepFailed("Failed to find empty list.");
    	}
    }
    
    /***
     * Find task code list
     * 
     */
    public String[] getTaskCodeList() {		
    	try {
    		int i = 0;
    		String tableData = "Table list of TaskCode#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr";
    		waitForLoadingSpinner(60);
    		waitTime(5);
    		waitForElementToBePresent(tableData, 60);    		
    		int listItem = findWebElements(tableData).size();
    		String[] taskCodeList = new String[listItem-1];
    		for(i = 0; i < listItem - 1; i++) {
    			String tableCodeData = "Table data of TaskCode#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr[" + (i+1) + "]/td";
    			taskCodeList[i] = findWebElement(tableCodeData).getText();
    		}
    		return taskCodeList;
    			
    	}catch(Exception e) {
    		e.printStackTrace();
            testStepFailed("Failed to find table list items.");
    	}
    	return null;
    }

	/***
	 * Click On The Task Code Grid Item.
	 * @param gridItemText
	 * @param firstItem
	 */
	public void clickOnTheTaskCodeGridItem(String gridItemText, boolean firstItem){
		clickOnGridRow(divIDTaskCodeGrid, gridItemText, firstItem);
	}

	/***
	 * Click On The Task Code Grid Item.
	 * @param legendTitleName
	 * @param radioButtonLabel
	 */
	public void selectRadioButtonInTaskCodeTab(String legendTitleName, String radioButtonLabel){
		boolean flag = false;
		try {
			String radioButtonLocator = "Radio button name in task code tab#xpath=//p[normalize-space(text())='"+ legendTitleName +"']/..//label[normalize-space(text())='"+ radioButtonLabel +"']/..//input[@type='radio']";
			WebElement radioButtonElement = waitAndGetElementByVisibility(radioButtonLocator, 0);
			if (radioButtonElement.isSelected()) {
				testStepPassed(radioButtonLabel + " Radio button was already selected");
				}
			else {
				radioButtonElement.click();
				testStepPassed("Changing Status of "+radioButtonLabel+" radio button.");
				flag = true;
			}
			if (flag){
				clickOnConfigurationButton("Save", "pageContent");
				waitForLoadingSpinner();
			}
		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed(radioButtonLabel+ " Checkbox is not there");
		}
	}
}
