package pages.NonconformanceModule.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import org.openqa.selenium.WebElement;

public class CodeMaintenance extends ApplicationKeywords {
	
	BaseClass obj;
	private static final String plusButton = "Button Plus#xpath=//i[@class='glyphicon glyphicon-plus noMargin']//parent::button[@title='New']";
	private static final String saveButton = "Button Save#xpath=//i[@class='glyphicon glyphicon-ok noMargin']//parent::button[@title='Save']";
	private static final String okButton = "Button Save#xpath=//button[text() = 'Ok']";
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
            	findWebElement(saveButton).click();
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
    		findWebElement(okButton).click();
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
