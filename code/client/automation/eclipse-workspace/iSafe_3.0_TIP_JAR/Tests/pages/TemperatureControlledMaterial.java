package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class TemperatureControlledMaterial extends ApplicationKeywords{

    //[Start]: Button names
    public static final String NewButtonTitle = "New";
    public static final String saveButtonTitle = "Save";
    //[End]: Button names

    //[Start]: Label Names
    public static final String allocationStatusInputLabel = "Allocation Status";
    public static final String descriptionInputLabel = "Description";
    public static final String inventoryStatusInputLabel = "Inventory Status";
    //[End]: Label Names

    //[Start]: Tab Names
    public static final String listTabName = "List";
    public static final String allocationStatusTabName = "Allocation Status";
    public static final String inventoryStatusTabName = "Inventory Status";
    //[End]: Tab Names

    //[End]: Column Names
    public static final String allocationStatusColumnName = "Allocation Status";
    public static final String allocationStatusdescriptionColumnName = "Discription";
    public static final String inventoryStatusColumnName = "Inventory Status";
    public static final String descriptionColumnName = "Description";
    //[End]: Column Names

    //[Start]: Div IDs
    public static final String pageContentDivId = "pageContent";
    public static final String allocationStatusGridContainerGridDivId = "allocationStatusGridContainer";
    public static final String inventoryStatusGridContainerGridDivId = "inventoryStatusGridContainer";
    //[End]: Div IDs

    //[Start]: Checkbox name
    public static final String in_ActiveAheckboxName = "In-Active";
    //[End]: Checkbox name

    BaseClass obj;
    public TemperatureControlledMaterial(BaseClass obj){
        super(obj);
    }


    /***
     * select Deselect Checkbox In Document Management
     * @param  divID div id
     * @param checkboxName checkbox name
     * @return checkboxStatus checkbox Status
     */
    public boolean getCheckboxStatusFromTemperatureControlledMaterial(String divID, String checkboxName){
        testStepInfo("[Start]: "+getMethodName());
        boolean checkboxStatus = false;
        String checkboxNameLocator ;
        if (divID != null && !divID.equals("")) {
            checkboxNameLocator = "'" + checkboxName + "' checkbox name locator#xpath=//div[@id='" + divID + "']//label[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/..//input | //div[@id='" + divID + "']//span[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/..//input";
        } else{
            checkboxNameLocator = "'" + checkboxName + "' checkbox name locator#xpath=//label[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/..//input | //span[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + checkboxName.toLowerCase() + "']/..//input";
        }
        try {
            if( getCheckboxStatus(checkboxNameLocator, false)){
                checkboxStatus = true;
            }
        }catch (Exception e){
            testStepFailed("Failed to get the status of '" + checkboxName + "' checkbox");
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return checkboxStatus;
        }
    }

    /***
     * Select deselect checkbox in MasterData
     * @param divID Div Id
     * @param checkboxName checkbox name
     * @param expectedStatus expected status
     */
    public void selectDeselectCheckboxInTemperatureControlledMaterial(String divID, String checkboxName, boolean expectedStatus){
        testStepInfo("[Start]: "+getMethodName());
        String checkboxStatusFieldLocator = null;
        if (divID != null && !divID.equals("")){
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='"+checkboxName.toLowerCase()+"']/..//input | //div[@id='" + divID + "']//label[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='"+ checkboxName.toLowerCase() +"']/..//input";
        }else{
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//label[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='"+checkboxName.toLowerCase()+"']/..//input | //span[normalize-space(translate(.,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='"+ checkboxName.toLowerCase() +"']/..//input";
        }
        try {
            boolean currentStatus = getCheckboxStatus(checkboxStatusFieldLocator, false);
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
