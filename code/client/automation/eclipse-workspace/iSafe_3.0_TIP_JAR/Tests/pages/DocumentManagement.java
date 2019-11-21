package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class DocumentManagement extends ApplicationKeywords{

    //[Start]: Button names
    public static final String OkButtonName = "Ok";
    public static final String clearButtonName = "Clear";
    public static final String reactivateButtonName = "Reactivate";
    public static final String NewButtonTitle = "New";
    public static final String saveButtonTitle = "Save";
    public static final String deleteButtonTitle = "Delete";
    public static final String yesButtonName = "Yes";
    //[End]: Button names

    //[Start]: Label Names
    public static final String descriptionInputLabel = "Description";
    public static final String dMCategoryInputLabelIndMCategorytab = "DM Category Code";
    public static final String dMCategoryInputLabelInQuerytab = "DM Category";
    public static final String keywordInputLabel = "Keyword";
    public static final String taskCodeInputLabel = "Task Code";
    public static final String taskCodeDescriptionInputLabel = "Description";
    //[End]: Label Names

    //[Start]: Tab Names
    public static final String listTabName = "List";
    public static final String queryTabName = "Query";
    public static final String dMCategoryTabName = "DM Category";
    public static final String formViewTabName = "Form View";
    //[End]: Tab Names

    //[End]: Column Names
    public static final String dMCategoryCodeColumnName = "DM Category Code";
    public static final String dMdescriptionColumnName = "Description";
    public static final String keywordCodeColumnName = "Keyword Code";
    public static final String allowKeywordChckboxLabelName = "Allow Keyword to be available on the DM Viewer Query dropdown selections when the user is not logged in";
    public static final String TaskCodeColumnName = "Task Code";
    public static final String taskCodeDescriptionColumnName = "Description";
    //[End]: Column Names

    //[Start]: Div IDs
    public static final String pageContentDivId = "pageContent";
    public static final String dMCategoryGridDivId = "dmCategoryGridContainer";
    public static final String keywordListGridContainerGridDivId = "keywordListGridContainer";
    public static final String taskCodeGridContainerGridDivId = "taskCodeGridContainer";
    //[End]: Div IDs

    //[Start]: Confirmation messages
    public static final String deleteRecordConfirmationMessage = "Delete Record?";
    public static final String reactivateConfirmationMessage = "This code is currently inactive. Would you like to reactivate?";
    //[End]: Confirmation messages

    //[Start]: Checkbox name
    public static final String activeCheckboxName = "Active";
    //[End]: Checkbox name

    BaseClass obj;
    public DocumentManagement(BaseClass obj){
        super(obj);
    }

    /***
     * select Deselect Checkbox In Document Management
     * @param checkboxName checkbox name
     * @return checkboxStatus checkbox Status
     */
    public boolean getCheckboxStatusFromDocumentManagement(String checkboxName){
        testStepInfo("[Start]: "+getMethodName());
        boolean checkboxStatus = false;
        String checkboxNameLocator = checkboxName+"' checkbox name locator#xpath=//span[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/../..//input | //label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/../..//input";
        try {
            if( getCheckboxStatus(checkboxNameLocator, true)){
                checkboxStatus = true;
            }
        }catch (Exception e){
            testStepFailed("Failed to get the status of '"+checkboxName+"' checkbox");
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return checkboxStatus;
        }
    }

    /***
     * select Deselect Checkbox In Document Management
     * @param checkboxName checkbox name
     * @param selectStatus checkbox select status
     */
    public void selectDeselectCheckboxInDocumentManagement(String checkboxName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        String checkboxStatusLocator = checkboxName+"' checkbox name locator#xpath=//span[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/../..//input | //label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/../..//input";
        String checkboxChangeLocator = checkboxName+"' checkbox name locator#xpath=//span[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/..//span[@class='dx-checkbox-icon'] | //label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/..//span[@class='dx-checkbox-icon']";
        moveToElement(checkboxChangeLocator);
        try{
            boolean checkboxStatus = getCheckboxStatus(checkboxStatusLocator, true);
            if (checkboxStatus == selectStatus){
                if (checkboxStatus){
                    testStepPassed(checkboxName + " Checkbox was already selected.");
                }else{
                    testStepPassed(checkboxName + " Checkbox was already unselected.");
                }
            } else{
                clickOnElement(checkboxChangeLocator, true, false);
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
}
