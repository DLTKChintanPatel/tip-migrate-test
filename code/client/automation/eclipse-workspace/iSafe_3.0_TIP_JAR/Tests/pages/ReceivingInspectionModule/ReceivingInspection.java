package pages.ReceivingInspectionModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class ReceivingInspection extends ApplicationKeywords {

    //[Start]: Button names
    public static final String NewButtonTitle = "New";
    public static final String saveButtonTitle = "Save";
    public static final String deleteButtonTitle = "Delete";
    public static final String OkButtonName = "Ok";
    public static final String clearButtonName = "Clear";
    public static final String reactivateButtonName = "Reactivate";
    public static final String yesButtonName = "Yes";
    //[End]: Button names

    //[Start]: Label Names
    public static final String clauseIDInputLabel = "Clause ID";
    public static final String descriptionInputLabel = "Description";
    //[End]: Label Names

    //[Start]: Tab Names
    public static final String listTabName = "List";
    public static final String queryTabName = "Query";
    public static final String clauseIDTabName = "Clause ID";
    //[End]: Tab Names

    //[End]: Column Names
    public static final String clauseIDColumnName = "Clause ID";
    public static final String descriptionColumnName = "Description";
    //[End]: Column Names

    //[Start]: Div IDs
    public static final String divIDreceivingInspectionGridContainer = "receivingInspectionGridContainer";
    public static final String divIDreceivingInspectionMaintenanceGridContainer = "riMaintenanceGridContainer";
    public static final String divIDreceivingInspectionCriteriaGridContainer = "receivingInspectionCriteriaGridContainer";
    public static final String setInspectionParametersPopupDivId = "riinitiationmodal";
    public static final String popUpDivIDfindPartNumberQuery = "findPartNumberQuery";
    public static final String addSerialsToAnInspectionPopUpDivId = "riserialnumber";
    public static final String divIDriSpecificCriteriaListGridContainer = "riSpecificCriteriaListGridContainer";
    public static final String riClauseGridContainerGridDivId = "riClauseGridContainer";
    public static final String pageContentDivId = "pageContent";
    //[End]: Div IDs

    //[Start]: Confirmation messages
    public static final String deleteRecordConfirmationMessage = "Delete Record?";
    //[End]: Confirmation messages

    //[Start]: Checkbox name
    public static final String activeCheckboxName = "Active";
    //[End]: Checkbox name

    BaseClass obj;
    Administration administration;
    Nonconformance nonConformance;

    public ReceivingInspection(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Click on specific button in warning pop up
     * @param checkboxName checkbox name
     * @param selectStatus checkbox select status
     */
    public void selectDeselectCheckboxInReceivingInspection(String checkboxName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        String checkboxNameLocator = checkboxName+"' checkbox name locator#xpath=//span[normalize-space(text())='" + checkboxName + "']";
        moveToElement(checkboxNameLocator + "/..//span[@class='dx-checkbox-icon']");
        try{
            boolean checkboxStatus = getCheckboxStatus(checkboxNameLocator + "/../..//input", true);
            if (checkboxStatus == selectStatus){
                if (checkboxStatus){
                    testStepPassed("'"+checkboxName + "' Checkbox was already selected.");
                }else{
                    testStepPassed("'"+checkboxName + "' Checkbox was already unselected.");
                }
            } else{
                clickOnElement(checkboxNameLocator + "/..//span[@class='dx-checkbox-icon']", true, false);
                testStepPassed("Changing Status of '" + checkboxName + "' Checkbox.");
            }
        } catch(Exception e){
            e.printStackTrace();
            testStepFailed("Failed to change status of '"+checkboxName + "' Checkbox.");
        }
        finally{
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click on Receiving Inspection Grid Row item
     * @param itemtext text item to be clicked
     * @param firstitem first item if we want to click
     */
    public void clickOnReceivingInspectionGridRow(String itemtext, boolean firstitem){
    	testStepInfo("[Start]: "+getMethodName());
        clickOnGridRow(divIDreceivingInspectionGridContainer, itemtext, firstitem);
        testStepInfo("[Start]: "+getMethodName());
    }
    
    /***
     * Click on Receiving Inspection Grid Row item
     * @param rowNumber row number
     */
    public void clickOnReceivingInspectionGridRow(String rowNumber) {
    	testStepInfo("[Start]: "+getMethodName());
    	clickOnGridRow(divIDreceivingInspectionGridContainer, rowNumber);
    	testStepInfo("[Start]: "+getMethodName());
    }
    
    /***
     * Verify if the table is empty or not
     */
    public void verifyTableIsEmptyReceivingInspectionListPage() {
    	testStepInfo("[Start]: "+getMethodName());
    	verifyGridIsEmpty(divIDreceivingInspectionGridContainer);
    	testStepInfo("[Start]: "+getMethodName());
    }
    
    /***
     * Verify expected row selected in RI Grid
     * @param rowNumber expected row number which should be selected
     */
    public void iSExpectedRowSelectedInRIGrid(String rowNumber){
        testStepInfo("[Start]: "+getMethodName());
        iSExpectedGridRowSelected(divIDreceivingInspectionGridContainer, rowNumber);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Click on Receiving Inspection Grid Row item
     * @param checkboxName checkbox name
     */
    @SuppressWarnings("finally")
    public boolean getCheckboxStatusFromReceivingInspection(String checkboxName, boolean usingAttribute){
        testStepInfo("[Start]: "+getMethodName());
        boolean checkboxStatus = false;
        String checkboxNameLocator = "'"+checkboxName + "' checkbox name locator#xpath=//span[normalize-space(text())='" + checkboxName + "']";
        try {
            checkboxStatus = getCheckboxStatus(checkboxNameLocator + "/../..//input", usingAttribute);
        }catch (Exception e){
            testStepInfo("Failed to get the '"+checkboxName+"'checkbox status");
        }finally {
            testStepInfo("[End]: " + getMethodName());
            return checkboxStatus;
        }
    }

    /***
     * Verify specified pop up header is available in set inspection parameters pop up
     * @param poupHeader Expected pop up header
     */
    public void isPopupHeaderPresentInSetInspectionParametersPopup(String poupHeader){
        testStepInfo("[Start]: "+getMethodName());
        isSpecificPopUpPresent(poupHeader, setInspectionParametersPopupDivId);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Get Receiving Inspection Number.
     * @return ncStatus
     */
    @SuppressWarnings("finally")
    public String getRINumber() {
        testStepInfo("[Start]: "+getMethodName());
        String RINumber = "";
        String RInumberLocator = "RI Status locator#xpath=//div[@title='Receiver Number']//following-sibling::div[1]";
        try {
            RINumber = getTextFromElement(RInumberLocator, false);
            testStepPassed("Successfully retrieved value '"+RINumber+"' from Receiving Inspection Number field");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to get Receiving Inspection Number");
        } finally {
            testStepInfo("[End]: "+getMethodName());
            return RINumber;
        }
    }

    /***
     * Set Value Into Find Part Number Pop Up Input Fields
     * @param fieldName
     * @param inputFieldValue
     * @param underDifferentDiv
     */
    public void setValueIntoFindPartNumberPopUpInputFields(String fieldName, String inputFieldValue, boolean underDifferentDiv){
        setValueIntoPopUpInputFields(popUpDivIDfindPartNumberQuery, fieldName,inputFieldValue, underDifferentDiv);
    }

    /***
     * Is specified pop up not available in the screen
     * @param popUpName Pop up name
     * @param popUpDivId Pop up div id
     * @param timeOut Specific time out value
     */
    public void isSpecificPopUpNotVisibleInRIModule(String popUpName, String popUpDivId, long timeOut){
        testStepInfo("[Start]: "+getMethodName());
        try{
            String popUpTitleLocator = "Pop up title locator#xpath=//div[@id='"+popUpDivId+"']//div[@class='modal-header']//*[text()='"+popUpName+"']";
            if (isSpecificElementNotVisible(popUpTitleLocator, timeOut)){
                testStepPassed(popUpName + " pop up is not available");
            }
            else{
                testStepFailed(popUpName + " pop up in present in the screen");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to check whether the " + popUpName + " pop up is not present");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Get Selected Text From Popup Dropdown
     * @param fieldName
     */
    public String getSelectedTextFromInspectionParametersPopupDropdown(String fieldName){
        return getSelectedTextFromPopupDropdown(setInspectionParametersPopupDivId, fieldName, false);
    }

    /***
     * Verify specified pop up header is available in set inspection parameters pop up
     * @param popupFieldName Expected pop up header
     */
    public String getTextFromPopUpForRI(String popupFieldName){
        testStepInfo("[Start]: "+getMethodName());
        String popUpvalue = getValueFromPopUpInputFields(setInspectionParametersPopupDivId, popupFieldName, false);
        testStepInfo("[End]: "+getMethodName());
        return popUpvalue;
    }

    /***
     * Get value from add serials to an Inspection Pop Up
     * @param fieldName Expected pop up header
     */
    public String getValueFromAddSerialsToAnInspectionPopUp(String fieldName){
        testStepInfo("[Start]: "+getMethodName());
        String popUpvalue = getValueFromPopUpInputFields(addSerialsToAnInspectionPopUpDivId, fieldName, true);
        testStepInfo("[End]: "+getMethodName());
        return popUpvalue;
    }

    /***
     * Verify specific button is displayed
     * @param DivId button div id
     * @param buttonTitle Button title name
     * @return true/false
     */
    public boolean isSpecificButtonDisplayed(String DivId, String buttonTitle) {
        testStepInfo("[Start]: "+getMethodName());
        boolean isDisplayed = false;
        String buttonLocator = " " + buttonTitle + " button locator#xpath=//div[@id='" + DivId + "']//button[@title='" + buttonTitle + "']";
        try{
            if(isElementDisplayed(buttonLocator)){
                isDisplayed = true;
            }
        }catch (Exception e){
            isDisplayed = false;
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return isDisplayed;
        }
    }

    /***
     * Verify specific text is available in input field
     * @param fieldName Field label name
     * @param isInputField Input field status
     * @param expectedValue Expected value
     */
    public void isSpecificTextAvailableInInputField(String fieldName, boolean isInputField, String expectedValue){
        testStepInfo("[Start]: "+getMethodName());
        String inputFieldLocator = "'" + fieldName + "' field locator#xpath=//label[contains(text(),'" + fieldName + "')]/../descendant::input";
        try{
            String actualValue = getTextFromElement(inputFieldLocator, isInputField);
            if(actualValue.trim().equalsIgnoreCase(expectedValue.trim())){
                testStepPassed("Actual value: " + actualValue +" and Expected value: " + expectedValue+ " are same");
            }else{
                testStepFailed("Actual value: " + actualValue +" and Expected value: " + expectedValue+ " are not same");
            }
        }catch (Exception e){
            e.printStackTrace();
            testStepFailed("" + fieldName + " field is not visible in the page");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
}
