package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class AuditManagement extends ApplicationKeywords {

    //[Start]: Button names
    public static final String queryButtonName = "Query";
    public static final String clearButtonName = "Clear";
    public static final String reactivateButtonName = "Reactivate";
    public static final String NewButtonTitle = "New";
    public static final String saveButtonTitle = "Save";
    public static final String deleteButtonTitle = "Delete";
    public static final String yesButtonName = "Yes";
    //[End]: Button names

    //[Start]: Label Names
    public static final String descriptionInputLabel = "Description";
    public static final String passOrFailCodeInputLabel = "Pass or Fail Code";
    public static final String statusDropdownLabel = "Status";
    //[End]: Label Names

    //[Start]: Tab Names
    public static final String listTabName = "List";
    public static final String formTabName = "Form";
    //[End]: Tab Names

    //[End]: Column Names
    public static final String descriptionColumnName = "Description";
    public static final String passorFailCodeColumnName = "Pass or Fail Code";
    public static final String statusColumnName = "Status";
    //[End]: Column Names

    //[Start]: Div IDs
    public static final String auditObjectCommentsGridDivId = "aocListGridContainer";
    public static final String passorFailCodesGridDivId = "ampfListGridContainer";
    public static final String pageContentDivId = "pageContent";
    //[End]: Div IDs

    //[Start]: Confirmation messages
    public static final String deleteRecordConfirmationMessage = "Delete Record?";
    //[End]: Confirmation messages

    //[Start]: Checkbox name
    public static final String activeStatusCheckboxName = "Active Status";
    //[End]: Checkbox name

    BaseClass obj;
    public AuditManagement(BaseClass obj){
        super(obj);
    }

    /***
     * Select deselect checkbox in MasterData
     * @param divID div id of checkbox
     * @param checkboxName checkbox name
     * @param expectedStatus expected status
     * @param useAttribute user attribute
     */
    public void selectDeselectCheckboxInAuditManagement(String divID, String checkboxName, boolean expectedStatus, boolean useAttribute){
        testStepInfo("[Start]: "+getMethodName());
        String checkboxStatusFieldLocator = null;
        if (divID != null && !divID.equals("")) {
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/..//input | //div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/..//input";
        }else{
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//label[normalize-space(text())='" + checkboxName + "']/..//input | //span[normalize-space(text())='" + checkboxName + "']/..//input";
        }
        try {
            boolean currentStatus = getCheckboxStatus(checkboxStatusFieldLocator, useAttribute);
            if (currentStatus == expectedStatus){
                if(currentStatus) {
                    testStepPassed("'" + checkboxName + "' Checkbox is already checked");
                }else{
                    testStepPassed("'" + checkboxName + "' Checkbox is already Unchecked");
                }
            }else{
                clickOnElement(checkboxStatusFieldLocator, false, true);
                testStepPassed("Successfully checked '"+checkboxName+"' Checkbox");
            }
        }catch (Exception e){
            e.printStackTrace();
            testStepFailed("Failed check the '"+checkboxName+"' checkbox");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
}
