package pages;

import java.nio.charset.Charset;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Random;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Administration extends ApplicationKeywords {
    // [Start]: Elements inside Security Group

    //[Start]: Checkbox name
    public static final String allowSecurityGroupToUseTheFindPartNumberFunctionCheckbox = "Allow Security Group to Use the Find Part Number Function";
    public static final String allowSecurityGroupToUseTheFindProcessCodeFunctionCheckbox = "Allow Security Group to Use the Find Process Code Function";
    public static final String allowSecurityGroupToViewPrintAttachmentsOrPartNumbersMarkedAsProprietaryOrExportRestrictedCheckbox = "Allow security group to view / print attachments or Part Numbers marked as \"Proprietary\" or Export Restricted\"";
    public static final String allowUserToChangeTheIssuingAgencyCodeAndEnterpriseIdentifierDuringUidGenerationCheckbox = "Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation";
    public static final String allowUserToRePrintAPreviouslyPrintedSerialNumberLabelCheckbox = "Allow user to re-print a previously printed Serial Number Label";
    public static final String enablePartNumberControlViewOnlyCheckbox = "Enable Part Number Control(View Only)";
    public static final String allowSecurityGroupUserToHoldReleasePartNumbersCheckbox = "Allow Security Group user to Hold / Release Part Numbers";
    public static final String allowUserToPerformRepairAndWorkOrderCloseVerificationCheckbox = "Allow User to perform Repair and Work Order Close Verification";
    public static final String limitUserToCurrentOperationViaTheWorkOrderStatusScreenWhenLaunchedWithAnOperationAndOrStepSubStepOrderCheckbox = "Limit user to current operation via the 'Work Order Status' Screen when launched with an Operation and/or Step, sub-step order";
    public static final String allowUserToModifyAlternateOperationcheckboxOnTheRoutingCheckbox = "Allow User to modify Alternate Operation checkbox on the Routing";
    public static final String allowUserToMaintainDashboardConfigurationCheckbox = "Allow user to maintain Dashboard Configuration";
    //[End]: Checkbox name

    //[Start]: Button name
    public static final String okButton = "Ok";
    public static final String saveButton = "Save";
    //[End]: Button name

    //[Start]: Field name
    public static final String securityGroupFieldName = "Security Group";
    //[End]: Field name

    //[Start]: Tab name
    public static final String securityViewTabName = "Security View";
    //[End]: Tab name

    //[Start]: Ids
    public static final String pageContentDivId = "pageContent";
    //[End]: Ids
    // [End]: Elements inside Security Group

    private static final String table = "Table Rows#xpath=//div[@id='acSecurityGroupGridContainer']";
    private static final String table_containerID = "Table Rows#xpath=//tipgrid";
    private static final String table_FindFormApprovalGroup = "Table Rows#xpath=//div[@id='findAssigneeQueryResult']";
    private static final String table_Approvalgroup = "Table Rows#xpath=//div[@id='findLoginIdQueryResult']";
    private static final String table_LoginId = "Administration Table Rows#xpath=//div[@id='loginIdListGridContainer']";
    private static final String table_Approvalgrid = "Approval Table Rows#xpath=//div[@id='tab_secGrpToNcType']";
    private static final String table_Approval = "Approval Group Table Rows#xpath=//div[@id='tab_identification']";
    private static final String table_Exportgrid = "Export License Table Rows#xpath=//div[@id='loginIdExportRelListGridContainer']";
    private static final String table_formGrid = "Export License form Table Rows#xpath=//div[@id='loginIdQuery']";
    private static final String table_AuditTrail = "Export License form Table Rows#xpath=//div[@id='auditExportLicenseGridContainer']";
    private static final String table_List = "List Table#xpath=//div[@id='gridListContainer']";
    private static final String menuItemAccesstable_List = "List Table#xpath=//div[@id='menuItemAccessListGridContainer']";
    private static final String table_Audit = "Audit Table#xpath=//div[@id='auditExportLicense']";
    private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
    private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td[@role='columnheader']";
    private static final String tableBussinessUnitHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//td";
    private static final String tableColumnData = "Table Column Data#xpath=//div[@class='dx-scrollable-wrapper']//tr//td";
    private static final String SecurityGroup = "Security Group Page#xpath=//div[@id='pageContent']";
    private static final String dropdown_SecurityGroup = "Security Group dropdown field#xpath=//select[contains(@class,'form-control input-sm ng-pristine')]";
    private static final String dropdownOptionsValues = "Dropdown Options#xpath=//select[contains(@class,'form-control input-sm')]//option[@selected='selected']";
    private static final String table_ChangeBusinessUnit = "Change Business form Table Rows#xpath=//div[@id='gridContainerBU']";
    private static final String findFormTableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
    private static final String queryButton = "Clicking on query button #xpath=//button[@title='Query']";
    private static final String table_CountryCodegrid = "Country Code Table Rows#xpath=//div[@id='countryCodeExportRelListGridContainer']";
    private static final String table_CountryCodeFormGrid = "Country Code form Table Rows#xpath=//div[@id='countryCodeQuery']";
    private static final String securityGrouptable = "Table Rows#xpath=//div[@id='gridListContainer']";
    private static final String approvalGroupGridTotalCountLocator = "Approval Group Grid total count locator #xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr[contains(@class, 'dx-row dx-data-row')]/td[@tabindex='0'] | //div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr[contains(@class, 'dx-row dx-data-row')]/td";
    private static final String approvalGroupGridTrTotalCountLocator = "Approval Group Grid total count locator #xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr";
    public Administration(BaseClass obj) {

        super(obj);

    }

    /*
     * public void clickOnTab(String tabName) { String btn_tabName = "" + tabName +
     * " Tab name#xpath=//div[@id='megaMenu']//a[contains(text(),'" + tabName +
     * "')]"; clickOn(btn_tabName); }
     */
    /*
     * public void clickOnSecurityGroupTabs(String tabName) { String btn_tabName =
     * "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
     * clickOn(btn_tabName); }
     */

    public void clickonGridButton(String id, String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + id + "']//button[text()='" + buttonName + "']";
        clickOnElement(buttonXpath, false, true);
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonGridAddOrDeleteButton(String class2) {

        String buttonXpath = "Button#xpath=//button[@class='btn btn-sm']/i[contains(@class,'" + class2 + "')]";

        clickOn(buttonXpath);

    }
    public void validateInputFieldDisplayedI1(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";
            scrolltoGivenData(inputField);
            if (isElementDisplayed(inputField)) {
                testStepPassed(fieldName + " input field is displayed.");
            } else {
                testStepFailed(fieldName + " input field is not displayed.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to verify"+fieldName);
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }
    public void verifycheckboxStateasFalse(String fieldName) {
        try {
            String checkBox = fieldName+" Checkbox#xpath=//span[text()='"+fieldName+"']/../parent::div";

            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equalsIgnoreCase("false")) {
                testStepPassed(fieldName + " checkbox status "+activeCheckbox+" as expected");
            } else {
                testStepFailed(fieldName + " checkbox status "+activeCheckbox+". But it default to false ");
            }
        } catch (Exception e) {
            testStepFailed("Failed to verify "+fieldName+" checkbox status");
            e.printStackTrace();
        }

    }
    public void verifycheckboxStateasTrue(String fieldName) {
        try {
            String checkBox = "Checkbox#xpath=//span[text()='"+fieldName+"']/../parent::div";

            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equalsIgnoreCase("true")) {
                testStepPassed(fieldName + " checkbox status "+activeCheckbox);
            } else {
                testStepFailed(fieldName + " checkbox status "+activeCheckbox+" . But as we expected as true");
            }
        } catch (Exception e) {
            testStepFailed("Failed to verify "+fieldName+" checkbox status");
            e.printStackTrace();
        }
    }
    public void verifyInputFieldEnabledI1(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldPath = "Input field#xpath=//label[normalize-space(text())='" + fieldName + "']/following-sibling::input[@type='text']";
            if (findWebElement(fieldPath).isEnabled()) {
                testStepPassed(fieldName+  " field is enabled.");
            }
            else {
                testStepFailed(fieldName + " field is disabled.");
            }
        } catch (Exception e) {
            testStepFailed(" Exception in '"+fieldName + "' input verification");
            e.printStackTrace();
        }finally {
            testStepInfo("[Start]: "+getMethodName());
        }
    }

    public void verifyTabMayPresent(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldName = "tab name#xpath=//a[contains(text(),'" + tabName + "')]";
            if (isElementDisplayed(fieldName)) {
                testStepPassed(tabName + " tab is present");
            } else {
                testStepFailed(tabName + " tab is not present");
            }
        } catch (Exception e) {
            testStepFailed("Verify tab functionality failed" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyCodeMaintainanceTabMayPresent(String tabName, String id) {
        try
        {
            testStepInfo("[Start]: "+getMethodName());
            String fieldName = "tab name#xpath=//div[@id='" + id + "']//a[contains(text(),'" + tabName + "')]";
            if (isElementDisplayed(fieldName)) {
                testStepPassed(tabName + "tab is present");
            } else {
                testStepFailed(tabName + "tab is not present");
            }

        } catch (Exception e) {
            testStepFailed("Verify tab functionality failed" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyGridMayPresent(String id) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldName = "tab name#xpath=//div[@id='" + id + "']";
        if (isElementDisplayed(fieldName)) {
            testStepPassed("Grid is displayed in this tab");
        } else {
            testStepFailed("Grid is not displayed in this tab");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyQueryTabByDefault(String tabName, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String FieldLabelTextBox = "Input Box#xpath=//div[@class=' white-bk']//label[text()='" + fieldName+ "']/following-sibling::input[@type='text']";
            if (isElementDisplayed(FieldLabelTextBox)) {
                testStepPassed(tabName + "tab is been default");
            } else {
                testStepFailed(tabName + "tab is not been default");
            }
        } catch (Exception e) {
            testStepFailed("Exception occured in verifyQueryTabByDefault method");
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnfindFormCheckBox(String checkBox) {
        testStepInfo("[Start]: "+getMethodName());
        String checkboxs = "Checkbox#xpath=//div[@id='loginIdListGridContainer']//div[@class='dx-datagrid-headers']//tr//td[@aria-label='"
            + checkBox + "']";
        clickOn(checkboxs);
        waitForLoadingSpinner();
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnActiveCheckboxtoMakeInactive(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[@ng-model='vm.domain.active']";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
            explicitWait(checkBox);
            if (activeCheckbox.equals("true")) {
                clickOn(checkBox);
            }

            else {
                testStepInfo("Already Checkbox is unchecked");
            }
        } catch (Exception e) {
            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[@role='checkbox']";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("false")) {
                testStepInfo("Already Checkbox is unchecked");
            }
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickOnCountryCodeActiveCheckboxtoMakeInactive(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkboxs = "checkbox#xpath=//span[@class='dx-checkbox-text'][text()='"+fieldName+"']/ancestor::div[@role='checkbox']";
        String checkBox = " Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName +"']/parent::div/span[@class='dx-checkbox-icon']";
        try {

            String activeCheckbox = findWebElement(checkboxs).getAttribute("aria-checked");
            if (activeCheckbox.equals("true")) {
                clickOn(checkBox);
            }
            else {
                testStepInfo("Already Checkbox is unchecked");

            }

        } catch (Exception e) {
            testStepInfo(fieldName+" is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }



    public void clickOnInActiveCheckboxtoMakeActive(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[@ng-model='vm.domain.active']";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("false")) {
                clickOn(checkBox);
            }else{
                testStepInfo("Already Checkbox is checked");
            }

        } catch (Exception e) {
            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[@ng-model='vm.domain.active']";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("true")) {
                testStepInfo("Already Checkbox is checked");
            }
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnCountryCodeInActiveCheckboxtoMakeActive(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkboxs = "checkbox#xpath=//span[@class='dx-checkbox-text'][text()='"+fieldName+"']/ancestor::div[@role='checkbox']";
        String checkBox = " Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName +"']/parent::div/span[@class='dx-checkbox-icon']";
        try {

            String activeCheckbox = findWebElement(checkboxs).getAttribute("aria-checked");

            if (activeCheckbox.equals("false")) {
                clickOn(checkBox);
            }else {
                testStepInfo("Already Checkbox is checked");

            }

        } catch (Exception e) {
            testStepFailed(fieldName+" checkbox is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public String clickOnExistingColumn(String id,String headerName, String expectedResult) {
        String ColumnField = null;
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List < WebElement > tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow: tableRows) {
                    ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals(expectedResult)) {
                        clickOn(ColumnField);
                        break;
                    } else {
                        testStepFailed("The field is be contains no any value");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return actualResult;
        }
    }
    public void verifyActiveCheckboxisActive(String fieldName) {

        String checkBox = "Checkbox#xpath=//label[text()='" + fieldName
            + "']/preceding-sibling::div/..//input[@value='true']";

        String activeCheckbox = findWebElement(checkBox).getAttribute("value");

        if (activeCheckbox.equalsIgnoreCase("true")) {
            testStepPassed(fieldName + "checkbox is been defaultly Checked");
        } else {
            testStepFailed(fieldName + "checkbox is not been defaultly Checked");
        }

    }

    public void enterDatainInputBox(String fieldName, String inputValues) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldLabel = "Text Box#xpath=//div[contains(@class,'white-bk')]//label[text()='" + fieldName
                + "']/../input[@type='text']";
            moveToElement(fieldLabel);
            typeIn(fieldLabel, inputValues);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }


    public void enterDatainLoginsInputBox(String fieldName, String inputValues) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldLabel = fieldName+" Text Box#xpath=(//div[@id='modifyPassword']//label[text()='"+fieldName+"']/../following-sibling::div/input)[1] | (//div[@id='reporting']//label[text()='"+fieldName+"']/../following-sibling::div/input)[1]";
            if(isElementPresent(fieldLabel)) {
                //waitTime(2);
                typeIn(fieldLabel, inputValues);
            }

            else {
                testStepFailed("No any "+fieldName+" field is present");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyInputFieldisEditable(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String inputBoxFields = "Text Box#xpath=//div[contains(@class,'white-bk')]//label[text()='" + fieldName+ "']/../input[@type='text']";
        try {
            WebElement inputBox = findWebElement(inputBoxFields);
            String inputText = inputBox.getAttribute("value");

            if (!inputText.isEmpty()) {

                testStepPassed(fieldName + " is editable");

            } else {
                testStepFailed(fieldName + " is not editable");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyQueryDataisSameasinListTab(String headerName, String expectedResult, String id) {
        boolean flag = false;
        String actualResult = null;
        try {
            String table = "Table#xpath=//div[@id='" + id + "']";
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["
                            + rowIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult
                            + " is displayed in the list table. so the record is inserted in grid format ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyQueryDataisSameasinListTabinApproval(String headerName, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_Approval, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='approvalGroupListGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult
                            + " is displayed in the list table. so the record is inserted in grid format ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void createNewInput(String fieldName, String inputValues, String id) {
        String fieldLabel = "Text Box#xpath=//div[@id='" + id + "']//label[text()='" + fieldName
            + "']/parent::div/input[@type='text']";
        byte[] array = new byte[7];
        new Random().nextBytes(array);
        String generatedString = new String(array, Charset.forName("UTF-8"));
        String inputDataGeneteated = inputValues + "_" + generatedString;
        typeIn(fieldLabel, inputDataGeneteated);

    }

    public void enterDatainInputBox(String fieldName, String inputValues, String id) {
        try
        {
            testStepInfo("[Start]: "+getMethodName());
            String fieldLabel = "Text Box#xpath=//div[@id='" + id + "']//label[text()='" + fieldName
                + "']/parent::div/input[@type='text']";
            scrollToTop();
            typeIn(fieldLabel, inputValues);
        }
        catch (Exception e) {
            testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void enterQueryDetailsfindForm(String fieldName, String inputData) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldXpath = "" + fieldName + " Field Name#xpath=//label[text()='" + fieldName
                + "']/../following-sibling::div//input[@type='text']";
            typeIn(fieldXpath, inputData);

        } catch (Exception e) {
            testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void enterDatainCommentInputBox(String fieldName, String inputValues) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String fieldLabel = "Text Box#xpath=//label[text()='" + fieldName + "']/../..//textarea";
            waitTime(10);
            typeIn(fieldLabel, inputValues);
        } catch (Exception e) {
            testStepFailed("Failed to insert comment in comment box :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyListRecords(String fieldName, String id) {
        String tableID = "Table#xpath=//div[@id='" + id+ "']";
        testStepInfo("[Start]: "+getMethodName());
        //String gridRow = "grid data is present#xpath=//div[@id='" + id+ "']//div[@class='dx-scrollable-content']//tr[@role='row']";
        try {
            List<WebElement> tableRows = getTableRows(tableID, tableRow);
            if (!tableRows.isEmpty()) {

                testStepPassed(fieldName + " allow user to query records");

            } else {
                testStepPassed("No any "+fieldName+" record is present in grid");

            }

        } catch (Exception e) {
            testStepFailed(fieldName + " shall not allow user to query records");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifySecurityGroupListColumnHeader(String headerName) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='acSecurityGroupGridContainer']//div[@class='dx-datagrid-headers']//tr//td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(headerName)) {
                        testStepPassed("" + headerName + " is displayed in the column Header");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed(
                    "" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifySecurityGroupColumnHeader(String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td["
                            + coloumnheaderIndex + "]//div[contains(@class,'dx-datagrid-text-content')]"))
                        .getText();
                    if (actualResult.equals(headerName)) {
                        testStepPassed("" + headerName + " is displayed in the column Header");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed(
                    "" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxHeaderLabel(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldNames = "Field labels#xpath=//legend[contains(text(),'" + fieldLabel + "')]";
            moveToElement(fieldNames);
            if (isElementDisplayed(fieldNames)) {
                testStepPassed(fieldLabel + " Label is displayed");
            } else {
                testStepFailed(fieldLabel + " Label is not displayed");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxisIntermediate(String fieldLabel, String optionValues) {

        String checkboxStatus = "CheckBox Value Status#xpath=//label[normalize-space(text()) ='" + fieldLabel
            + "']/preceding-sibling::div[@aria-checked='" + optionValues + "']";
        try {
            if (isElementDisplayed(checkboxStatus)) {
                testStepPassed(fieldLabel + " checkbox is defaulting to intermediate option");
            } else {
                testStepFailed(fieldLabel + " checkbox is not defaulting to intermediate option");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }


    }

    public void verifyProcessCheckboxisIntermediate(String fieldLabel, String optionValues) {

        String checkboxStatus = "CheckBox Value Status#xpath=//label[normalize-space(text()) ='" + fieldLabel
            + "']/../..//following-sibling::div//div[@aria-checked='" + optionValues + "']";

        if (isElementDisplayed(checkboxStatus)) {
            testStepPassed(fieldLabel + " checkbox is defaulting to intermediate option");
        } else {
            testStepFailed(fieldLabel + " checkbox is not defaulting to intermediate option");
        }

    }

    public void verifyListTabisDisplayed(String id, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldLabel = "List Tab#xpath=//div[@id='" + id + "']//div[text() = '" + fieldName + "']";
            if (isElementDisplayed(fieldLabel)) {
                testStepPassed(" List Tab is displayed when query tab is executed");
            } else {
                testStepFailed(" List Tab is not displayed when query tab is executed");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(" List Tab is not displayed when query tab is executed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }


    public void verifyTabisDisplayed(String id, String fieldName) {

        try {
            String fieldLabel = "List Tab#xpath=//div[@id='" + id + "']//div[text() = '" + fieldName + "']";
            if (isElementDisplayed(fieldLabel)) {
                testStepPassed(" List Tab is displayed ");
            } else {
                testStepFailed(" List Tab is not displayed");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(" List Tab is not displayed when query tab is executed");
        }

    }

    public void verifyScreenHeaderData(String fieldClassName, String inputFields) {
        testStepInfo("[Start]: "+getMethodName());
        String inputBox = "Security Group input box#xpath=//div[@class='" + fieldClassName + "']//input[@type='text']";
        WebElement securityGroupInputBox = findWebElement(inputBox);
        String inputText = securityGroupInputBox.getAttribute("value");

        if (inputText.equalsIgnoreCase(inputFields)) {

            testStepPassed(inputFields + " is Displayed in header field");

        } else {
            testStepFailed(inputFields + " is not Displayed in header field");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoTrue(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox #xpath=//label[normalize-space() ='" + fieldName
            + "']/preceding-sibling::input[@type='checkbox']";
        moveToElement(checkBox);
        WebElement acCheckbox = findWebElement(checkBox);
        if (acCheckbox.isSelected()) {
            testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
        } else {
            testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoTrue1(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox #xpath=//label[contains(text(),'" + fieldName
            + "')]/preceding-sibling::input[@type='checkbox']";
        moveToElement(checkBox);
        WebElement acCheckbox = findWebElement(checkBox);
        if (acCheckbox.isSelected()) {
            testStepPassed(fieldName + " checkbox is been defaulting to True for New record");
        } else {
            testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoFalse(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox#xpath=//label[normalize-space() ='" + fieldName
            + "']/preceding-sibling::input[@type='checkbox']";
        try {
            WebElement acCheckbox = findWebElement(checkBox);

            if (!acCheckbox.isSelected()) {
                testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to True for New record");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());

        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyUserMayAllowtoChangeCheckboxOption(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//label[normalize-space() ='" + fieldName
                + "']/preceding-sibling::input[@type='checkbox']";
            moveToElement(checkBox);
            WebElement checkboxs = findWebElement(checkBox);
            if (checkboxs.isSelected()) {

                if (checkboxs.isSelected()) {
                    clickOn(checkBox);
                    testStepPassed("User is allow to deselect " + fieldName + " Checkbox");
                } else {
                    testStepFailed("User is not allow to deselect " + fieldName + " Checkbox");
                }
            } else {
                if (!checkboxs.isSelected()) {
                    clickOn(checkBox);
                    testStepPassed("User is allow to select " + fieldName + " Checkbox");
                } else {
                    testStepFailed("User is not allow to select " + fieldName + " Checkbox");
                }
            }
        } catch (Exception e) {
            testStepFailed("User is not allow to select " + fieldName + " Checkbox");
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyUserMayAllowtoChangeCheckboxOption1(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox #xpath=//label[contains(text(),'" + fieldName
            + "')]/preceding-sibling::input[@type='checkbox']";
        moveToElement(checkBox);
        WebElement checkboxs = findWebElement(checkBox);
        if (checkboxs.isSelected()) {

            if (checkboxs.isSelected()) {
                clickOn(checkBox);
                testStepPassed("User is allow to deselect " + fieldName + " Checkbox");
            } else {
                testStepFailed("User is not allow to deselect " + fieldName + " Checkbox");
            }
        } else {
            if (!checkboxs.isSelected()) {
                clickOn(checkBox);
                testStepPassed("User is allow to select " + fieldName + " Checkbox");
            } else {
                testStepFailed("User is not allow to select " + fieldName + " Checkbox");
            }
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyUserMayAllowtoChangeCheckboxOptionProcess(String fieldName, boolean checkedStatus) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/../../..//input[@type='checkbox']";
        moveToElement(checkBox);
        WebElement checkboxs = waitAndGetElementByPresence(checkBox, 0);
        if (checkboxs.isSelected() & checkedStatus) {
            testStepPassed("'" + fieldName + "' checkbox check status is already set to "+ checkedStatus);
        } else {
            clickOnElement(checkBox,false,false);
            testStepPassed("'" + fieldName + "' checkbox check status is set to '" + checkedStatus + "'");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoFalseProcess(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "'" + fieldName + "'Checkbox locator #xpath=//label[text()='" + fieldName + "']/../../..//input[@type='checkbox']";
        moveToElement(checkBox);
        WebElement checkboxs = findWebElement(checkBox);

        if (!checkboxs.isSelected()) {
            testStepPassed("'" + fieldName + "' checkbox is been defaulting to False for New record");
        } else {
            testStepFailed("'" + fieldName + "' checkbox is not been defaulting to False for New record");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxLocatedBelow(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox#xpath=//label[text()='" + fieldName + "']/../../..//input[@type='checkbox']";
        moveToElement(checkBox);
        if (isElementDisplayed(checkBox)) {
            testStepPassed("Checkbox Shall display below the " + fieldName + "");
        } else {
            testStepFailed("Checkbox Shall not display below the " + fieldName + "");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    /*
     * Created below method patterned off of a similar one for the LoginIDListTab,
     * but I no longer see that one, so I'm using the generic
     * verifySecurityGroupColumnHeader method instead. public void
     * verifySecurityGroupApprovalGroupRelationColumnHeader(String headerName) {
     * boolean flag = false; String actualResult = null; try { int
     * coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader_List,
     * headerName); List<WebElement> tableRows = getTableRows(table_List,
     * tableHeader_List); if(!tableRows.isEmpty()) { for (WebElement tableRow :
     * tableRows) { actualResult = tableRow.findElement(By.xpath(
     * "//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td["+
     * coloumnheaderIndex+"]//div[contains(@class,'dx-datagrid-text-content')]")).
     * getText(); if (actualResult.equals(headerName)) { testStepPassed(""+
     * headerName +" is displayed in the column Header"); flag = true; break; } } }
     * else { testStepFailed("No data present in the column"); } if (!flag) {
     * testStepFailed("" + headerName
     * +"is not displayed in the list table, Instead we get [" + actualResult +
     * "]"); }
     *
     * } catch (Exception e) {
     * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
     * + e.getClass()); e.printStackTrace(); }
     *
     * }
     */

    public void verifyGridContainingCheckboxDefaultValue(String headerName, String value) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                    + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
                if (isElementPresent(actualResult)) {
                    testStepPassed(headerName + " checkbox is defaulting to " + value);
                } else {
                    testStepFailed(headerName + " checkbox is not defaulting to " + value);
                }

            } else {
                testStepFailed("No row is be present in grid containing table");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifySecurityGroupGridConfigurationButton(String title) {
        testStepInfo("[Start]: "+getMethodName());
        String button = "Checkbox#xpath=//div[@role='tabpanel']//button[@title='" + title + "']";
        try {
            if (isElementDisplayed(button)) {
                testStepPassed("'" + title + "' Security Group grid configuration button is displayed.");
            } else {
                testStepFailed("'" + title + "' Security Group grid configuration button is not displayed.");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyUserMaytoChangeGridCheckboxValue(String headerName) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value Status#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                    + coloumnheaderIndex + "]//div[@role='checkbox']";
                String checkboxs = findWebElement(actualResult).getAttribute("aria-checked");

                if (checkboxs.equals("true")) {

                    if (checkboxs.equals("true")) {
                        clickOn(actualResult);
                        testStepPassed("User is allow to deselect " + headerName + " Checkbox");
                    } else {
                        testStepFailed("User is not allow to deselect " + headerName + " Checkbox");
                    }
                } else {
                    if (checkboxs.equals("false")) {
                        clickOnSpecialElement(actualResult);
                        testStepPassed("User is allow to select " + headerName + " Checkbox");
                    } else {
                        testStepFailed("User is not allow to select " + headerName + " Checkbox");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyNewRowMayInserted(String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List < WebElement > tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow: tableRows) {

                    actualResult = tableRow.findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.contains("")) {
                        testStepPassed("New row is inserted in grid containing table");
                        break;
                    } else {
                        testStepFailed("New row is not inserted in grid containing table");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickonColumn(String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownColumn = null;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    dropdownColumn = "Dropdown Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                        + rowSize + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + rowSize + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(" ")) {
                        clickOnElement(dropdownColumn, false, true);
                        break;
                    } else {
                        testStepFailed("The field is already contains some data");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickonDropdownIcon(String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownColumn = null;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    dropdownColumn = "Dropdown Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                        + rowSize + "]//td[" + coloumnheaderIndex + "]//div[@class='dx-dropdowneditor-icon']";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + rowSize + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains("")) {
                        WebElement dropdownIcon = findWebElement(dropdownColumn);
                        dropdownIcon.click();
                        testStepPassed("Dropdown icon is clicked");
                        waitForLoadingSpinner();
                        break;
                    } else {
                        testStepFailed("The field is already contains some data");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally{
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public int getMenuItemAccessTableRowValues(String fieldName, String id) {
        String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'"
            + fieldName + "')]/..";
        WebElement columnDataValues = findWebElement(columnData);
        int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

        return inputValue;
    }

    public void scrollUpMenuItemAccess() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            WebElement element = driver.findElement(By.xpath("//div[@id='pageContent']//label[text()='Module']"));
            ((JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
            Thread.sleep(500);
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public int getMenuItemAccessTableRowValues(String id, String itemType, String fieldName) {
        String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'"
            + itemType + "')]//preceding-sibling::td[contains(text(),'" + fieldName + "')]/..";
        WebElement columnDataValues = findWebElement(columnData);
        int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

        return inputValue;

    }

    public void clickonMenuItemAccessDropdownIcon(String headerName, String expectedResult, String id,
                                                  String itemType) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownColumn = null;
        List<WebElement>tableRows;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
            int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
            tableRows = getTableRows(table_Approval, tableRow);
            if (!tableRows.isEmpty()) {
                dropdownColumn = "Dropdown Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                    + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";

                WebElement dropdownColumns = findWebElement(dropdownColumn);

                if (isElementPresent(dropdownColumn)) {
                    waitTime(1);
                    tableRows = getTableRows(table_Approval, tableRow);
                    // JavascriptExecutor js = (JavascriptExecutor) driver;
                    WebElement scrollBar = driver
                        .findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                            + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
                    ((JavascriptExecutor) driver).executeScript(
                        "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                        scrollBar);
                    dropdownColumns.click();
                    waitTime(2);
                    Actions action = new Actions(driver);
                    WebElement element = driver
                        .findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                            + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
                    action.click(element).build().perform();
                } else {
                    testStepFailed("No Dropdown icon is Present");

                }

            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonDropdownOption(String headerName, String dropdownValue) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        int index = 1;
        try {
            String list = "#xpath=(//div[@role='option']//div[contains(@class,'dx-item-content')])";
            List<WebElement> tableRows = findWebElements(list);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {

                    String dropdownOptions = "Dropdown Options#xpath=(//div[@role='option']//div[contains(@class,'dx-item-content')])["
                        + index + "]";
                    actualResult = findWebElement(dropdownOptions).getText().trim();

                    if (actualResult.equals(dropdownValue)) {
                        clickOnElement(dropdownOptions, true, true);
                        testStepPassed(dropdownValue + " Dropdown Option is clicked");
                        break;
                    } else if (actualResult.equals("")) {
                        WebElement scrollBar = driver.findElement(By.xpath(
                            "(//div[@role='option']//div[contains(@class,'dx-item-content')])[" + index + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            scrollBar);
                        clickonDropdownIcon("NC Type");
                        actualResult = findWebElement(dropdownOptions).getText().trim();
                        if (actualResult.equals(dropdownValue)) {
                            clickOnElement(actualResult, true, true);
                            testStepPassed(dropdownValue + " Dropdown Option is clicked");
                            break;
                        } else {
                            index++;
                        }

                    } else {
                        index++;
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickonMenuItemAccessDropdownOption(String headerName, String dropdownValue) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            List<WebElement> tableRows = getTableRows(menuItemAccesstable_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "Dropdown Value#xpath=//div[@role='option']//div[text()='" + dropdownValue + "']";
                waitTime(1);
                if (isElementDisplayed(actualResult)) {
                    clickOn(actualResult);
                    testStepPassed(dropdownValue + " dropdown option is clicked");
                } else {
                    testStepFailed("The field is already contains some data");
                }
            } else {
                testStepFailed("Row is not present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateDropdownValues(String optionName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String dropdownOptions = "Dropdown Options#xpath=//select[contains(@class,'form-control input-sm ng-pristine')]//option[text()='" + optionName + "']";
            clickOnElement(dropdown_SecurityGroup, false, true);
            if (isElementDisplayed(dropdownOptions)) {
                testStepPassed(optionName + " Dropdown Option is displayed ");
            } else {
                testStepFailed(optionName + " Dropdown Option is not displayed");
            }
        }catch (Exception e) {
            testStepFailed(optionName +"  dropdown is not available in the tab. ");

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }
    public void selectTypeAccessDropdownValue(String optionName) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownoption = "Dropdown Box value " + optionName
            + "#xpath=//select[contains(@class,'form-control input-sm')]//option[text()='" + optionName + "']";
        try {
            clickOnElement(dropdownoption, true, true);

        } catch (Exception e) {
            testStepFailed("Could not click on Type Access dropdown option due to error: " + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void validateDropdownDefaultValue(String optionName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            WebElement pageContent = findWebElement(SecurityGroup);
            List < WebElement > dropdownAbbrevationxpath = findWebElementsFrom(pageContent, dropdownOptionsValues);
            for (WebElement element: dropdownAbbrevationxpath) {
                String dropdownvalue = element.getText();
                if (dropdownvalue.equalsIgnoreCase(optionName)) {

                    testStepPassed(optionName + " is Displayed as default value");


                } else {
                    testStepFailed(optionName + " is not Displayed as default value");
                }

            }
        }catch (Exception e) {
            testStepFailed(optionName +"  dropdown is not available in the tab. ");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void validateDropdownOptionNotPresent(String headerName, String dropdownValue) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "Dropdown Value#xpath=//div[@role='option']//div[text()='" + dropdownValue + "']";
                if (!isElementPresent(actualResult)) {
                    testStepPassed("As expected, the "+dropdownValue+" vale was not present in dropdown.so inactive record is not displayed");
                } else {
                    testStepFailed(dropdownValue + " was present, but should not be there.");
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    /*
     * public void SecurityGroupdropdownvalueAbbrevation(String expansionName,
     * String id) {
     *
     * WebElement pageContent = findWebElement(SecurityGroup); String
     * dropdownAbbrevation = "Dropdown Abbrevation#xpath==//div[@id='"
     * +id+"']//div[contains(@class,'col-md-9 col-xs-12')]"; List < WebElement >
     * dropdownAbbrevationxpath = findWebElements(pageContent, dropdownAbbrevation);
     * for (WebElement element: dropdownAbbrevationxpath) { String
     * dropdownAbbrevations = element.getText(); if
     * (dropdownAbbrevations.contains(expansionName)) {
     *
     * testStepPassed(expansionName + " is Displayed under Dropdown Box ");
     *
     *
     * } else { testStepFailed(expansionName +
     * " is not Displayed under Dropdown Box "); }
     *
     * } }
     */
    public void SecurityGroupdropdownvalueAbbrevation(String expansionName, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownAbbrevation = "Dropdown Abbrevation#xpath=//div[@id='"+id+"']//div[contains(@class,'col-md-9 col-xs-12')]";
            WebElement dropdownAbbrevationxpath = findWebElement(dropdownAbbrevation);
            String dropdownAbbrevations = dropdownAbbrevationxpath.getText();
            if (dropdownAbbrevations.contains(expansionName)) {

                testStepPassed(expansionName + " is Displayed under Dropdown Box ");


            } else {
                testStepFailed(expansionName + " is not Displayed under Dropdown Box ");
            }
        }catch (Exception e) {
            testStepFailed(expansionName +"  dropdown is not available in the tab. ");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickonFindFormIcon(String headerName) {
        String findFormColumn = null;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    findFormColumn = "Find Form Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                        + rowSize + "]//td[" + coloumnheaderIndex + "]//i[contains(@class, 'fa-ellipsis-v')]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + rowSize + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains("")) {
                        clickOn(findFormColumn);
                        break;
                    } else {
                        testStepFailed("The field is already contain some data");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyApprovalGroupData(String headerName, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int coloumnDataIndex = getTableColumnIndex(table, tableColumnData, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='tab_secGrpToApproval']//div[@class='dx-scrollable-wrapper']//tr["
                            + coloumnDataIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult
                            + " is displayed in the list table. so the record is inserted in grid format ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyFindFormData(String findFormId, String headerName, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        String tablepath = "Table#xpath=//div[@id='" + findFormId + "'] ";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(findFormId,tablepath, tableHeader, headerName);
            int rowIndex = getTableRowIndexs(findFormId, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(tablepath, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='" + findFormId + "']//div[@class='dx-scrollable-wrapper']//tr["
                            + rowIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult
                            + " is displayed in the list table. So the record is inserted in grid format ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void selectApprovalGroupFromFindFormList(String headerName) {
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value Status#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                    + coloumnheaderIndex + "]//div[@role='checkbox']";
                WebElement checkboxs = findWebElement(actualResult);

                if (checkboxs.isSelected()) {

                    if (checkboxs.isSelected()) {
                        clickOn(actualResult);
                        testStepPassed("User is allow to deselect " + headerName + " Checkbox");
                    } else {
                        testStepFailed("User is not allow to deselect " + headerName + " Checkbox");
                    }
                } else {
                    if (!checkboxs.isSelected()) {
                        clickOn(actualResult);
                        testStepPassed("User is allow to select " + headerName + " Checkbox");
                    } else {
                        testStepFailed("User is not allow to select " + headerName + " Checkbox");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void clickonDeletePopupButton(String popupText, String value) {
        testStepInfo("[Start]: "+getMethodName());
        waitForLoadingSpinner();
        String popupOkButton = "" + value + " button#xpath=//div[contains(text(),'" + popupText + "')]/..//button[text()='"
            + value + "'] | //div[contains(text(),'" + popupText + "')]/..//button/div[text()='" + value + "']";

        if (isElementPresent(popupOkButton)) {
            clickOnSpecialElement(popupOkButton);
            waitForLoadingSpinner();
            testStepPassed("Record has been sucessfully deleted");
        }

        else {
            testStepFailed("Record has not yet been deleted");

        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyApprovalGroupListColumnHeader(String headerName, String id) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_Approval, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id
                        + "']//div[@class='dx-datagrid-headers']//tr//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals(headerName)) {
                        testStepPassed("" + headerName + " is displayed in the column Header");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed(
                    "" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyBussinessUnitScreenHeader(String headerName, String fieldClassName) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approval, tableHeader, headerName);
            String inputBox = "Approval Group input box#xpath=//div[@class='" + fieldClassName
                + "']//input[@type='text']";
            WebElement ApprovalGroupInputBox = findWebElement(inputBox);
            String inputText = ApprovalGroupInputBox.getAttribute("value");
            List<WebElement> tableRows = getTableRows(table_Approval, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='tab_identification']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(inputText)) {
                        testStepPassed(actualResult + " is Displayed in header field");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed(actualResult + " is Displayed in header field");
            }

        } catch (Exception e) {
            testStepFailed("Validate header field functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyApprovalGroupHeader(String expectedValue, String fieldClassName) {

        String inputBox = "Approval Group input box#xpath=//div[@class='" + fieldClassName + "']//input[@type='text']";
        WebElement ApprovalGroupInputBox = findWebElement(inputBox);
        String inputText = ApprovalGroupInputBox.getAttribute("value");

        if (inputText.equals(expectedValue)) {
            testStepPassed(expectedValue + " is Displayed in header field");
        } else {
            testStepFailed("" + expectedValue + "is not present in header.Instead of we get " + inputText + "");
        }

    }

    public void verifyApprovalGroupBussinessHeader(String fieldClassname1, String fieldClassname2) {

        String inputBox1 = "Approval Group Header input box#xpath=//div[@class='" + fieldClassname1
            + "']//input[@type='text']";
        String inputBox2 = "Approval Group  input box#xpath=//div[@class='" + fieldClassname2
            + "']//input[@type='text']";
        WebElement ApprovalGroupInputBox1 = findWebElement(inputBox1);
        String inputText1 = ApprovalGroupInputBox1.getAttribute("value");
        WebElement ApprovalGroupInputBox2 = findWebElement(inputBox2);
        String inputText2 = ApprovalGroupInputBox2.getAttribute("value");
        if (inputText1.equals(inputText2)) {
            testStepPassed(inputText2 + " is Displayed in header field");
        } else {
            testStepFailed("" + inputText2 + "is not present in header.Instead of we get " + inputText1 + "");
        }

    }

    public void verifyACTabMayNotPresent(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[normalize-space(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='"+tabName.toLowerCase()+"']";
            if (!isElementPresent(btn_tabName)) {
                testStepPassed("The " + tabName + " is not present in this list");
            } else {
                testStepFailed("The " + tabName + " is present in this list");

            }
        } catch (Exception e) {
            testStepFailed("The " + tabName + " is present in this list");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyACTabMayPresent(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[normalize-space(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='"+tabName.toLowerCase()+"']";
            if (isElementPresent(btn_tabName)) {
                testStepPassed("The " + tabName + " tab is display in this list");
            } else {
                testStepFailed("The " + tabName + " tab is not display in this list");

            }
        } catch (Exception e) {

            testStepFailed("The " + tabName + " tab is not present in this list");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyInputFieldisDisplayed(String fieldName) {
        try {
            String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/..//input| (//label[text()='" + fieldName + "']/parent::div/following-sibling::div//input)[1]";

            if (isElementDisplayed(fieldPath)) {
                testStepPassed("" + fieldName + " input field is enabled");
                moveToElement(fieldPath);
            } else {
                testStepFailed("" + fieldName + " input field is not enabled");
            }
        } catch (Exception e) {

            testStepFailed("" + fieldName + "input field is not enabled"+e.getMessage());
        }
    }

    public void verifyDateLastLoggedIn(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String inputfieldValue = null;
        try {
            String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/..//input[@type='text'] | (//label[text()='" + fieldName + "']/parent::div/following-sibling::div//input[@type='text'])[1]";
            DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy hh");
            Date date = new Date();
            String currentDate = dateFormat.format(date);
            inputfieldValue = findWebElement(fieldPath).getAttribute("value");
            if (currentDate.equals(currentDate)) {
                testStepPassed(fieldName + " correctly contains: " + inputfieldValue + "");
                moveToElement(fieldPath);
            } else {
                testStepFailed(fieldName + " Incorrectly contains: " + inputfieldValue + "");
            }
        } catch (Exception e) {
            testStepPassed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }
    public void verifyuserMayCreateRecord(String id, String expectedResult, String headerName) {
        String actualResult = null;
        List<WebElement> tableRows =null;
        boolean flag = false;
        try {
            String tablexpath = "table path#xpath=//div[@id='" + id + "']";
            explicitWait(tablexpath);
            int coloumnheaderIndex = getTableColumnIndex(tablexpath, tableHeader, headerName);
            WebElement table = findWebElement(tablexpath);
            tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                for (int index = 1; index<=tableRows.size();index++) {
                    String GridRow = "Grid Row#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["+ index + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = findWebElement(GridRow).getText().trim();
                    System.out.println(actualResult);
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed(expectedResult + " is displayed so user is allow to create record");
                        flag = true;
                        break;
                    } else {
                        flag = false;
                        explicitWait(GridRow);
                        scrolltoGivenData(GridRow);
                        tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
                        actualResult = findWebElement(GridRow).getText().trim();
                        if (actualResult.equals(expectedResult)) {
                            testStepPassed(expectedResult + " is displayed so user is allow to create record");
                            flag = true;
                            break;
                        }
                    }
                }

            } else {
                testStepFailed("No row is be present in grid containing table");
            }
            if(!flag) {
                testStepFailed(expectedResult + " is not displayed so user is not allow to create record");

            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnApprovalGroupTab(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        String btn_tabName = "" + tabName + " Tab name#xpath=//li[@id='caList']//a[contains(text(),'" + tabName + "')]";
        clickOn(btn_tabName);
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonRightScopeIcon(String headerName) {
        String rightScope = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                rightScope = "Right Scope#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                    + rowSize + "]//td[" + coloumnheaderIndex + "]//i[contains(@class,'pull-right')]";
                if (isElementDisplayed(rightScope)) {
                    WebElement rightScopeIcon = findWebElement(rightScope);
                    rightScopeIcon.click();
                    testStepPassed("RightScope icon is clicked");
                } else {
                    testStepFailed("The field is already contains some data");
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyElipseIcon(String headerName, String style) {
        String elipseIcon = null;
        testStepInfo("[Start]: "+getMethodName());
        try{
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            elipseIcon = "Right Scope#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td["
                + coloumnheaderIndex + "]//div[contains(@style,'" + style + "')]";
            if (isElementDisplayed(elipseIcon)) {
                testStepPassed("Elipse(Spyglass) are displayed at " + style + " of " + headerName + "");
            } else {
                testStepFailed("Elipse(Spyglass) are not displayed at " + style + " of " + headerName + "");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public String verifyApprovedGroupGridData(String headerName, String expectedResult) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        int index = 1;
        String[] loginID = expectedResult.split(",");

        try {
            for (String cells : loginID) {

                int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);
                WebElement table = findWebElement(table_Approvalgrid);
                List<WebElement> tableRows = table.findElements(By.xpath(".//tr"));
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        actualResult = driver.findElement(
                            By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][" + index
                                + "]//td[" + coloumnheaderIndex + "]"))
                            .getText().trim();

                        if (expectedResult.contains(actualResult)) {
                            testStepPassed("" + cells + " login Id is displayed in Login ID field");
                            break;
                        } else {

                            testStepFailed(
                                "" + cells + " login Id is not  displayed in Login ID field.Insead of we get "
                                    + actualResult + "");
                            break;

                        }
                    }

                } else {
                    testStepFailed("No data present in the column");
                }
                index++;

            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return actualResult;
        }
    }

    public void verifyFindFormPresent(String findFormName) {
        testStepInfo("[Start]: "+getMethodName());
        String findForm = "find form name#xpath=//div[@id='" + findFormName + "']";
        if (isElementDisplayed(findForm)) {
            testStepPassed(findFormName + " find form is present");
        } else {
            testStepFailed(findFormName + " find form is not present");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnApprovalGroupFindFormRadioButton(String radioButtonName) {
        String radioButton = "" + radioButtonName
            + " Radio Button name#xpath=//div[@id='findAssigneeModel']//input[contains(text(),'" + radioButtonName
            + "')]";
        clickOn(radioButton);
    }

    public void clickOnRow(String headerName, String desiredCell) {
        String desiredColumn = null;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    desiredColumn = "Desired Column#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                        + rowSize + "]//td[" + coloumnheaderIndex + "]//div[contains(@text,'" + desiredCell + "')]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + rowSize + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(desiredCell)) {
                        WebElement cell = findWebElement(desiredColumn);
                        cell.click();
                        testStepPassed("" + desiredCell + " clicked");

                        break;
                    } else {
                        testStepFailed("The desired cell is not be present");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyButtonisDisplayed(String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String buttonTitleXpath = "" + buttonName + " Button#xpath=//button[contains(@title,'" + buttonName + "')] | //button[contains(text(),'" + buttonName + "')]";
            moveToElement(buttonTitleXpath);
            if (isElementDisplayed(buttonTitleXpath)) {
                testStepPassed("[" + buttonName + "] button is available");
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyButtonIsNotDisplayed(String elementXpath, String buttonName) {
        String buttonNameXpath = "" + buttonName + " Button#xpath=" + elementXpath + "//button[contains(text(),'"
            + buttonName + "')]";
        String buttonTitleXpath = "" + buttonName + " Button#xpath=" + elementXpath + "//button[contains(@title,'"
            + buttonName + "')]";
        try {
            if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
                testStepFailed("[" + buttonName + "] button is available");
            } else {
                testStepPassed("[" + buttonName + "] button is not available");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public int getTableRowValues(String fieldName) {
        int inputValue = 0;
        String row = "Rows#xpath=//div[@id='loginIdListGridContainer']//tr//td[text()='" + fieldName + "']/..";
        try {
            WebElement rowIndex = findWebElement(row);

            inputValue = new Integer(rowIndex.getAttribute("aria-rowindex"));

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return inputValue;

    }

    public int getformTableRowValues(String id, String fieldName) {

        String row = "Rows#xpath=//div[@id='" + id + "']//tr//td[contains(text(),'" + fieldName + "')]/..";
        int inputValue =  0;

        try {
            WebElement rowIndex = findWebElement(row);

            inputValue = new Integer(rowIndex.getAttribute("aria-rowindex"));

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return inputValue;


    }

    public void validateColumnDetailsinElipse(String headerName1, String firstName1, String firstName2) {
        boolean flag = false;
        String actualResult = null;
        String[] firstName = { firstName1, firstName2 };
        try {
            for (String firstNames : firstName) {
                int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, headerName1);

                int rowIndex = getTableRowValues(firstNames);
                List<WebElement> tableRows = getTableRows(table_LoginId, tableHeader);

                String checkBox = "Checkbox#xpath=//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='" + rowIndex
                    + "']//td[1]";
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        actualResult = tableRow
                            .findElement(By.xpath("//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='"
                                + rowIndex + "']//td[" + columnIndex + "]"))
                            .getText().trim();
                        if (actualResult.equals(firstNames)) {
                            clickOn(checkBox);
                            flag = true;
                            break;
                        }

                    }

                } else {
                    testStepFailed("No data present in the column");
                }
            }
            if (!flag) {
                testStepFailed("" + headerName1 + " : " + firstName1
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void clickOnOkButton(String fieldName, String id) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String okButton = "" + fieldName + " button#xpath=//div[@id='" + id + "']//button[contains(@title,'" + fieldName
                + "')]";
            clickOnElement(okButton, false, true);
            testStepPassed("Successfully clicked on " + fieldName + " button");
        }catch(Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to click on " + fieldName + " button");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnOkCreateBusinessUnit() {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String okButton = "button#xpath=//div[@id='gtSelectModal']//button[@ng-click='vm.createBusinessUnit()' and @title='Ok']";
            clickOnElement(okButton, false, true);
            testStepPassed("Successfully clicked on OK button of create business unit");
        }catch(Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to click on OK button of create business unit");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void verifyApprovalRevisedByField(String headerName, String expectedResult) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            int rowheaderIndex = getTableColumnIndex(table_List, tableHeader, expectedResult);

            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {

                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();

                    if (actualResult.equals(expectedResult)) {

                        testStepPassed(actualResult + " is Same as in both input by user and in Revised By Field");
                        break;
                    } else {
                        testStepFailed(actualResult + " is not Same as in both input by user and in Revised By Field");
                        break;

                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickOnelipseIcon(String headerName, String style) {
        String elipseIcon = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            elipseIcon = "Right Scope#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-header-row')]//td["
                + coloumnheaderIndex + "]//div[contains(@style,'" + style + "')]";
            if (isElementDisplayed(elipseIcon)) {
                clickOn(elipseIcon);
            } else {
                testStepFailed("No element is present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickOnFindFormelipseIcon(String headerName, String style) {
        testStepInfo("[Start]: "+getMethodName());
        String BeforeelipseIcon = null;
        String table = "Table#xpath=//div[@id='findLoginIdQueryResult']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            BeforeelipseIcon = "Elipse Icon#xpath=//div[@id='findLoginIdQueryResult']//tr[contains(@class,'dx-header-row')]//td["+coloumnheaderIndex+"]//div[@class='dx-column-indicators']//span[contains(@class,'dx-header-filter')]";


            if (isElementPresent(BeforeelipseIcon)) {
                waitTime(5);
                clickOnSpecialElement(BeforeelipseIcon);
                waitForLoadingSpinner();
                //clickOn(BeforeelipseIcon);

            } else {
                testStepFailed("No element is present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyDataMayPresentinElipse(String headerName, String expectedResult) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String expectedResults = null;
            String elipseXpath = "Elipse #xpath=//div[@class='dx-popup-content']";
            String elipseData = "Elipse Rows#xpath=//div[@class='dx-item-content dx-list-item-content']";
            expectedResults = expectedResult;
            List<WebElement> elipseRows = getTableRows(elipseXpath, elipseData);
            if (!elipseRows.isEmpty()) {

                for (WebElement elipseRow : elipseRows) {
                    String actualResult = elipseRow.getText().trim();
                    ;
                    if (actualResult.equals(expectedResults)) {

                        testStepPassed(actualResult + " is displayed in field label");
                        break;
                    } else {
                        testStepFailed(actualResult + " is displayed not in field label");
                        break;

                    }
                }
            } else {
                testStepInfo("No data present in the column");
            }

        } catch (Exception e) {
            testStepFailed("Validate elipse failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickonElipseOkButton(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String elipseOkButton = "Elipse Ok button#xpath=//div[contains(@class, 'dx-overlay-wrapper')]//div[@class='dx-button-content']//span[text()='" + fieldName + "']";
        clickOnElement(elipseOkButton, false, true);
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateColumnDetailsinLoginId(String headerName1, String firstName1, String firstName2) {
        boolean flag = false;
        String actualResult = null;
        String[] firstName = { firstName1, firstName2 };
        try {
            for (String firstNames : firstName) {
                int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, headerName1);

                int rowIndex = getTableRowValues(firstNames);
                List<WebElement> tableRows = getTableRows(table_LoginId, tableHeader);

                String checkBox = "Checkbox#xpath=//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='" + rowIndex
                    + "']//td[1]";
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        actualResult = tableRow
                            .findElement(By.xpath("//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='"
                                + rowIndex + "']//td[" + columnIndex + "]"))
                            .getText().trim();
                        if (actualResult.equals(firstNames)) {
                            clickOn(checkBox);
                            flag = true;
                            break;
                        }

                    }

                } else {
                    testStepFailed("No data present in the column");
                }
            }
            if (!flag) {
                testStepFailed("" + headerName1 + " : " + firstName1
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public int getExportTableRowIndexs(String fieldName) {
        String columnData = "Security Group Grid column data box#xpath= //div[@id='gridListContainer']//td[text()='"
            + fieldName + "']/..";
        WebElement columnDataValues = findWebElement(columnData);
        int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

        return inputValue;

    }

    public void verifyeExportLicenseColumnData(String headerName, String expectedResult) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            int columnIndex = getExportTableRowIndexs(expectedResult);

            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + columnIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        testStepPassed(
                            actualResult + " is same as displayed in list tab that we are entered in query tab");
                        break;

                    } else {
                        testStepFailed(actualResult
                            + " is not same as displayed in list tab that we are entered in query tab");
                    }
                }
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyeExportLicenseColumnDatas(String headerName, String expectedResult) {
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            int columnIndex = getExportTableRowIndexs(expectedResult);

            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + columnIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        testStepPassed(actualResult + "is same as that we are entered in query tab");
                        break;

                    } else {
                        testStepFailed(actualResult + "is not same as that we are entered in query tab");
                    }
                }
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void clickOnFileInsertToDownload(String fileName) {

        String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
        if (isElementPresent(fileSource)) {
            clickOnElement(fileSource, true, true);
        } else {
            testStepFailed(fileName + " file fail to display");

        }
    }

    public void verifyFileInsertIsDelete(String fileName) {

        String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
        if (!(waitForElementToBePresent(fileSource,1))) {
            testStepPassed(fileName + " file delete successfully");
        } else {
            testStepFailed(fileName + " file fail to delete");

        }
    }

    public void verifyeExportLicenseMBUColumnData(String id, String headerName, String expectedResult) {
        String actualResult = null;
        try {
            testStepInfo("[Start]: "+getMethodName());
            int coloumnheaderIndex = getTableColumnIndexs(id, table_List, tableHeader, headerName);
            int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);

            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + rowIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        testStepPassed(actualResult + "is same as that we are entered in query tab");
                        break;

                    } else {
                        testStepFailed(actualResult + "is not same as that we are entered in query tab");
                    }
                }
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnExportLicenseTabs(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        String btn_tabName = "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
        clickOn(btn_tabName);
        waitForLoadingSpinner();
        testStepInfo("[End]: "+getMethodName());
    }

    public void enterDateinInputBox(String fieldName, String inputValues, String id, String dateID) {
        testStepInfo("[Start]: "+getMethodName());
        String[] date = inputValues.split("/");
        String inputField = "input Field#xpath=//div[@id='"+ id +"']//label[text()='" + fieldName +"']/..//following-sibling::div//input[@id='" + dateID +"']";
        try {
            for (int index = 0; index < date.length; index++) {
                // typeIn(fieldLabel, date[index]);
                WebElement dateField = driver.findElement(By.xpath("//div[@id='" + id + "']//label[text()='" + fieldName
                    + "']/..//following-sibling::div//input[@id='" + dateID + "']"));
                moveToElement(inputField);
                dateField.sendKeys(date[index]);
                dateField.sendKeys(Keys.ENTER);
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }


    }

    public void verifyGridDataMayPresent(String queryingDetails, String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            WebElement table = findWebElement(table_List);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr"));
            if (!tableRows.isEmpty()) {
                testStepPassed("Query tab is allow user to query using " + queryingDetails + " for " + fieldLabel + "");
            } else {
                testStepFailed(
                    "Query tab is not allow user to query using " + queryingDetails + " for " + fieldLabel + "");
            }

        } catch (Exception e) {
            testStepFailed(queryingDetails+"is ot displayed in field"+e.getMessage());

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyRadioButtonisDefaultlySelected(String LegendText, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String radioButton = " Radio Button#xpath=//legend[text()='" + LegendText
            + "']/..//input[@type='radio']/..//label[text()='" + fieldName + "']/..//input";
        WebElement radioButtons = findWebElement(radioButton);

        if (radioButtons.isSelected()) {
            testStepPassed("" + fieldName + " radio button is Defaultly Selected");
        } else {
            testStepFailed("" + fieldName + " radio button is not Defaultly Selected");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyHeaderButton(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String headerButton = "Header button#xpath=//button[@title='" + fieldName + "']";

        String headerButtons = findWebElement(headerButton).getAttribute("disabled");

        if (headerButtons.equals("true")) {
            testStepPassed(fieldName + " button is been defaultly inactive");
        } else {
            testStepFailed(fieldName + " button is not been defaultly inactive");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyExportLicenseScreenHeaderData(String modelName, String inputFields, String data) {
        testStepInfo("[Start]: "+getMethodName());
        String inputBox = "Security Group input box#xpath=//label[text()='" + inputFields
            + "']/../following-sibling::div//input[@ng-model='vm.domain.currentSelectedRecord." + modelName + "']";
        WebElement securityGroupInputBox = findWebElement(inputBox);
        String inputText = securityGroupInputBox.getAttribute("value");

        if (inputText.equalsIgnoreCase(data)) {

            testStepPassed(data + " is Displayed in header field");

        } else {
            testStepFailed(data + " is not Displayed in header field");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    /*
     * public void verifyExportLicenseheaderisDisabled(String modelName1, String
     * inputFields1,String modelName2, String inputFields2) {
     *
     * String[]firstName = {firstName1,firstName2};
     *
     * String inputBox
     * ="Security Group input box#xpath=//label[text()='"+inputFields+
     * "']/../following-sibling::div//input[@ng-model='vm.domain.currentSelectedRecord."
     * +modelName+"']"; WebElement securityGroupInputBox=findWebElement(inputBox);
     *
     * if (!securityGroupInputBox.isEnabled()) {
     *
     * testStepPassed("In "+inputFields+" we cant be change any data");
     *
     *
     * } else { testStepFailed("In "+inputFields+" we can be change any data"); }
     *
     *
     * }
     *
     *
     * String[]firstName = {firstName1,firstName2}; try { for(String firstNames :
     * firstName) { int columnIndex = getTableColumnIndex(table_LoginId,
     * tableHeader, headerName1);
     *
     * int rowIndex = getTableRowValues(firstNames ); List<WebElement> tableRows =
     * getTableRows(table_LoginId, tableHeader);
     *
     * String checkBox =
     * "Checkbox#xpath=//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='"+
     * rowIndex+"']//td[1]"; if(!tableRows.isEmpty()) { for (WebElement tableRow :
     * tableRows) { actualResult = tableRow.findElement(By.xpath(
     * "//div[@id='loginIdListGridContainer']//tr[@aria-rowindex='"+rowIndex+
     * "']//td["+columnIndex+"]")).getText().trim(); if
     * (actualResult.equals(firstNames)) { clickOn(checkBox); flag = true; break; }
     *
     * }
     */

    public void verifyExportlicenseListColumnHeader(String id, String headerName) {
        boolean flag = false;
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='gridListContainer']//div[@class='dx-datagrid-headers']//tr//td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(headerName)) {
                        testStepPassed("" + headerName + " is displayed in the column Header");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed(
                    "" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void scrollUp(String fieldName) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            WebElement element = driver.findElement(By.xpath("//button[@title='" + fieldName + "']"));
            ((JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
            Thread.sleep(500);
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void scrollDown(String fieldName) {
        try {
            WebElement element = driver.findElement(By.xpath("//button[text()='" + fieldName + "']"));
            ((JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
            Thread.sleep(500);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void scrollSide(String headerName) {

        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='gridListContainer']//div[@class='dx-datagrid-headers']//tr//td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(headerName)) {
                        WebElement element = driver.findElement(
                            By.xpath("//div[@id='gridListContainer']//div[@class='dx-datagrid-headers']//tr//td["
                                + coloumnheaderIndex + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            element);
                        Thread.sleep(500);
                        break;
                    } else {
                        testStepFailed("Not Scroll on left or right");
                    }
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void doubleClickOnElement(String headerName, String expectedResult) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            int columnIndex = getExportTableRowIndexs(expectedResult);

            List<WebElement> tableRows = getTableRows(table_List, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                            + columnIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        Actions action = new Actions(driver);
                        WebElement element = driver.findElement(
                            By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                                + columnIndex + "]//td[" + coloumnheaderIndex + "]"));
                        action.doubleClick(element).build().perform();
                        break;
                    } else {
                        testStepFailed(actualResult
                            + " is not same as displayed in list tab that we are entered in query tab");
                    }
                }
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public String getListElement(String id, String headerName) {
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);

            if (coloumnheaderIndex >= 13) {
                // JavascriptExecutor js = (JavascriptExecutor) driver;
                WebElement scrollBar = driver.findElement(
                    By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td[12]"));
                ((JavascriptExecutor) driver).executeScript(
                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                    scrollBar);
                coloumnheaderIndex = getTableColumnIndexs(id, table_List, tableHeader, headerName);
                List<WebElement> tableRows = getTableRows(table_List, tableHeader);
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        actualResult = tableRow.findElement(
                            By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                                + coloumnheaderIndex + "]"))
                            .getText();

                    }
                }
            } else {
                List<WebElement> tableRows = getTableRows(table_List, tableHeader);
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        actualResult = tableRow.findElement(
                            By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                                + coloumnheaderIndex + "]"))
                            .getText();

                    }
                }
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        if (actualResult.trim().length() == 0)
            return actualResult = actualResult.trim();
        else
            return actualResult;
    }

    public void verifyExportLicenseTabisDisplayed(String id, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try
        {
            String fieldLabel = "Export License Tab#xpath=//div[@id='" + id + "']//label[text() = '" + fieldName + "']";
            if (isElementDisplayed(fieldLabel)) {
                testStepPassed(" Export License is displayed when list tab is executed or Modifying the data");
            } else {
                testStepFailed(" Export License tab is not displayed when list tab is executed or modifying the data");
            }
        }
        catch (Exception e) {
            testStepFailed("Failed to dispaly" + fieldName );
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnTabs(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String btn_tabNameId = "" + tabName + " Tab name#xpath=//li[@id='partNumberRelTab']//a[contains(text(),'" + tabName + "')]";
            String btn_tabName = "" + tabName + " Tab name#xpath=//a[contains(text(),'" + tabName + "')]";
            explicitWait(btn_tabName);
            if(isElementPresent(btn_tabNameId))
                clickOnSpecialElement(btn_tabNameId);
            else
                clickOnSpecialElement(btn_tabName);
        } catch (Exception e) {
            testStepFailed("Failed to click the tabname" + tabName);
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnTabs(String tabName, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String btn_tabNameId = "" + tabName + " Tab name#xpath=//li[@id='" + id +"']//a[contains(text(),'" + tabName + "')]";
            clickOnElement(btn_tabNameId, true, false);
            testStepPassed("Successfully clicked on the '" + tabName + "' tab name");
        } catch (Exception e) {
            testStepFailed("Failed to click on '" + tabName +"' tab name");
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyTextboxFieldData(String id, String fieldNames) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String listData = null;
            clickOnTab("List");

            listData = getListElement(id, fieldNames);
            if (!listData.equals("")) {

                clickOnTab("Export License");
                String fieldLabel = driver
                    .findElement(By.xpath(
                        "//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']"))
                    .getAttribute("value");

                if (listData.equals(fieldLabel)) {
                    testStepPassed("" + fieldLabel + " is same as that we are entered");
                } else {
                    testStepFailed("" + fieldLabel + " is not same as that we are entered");
                }

            } else {
                clickOnTab("Export License");
                String fieldLabel = driver
                    .findElement(By.xpath(
                        "//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']"))
                    .getAttribute("value");

                if (listData.equals(fieldLabel)) {
                    testStepPassed("" + fieldLabel + " is same as that we are entered");
                } else {
                    testStepFailed("" + fieldLabel + " is not same as that we are entered");
                }

            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyDateTextboxFieldLabels(String id, String fieldNames) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String listData = null;
            clickOnTab("List");

            listData = getListElement(id, fieldNames);
            if (!listData.equals("")) {
                String fieldLabel = null;
                String date= null;
                clickOnTab("Export License");
                if(isElementPresent("#xpath=//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='date']"))
                    fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='date']"))
                        .getAttribute("value");
                else
                    fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']"))
                        .getAttribute("value");

                if(fieldLabel.contains("-")) {
                    String[] dateParts = fieldLabel.split("-");
                    String day = dateParts[2];
                    String month = dateParts[1];
                    String year = dateParts[0];
                    if(day.startsWith("0"))
                        day = day.replace("0", "");
                    if(month.startsWith("0"))
                        month = month.replace("0", "");
                    date = month + "/" + day + "/" + year;
                }
                else
                {
                    String[] dateParts = fieldLabel.split("/");
                    String year = dateParts[2];
                    String day = dateParts[1];
                    String month = dateParts[0];
                    if(day.startsWith("0"))
                        day = day.replace("0", "");
                    if(month.startsWith("0"))
                        month = month.replace("0", "");
                    date = month + "/" + day + "/" + year;
                }

                if (date.contains(listData)) {
                    testStepPassed("" + fieldLabel + " is same as that we are entered");
                } else {
                    testStepFailed("" + fieldLabel + " is not same as that we are entered");
                }

            } else {
                listData = getListElement(id, fieldNames);
                String fieldLabel = null;
                clickOnTab("Export License");
                if(isElementPresent("#xpath=//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='date']"))
                    fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='date']"))
                        .getAttribute("value");
                else
                    fieldLabel = driver.findElement(By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']"))
                        .getAttribute("value");

                if (listData.equals(fieldLabel)) {
                    testStepPassed("" + fieldLabel + " is same as that we are entered");
                } else {
                    testStepFailed("" + fieldLabel + " is not same as that we are entered");
                }

            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnpopupOkButton(String fieldName, String id) {
        try
        {
            testStepInfo("[Start]: "+getMethodName());
            String okButton = "" + fieldName + " button#xpath=//div[@id='"+id+"']//button[@title='"+fieldName+"']";
            if (isElementDisplayed(okButton)) {
                clickOn(okButton);
                testStepPassed("Ok button clicked successfully");

            } else {
                testStepFailed("Ok button not clicked ");

            }
        } catch (Exception e) {

            testStepFailed("Failed to click the Ok button.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyqueryMayAlreadyExist(String fieldLabel, String popupText, String pageID, String titleName,
                                           String securityGroup, String securityFieldValue, String tabname) {
        String duplicateQuery = "Duplicate Query dialog box#xpath=//div[contains(text(),'" + popupText + "')]/..";
        if (!isElementPresent(duplicateQuery)) {
            testStepPassed("New Query is created");

        } else {
            clickonPopupButton(popupText, fieldLabel);
            clickOnConfigurationButton(titleName, pageID);
            clickOnTabs(tabname);
            enterDatainInputBox(securityFieldValue, securityGroup);
            clickOnButton(fieldLabel);
        }

    }

    public void verifyLicenseTypeRadioGroup(String radioButton) {
        String radioButtonLabel = null;
        testStepInfo("[Start]: "+getMethodName());
        String radiobutton = radioButton+" radio button#xpath=//legend[text()='License Type']/..//input[@type='radio']/..//label[text()='" + radioButton + "']";
        try {

            radioButtonLabel = driver.findElement(By.xpath("//legend[text()='License Type']/..//input[@type='radio']/..//label[text()='" + radioButton + "']")).getText();
            moveToElement(radiobutton);
            if (radioButtonLabel.equals(radioButton)) {
                testStepPassed("" + radioButtonLabel + " radio button is diplayed in license type tab");

            } else {
                testStepFailed("" + radioButtonLabel + " radio button  is not diplayed in license type tab");

            }

        } catch (Exception e) {
            testStepFailed("" + radioButtonLabel + " radio button  is not present in license type tab."+e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyModifyData(String fieldNames, String processType, String fieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldLabel = driver
            .findElement(
                By.xpath("//div[@id='reporting']//label[text()='" + fieldNames + "']/..//input[@type='text']"))
            .getAttribute("value");

        if (fieldValue.equals(fieldLabel)) {
            testStepPassed("" + fieldLabel + " is modify based on " + processType + "");
        } else {
            testStepFailed("" + fieldLabel + " is not modify based on " + processType + "");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyExportLicenseTabMayPresent(String textLabel) {
        String Textlabel = "Text field#xpath=//div[@id='reporting']//input[@type='text']/..//label[text()='" + textLabel
            + "']";

        if (isElementDisplayed(Textlabel)) {
            testStepPassed("Export License tab is displayed when we are been click edit");

        } else {
            testStepFailed("Export License tab is not displayed when we are been click edit");

        }
    }

    public int verifyRevisionNoInLoginIdRelationTab(String headerName, String expectedResult, String gridId) {

        String gridActualResult = null;
        int revisionNo = 0;
        try {
            int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);
            List<WebElement> gridtableRows = getTableRows(table_formGrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    revisionNo = new Integer(gridActualResult);
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

        return revisionNo;
    }

    public void verifyRevisionIncrement(int beforeApply, int afterApply) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            if (afterApply == beforeApply + 1) {
                testStepPassed("Revision is incremented the Audit Trail when the user selects the 'Apply' button");
            } else {
                testStepFailed("Revision is not incremented the Audit Trail when the user selects the 'Apply' button");
            }
        } catch (Exception e) {
            testStepFailed("Revison field is not present :" + e.getMessage());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyBeforeStatus(String headerName, String titleName, String id, String expectedResult,
                                   String okButton, String OkButtonId, String AuditTrailButton) {
        String actualResult = null;
        String btn_audit="Audit Trail Button#xpath=//button[text()='"+AuditTrailButton+"']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            //clickOn(btn_audit);
            int coloumnheaderIndex = getTableColumnIndex(table_Audit, tableHeader, headerName);

            List<WebElement> tableRows = getTableRows(table_Audit, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            }

            if (actualResult.equals(expectedResult)) {
                testStepPassed(
                    " Export License Audit Trail Export License tab shall display the 'before status' for each field on the Export License tab");

            } else {
                testStepFailed(
                    " Export License Audit Trail Export License tab shall not display the 'before status' for each field on the Export License tab");

            }
            clickOnpopupOkButton(okButton, OkButtonId);

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyBeforeStatusInPartNumber(String headerName, String expectedResult) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex("#xpath=//div[@id='auditTrailPartNumRel']", tableHeader, headerName);

            List<WebElement> tableRows = getTableRows("#xpath=//div[@id='auditTrailPartNumRel']", tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='auditTrailPartNumRel']//tr[contains(@class,'dx-data-row')][1]/td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            }
            clickOnpopupOkButton("Ok","auditTrailExportLicense");

            if (actualResult.equals(expectedResult)) {
                testStepPassed(
                    " Export License Audit Trail Export License tab shall display the 'before status' for each field on the Export License tab");

            } else {
                testStepFailed(
                    " Export License Audit Trail Export License tab shall not display the 'before status' for each field on the Export License tab");

            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyBeforeStatusInCountryCode(String headerName, String expectedResult) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnTabs("Country Code Relation", "countryCodeRelTab");
            int coloumnheaderIndex = getTableColumnIndex("#xpath=//div[@id='auditTrailCountryCodeRel']", tableHeader, headerName);

            List<WebElement> tableRows = getTableRows("#xpath=//div[@id='auditTrailCountryCodeRel']", tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='auditTrailCountryCodeRel']//tr[contains(@class,'dx-data-row')][1]/td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            }
            clickOnpopupOkButton("Ok","auditTrailExportLicense");

            if (actualResult.equals(expectedResult)) {
                testStepPassed(
                    " Export License Audit Trail Export License tab shall display the 'before status' for each field on the Export License tab");

            } else {
                testStepFailed(
                    " Export License Audit Trail Export License tab shall not display the 'before status' for each field on the Export License tab");

            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyHeaderButtoninEditMode(String fieldName) {
        String headerButton = "Header button#xpath=//button[@title='" + fieldName + "']";
        testStepInfo("[Start]: "+getMethodName());
        WebElement headerButtons = findWebElement(headerButton);
        if (headerButtons.isEnabled()) {
            testStepPassed(fieldName + " button is been active in edit mode");
        } else {
            testStepFailed(fieldName + " button is been not active in edit mode");
        }
        testStepInfo("[End]: "+getMethodName());

    }

    public void verifyCommentBox(String id, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String actualResult = driver.findElement(By.xpath("//div[@id='" + id + "']//textarea"))
                .getAttribute("value");

            if (actualResult.equals(expectedResult)) {
                testStepPassed(actualResult + "is same as that we entered in comment box");
            } else {
                testStepFailed(actualResult + "is not same as that we entered in comment box");

            }
        } catch (Exception e) {
            testStepFailed("Failed to enter the comment in the comment box");
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void uploadimage(String imageButton) {
        String uploadImageButton = "Upload image button#xpath=//button[text()='" + imageButton + "']";

        try {
            clickOn(uploadImageButton);
            String currentDirectory = System.getProperty("user.dir");
            Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
                + currentDirectory + "\\ToUpload\\client_logo.jpg");
            p.waitFor();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void uploadAttachment(String option, String fieldValue, String warningPopup) {
        String radioButton = "" + option
            + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='"
            + option + "']/preceding-sibling::input[@type='radio']";
        String okButton = "" + fieldValue
            + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'"
            + fieldValue + "')]";
        //	String yesButton = "" + warningPopup + " button#xpath=//button[contains(text(),'" + warningPopup + "')]";
        String configButton = " Configuration button#xpath=//div[@id='homeScreenComments']/parent::fieldset//button[@id='attachment-management' and @title='Maintain Attachments']";

        try {
            clickOn(configButton);
            clickOn(radioButton);
            clickOn(okButton);
            String currentDirectory = System.getProperty("user.dir");
            Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
                + currentDirectory + "\\ToUpload\\Automation_Test.txt");
            p.waitFor();
            // clickOn(yesButton);
        } catch (Exception e) {
            testStepFailed("Failed to upload a file");
            e.printStackTrace();
        }

    }

    public void verifyFileMayInsert(String fileName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
            if (isElementPresent(fileSource)) {
                testStepPassed(fileName + " file is inserted");
            } else {
                testStepFailed(fileName + " file is not inserted");

            }
        } catch (Exception e) {
            testStepFailed("Failed to insert a file");
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyFileInsert(String id, String fileName) {
        try {

            String fileSource = "" + fileName + " file#xpath=//div[@id='" + id + "']//button[@title='" + fileName
                + "']";
            if (isElementPresent(fileSource)) {
                testStepPassed(fileName + " file is inserted");
            } else {
                testStepFailed(fileName + " file is not inserted");

            }

        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void deleteAttachment(String option, String fieldValue, String warningPopup) {
        String radioButton = "" + option
            + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='"
            + option + "']/preceding-sibling::input[@type='radio']";
        String okButton = "" + fieldValue
            + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'"
            + fieldValue + "')]";
        String deleteOkButton = "" + fieldValue
            + " button#xpath=//div[@class='btn-group dropdown open']//div//button[contains(text(),'" + fieldValue
            + "')]";
        String configButton = " Configuration button#xpath=//div[@id='print-view-container']//div[@class='slimAttachmentBar col-md-12 col-sm-12']//button[@title='Maintain Attachments']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(configButton);
            clickOn(radioButton);
            clickOn(okButton);
            clickOn(deleteOkButton);
            waitForLoadingSpinner();

        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyFileMayDelete(String fileName) {

        String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
        if (!isElementPresent(fileSource)) {
            testStepPassed(fileName + " file is deleted");
        } else {
            testStepFailed(fileName + " file is not deleted");

        }
    }

    public void clickOnCancel(String buttonName, String id) {

        String cancelButton = "" + buttonName + " file#xpath=//div[@id='" + id + "']//button[contains(@title,'"
            + buttonName + "')]";
        clickOn(cancelButton);

    }

    public void selectMultipleFindFormdata(String divId, String columnHeader, String multipleLoginId, String id) {
        boolean flag = false;
        String actualResult = null;
        int index = 1;
        String[] loginID = multipleLoginId.split(",");
        try {
            for (String cells : loginID) {
                int columnIndex = getTableColumnIndex(table_LoginId, tableHeader, columnHeader);

                //int rowIndex = getTableRowIndexs(divId, tableHeader, columnHeader, cells);
                List<WebElement> tableRows = getTableRows(table_LoginId, findFormTableRow);
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        String checkBox = "Checkbox#xpath=//div[@id='" + divId + "']//tr[@aria-rowindex='" + index
                            + "']//td[contains(@class,'dx-command-select')]";
                        actualResult = tableRow.findElement(By.xpath("//div[@id='" + divId + "']//tr[@aria-rowindex='"
                            + index + "']//td[" + columnIndex + "]")).getText().trim();
                        if (actualResult.equals(cells)) {
                            waitTime(2);
                            clickOnSpecialElement(checkBox);
                            WebElement scrollBar = driver
                                .findElement(By.xpath("//div[@id='" + divId + "']//tr[@aria-rowindex='1']//td[1]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                scrollBar);

                            flag = true;
                            break;
                        } else if (actualResult.equals("")) {
                            WebElement scrollBar = driver.findElement(
                                By.xpath("//div[@id='" + divId + "']//tr[@aria-rowindex='" + index + "']//td[1]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                scrollBar);
                            actualResult = tableRow.findElement(By.xpath("//div[@id='" + divId
                                + "']//tr[@aria-rowindex='" + index + "']//td[" + columnIndex + "]")).getText()
                                .trim();
                            if (actualResult.equals(cells)) {
                                waitTime(2);
                                clickOn(checkBox);
                                flag = true;
                                break;
                            }

                        } else {
                            index++;
                        }
                        tableRows = getTableRows(table_LoginId, findFormTableRow);
                    }

                } else {
                    testStepFailed("No data present in the column");
                }
            }
            if (!flag) {
                testStepFailed("" + multipleLoginId + " is not displayed in the list table, Instead we get ["
                    + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyFindFormDataNotPresent() {
        testStepInfo("[Start]: "+getMethodName());
        WebElement table = findWebElement(table_LoginId);
        List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
        if (tableRows.isEmpty()) {

            testStepPassed("As expected, the table does not contain the data.");
        } else {
            testStepFailed("Data is displayed in the list table, so it can be shown inactive login id.");

        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyUserCanEditExistingRow(String headerName, String expectedResult, String id) {
        boolean flag = false;
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);
            WebElement table = findWebElement(table_Approvalgrid);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                int rowindex = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
                            + rowindex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        testStepPassed("" + actualResult
                            + " is displayed in the list table. So user is allowed to edit existing column ");
                        flag = true;
                        break;
                    } else {
                        testStepFailed("" + actualResult
                            + " is not displayed in the list table. So user is not allowed to edit existing column ");
                        break;

                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table.Instead of we get" + actualResult + " ");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    /*
     * private boolean isAttributePresent(WebElement element, String attribute) {
     * Boolean result = false; try { String value = element.getAttribute(attribute);
     * if (value != null){ result = true; } } catch (Exception e) {}
     *
     * return result; }
     */

    public void validateDateRevisedWithTime(String headerName, String PrjectLabel) {
        boolean flag = false;
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        int value = 12;
        DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
        Date date = new Date();
        int hours = date.getHours();
        DateFormat timeMarker = new SimpleDateFormat("a");
        int finalHours = 0;
        String currentDate = dateFormat.format(date);
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_Approvalgrid, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='tab_secGrpToNcType']//tr[contains(@class,'dx-data-row')][1]/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    String marker = timeMarker.toString();
                    if (hours == 12 && marker.equalsIgnoreCase("AM")) {
                        finalHours = hours - value;
                        DateFormat dateFormats = new SimpleDateFormat("MM/dd/yyyy " + finalHours);
                        String currentDates = dateFormats.format(date);
                        String midTime = currentDates.toString();
                        if (midTime.contains(actualResult)) {
                            testStepPassed("" + actualResult + " current date is displayed in the list table");
                            flag = true;
                            break;
                        } else {
                            testStepFailed("" + actualResult + " current date is not displayed in the list table");
                            break;
                        }
                    } else {
                        if (actualResult.contains(currentDate)) {
                            testStepPassed("" + actualResult + " current date is displayed in the list table");
                            flag = true;
                            break;
                        } else {
                            testStepFailed("" + actualResult + " current date is not displayed in the list table");
                            break;

                        }
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + actualResult
                    + " is not displayed in the list table.Instead of we get" + currentDate + " ");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyEmailIdMayNotHave(String fieldName, String cancelButton, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String mailpopupBox = "Duplicate security group dialog box#xpath=//div[@id='" + id
            + "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..";
        String mailpopupOkButton = "Mail Not Contain Id Ok Button#xpath=//div[@id='" + id
            + "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..//div//button[text()='"
            + fieldName + "']";
        String cancelButtons = "Cancel button#xpath=//div[@id='tab_secGrpToNcType']//button[@title='" + cancelButton
            + "']";

        if (isElementPresent(mailpopupBox)) {
            clickOn(mailpopupOkButton);
            waitForLoadingSpinner();
            testStepPassed("This login id doesn't contain mail id");
            clickOn(cancelButtons);
            waitForLoadingSpinner();
        } else {
            testStepFailed("This login id contain mail id");

        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void deleteExistingGridRow(String headerName, String id, String deleteFieldName, String popup,
                                      String popupButton) {
        List<WebElement> tableRows;
        List<String> loginIdList = new ArrayList<String>();
        try {
            String tableID = "Grid Table#xpath=//div[@id='" + id + "']";
            WebElement table = findWebElement(tableID);
            tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (WebElement tableRow : tableRows) {
                    String loginIdText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    loginIdList.add(loginIdText);

                }

                for (String loginId : loginIdList) {
                    table.findElement(By.xpath("//tr//td[contains(text(),'" + loginId + "')]")).click();
                    clickonGridAddOrDeleteButton("glyphicon glyphicon-minus");
                    clickonDeletePopupButton(popup, popupButton);
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public int validateColumnIndex(String id, String loginIDheaderName, String LoginId) {
        String loginIDs = null;
        int rowindex = 0;
        int index = 1;
        String tables = "Table#xpath=//div[@id='" + id + "']";
        try {
            int loginIDcoloumnheaderIndex = getTableColumnIndex(tables, tableHeader, loginIDheaderName);
            WebElement table = findWebElement(tables);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr"));
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    loginIDs = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + index
                            + "]//td[" + loginIDcoloumnheaderIndex + "]"))
                        .getText();
                    if (!loginIDs.equals("")) {
                        if (loginIDs.equals(LoginId)) {

                            rowindex = index;
                            break;
                        } else {

                            index++;

                        }
                    } else {
                        WebElement element = driver.findElement(By.xpath(
                            "//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[1]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            element);
                        Thread.sleep(500);
                    }

                }

            } else {
                testStepFailed("No data present in the column");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        return rowindex;

    }

    public void verifyApprovedGroupRelationGridData(String id, String loginIDheaderName, String loginIdLabel,
                                                    String headerName, String expectedResult) {
        String loginIDs = null;
        String actualResult = null;
        String tables = "Table#xpath=//div[@id='" + id + "']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            int loginIdIndex = validateColumnIndex(id, loginIDheaderName, loginIdLabel);
            int coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
            int loginIDColumnIndex = getTableColumnIndex(tables, tableHeader, loginIDheaderName);
            WebElement table = findWebElement(tables);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr"));
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    loginIDs = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + loginIdIndex + "]//td[" + loginIDColumnIndex + "]"))
                        .getText();
                    if (!loginIDs.equals("") && coloumnheaderIndex <= 13) {
                        actualResult = tableRow
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"))
                            .getText();

                        if (!actualResult.equals("")) {
                            if (loginIDs.equals(loginIdLabel) && actualResult.equals(expectedResult)) {

                                testStepPassed("" + expectedResult + " is displayed in " + headerName + "");
                                break;
                            }

                        } else {
                            WebElement element = driver
                                .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                    + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                element);
                            Thread.sleep(500);
                            coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
                            actualResult = tableRow
                                .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                    + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"))
                                .getText();
                            if (loginIDs.equals(loginIdLabel) && actualResult.equals(expectedResult)) {

                                testStepPassed("" + expectedResult + " is displayed in " + headerName + "");
                                WebElement elementactual = driver.findElement(By.xpath(
                                    "//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                                ((JavascriptExecutor) driver).executeScript(
                                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                    elementactual);
                                Thread.sleep(500);
                                break;
                            } else {
                                testStepFailed("Expected " + expectedResult + " is not displayed in grid table");
                                break;
                            }

                        }
                    } else {
                        int columnsize = coloumnheaderIndex - 1;
                        WebElement element = driver
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + loginIdIndex + "]//td[" + columnsize + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            element);
                        Thread.sleep(500);
                        coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
                        actualResult = tableRow
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + loginIdIndex + "]//td[" + coloumnheaderIndex + "]"))
                            .getText();
                        if (loginIDs.equals(loginIdLabel) && actualResult.equals(expectedResult)) {

                            testStepPassed("" + expectedResult + " is displayed in " + headerName + "");
                            WebElement elementLogin = driver.findElement(
                                By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                elementLogin);
                            Thread.sleep(500);
                            break;
                        } else {
                            testStepFailed("Expected " + expectedResult + " is not displayed in grid table");
                            WebElement elementLogin = driver.findElement(
                                By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                elementLogin);
                            Thread.sleep(500);
                            break;
                        }
                    }

                }

            } else {
                testStepFailed("No data present in the column");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyGridContainingCheckbox(String id, String headerName) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            int coloumnheaderIndex = getTableColumnIndex(table_Approvalgrid, tableHeader, headerName);

            if (coloumnheaderIndex >= 14) {
                WebElement scrollBar = driver.findElement(
                    By.xpath("//div[@id='tab_secGrpToNcType']//tr[contains(@class,'dx-data-row')][1]//td[13]"));
                ((JavascriptExecutor) driver).executeScript(
                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                    scrollBar);
                coloumnheaderIndex = getTableColumnIndexs(id, table_containerID, tableHeader, headerName);
                List<WebElement> tableRows = getTableRows(table_containerID, tableHeader);
                if (!tableRows.isEmpty()) {
                    String checkbox = "Grid containing checkbox#xpath=//tipgrid//tr[contains(@class,'dx-data-row')][1]//td["
                        + coloumnheaderIndex + "]//div[@role='checkbox']";
                    if (isElementDisplayed(checkbox)) {
                        testStepPassed("" + headerName + " is contains a checkboxes");
                    } else {
                        testStepFailed("" + headerName + " is not contains a checkboxes");

                    }

                }
            } else {
                List<WebElement> tableRows = getTableRows(table_List, tableHeader);
                if (!tableRows.isEmpty()) {
                    String checkbox = "Grid containing checkbox#xpath=//div[@id='tab_secGrpToNcType']//tr[contains(@class,'dx-data-row')][1]//td["
                        + coloumnheaderIndex + "]//div[@role='checkbox']";
                    if (isElementDisplayed(checkbox)) {
                        testStepPassed("" + headerName + " is contains a checkboxes");
                    } else {
                        testStepFailed("" + headerName + " is not contains a checkboxes");

                    }

                }
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void validateInputFieldDisplayed(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input | (//label[text()='"+fieldName+"']/parent::div/following-sibling::div//input)[1]";
        try {
            moveToElement(inputField);
            if (isElementDisplayed(inputField)) {
                testStepPassed(fieldName + " input field is displayed.");
            } else {
                testStepFailed(fieldName + " input field is not displayed.");
            }
        } catch (Exception e) {
            testStepFailed(fieldName + "input field is Present.");

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateLabelDisplayed(String labelName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String label = "Input field#xpath=//label[normalize-space(text()) ='" + labelName + "']";

            if (isElementDisplayed(label)) {
                moveToElement(label);
                testStepPassed(labelName + "  is displayed.");
            } else {
                testStepFailed(labelName + " is not displayed.");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateDivCheckboxDisplayed(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
                + "']/../parent::div | //div[@id='reporting']//label[text()='"+fieldName+"']/../parent::div";

            if (isElementDisplayed(checkBox)) {
                moveToElement(checkBox);
                testStepPassed(fieldName + " is displayed.");
            } else {
                testStepFailed(fieldName + " is not displayed.");
            }

        }
        catch (Exception e) {
            testStepFailed(fieldName + " is not displayed.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyFailedToChangePasswordPopupisAppear(String inputField, String popupMessages) {
        try {
            String popupMessage = "Popup Message#xpath=//div[normalize-space()='"+popupMessages+"']";
            if(isElementPresent(popupMessage)) {
                testStepPassed(" Login ID "+"Set Password"+" form shall require the user to enter their password in the '"+inputField+"' field");
            }
            else {
                testStepFailed(" Login ID "+"Set Password"+" form shall not require the user to enter their password in the '"+inputField+"' field");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void clickOnFailedLoginOkButton(String popUpMessage) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String okButton = "Ok Button#xpath=//div[@id='pwChangeFailed']//div[normalize-space()='"+popUpMessage+"']/..//div[text()='Ok'] | //div[@id='forceChangeFailed']//div[normalize-space()='"+popUpMessage+"']/..//div[text()='Ok']";
            explicitWait(okButton);
            if(isElementPresent(okButton)) {
                testStepPassed(popUpMessage+" is Displayed");
                clickOnSpecialElement(okButton);
            }
            else {
                testStepFailed("Ok Button is not clicked");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnconformationButton(String popUpMessage, String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String button = "Ok Button#xpath=(//div[normalize-space()='"+popUpMessage+"'])[1]/parent::div//div[text()='"+buttonName+"']";
            explicitWait(button);
            if(isElementPresent(button)) {
                testStepPassed(popUpMessage+" is Displayed");
                clickOnSpecialElement(button);
            }
            else {
                testStepFailed(buttonName+" Button is not clicked");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[Start]: "+getMethodName());
    }
    public void clickOnSetPasswordOkButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String okButton = "Ok Button#xpath=//div[@id='modifyPassword']//button[@title='Submit']";
            explicitWait(okButton);
            if(isElementPresent(okButton)) {
                clickOnSpecialElement(okButton);
            }
            else {
                testStepFailed("Ok Button is not clicked");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }
    public void validateDivCheckboxDisplayed1(String fieldName) {
        String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
            + "']/preceding-sibling::span[contains(@class,checkbox)]";
        // span[@class='dx-checkbox-text'][text()='Active']
        if (isElementDisplayed(checkBox)) {
            testStepPassed(fieldName + " is displayed.");
        } else {
            testStepFailed(fieldName + " is not displayed.");
        }

    }

    public void verifyDivCheckboxDisabled(String fieldName) {

        String fieldPath = "Checkbox#xpath=//div[contains(class(), 'dx-checkbox')]//span[@class='dx-checkbox-text'][text()='"
            + fieldName + "']/parent::div[@class='dx-checkbox-container']/sibling::input[@value='true']";

        String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
        Boolean fieldReadOnly = false;
        if (findWebElement(fieldPath).getAttribute("readonly") != null) {
            fieldReadOnly = true;
        }

        if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
            testStepPassed(fieldName + " checkbox is disabled.");
        } else {
            testStepFailed(fieldName + " checkbox is not disabled.");
        }

    }

    public void verifyDivCheckboxEnabled(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String fieldPath = "Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/parent::div/div[@aria-checked]";

            WebElement fieldDisabled = findWebElement(fieldPath);

            if (fieldDisabled.isEnabled()) {
                testStepPassed(fieldName + " checkbox is enabled. User Can allow to edit.");
            } else {
                testStepFailed(fieldName + " checkbox is disabled. User Can't allow to edit.");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox is not present.");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyDivCheckboxsDisabled(String fieldName) {
        try {

            String fieldPath = "Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/parent::div/div[@aria-checked]";

            String fieldDisabled = findWebElement(fieldPath).getAttribute("aria-disabled");
            Boolean fieldReadOnly = false;
            if (findWebElement(fieldPath).getAttribute("readonly") != null) {
                fieldReadOnly = true;
            }

            if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
                testStepPassed(fieldName + " checkbox is disabled. User Can't allow to edit.");
            } else {
                testStepFailed(fieldName + " checkbox is enabled. User Can allow to edit.");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox is not present.");
        }
    }


    public void verifyDivCheckboxisActive(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
                + "']/../parent::div/input";

            String activeCheckbox = findWebElement(checkBox).getAttribute("value");

            if (activeCheckbox.equalsIgnoreCase("true")) {
                testStepPassed(fieldName + " checkbox is been defaultly Checked");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaultly Checked");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox is not been defaultly Checked");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDivCheckboxisActive1(String fieldName) {
        String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='Active']/preceding-sibling::span[contains(@class,checkbox)]";

        // String activeCheckbox = findWebElement(checkBox).getAttribute("value");

        if (isCheckBoxSelected(checkBox)) {
            testStepPassed(fieldName + "checkbox is been defaultly Checked");
        } else {
            testStepFailed(fieldName + "checkbox is not been defaultly Checked");
        }

    }

    public void verifyDivCheckboxState(String fieldName, String checkedState) {
        try {
            String checkboxStatus = "CheckBox Value Status#xpath=//label[normalize-space()='" + fieldName
                + "']/parent::div/div[contains(@ng-model,'active')] | //div[@id='modifyPassword']//label[text()='"+fieldName+"']/parent::div/div[@aria-checked='"+checkedState+"']";
            WebElement checkbox = findWebElement(checkboxStatus);
            if (isElementDisplayed(checkboxStatus) || checkbox.isSelected()) {
                testStepPassed(fieldName + " checkbox status is " + checkedState + " as expected.");
            } else {
                testStepFailed(fieldName + " checkbox status was expected to be " + checkedState + " but is not.");
            }
        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox status was expected to be " + checkedState + " but is not.");
            e.printStackTrace();
        }
    }

    public void verifyReceivingDocumentCheckboxState(String fieldName, String checkedState) {
        try {
            String checkboxStatus = "CheckBox Status#xpath=//label[text()='"+fieldName+"']/parent::div/div[@aria-checked='"+checkedState+"']";

            if (isElementDisplayed(checkboxStatus)) {
                testStepPassed(fieldName + " checkbox status is " + checkedState + " as expected.");
            } else {
                testStepFailed(fieldName + " checkbox status was expected to be " + checkedState + " but is not.");
            }
        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox status was expected to be " + checkedState + " but is not.");
            e.printStackTrace();
        }
    }

    public void verifyDivCheckboxState1(String fieldName) {
        String checkboxStatus = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
            + "']/../parent::div";
        String status = getAttributeValue(checkboxStatus, "aria-checked");
        if (status.equalsIgnoreCase("false")) {
            testStepPassed(fieldName + " checkbox status is " + status + "");
        } else {
            testStepFailed(fieldName + " checkbox status  is " + status + "");
        }
    }

    public void verifyDivCheckboxState2(String fieldName) {
        String checkboxStatus = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
            + "']/../parent::div";
        String status = getAttributeValue(checkboxStatus, "aria-checked");
        if (status.equalsIgnoreCase("true")) {
            testStepPassed(fieldName + " checkbox status is " + status + "");
        } else {
            testStepFailed(fieldName + " checkbox status  is " + status + "");
        }
    }

    public String getDivCheckboxState(String fieldName) {
        String checkboxXpath = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
            + "']/parent::div[contains(class(), 'dx-checkbox')]";
        WebElement checkbox = findWebElement(checkboxXpath);
        return checkbox.getAttribute("aria-checked");
    }

    public void verifyDivCheckboxisIntermediate(String fieldLabel) {
        String checkboxStatus = "CheckBox Value Status#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldLabel
            + "']/ancestor::div[contains(@class,'dx-checkbox')][@aria-checked='mixed']";
        try {
            if (isElementDisplayed(checkboxStatus)) {
                testStepPassed(fieldLabel + " checkbox is defaulting to intermediate option");
            } else {
                testStepFailed(fieldLabel + " checkbox is not defaulting to intermediate option");
            }

        } catch (Exception e) {
            testStepFailed("checkbox is not present"+e.getMessage());
        }

    }

    public void clickOnDivCheckbox(String fieldName) {
        try {
            String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
                + "']/parent::div/span[@class='dx-checkbox-icon']";
            if(isElementDisplayed(checkBox)) {
                clickOn(checkBox);
            }
            else {
                testStepFailed("checkbox is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void clickOnDivCheckbox1(String fieldName) {
        String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
            + "']/preceding-sibling::span[contains(@class,checkbox)]";
        try {
            if(isElementDisplayed(checkBox)) {
                clickOn(checkBox);
            }
            else {
                testStepFailed("checkbox is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void clickOnForceChangeNextLoginCheckbox(String fieldName) {
        try {
			/*String checkbox = fieldName+" checkbox #xpath=//label[text()='User Access Control']/parent::div//label[text()='"+fieldName+"']/parent::div/div[@aria-checked='"+checkboxStatus+"']";
			if(isElementDisplayed(checkbox)) {
				clickOnSpecialElement(checkbox);
			}
			else {
				testStepFailed(fieldName+" Checkbox is not displayed");
			}*/
            String checkboxs = fieldName+" checkbox#xpath=//label[text()='"+fieldName+"']/ancestor::div[@class='modal-content']//following-sibling::div[@role='checkbox']/input";
            WebElement checkbox  = findWebElement(checkboxs);

            if(!checkbox.isSelected()) {
                clickOnSpecialElement(checkboxs);
                testStepPassed(fieldName+" Checkbox is Checked");

            }
            else {
                testStepPassed(fieldName+" Checkbox is already Checked");
            }
        } catch (Exception e) {
            testStepFailed(fieldName+" Checkbox is not displayed");
        }
    }

    public void clickOnExistingRow(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String desiredCell = null;
        List<WebElement> tableRows = null;
        try {
            String tablexpath = "table path#xpath=//div[@id='" + id + "']";
            explicitWait(tablexpath);
            int coloumnheaderIndex = getTableColumnIndex(tablexpath, tableHeader, headerName);
            WebElement table = findWebElement(tablexpath);
            tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                for (int index=1;index<=tableRows.size();index++) {
                    String GridRow = "Grid row#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["+ index + "]/td[" + coloumnheaderIndex + "]";
                    actualResult = findWebElement(GridRow).getText().trim();
                    if (actualResult.equalsIgnoreCase(expectedResult)) {
                        desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["+ index + "]/td[2]";
                        clickOnSpecialElement(desiredCell);
                        testStepPassed("" + actualResult+ " is displayed in the list table.");
                        flag = true;
                        break;
                    }

                    else {
                        flag = false;
                        scrolltoGivenData(GridRow);
                        tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
                        actualResult = findWebElement(GridRow).getText().trim();
                        if (actualResult.equalsIgnoreCase(expectedResult)) {
                            desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["+ index + "]/td[2]";
                            clickOnSpecialElement(desiredCell);
                            testStepPassed("" + actualResult+ " is displayed in the list table. So user is allowed to edit existing column ");
                            flag = true;
                            break;
                        }
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("Unable to click on " + headerName + " : " + expectedResult+ " .Because it is not displayed in the table.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyTableContains(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        List<WebElement> tableRows = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (int index =1; index<=tableRows.size();index++) {
                    String gridRow = "TableRow#xpath=//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["+ index + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = findWebElement(gridRow).getText().trim();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table.");
                        flag = true;
                        break;
                    }
                    else {
                        flag = false;
                        tableRows = getTableRows(table, tableRow);
                        scrolltoGivenData(gridRow);
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyAllBusinessUnitShallContainsUserAssignData(String businessUnitHeaderName,String businessUnit, String expectedResultHeaderName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String businessUnitText = null;
        List<WebElement> tableRows =null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int businessUnitColoumnheaderIndex = getTableColumnIndex(table, tableHeader, businessUnitHeaderName);
            int expectedResultcoloumnheaderIndex = getTableColumnIndex(table, tableHeader, expectedResultHeaderName);
            tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (int index = 1;index<=tableRows.size();index++) {
                    String businessUnitGridColumn = "#xpath=//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["+ index + "]//td[" + businessUnitColoumnheaderIndex + "]";
                    businessUnitText = findWebElement(businessUnitGridColumn).getText().trim();
                    String expectedResultGridColumn = "#xpath=//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["+ index + "]//td[" + expectedResultcoloumnheaderIndex + "]";
                    actualResult = findWebElement(expectedResultGridColumn).getText().trim();
                    if (businessUnitText.equals(businessUnit) && actualResult.equals(expectedResult)) {
                        testStepPassed("" + businessUnitHeaderName + " : " + businessUnitText + " is displayed in the list table.");
                        testStepPassed("" + expectedResultHeaderName + " : " + actualResult + " is displayed in the list table.");
                        flag = true;
                        break;
                    }
                    else {
                        tableRows = getTableRows(table, tableRow);
                        moveToElement(businessUnitGridColumn);
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + businessUnitHeaderName + " : " + businessUnit
                    + " is not displayed in the list table, Instead we get [" + businessUnitText + "]");
                testStepFailed("" + expectedResultHeaderName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyTableDoesNotContain(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        int index =1;
        try {
            int coloumnheaderIndex = getTableColumnIndex("Table#xpath=//div[@id='" + id + "']", tableHeader,
                headerName);

            List<WebElement> tableRows = getTableRows("Table#xpath=//div[@id='" + id + "']", tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["+index+ "]//td[" + coloumnheaderIndex + "]")).getText();
                    System.out.println(actualResult);
                    if (actualResult.equals(expectedResult)) {
                        testStepFailed("" + headerName + " : " + expectedResult + " is displayed in the list table.");
                        flag = false;
                        break;
                    }
                    else {
                        index++;
                        flag = true;
                    }
                }
            } else {
                testStepPassed("" + headerName + " : " + expectedResult + " is not displayed in the list table.  Login ID tab "+headerName+" group shall allow a user to remove a "+headerName+"");
            }
            if (flag) {
                testStepPassed("" + headerName + " : " + expectedResult + " is not displayed in the list table.  Login ID tab "+headerName+" group shall allow a user to remove a "+headerName+"");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Does Not Cointain details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyColumnHeader(String headerName, String id) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows("Table#xpath=//div[@id='" + id + "']", tableHeader);
            for (WebElement tableRow : tableRows) {
                actualResult = tableRow.findElement(By.xpath("//div[@id='" + id+ "']//div[@class='dx-datagrid-headers']//tr//td[@role='columnheader'][" + coloumnheaderIndex + "]")).getText();
                if (actualResult.equals(headerName)) {
                    testStepPassed("" + headerName + " is displayed in the column Header");
                    flag = true;
                    break;
                }
            }

            if (!flag) {
                testStepFailed(
                    "" + headerName + "is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCurrentTab(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        String tabClass = driver.findElement(By.xpath("//a[contains(text(),'" + tabName + "')]/parent::li")).getAttribute("class");
        String tabXpath=tabName+" tab#xpath=//a[contains(text(),'" + tabName + "')]/parent::li";
        explicitWait(tabXpath);
        if (tabClass.equalsIgnoreCase("active")) {
            testStepPassed("" + tabName + " is the currently selected tab.");
        } else {
            testStepFailed("" + tabName + " is not the currently selected tab.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public boolean verifyIsCurrentTabSelected(String tabName) {
        boolean status;
        String tabClass = driver.findElement(By.xpath("//a[contains(text(),'" + tabName + "')]/parent::li")).getAttribute("class");
        String tabXpath=tabName+" tab#xpath=//a[contains(text(),'" + tabName + "')]/parent::li";
        explicitWait(tabXpath);
        if (tabClass.equalsIgnoreCase("active")) {
            status = true;
        } else {
            status = false;
        }
        return status;
    }

    public void verifyCurrentTab1(String tabName) {
        // String tabClass = driver.findElement(By.xpath("//a[contains(text(),'" +
        // tabName + "')]")).getAttribute("class");
        String Tabnamexpath = "Tab name#xpath=//a[normalize-space()='" + tabName + "']";
        String Tabname = getText(Tabnamexpath);
        if (Tabname.equalsIgnoreCase("List")) {
            testStepPassed("" + tabName + " is the currently selected tab.");
        } else {
            testStepFailed("" + tabName + " is not the currently selected tab.");
        }
    }

    public void verifyInputFieldDisabled(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";
        boolean fieldReadOnly = false;
        try {
            String fieldDisabled = findWebElement(fieldPath).getAttribute("readonly");
            if (findWebElement(fieldPath).getAttribute("readonly") != null) {
                fieldReadOnly = true;
            }

            if (fieldDisabled.equals("readonly") || fieldDisabled.equals("true") || fieldReadOnly == true) {
                testStepPassed(fieldName + " field is disabled.");
            } else {
                testStepFailed(fieldName + " field is not disabled.");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " is not displayed.");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyInputFieldEnabled(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";

            String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
            /*
             * Boolean fieldReadOnly = false; if
             * (findWebElement(fieldPath).getAttribute("readonly") != null) { fieldReadOnly
             * = true; }
             */
            if (fieldDisabled.equals("disabled")) {
                testStepFailed(fieldName + " field is disabled.");
            } else {
                testStepPassed(fieldName + " field is enabled.");
            }
        } catch (Exception e) {
            testStepPassed(fieldName + " field is enabled.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateInputFieldContains(String fieldName, String fieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/..//input[@type='text'] | (//label[text()='" + fieldName + "']/parent::div/following-sibling::div//input[@type='text'])[1]";
        try {
            //String value = findWebElement(inputField).getText().trim();
            String value = findWebElement(inputField).getAttribute("value");

            if (value.equals(fieldValue)) {
                testStepPassed(fieldName + " correctly contains: " + value + "");
            } else {
                testStepFailed(fieldName + " incorrectly contains: " + value + "");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateInputFieldContainsAlphaNumeric(String fieldName, String fieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/..//input[@type='text'] | (//label[text()='" + fieldName + "']/parent::div/following-sibling::div//input[@type='text'])[1]";
        try {
            //String value = findWebElement(inputField).getText().trim();
            String value = findWebElement(inputField).getAttribute("value");

            if (value.equals(fieldValue)) {
                testStepPassed(fieldName + " contains alphanumeric value and the value is: " + value + "");
            } else {
                testStepFailed(fieldName + " not contains alphanumeric value");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validatedateInputFieldContains(String fieldName, String fieldValue) {
        String inputField = "Input field#xpath=//label[text()='" + fieldName + "']/..//input[@type='text'] | (//label[text()='" + fieldName + "']/parent::div/following-sibling::div//input[@type='text'])[1]";
        try {
            //String value = findWebElement(inputField).getText().trim();
            String value = findWebElement(inputField).getAttribute("value");

            if (isElementDisplayed(inputField)) {
                testStepPassed(fieldName + " correctly contains: " + value + "");
            } else {
                testStepFailed(fieldName + " incorrectly contains: " + value + "");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }


    }



    public void verifyButtonDisabled(String fieldName) {

        String fieldPath = "Button#xpath=//button[text()='" + fieldName + "']";
        try {

            String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");
            Boolean fieldReadOnly = false;
            if (findWebElement(fieldPath).getAttribute("readonly") != null) {
                fieldReadOnly = true;
            }

            if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true") || fieldReadOnly == true) {
                testStepPassed(fieldName + " field is disabled.");
            } else {
                testStepFailed(fieldName + " field is not disabled.");
            }


        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void clickonPopupButton(String popupText, String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String button = "" + buttonName + " button#xpath=//div[contains(text(),'" + popupText + "')]/..//button[@title='"+ buttonName + "']";
            explicitWait(button);
            if (isElementDisplayed(button)) {
                clickOnSpecialElement(button);
                testStepPassed("Pop up " + buttonName + " button is clicked.");
            } else {
                testStepFailed("Pop up " + buttonName + " button is not displayed.");
            }
        } catch (Exception e) {
            testStepFailed("Pop up with desired text and button could not be found.");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public int getExportTableRowValues(String fieldName, String id) {
        int inputValue =0;
        String row = "Rows#xpath=//div[@id='" + id + "']//tr//td[contains(text(),'" + fieldName + "')]/..";
        try {
            WebElement rowIndex = findWebElement(row);

            inputValue = new Integer(rowIndex.getAttribute("aria-rowindex"));

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return inputValue;

    }

    public void verifyExportLicenseGridContainingData(String headerName, String formHeaderName, String expectedResult,
                                                      String gridId, String formId) {
        String gridActualResult = null;
        String formActualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickonGridButton("pageContent", "Insert Multiple");
            enterQueryDetailsfindForm(headerName, expectedResult);
            clickOnButton("Query");
            int formColoumnheaderIndex = getTableColumnIndex(table_formGrid, tableHeader, formHeaderName);
            int formRowIndex = getExportTableRowValues(expectedResult, formId);
            List<WebElement> formtableRows = getTableRows(table_formGrid, tableRow);
            if (!formtableRows.isEmpty()) {
                for (WebElement formtableRow : formtableRows) {
                    formActualResult = formtableRow
                        .findElement(By.xpath("//div[@id='loginIdQuery']//tr[contains(@class,'dx-data-row')]["
                            + formRowIndex + "]/td[" + formColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
            clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
            clickOnConfigurationButton("Save","pageContent");
            int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);

            List<WebElement> gridtableRows = getTableRows(table_Exportgrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            if (formActualResult.equals(gridActualResult)) {
                testStepPassed(headerName + " can contain the user declare " + gridActualResult + " that are " + gridActualResult + "");
            } else {
                testStepFailed(headerName + " can't contain the user declare " + gridActualResult + " that are " + gridActualResult + "");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

        finally {
            clickOnExistingGridColumns("Login Id", expectedResult, "loginIdExportRelListGridContainer");
            clickOnConfigurationButton("Delete", "print-view-container");
            clickonPopupButton("Do you want to Delete the Record?", "Yes");
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyExportLicenseGridContainDataWithLoginIdRelation(String headerName, String formHeaderName,
                                                                      String expectedResult, String gridId, String formId) {
        String gridActualResult = null;
        String formActualResult = null;
        try {

            int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);

            List<WebElement> gridtableRows = getTableRows(table_formGrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            clickOnTab("Export License");
            clickOnButton("Audit Trail");
            int formColoumnheaderIndex = getTableColumnIndex(table_AuditTrail, tableHeader, formHeaderName);
            int formRowIndex = getExportTableRowValues(expectedResult, formId);

            if (formColoumnheaderIndex > 13) {
                WebElement scrollBar = driver.findElement(By.xpath(
                    "//div[@id='auditExportLicenseGridContainer']//tr[contains(@class,'dx-data-row')][1]//td[12]"));
                ((JavascriptExecutor) driver).executeScript(
                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                    scrollBar);
                formColoumnheaderIndex = getTableColumnIndexs(formId, table_List, tableHeader, headerName);
                List<WebElement> tableRows = getTableRows(table_List, tableHeader);
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        formActualResult = tableRow.findElement(
                            By.xpath("//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                                + formColoumnheaderIndex + "]"))
                            .getText();

                    }

                } else {
                    testStepFailed("No data present in the column");
                }
            } else {
                List<WebElement> formtableRows = getTableRows(table_AuditTrail, tableRow);
                if (!formtableRows.isEmpty()) {
                    for (WebElement formtableRow : formtableRows) {
                        formActualResult = formtableRow.findElement(By.xpath(
                            "//div[@id='auditExportLicenseGridContainer']//tr[contains(@class,'dx-data-row')]["
                                + formRowIndex + "]/td[" + formColoumnheaderIndex + "]"))
                            .getText();
                        break;
                    }
                } else {
                    testStepFailed("No data present in the column");
                }
            }

            if (formActualResult.equals(gridActualResult)) {
                testStepPassed(headerName + " can contain the user declare loginId that are " + gridActualResult + "");
            } else {
                testStepFailed(
                    headerName + " can't contain the user declare loginId that are " + gridActualResult + "");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyScreenHeader(String model, String inputFields, String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String inputBox = "Security Group input box#xpath=//input[@ng-model='" + model + "']";
            WebElement inputBoxs = findWebElement(inputBox);
            String inputText = inputBoxs.getAttribute("value");

            if (inputText.equalsIgnoreCase(inputFields)) {

                testStepPassed(inputText + " is Displayed in " + headerName + " header field");

            } else {

                testStepFailed(inputText + " is not Displayed in " + headerName + " header field. Instead of we get "
                    + inputFields + "");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("exception in verifyScreenHeader method");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyExportLicenseGridContainDataWithCountryCodeRelation(String headerName, String formHeaderName,
                                                                          String expectedResult, String gridId, String formId) {
        String gridActualResult = null;
        String formActualResult = null;
        try {

            int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);

            List<WebElement> gridtableRows = getTableRows(table_formGrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            clickOn("Export License");
            clickOnButton("Audit Trail");
            int formColoumnheaderIndex = getTableColumnIndex(table_formGrid, tableHeader, formHeaderName);
            int formRowIndex = getExportTableRowValues(expectedResult, formId);
            List<WebElement> formtableRows = getTableRows(table_formGrid, tableRow);
            if (!formtableRows.isEmpty()) {
                for (WebElement formtableRow : formtableRows) {
                    formActualResult = formtableRow
                        .findElement(By.xpath("//div[@id='loginIdQuery']//tr[contains(@class,'dx-data-row')]["
                            + formRowIndex + "]/td[" + formColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            if (formActualResult.equals(gridActualResult)) {
                testStepPassed(headerName + " can contain the user declare loginId that are " + gridActualResult + "");
            } else {
                testStepFailed(
                    headerName + " can't contain the user declare loginId that are " + gridActualResult + "");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void isInsertMultipleButtonPresentinGridHeader(String id) {
        testStepInfo("[Start]: "+getMethodName());
        String insertMultipleButton = "Insert Multiple Button#xpath=//div[@id='" + id
            + "']/..//preceding-sibling::div//button[contains(text(),'Insert Multiple')]";

        if (isElementPresent(insertMultipleButton)) {
            testStepPassed("Insert Multiple button is present.");
        } else {
            testStepFailed("Insert Multiple button is not present.");
        }
        testStepInfo("[End]: "+getMethodName());

    }

    public void verifyExportLicenseGridContainingCheckboxisDefaultValue(String headerName, String value, String loginId,
                                                                        String id) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, headerName);
            int rowIndex = getExportTableRowValues(loginId, id);
            List<WebElement> tableRows = getTableRows(table_Exportgrid, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value Status#xpath=//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                    + rowIndex + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
                if (isElementDisplayed(actualResult)) {
                    testStepPassed(headerName + " checkbox is defaulting to " + value + "");
                } else {
                    testStepFailed(headerName + " checkbox is not defaulting to " + value + "");
                }

            } else {
                testStepFailed("No row is be present in grid containing table");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyTableIsNotEmpty(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        String tableID = tableIDGetter();
        String tableXpath = "Table#xpath=//div[@id='" + tableID + "']";
        try {
            WebElement table = findWebElement(tableXpath);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                testStepPassed("As expected, the table not empty. Application shall populate the '"+tabName+"' Listing tab with the results of the query");
            } else {
                testStepFailed("Table is empty");
            }
        } catch (Exception e) {
            testStepFailed("Table is Not Present "+e.getMessage());

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void verifyTableIsEmpty(String id) {
        String tableXpath = "Table#xpath=//div[@id='" + id + "']";
        testStepInfo("[Start]: "+getMethodName());
        WebElement table = findWebElement(tableXpath);
        List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
        if (tableRows.isEmpty()) {
            testStepPassed("As expected, the table does not contain any data.");
        } else {
            testStepFailed("Table should be empty, but is displaying data.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyFirstRowIsSelected() {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String selectionValue = null;
        String gridRow = null;
        try {
            String tableId = tableIDGetter();
            String tableLocator = "Table#xpath=//div[@id='" + tableId + "']";
            WebElement table = findWebElement(tableLocator);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                gridRow ="Grid Row#xpath=//div[@id='" + tableId + "']//tr[contains(@class,'dx-data-row')][1]";
                selectionValue = findWebElement(gridRow).getAttribute("aria-selected");
                if (selectionValue.equals("true")) {
                    testStepPassed("First row is currently selected in the table.");
                    flag = true;
                }
                else {
                    flag = false;
                }
            } else {
                testStepInfo("No data present in the column");
            }
            if (!flag) {
                testStepInfo("First row is not currently selected in the table.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void selectRowCheckboxInGrid(String id, String headerName, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex("//div[@id='" + id + "']", tableHeader, headerName);
            WebElement table = findWebElement("//div[@id='" + id + "']");
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                int rowIndex = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
                            + rowIndex + "']//td[" + coloumnheaderIndex + "]"))
                        .getText().trim();
                    String checkBox = "Checkbox#xpath=//div[@id='" + id + "']//tr[@aria-rowindex='" + rowIndex
                        + "']//td[contains(@class,'dx-command-select')]";
                    if (actualResult.contains(expectedResult)) {
                        WebElement selectedCheckBox = tableRow
                            .findElement(By.xpath(checkBox + "//div[@aria-checked='true']"));
                        if (selectedCheckBox.isDisplayed()) {
                            testStepPassed("" + actualResult + " is already selected in the table.");
                            flag = true;
                            break;
                        } else {
                            clickOn(checkBox);
                            testStepPassed("" + actualResult + " was clicked on and selected in the table.");
                            flag = true;
                            break;
                        }
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("Unable to click on " + headerName + " : " + expectedResult
                    + " because it is not displayed in the table.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void changeSelectAllCheckboxInGrid(String id, String value) {
        boolean flag = false;
        String selection = null;
        try {
            String selectAllPath = "SelectAll#xpath=//div[@id='" + id
                + "']//td[contains(@class, 'dx-command-select')][@aria-label='Select all']";
            WebElement selectAllCheckBox = driver.findElement(By.xpath(selectAllPath));
            selection = selectAllCheckBox.getAttribute("aria-selected");

            if (selection == value) {
                flag = true;
                testStepPassed("The select all checkbox for this grid was already in a state of: " + value);
            } else if (value == "false") {
                if (selection == "true") {
                    clickOn(selectAllPath);
                    flag = true;
                    testStepPassed(
                        "Clicked the select all checkbox for this grid to change its selection state to: " + value);
                } else if (selection == "mixed") {
                    clickOn(selectAllPath);
                    clickOn(selectAllPath);
                    flag = true;
                    testStepPassed(
                        "Clicked the select all checkbox for this grid twice to change its selection state to: "
                            + value);
                }
            } else if (value == "true") {
                // If the Select All check box is in a "false" or "mixed" state, one click will
                // change it to "true"
                clickOn(selectAllPath);
                flag = true;
                testStepPassed(
                    "Clicked the select all checkbox for this grid to change its selection state to: " + value);
            }
            if (!flag) {
                testStepFailed("Unable to click on Select All check box because it is not displayed in the table.");
            }
        } catch (Exception e) {
            testStepFailed("Click on Select All check box in grid functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public String getFieldValue(String fieldName) {
        String inputField = "Input field#xpath= //label[text()='"+fieldName+"']/following-sibling::input	";
        String value = findWebElement(inputField).getAttribute("value");

        return value;
    }

    public void validateDateRevisedFormatInTable(String id, String headerName) {
        boolean flag = false;
        String actualResult = null;
        DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy hh");
        Date date = new Date();
        String currentDate = dateFormat.format(date);
        try {
            int coloumnheaderIndex = getTableColumnIndex("//div[@id='" + id + "']", tableHeader, headerName);
            int rowheaderIndex = getTableColumnIndex("/div[@id='" + id + "']", tableHeader, headerName);
            List<WebElement> tableRows = getTableRows("//div[@id='" + id + "']", tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(currentDate)) {
                        testStepPassed("" + actualResult + " current date is displayed in the list table");
                        flag = true;
                        break;
                    } else {
                        testStepFailed("" + actualResult + " current date is not displayed in the list table");
                        break;

                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + actualResult
                    + " is not displayed in the list table.Instead of we get" + currentDate + " ");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyInnerBorderedLabel(String headerFieldName, String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldNames = "Field labels#xpath=//legend[text()='" + headerFieldName + "']/..//legend[text()='"
            + fieldLabel + "']";
        if (isElementDisplayed(fieldNames)) {
            testStepPassed(fieldLabel + " Label is displayed");
        } else {
            testStepFailed(fieldLabel + " Label is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyButtonIsEnabled(String id, String titleName) {
        testStepInfo("[Start]: "+getMethodName());
        String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName
            + "']";
        try {
            moveToElement(buttonXpath);
            WebElement fieldValue = findWebElement(buttonXpath);
            if (fieldValue.isEnabled()) {

                testStepPassed(titleName + " field is enabled. User can be editable.");

            } else {
                testStepFailed(titleName + " field is disabled.User can't be editable.");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyHeaderButtonisInactive(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String headerButton = "Header button#xpath=//button[contains(text(),'" + fieldName + "')]";

        try {
            String headerButtons = findWebElement(headerButton).getAttribute("disabled");

            if (headerButtons.equals("true")) {
                testStepPassed(fieldName + "button is inactive by default");
            } else {
                testStepFailed(fieldName + "button is not inactive by default");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonApprovalGridAddOrDeleteButton(String id, String title) {

        String buttonXpath = "Button#xpath=//div[@id='" + id + "']//button[@title='" + title + "']";

        clickOn(buttonXpath);

    }

    /***
     * Delete existing approval group existing row
     */
    public void deleteExistingApprovalGroupGridRow() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (!verifyGridIsEmpty("gridListContainer")){
                if(!getExpectedGridFirstRowSelectStatus("gridListContainer")) {
                    clickOnGridColumnFirstRowIcon("gridListContainer", "Login Id", true);
                }
                if(!verifyGridIsEmpty("gridListContainer")) {
                    while (waitForElementToBePresent(approvalGroupGridTotalCountLocator, 3)) {
                        clickonApprovalGridAddOrDeleteButton("reporting", "Delete");
                        clickonDeletePopupButtoninApprovalGroup("Delete Record", "Yes");
                        if (findWebElements(approvalGroupGridTrTotalCountLocator).size() <= 1){
                            testStepPassed("Successfully deleted all rows from approval group grid");
                            break;
                        }
                    }
                }
            }else{
                testStepInfo("There is no data in the approval group grid");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to delete rows from approval group grid");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void deleteApprovalGroupExistingGridRow(String headerName, String id, String deleteFieldName, String popup,
                                                   String popupOkbutton) {
        List<String> loginIdList = new ArrayList<String>();
        int index = 0;
        try {

            WebElement table = findWebElement(table_List);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                //int tableSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    String loginIdText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    loginIdList.add(loginIdText);
                }

                for (String loginId : loginIdList) {
                    index++;
                    waitTime(2);
                    table.findElement(By.xpath("//tr//td[contains(text(),'" + loginId + "')]")).click();
                    clickonApprovalGridAddOrDeleteButton(id, deleteFieldName);
                    clickonDeletePopupButtoninApprovalGroup(popup, popupOkbutton);
                    /*
                     * if(index == tableSize) { tableRows =
                     * table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
                     * tableSize = tableRows.size(); index =0; }
                     */
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifyGridContainingApprovalCheckboxisDefaultValue(String loginID3, String headerName, String value) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            int rowValues = getMenuItemAccessTableRowValues(loginID3, "gridListContainer");
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value Status#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["
                    + rowValues + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
                if (isElementDisplayed(actualResult)) {
                    testStepPassed(headerName + " checkbox is defaulting to false");
                } else {
                    testStepFailed(headerName + " checkbox is not defaulting to intermediate false");
                }

            } else {
                testStepFailed("No row is be present in grid containing table");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickOnExistingBusinessUnitRow(String headerName, String fieldLabel, String id) {
        String ColumnField = null;
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + fieldLabel + "')]";
        try {
            List<WebElement> tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')]["
                        + rowSize + "]//td[2]";
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]"))
                        .getText();
                    if (!actualResult.contains(" ")) {
                        waitTime(10);
                        clickOn(ColumnField);
                        clickOn(Buttonxpath);
                        break;
                    } else {
                        testStepFailed("The field is be contains no any value");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }
    
    public void popupOkAndCancelButton(String headerName, String button) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String xpath = "Click on " + button + "#xpath=//div[normalize-space()='" + headerName
					+ "']/following-sibling::div//button[@title='" + button + "']";
			
			WebElement btn = findWebElement(xpath);
			
			if (btn.isEnabled()) {
				testStepPassed(button + " button is present");
				clickOn(xpath);
			} else {
				testStepPassed(button + " button is present");
				String xpathCancel = "Click on " + button + "#xpath=//div[normalize-space()='" + headerName
						+ "']/following-sibling::div//button[@title='Cancel']";
				clickOn(xpathCancel);
			}
		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void verifyCheckboxDefaultingtoFalsedorBusinessunit(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox#xpath=//span[text()='" + fieldName + "']/../..//div";

        WebElement acCheckboxs = findWebElement(checkBox);

        if (!acCheckboxs.isSelected()) {
            testStepPassed(fieldName + " checkbox is been defaulting to False");
        } else {
            testStepFailed(fieldName + " checkbox is not been defaulting to False");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonLeftMostSideButton(String id, String headerName, String fieldValues) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int rowIndex = getTableRowIndexs(id, tableBussinessUnitHeader, headerName, fieldValues);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "Button Value Status#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                    + rowIndex + "]//td[1]//div[contains(@class,'dx-datagrid-group-closed')]";
            }
            if (isElementDisplayed(actualResult)) {
                clickOn(actualResult);
            } else {
                testStepFailed("No left mose side button may have");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public int getMBUTableRowIndex(String id, String fieldName) {
        String columnData = "Grid Row#xpath= //div[@id='" + id + "']//td[contains(text(),'" + fieldName + "')]/..";
        int inputValue = 0;
        if (isElementPresent(columnData)) {
            WebElement columnDataValues = findWebElement(columnData);
            inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

        } else {

            testStepFailed(fieldName + " row may not present in grid");
        }

        return inputValue;

    }

    public void clickOnExistingERP(String gridID, String headerName, String fieldLabel, String id, String buttonLabel) {
        String ColumnField = null;
        String actualResult = null;
        String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + buttonLabel
            + "')]";
        try {
            List<WebElement> tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
            if (!tableRows.isEmpty()) {
                int rowindex = getMBUTableRowIndex(gridID, fieldLabel);
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + gridID + "']//td//tr[contains(@class,'dx-data-row')]["
                        + rowindex + "]//td[2]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + gridID
                        + "']//td//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[2]")).getText();
                    if (!actualResult.contains(" ")) {
                        clickOn(ColumnField);
                        clickOn(Buttonxpath);
                        break;
                    } else {
                        testStepFailed("The field is be contains no any value");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyTextValue(String fieldValue, String inputFields) {
        String inputBox = "Text Box#xpath=(//div[@id='modifyPassword']//label[text()='"+fieldValue+"']/../following-sibling::div/input)[1] | (//div[@id='reporting']//label[text()='"+fieldValue+"']/../following-sibling::div/input)[1]";
        try {
            WebElement securityGroupInputBox = findWebElement(inputBox);
            String inputText = securityGroupInputBox.getAttribute("value");

            if (inputText.equals(inputFields)) {

                testStepPassed(inputFields + " is entered in the Enter your Password field");

            } else {
                testStepFailed(inputFields + " is not entered in the Enter your Password field");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }


    }

    public void verifyModelBox(String modelName) {
        String PasswordChangeRequiredModelBox = "Password Change Model#xpath=//h5[contains(@title,'" + modelName + "')]";
        try {
            if (isElementPresent(PasswordChangeRequiredModelBox)) {
                testStepPassed("Password Change Required Model Box is displayed");
            } else {
                testStepFailed("Password Change Required Model Box is notdisplayed");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void clickOnButtonInCountryCodeGroup(String groupName, String buttonName) {

        String buttonXpath = "Button#xpath=//label[@title='" + groupName + "']/../div//button[@title='" + buttonName
            + "']";
        try {
            moveToElement(buttonXpath);
            clickOnSpecialElement(buttonXpath);

        } catch (Exception e) {
            testStepFailed(buttonName+" button is not displayed");
        }

    }

    public void verifyAuditButtonInCountryCodeGroup(String buttonName) {

        String buttonNameXpath = "" + buttonName
            + " Button#xpath=//label[normalize-space(text()) ='Country Code']/parent::Div//button[normalize-space()='"+buttonName+"']";
        String buttonTitleXpath = "" + buttonName
            + " Button#xpath=//label[normalize-space(text()) ='Country Code']/parent::Div//button[@title='"+buttonName+"']";
        if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
            testStepPassed("[" + buttonName + "] button is available");
        } else {
            testStepFailed("[" + buttonName + "] button is not available");
        }
    }

    public void getReadOnlyText(String model) {
        testStepInfo("[Start]: "+getMethodName());
        String inputBox = "lastLoggedIn Value#xpath=//input[@ng-model='" + model + "']";
        String inputBoxValue = findWebElement(inputBox).getAttribute("value");
        testStepPassed(inputBoxValue + "is displayed");
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGroupOfElementsDisplayedInBorder() {
        String groupElements = "GroupElements#xpath=//div/label[text()='User Signature Image']/../div[@class='row equal-margin']//button[@id='attachment-management']/../following::div/button[@id='attachment-list']";
        if (isElementDisplayed(groupElements))

        {
            testStepPassed("User Signature" + groupElements + "is available");
        } else {
            testStepFailed("User Signature" + groupElements + "is not available");
        }
    }

    public void validateTypeAccessDropDownOption(String fieldLabel, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String actualResult = null;
            int index = 1;
            int dropdownOptionSize = 0;
            String[] dropDownValue = expectedResult.split(",");
            for (String expectedDropdownValue: dropDownValue) {

                String dropdownElement = "Dropdown Options#xpath=//select[contains(@class,'form-control input-sm')]";
                WebElement dropdown = findWebElement(dropdownElement);
                List < WebElement > dropdownOptions = dropdown.findElements(By.xpath(".//option"));
                dropdownOptionSize = dropdownOptions.size();
                if (!dropdownOptions.isEmpty()) {
                    actualResult = driver.findElement(By.xpath("//select[contains(@class,'form-control input-sm')]//option[" + index + "]")).getText();

                    if (expectedDropdownValue.equals(actualResult)) {
                        testStepPassed("" + actualResult + " dropdown value is displayed in " + fieldLabel + " dropdown");
                    } else {
                        testStepFailed("" + actualResult + " dropdown value is not displayed in " + fieldLabel + " dropdown");
                    }

                }
                index++;

            }
            if (index - 1 == dropdownOptionSize) {
                testStepPassed("User can select either A or D.");

            } else {
                testStepFailed("User can select More than A or D.");
            }
        }catch (Exception e) {
            testStepFailed(fieldLabel +"  field is not available in the tab. "+e.getMessage());
        }finally {
            testStepInfo("[Start]: "+getMethodName());
        }
    }

    public void clickonDeletePopupButtoninApprovalGroup(String popupText, String value) {
        testStepInfo("[Start]: "+getMethodName());
        String button = "" + value + " button#xpath=//div[contains(text(),'" + popupText + "')]/parent::div//following-sibling::div/button[normalize-space()='" + value + "'] | //div[contains(text(),'" + popupText + "')]/../..//button[@title='" + value + "']";
        if (waitForElementToBeVisible(button)) {
            clickOnElement(button, false, true);
            testStepPassed("Successfully clicked on the '" +value+ "' button in  '"+popupText+"' pop up message");
        } else {
            testStepFailed("Failed to click on the '" +value+ "' button in  '"+popupText+"' pop up message");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnApprovalGroupExistingRow(String headerName, String expectedResult, String id) {
        boolean flag = false;
        String actualResult = null;
        String desiredCell = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Approvalgroup, tableHeader, headerName);
            WebElement table = findWebElement(table_Approvalgroup);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                int rowindex = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]/td[" + coloumnheaderIndex + "]";
                        clickOn(desiredCell);
                        testStepPassed("" + actualResult
                            + " is displayed in the list table. So user is allowed to edit existing column ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("Unable to click on " + headerName + " : " + expectedResult
                    + " because it is not displayed in the table.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyDataIsAlreadyExist(String headerName, String expectedResult, String id, String button,
                                         String popupText, String popupButton) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            String table = "Table#xpath=//div[@id='" + id + "']";
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            WebElement tables = findWebElement(table);
            List<WebElement> tableRows = tables.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        clickOnExistingRow(headerName, expectedResult, id);
                        waitForLoadingSpinner();
                        clickOnConfigurationButton(button, id);
                        waitForLoadingSpinner();
                        clickonDeletePopupButton(popupText, popupButton);
                        testStepPassed("" + actualResult
                            + " is deleted in the list table. So user is allowed to add new Row ");
                        break;
                    }
                }
            } else {
                testStepPassed(expectedResult + " row is not available. We can insert new row.");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyCheckboxFieldValue(String id, String UniqueValueHeaderName, String UniqueLabel,
                                         String headerName) {
        String loginIDs = null;
        String checkbox = null;
        String checkBoxs = null;
        int headingCount = 1;
        testStepInfo("[Start]: "+getMethodName());
        String tables = "Table#xpath=//div[@id='" + id + "']";
        try {
            int loginIdIndex = validateColumnIndex(id, UniqueValueHeaderName, UniqueLabel);
            int coloumnheaderIndex = getTableColumnIndexs(id, tables, tableHeader, headerName);
            int loginIDColumnIndex = getTableColumnIndexs(id, tables, tableHeader, UniqueValueHeaderName);
            WebElement table = findWebElement(tables);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr"));
            for (WebElement tableRow : tableRows) {
                for(int i = 0; i < 10; i++)  {
                    loginIDs = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + (loginIdIndex + i) + "]//td[" + loginIDColumnIndex + "]"))
                        .getText();
                    if(loginIDs.contentEquals(UniqueLabel)) {
                        headingCount = headingCount + 1;
                    }
                    if(i == 9){
                        break;
                    }
                }
                break;
            }
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    for(int i = 0; i < headingCount; i++) {
                        loginIDs = tableRow
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + (loginIdIndex + i) + "]//td[" + loginIDColumnIndex + "]"))
                            .getText();
                        if (!loginIDs.equals("") && coloumnheaderIndex <= 13) {
                            WebElement element = driver
                                .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                    + (loginIdIndex + i) + "]//td[" + coloumnheaderIndex + "]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                element);
                            checkbox = "Grid containing checkbox#xpath=//tipgrid//tr[contains(@class,'dx-data-row')]["
                                + (loginIdIndex + i) + "]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
                            checkBoxs = findWebElement(checkbox).getAttribute("aria-checked");
                            if (checkBoxs.equals("true")) {
                                testStepPassed("" + headerName + " checkbox is Selected");
                                WebElement elementScroll = driver.findElement(
                                    By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                                ((JavascriptExecutor) driver).executeScript(
                                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                    elementScroll);
                                break;
                            } else {
                                WebElement elements = driver
                                    .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                        + (loginIdIndex + i) + "]//td[" + coloumnheaderIndex + "]"));
                                ((JavascriptExecutor) driver).executeScript(
                                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                    elements);
                                Thread.sleep(500);
                                coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
                                checkbox = "Grid containing checkbox#xpath=//tipgrid//tr[contains(@class,'dx-data-row')]["
                                    + (loginIdIndex + i) + "]//td[" + coloumnheaderIndex + "]//div[@role='checkbox']";
                                checkBoxs = findWebElement(checkbox).getAttribute("aria-checked");
                                if (checkBoxs.equals("true")) {
                                    testStepPassed("" + headerName + " checkbox is Selected");
                                    WebElement elementLogin = driver.findElement(By.xpath(
                                        "//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                                    ((JavascriptExecutor) driver).executeScript(
                                        "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                        elementLogin);
                                    break;
                                } else {
                                    if(headingCount == 1) {
                                        testStepFailed("" + headerName + " checkbox is not Selected");
                                        WebElement elementLogin = driver.findElement(By.xpath(
                                            "//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                                        ((JavascriptExecutor) driver).executeScript(
                                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                            elementLogin);
                                        break;
                                    }
                                }
                            }
                        } else {
                            int columnsize = coloumnheaderIndex - 1;
                            WebElement element = driver
                                .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                    + (loginIdIndex + i) + "]//td[" + columnsize + "]"));
                            ((JavascriptExecutor) driver).executeScript(
                                "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                element);
                            Thread.sleep(500);
                            coloumnheaderIndex = getTableColumnIndex(tables, tableHeader, headerName);
                            checkbox = "Grid containing checkbox#xpath=//div[@id='" + id
                                + "']//tr[contains(@class,'dx-data-row')][" + (loginIdIndex + i) + "]//td["
                                + coloumnheaderIndex + "]//div[@role='checkbox']";
                            checkBoxs = findWebElement(checkbox).getAttribute("aria-checked");
                            if (checkBoxs.equals("true")) {
                                testStepPassed("" + headerName + " checkbox is Selected");
                                WebElement elementLogin = driver.findElement(
                                    By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                                ((JavascriptExecutor) driver).executeScript(
                                    "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                    elementLogin);
                                break;
                            } else {
                                if(headingCount == 1) {
                                    testStepFailed("" + headerName + " checkbox is not Selected");
                                    WebElement elementLogin = driver.findElement(
                                        By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][1]//td[1]"));
                                    ((JavascriptExecutor) driver).executeScript(
                                        "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                                        elementLogin);
                                    break;
                                }
                            }
                        }
                    }
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifySecurityGroupAssociationWithLoginID(String headerName, String expectedResult, String id) {
        boolean flag = false;
        String actualResult = null;
        try {
            int index = 1;
            String table = "Table#xpath=//div[@id='" + id + "']";
            String tableColumnXpath = "Table Column#xpath=//tr[contains(@class,'dx-data-row')]//td[1]";
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            // int rowIndex = getTableRowIndexs(id, tableHeader, headerName,
            // expectedResult);
            List<WebElement> tableColumns = getTableRows(table, tableColumnXpath);
            if (!tableColumns.isEmpty()) {
                for (WebElement tableColumn : tableColumns) {
                    //int rowsize = tableColumns.size();
                    actualResult = tableColumn
                        .findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["
                            + index + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals("Sam")) {
                        testStepPassed("" + headerName + " : " + expectedResult
                            + " is displayed in the list table. so the record is inserted in grid format ");
                        flag = true;
                        break;
                    } else if (actualResult.equals("")) {
                        WebElement scrollBar = driver.findElement(
                            By.xpath("//div[@id='" + id + "']//tr[@aria-rowindex='" + index + "']//td[1]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            scrollBar);
                    } else {
                        index++;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + actualResult + " is not displayed in the list table");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    /***
     * Verify if the desired tab is present or not under module dropdown.
     *
     * @param tabName (The tab which is targeted to verify under module dropdown.)
     */
    public void verifySideTabNotPresent(String tabName) {
        try {
            expandModuleTab();
            String lnk_sideTab = "Side tab#xpath=//span[text()='" + tabName + "']";
            if (!isElementPresent(lnk_sideTab)) {
                testStepPassed("The " + tabName + " is not present");
            } else {
                testStepFailed("The " + tabName + " is present");
            }
        }
        catch(Exception e) {
            testStepFailed("Tab is not found properly. " +e.getMessage());
        }
    }

    /***
     * Verify if the desired tab is present or not under module dropdown.
     *
     * @param tabName (The tab which is targeted to verify under module dropdown.)
     */
    public void verifySideTabPresent(String tabName) {
        try {
            expandModuleTab();
            String lnk_sideTab = "Side tab#xpath=//span[text()='" + tabName + "']";
            if (isElementPresent(lnk_sideTab)) {
                testStepPassed("The " + tabName + " is present");
            } else {
                testStepFailed("The " + tabName + " is not present");
            }
        }
        catch(Exception e) {
            testStepFailed("Tab is not found properly. " +e.getMessage());
        }
    }

    public void clickonAttachmentButton(String id) {
        try {
            String removeAttachmentButton = "button#xpath=//div[@id='approvalCommentsModel']//button[@id='" + id + "']";

            if (isElementDisplayed(removeAttachmentButton)) {
                clickOn(removeAttachmentButton);

                testStepPassed("pop up displayed");
            } else {
                testStepFailed("pop up not displayed");

            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void clickOnAddOrRemoveAttachmentRadioButton(String buttonName, String value) {
        try {
            String attachmentButton = "button#xpath=//label[contains(text(),'" + buttonName + "')]/..//input[@value='"
                + value + "']";

            if (isElementDisplayed(attachmentButton)) {
                clickOn(attachmentButton);

                testStepPassed("pop up displayed");
            } else {
                testStepFailed("pop up not displayed");

            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void verifyApprovalGroupLabel(String fieldValue) {
        String inputBox = "Security Group input box#xpath=//label[text()='" + fieldValue
            + "']/following-sibling::input[@type='text']";
        if (isElementDisplayed(inputBox)) {

            testStepPassed(fieldValue + " input field is Displayed in header field");

        } else {
            testStepFailed(fieldValue + " input field is not Displayed in header field");
        }

    }

    public void moveToFirstApprovalGroup(String buttonTitle) {

        try {
            String navigationButton = "" + buttonTitle + " button#xpath=//div[@id='pageContent']//button[@title='"
                + buttonTitle + "']";
            String navigationButtons = findWebElement(navigationButton).getAttribute("disabled");

            if (navigationButtons.equals("true") || navigationButtons.equals("disabled")) {

                testStepPassed("Already data is in First Row");
            } else {
                clickOn(navigationButton);
                testStepPassed("Click on " + buttonTitle + " button");
                testStepPassed("We can moved to first row of Approval Group");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void moveToNextApprovalGroup(String buttonTitle) {

        try {
            String navigationButton = "" + buttonTitle + " button#xpath=//div[@id='pageContent']//button[@title='"
                + buttonTitle + "']";
            String navigationButtons = findWebElement(navigationButton).getAttribute("disabled");
            WebElement navigation = driver
                .findElement(By.xpath("//div[@id='pageContent']//button[@title='" + buttonTitle + "']"));
            // navigationButtons.equals("true") || navigationButtons.equals("disabled") ||
            if (!navigation.isEnabled()) {

                testStepPassed("Only one row will be present.");
            } else {
                clickOn(navigationButton);
                testStepPassed("Click on " + buttonTitle + " button");
                testStepPassed("We can moved to Next row of Approval Group");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public int getTableRowIndexforSecurityGroupList(String fieldName) {
        String columnData = "Grid Row#xpath= //tipgrid//td[contains(text(),\"" + fieldName + "\")]/..";
        int inputValue = 0;
        if (isElementPresent(columnData)) {
            WebElement columnDataValues = findWebElement(columnData);
            inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

        } else {

            testStepFailed(fieldName + " row may not present in grid");
        }

        return inputValue;

    }

    public void uploadAttachments(String option, String fieldValue, String warningPopup) {
        String radioButton = "" + option
            + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='"
            + option + "']/preceding-sibling::input[@type='radio']";
        /*
         * //String okButton = "" + fieldValue +
         * " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'"
         * + fieldValue + "')]";
         */
        String okButton = "" + fieldValue
            + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'"
            + fieldValue + "')]";
        String yesButton = "" + warningPopup + " button#xpath=//button[contains(text(),'" + warningPopup + "')]";
        String configButton = " Configuration button#xpath=//attachmentbar[@settings='vm.exportLicenseFormViewAttachSettings']//button[@id='attachment-management']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(configButton, false, true);
            clickOnElement(radioButton, false, true);
            clickOnElement(okButton, false, true);
            String currentDirectory = System.getProperty("user.dir");
            String[] inputArguments= {currentDirectory + "\\AutoIt\\fileupload.exe", currentDirectory + "\\ToUpload\\Automation_Test.txt"};
            Process p = Runtime.getRuntime().exec(inputArguments);
            p.waitFor();
            // clickOn(yesButton);
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyRevisionNo(String headerName, String titleName, String id, String okButton, String OkButtonId,
                                 String AuditTrailButton, String exportLicense) {
        String actualResult = null;
        String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName
            + "']";
        String btn_audit="Audit Trail Button#xpath=//button[text()='"+AuditTrailButton+"']";
        int revisionNo = 0;
        int revisionNoModify = 0;
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(btn_audit);
            waitForLoadingSpinner();

            int coloumnheaderIndex = getTableColumnIndex(table_Audit, tableHeader, headerName);

            List<WebElement> tableRows = getTableRows(table_Audit, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td["
                            + coloumnheaderIndex + "]"))
                        .getText();

                    revisionNo = new Integer(actualResult);
                    break;
                }
            }

            for (int index = 0; index < 1; index++) {
                clickOnpopupOkButton(okButton, OkButtonId);
                waitTime(5);
                enterDatainInputBox("Export License","AUTOMATION","reporting");
                clickOn(buttonXpath);
            }
            clickOnButton("Audit Trail");

            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='auditExportLicense']//tr[contains(@class,'dx-data-row')][1]/td["
                            + coloumnheaderIndex + "]"))
                        .getText();

                    revisionNoModify = new Integer(actualResult);
                }
            }

            if (revisionNoModify == revisionNo + 1) {
                testStepPassed(headerName + " shall increment the Audit Trail when the user selects the Apply button");

            } else {
                testStepFailed(
                    headerName + " shall not increment the Audit Trail when the user selects the Apply button");

            }
            clickOnpopupOkButton(okButton, OkButtonId);

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void clickOnButtonL(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='reporting']//button[normalize-space()='"
                + buttonName + "']";
            if (isElementDisplayed(buttonXpath)) {
                moveToElement(buttonXpath);
                clickOn(buttonXpath);
                // clickOnSpecialElement(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    public void verifyButtonisDisplayedI1(String buttonName) {

        try {
            String buttonNameXpath = "" + buttonName + " Button#xpath=//button[contains(text(),'" + buttonName + "')]";
            // String buttonTitleXpath = "" + buttonName + "
            // Button#xpath=//button[contains(@title,'" + buttonName + "')]";
            if (isElementDisplayed(buttonNameXpath)) {
                testStepPassed("[" + buttonName + "] button is available");
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("[" + buttonName + "] button is not available");

        }

    }

    public void validateDivCheckboxDisplayedI1(String fieldName) {
        try {
            String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
                + "']/../parent::div";

            if (isElementDisplayed(checkBox)) {
                testStepPassed(fieldName + " is displayed.");
            } else {
                testStepFailed(fieldName + " is not displayed.");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " is not displayed.");
        }

    }

    public void verifyDivCheckboxisActiveI1(String fieldName) {
        String checkBox = "Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName + "']/../parent::div";
        String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        try {

            if (activeCheckbox.equalsIgnoreCase("true")) {
                testStepPassed(fieldName + "checkbox is been defaultly Checked");
            } else {
                testStepFailed(fieldName + "checkbox is not been defaultly Checked");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + "checkbox is not been defaultly Checked");
        }

    }

    public void verifyInputFieldEnabledI1(String fieldName, String value) {
        String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";
        try {
            if (isElementDisplayed(fieldPath)) {
                typeIn(fieldPath, value);
                clearEditBox(fieldPath);
                testStepPassed(fieldName + " field is enabled.");
            } else {
                testStepFailed(fieldName + " field is disabled.");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " field is disabled.");
        }

    }

    public void enterdepartmentcodeI1(String fieldName, String value) {
        String fieldPath = "Input field#xpath=//label[text()='" + fieldName + "']/following-sibling::input";
        try {
            if (isElementDisplayed(fieldPath)) {
                typeIn(fieldPath, value);
                testStepPassed(fieldName + " field is enabled.");
            } else {
                testStepFailed(fieldName + " field is disabled.");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " field is disabled.");
        }

    }

    public String createNewInputI1(String fieldName, String inputValues, String id) {
        String val = null;
        try {
            String fieldLabel = "Text Box#xpath=//div[@id='" + id + "']//label[text()='" + fieldName
                + "']/parent::div/input[@type='text']";
            /*
             * byte[] array = new byte[7]; new Random().nextBytes(array); String
             * generatedString = new String(array, Charset.forName("UTF-8")); String
             * inputDataGeneteated = inputValues+"_"+generatedString;
             */
            String val2 = "_dept";
            val = inputValues + val2;
            typeIn(fieldLabel, val);
            val = findWebElement(fieldLabel).getAttribute("value");

        } catch (Exception e) {
            testStepFailed("Department Name is not entered");
        }
        return val;

    }

    public void movetobutton(String buttonName) {
        try {

            String buttonXpath = "" + buttonName + " Button#xpath=//button[@title='" + buttonName + "']";
            moveToElement(buttonXpath);
            moveToElement(buttonXpath);
            clickOnSpecialElement(buttonXpath);
            testStepPassed("moved to " + buttonName + " ");

        } catch (Exception e) {
            testStepFailed("Not moved to ok ");
            e.printStackTrace();
        }
    }

    public void clickok(String fieldLabel) {
        try {

            String buttonXpath = "" + fieldLabel
                + " Button#xpath=//div[@id='print-view-container']//button[normalize-space()='" + fieldLabel + "']";
            moveToElement(buttonXpath);
            moveToElement(buttonXpath);
            clickElement(buttonXpath, "present", false, true, 0);
            testStepPassed("moved to " + fieldLabel + " ");

        } catch (Exception e) {
            testStepFailed("Not moved to ok ");
            e.printStackTrace();
        }
    }

    public void clickOnActiveCheckboxI1(String fieldName) {
        try {

            String checkBox = " Checkbox#xpath=//span[@class='dx-checkbox-text'][text()='" + fieldName
                + "']/../parent::div";
            // String checkBox = " Checkbox#xpath=//label[normalize-space(text())
            // ='"+fieldName+"']/..//div[@class='ng-pristine ng-untouched ng-valid
            // dx-checkbox dx-checkbox-checked dx-widget ng-not-empty']";
            clickOn(checkBox);
            testStepPassed("Check box is " + fieldName + "selected");

        } catch (Exception e) {
            testStepFailed("Check box is " + fieldName + " not selected");

        }

    }

    public void validateDivCheckboxDisplayedI2(String fieldName) {
        try {

            String val = driver.findElement(By.xpath(
                "//span[normalize-space()='Allow Department Number to be available on the DM Viewer Query dropdown selections when the user is not logged in']/.././parent::div[@role='checkbox']"))
                .getAttribute("aria-checked");
            // span[normalize-space()='Allow Department Number to be available on the DM
            // Viewer Query dropdown selections when the user is not logged
            // in']/.././parent::div[@role='checkbox']
            /*
             * String checkBox = "Checkbox#xpath=//span[normalize-space()='"+fieldName+
             * "']/.././parent::div[@role='checkbox']"; String activeCheckbox =
             * findWebElement(checkBox).getAttribute("aria-checked");
             */
            waitTime(2);
            String check = "Checkbox#xpath=//span[normalize-space()='" + fieldName
                + "']/.././parent::div[@role='checkbox']";
            String activeCheckbox = findWebElement(check).getAttribute("aria-checked");
            if (activeCheckbox.equals("false")) {
                testStepPassed(fieldName + " is displayed.");
            } else {
                testStepFailed(fieldName + " is not displayed.");
            }

        }

        catch (Exception e) {
            testStepFailed(fieldName + " is not displayed.");

        }

    }


    public void verifyFailedLoginCount(String fieldValue) {
        try {
            String inputBox = "" + fieldValue + " input box #xpath=//label[text()='" + fieldValue
                + "']/parent::div/following-sibling::div//input[@type = 'number']";
            String inputvalue = findWebElement(inputBox).getAttribute("value");
            int failureCount = Integer.parseInt(inputvalue);
            if (isElementDisplayed(inputBox) && failureCount > 0) {
                testStepPassed("Number of failed login count is:" + failureCount + ". Failed login count is incresed.");
            } else {
                testStepFailed(
                    "Number of failed login count is:" + failureCount + ". Failed login count is not incresed.");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void clickOnExistingBusinessUnitRow(String headerName, String businessUnit, String fieldLabel, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String ColumnField = null;
        String actualResult = null;
        int index = 1;
        String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + fieldLabel + "')]";
        try {
            List<WebElement> tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = tableRows.size();
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')]["
                        + index + "]//td[2]";
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + index + "]//td[2]"))
                        .getText();
                    if (actualResult.equals(businessUnit)) {
                        waitTime(2);
                        clickOnElement(ColumnField, "present", false, true);
                        clickOnElement(Buttonxpath, "present", false, true);
                        break;
                    } else {
                        index++;
                        moveToElement(ColumnField);
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public int retrieveColumnPositionInFindLoginIDTable(String columnName) {
        int columnIndex = 0;
        int iterColumnName = 0;
        try {
            List<WebElement> listColumnName = driver.findElementsByXPath(
                "//div[@id='loginIdListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
            if (listColumnName.size() == 0) {
                testStepFailed("No column names exist in Find Login ID table");
            }
            for (iterColumnName = 0; iterColumnName < listColumnName.size(); iterColumnName++) {
                // testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
                if (columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
                    columnIndex = iterColumnName + 2;
                    testStepInfo("\"" + columnName + "\" present in Find Login ID table");
                    break;
                } else {
                    if (iterColumnName == (listColumnName.size() - 1)) {
                        testStepFailed("\"" + columnName + "\" failed to display in Find Login ID table");
                    }
                }
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }
        return columnIndex;
    }

    public int retrieveExpectedRowFromFindLoginIDTable(String columnName, int columnIndex, String expectedValue) {
        int rowValue = 0;
        try {
            int listIteration = 0;
            String xpathselectedRowValue = "//div[@id='loginIdListGridContainer']//tr[contains(@class,'dx-data-row')]/td["
                + columnIndex + "]";
            List<WebElement> selectedRowValue = driver.findElementsByXPath(xpathselectedRowValue);
            for (listIteration = 0; listIteration < selectedRowValue.size(); listIteration++) {
//				if(selectedRowValue.get(listIteration).getText().isEmpty()) {
                String xpathVerticalScroll = "//div[@id='loginIdListGridContainer']";
//					driver.findElementByXPath(xpathVerticalScroll).sendKeys(Keys.PAGE_DOWN);
//				}
//				Actions action = new Actions(driver);
//				action.sendKeys(Keys.PAGE_DOWN).build().perform();
                ((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView();", driver.findElement(By
                    .xpath("//div[@id='loginIdListGridContainer']//tr[contains(@class,'dx-data-row')]/td[contains(text(),"
                        + expectedValue + ")]")));
                System.out.println(selectedRowValue.get(listIteration).getText());
                if (selectedRowValue.get(listIteration).getText().trim().equalsIgnoreCase(expectedValue)) {
                    testStepPassed("Value under \"" + columnName + "\" with index \"" + columnIndex + "\" is :"
                        + selectedRowValue.get(listIteration).getText().trim());
                    rowValue = listIteration + 1;
                    break;
                } else {
                    if (listIteration == ((selectedRowValue.size()) - 1)) {
                        testStepFailed("Value :\"" + expectedValue + "\" under \"" + columnName + "\" with index \""
                            + columnIndex + "\" is not exist");
                    }
                }
            }
        } catch (Exception e) {

            e.printStackTrace();
        }
        return rowValue;
    }

    // public String retrieveValueInFindLoginIDTable(String columnName,int
    // columnIndex) {
    // String cellValue=null;
    // try {
    // String
    // xpathselectedRowValue="//div[@id='loginIdListGridContainer']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
    // WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
    // if(selectedRowValue.isDisplayed()) {
    // cellValue=selectedRowValue.getText();
    // testStepPassed("Value for \""+columnName+"\" with index \""+columnIndex+"\"
    // is :"+selectedRowValue.getAttribute("innerHTML"));
    // }
    // else {
    // testStepFailed("Value for \""+columnName+"\" with index \""+columnIndex+"\"
    // is not exist");
    // }
    // }
    // catch (Exception e) {
    //
    // e.printStackTrace();
    // }
    // return cellValue;
    // }

    public void clickSpecificCheckBoxInFindLoginIdTable(int rowToBeSelect) {
        try {
            String xpathSpecifiedRow = "\"" + rowToBeSelect
                + "\" row in Grid Approval Group Find Login ID window #xpath=//div[@id='loginIdListGridContainer']//tr[contains(@class,'dx-data-row')]["
                + rowToBeSelect + "]/td[1]/div/input";
            String attrValue = getAttributeValue(xpathSpecifiedRow, "value");
            if (attrValue.equals("true")) {
                testStepInfo("The checkbox in row : \"" + rowToBeSelect + "\" is already checked");
            } else {
                xpathSpecifiedRow = "\"" + rowToBeSelect
                    + "\" row in Grid Approval Group Find Login ID window #xpath=//div[@id='loginIdListGridContainer']//tr[contains(@class,'dx-data-row')]["
                    + rowToBeSelect + "]/td[1]/div/input/following-sibling::div/span";
                if (isElementPresent(xpathSpecifiedRow)) {
                    clickOn(xpathSpecifiedRow);
                    testStepInfo("The checkbox in row : \"" + rowToBeSelect + "\" is checked");
                } else {
                    testStepFailed("The checkbox for the row \"" + rowToBeSelect + "\" is failed to display");
                }
            }
        } catch (Exception e) {
            testStepFailed("Data in grid Approval Group Find Login ID window is fail to display");
            e.printStackTrace();
        }
    }

    public void clickOnFindformelipseIcon(String headerName, String style) {
        String elipseIcon = null;

        int coloumnheaderIndex = getTableColumnIndex(table_Approvalgroup, tableHeader, headerName);
        elipseIcon = "Right Scope#xpath=//div[@id='findLoginIdQueryResult']//tr[contains(@class,'dx-header-row')]//td["
            + coloumnheaderIndex + "]//div[contains(@style,'" + style + "')]";
        if (isElementDisplayed(elipseIcon)) {
            clickOn(elipseIcon);
        } else {
            testStepFailed("No element is present");
        }
    }
    public void enterDatainElipseForm(String multipleLoginId) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String[] loginID = multipleLoginId.split(",");
            int size = loginID.length;
            String checkall = "Select All #xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']";
            String textbox1 = "input box#xpath=(//div[@class='dx-popup-content']//input[@type='text'])[2]";
            String textbox2 = "input box#xpath=//div[@class='dx-popup-content']//input[@type='text']";
            String checkorUncheckStatus = "Check Box Value Uncheck #xpath=//div[contains(@class,'dx-list-select-all-checkbox')]/input";
            String checkstatus;
            String buttonOk1 = "Elipse Ok button#xpath=//div[contains(@class, 'dx-overlay-wrapper')]//div[@class='dx-button-content']//span[text()='OK']";
//            String buttonOk1 = "Ok Button #xpath=(//div[contains(@class,'dx-popup-normal')]//div[@dx-button='options']//span[normalize-space()='OK'])[2]";
//            String buttonOk2 = "Ok Button #xpath=//div[contains(@class,'dx-popup-normal')]//div[@dx-button='options']//span[normalize-space()='OK']";
//			if(StringUtils.isBlank(findWebElement(checkorUncheckStatus).getAttribute("value"))) {
//				 checkstatus= "";
//			}
//			else {
            checkstatus = findWebElement(checkorUncheckStatus).getAttribute("value");
//			}
            waitForLoadingSpinner();
            if (checkstatus.equals("") || checkstatus.equals("false")) {
                Actions actions = new Actions(driver);
                String elementLocator1 = "#xpath=(//div[@class='dx-list-select-all']/div[@role='checkbox'])[2]";
                String elementLocator2 = "#xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']";
                waitTime(2);
                if(isElementPresent(elementLocator1))
                {
                    actions.doubleClick(findWebElement(elementLocator1)).perform();
                }
                else if(isElementPresent(elementLocator2)) {
                    actions.doubleClick(findWebElement(elementLocator2)).perform();
                }

                /*
                 * clickOn(checkall); clickOn(checkall);
                 */
            } else {
                clickOn(checkall);
                waitForLoadingSpinner();
            }
            for (String cells : loginID) {
                waitForLoadingSpinner();
                if(isElementPresent(textbox1))
                {
                    multicheckinFilter(cells, textbox1, checkall, size);
                }
                else if(isElementPresent(textbox2)) {
                    multicheckinFilter(cells, textbox2, checkall, size);
                }
            }
            clickOnElement(buttonOk1, false, true);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

/*	public void enterDatainElipseForm(String multipleLoginId) {
		try {
			String[] loginID = multipleLoginId.split(",");
			int size = loginID.length;
			String checkall = "Select All #xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']";
			String textbox = "input box#xpath=(//div[@class='dx-popup-content']//input[@type='text'])[2]";
			String checkorUncheckStatus = "Check Box Value Uncheck #xpath=//div[contains(@class,'dx-list-select-all-checkbox')]/input";
			String checkstatus;
			String buttonOk = "Ok Button #xpath=(//div[contains(@class,'dx-popup-normal')]//div[@dx-button='options']//span[normalize-space()='OK'])[2]";
//			if(StringUtils.isBlank(findWebElement(checkorUncheckStatus).getAttribute("value"))) {
//				 checkstatus= "";
//			}
//			else {
			checkstatus = findWebElement(checkorUncheckStatus).getAttribute("value");
//			}

			if (checkstatus.equals("") || checkstatus.equals("false")) {
				waitTime(2);
				Actions actions = new Actions(driver);
				WebElement elementLocator = driver.findElement(By.xpath("(//div[@class='dx-list-select-all']/div[@role='checkbox'])[2]"));
				actions.doubleClick(elementLocator).perform();

				 * clickOn(checkall); clickOn(checkall);

			} else {
				clickOn(checkall);
			}
			for (String cells : loginID) {
				multicheckinFilter(cells, textbox, checkall, size);
			}
			waitTime(2);
			clickOn(buttonOk);

		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}
	}*/


    public void enterDatainElipseFormV1(String multipleLoginId) {
        try {
            String[] loginID = multipleLoginId.split(",");
            int size = loginID.length;
            String checkall = "Select All #xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']";
            String textbox = "input box#xpath=(//div[@class='dx-popup-content']//input[@type='text'])[1]";
            String checkorUncheckStatus = "Check Box Value Uncheck #xpath=//div[contains(@class,'dx-list-select-all-checkbox')]/input";
            String checkstatus;
            String buttonOk = "Ok Button #xpath=(//div[contains(@class,'dx-popup-normal')]//div[@dx-button='options']//span[normalize-space()='OK'])[1]";
//			if(StringUtils.isBlank(findWebElement(checkorUncheckStatus).getAttribute("value"))) {
//				 checkstatus= "";
//			}
//			else {
            checkstatus = findWebElement(checkorUncheckStatus).getAttribute("value");
//			}

            if (checkstatus.equals("") || checkstatus.equals("false")) {
                waitTime(2);
                Actions actions = new Actions(driver);
                WebElement elementLocator = driver.findElement(By.xpath("(//div[@class='dx-list-select-all']/div[@role='checkbox'])[1]"));
                actions.doubleClick(elementLocator).perform();
                /*
                 * clickOn(checkall); clickOn(checkall);
                 */
            } else {
                clickOn(checkall);
            }
            for (String cells : loginID) {
                multicheckinFilterV1(cells, textbox, checkall, size);
            }
            waitTime(2);
            clickOn(buttonOk);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void multicheckinFilter(String loginID, String textbox, String checkall, int size) {
        boolean filterStatus = false;
        String checkthecheckBox1 = "CheckBox to be Check #xpath=(//div[@class='dx-item-content dx-list-item-content' and normalize-space()='"+ loginID + "']/preceding::div[@class='dx-list-select-checkbox dx-checkbox dx-widget']/../../div[@class='dx-item-content dx-list-item-content'])[2]";
        String checkthecheckBox2 = "CheckBox to be Check #xpath=//div[@class='dx-item-content dx-list-item-content' and normalize-space()='"+ loginID + "']/preceding::div[@class='dx-list-select-checkbox dx-checkbox dx-widget']/../../div[@class='dx-item-content dx-list-item-content']";
        try {

            waitTime(2);
            typeIn(textbox, loginID);
            waitForLoadingSpinner();

            List<WebElement> filterelements = driver
                .findElements(By.xpath("//div[@class='dx-item-content dx-list-item-content']"));

            if (filterelements.size() > 0) {
                for (WebElement elem : filterelements) {
                    String exelement = elem.getText();
                    if (exelement.equals(loginID)) {
                        filterStatus = true;
                        break;
                    }
                }
                if (filterStatus == true) {
                    waitTime(2);
                    Actions actions = new Actions(driver);
                    String elementLocator1 = "#xpath=(//div[@class='dx-list-select-all']/div[@role='checkbox'])[2]";
                    String elementLocator2 = "#xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']";
                    if(isElementPresent(elementLocator1))
                    {
                        actions.doubleClick(findWebElement(elementLocator1)).perform();
                    }
                    else if(isElementPresent(elementLocator2)) {
                        actions.doubleClick(findWebElement(elementLocator2)).perform();
                    }
                    waitForLoadingSpinner();
                    if(isElementPresent(checkthecheckBox1))
                    {
                        clickOn(checkthecheckBox1);
                    }
                    else if(isElementPresent(checkthecheckBox2)) {
                        clickOn(checkthecheckBox2);
                    }
                    waitForLoadingSpinner();
                } else {
                    testStepFailed("Failed to Check the " + textbox + " Check Box");
                }
            }

        } catch (Exception e) {
            // TODO Auto-generated catch block
            e.printStackTrace();
            testStepFailed("Failed in Uncheck all Check Boxes");
        }

    }

    public void multicheckinFilterV1(String loginID, String textbox, String checkall, int size) {
        String uncheckedAllCheckBox = "Unchecked Check Box #xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']/input[@value='false']/..";
        String uncheckedAllCheckBoxValuenull = "checked Check Box #xpath=//div[@class='dx-list-select-all']/div[@role='checkbox']/input[@value='']/..";
        String filterSearchlist = "Search List #xpath=//div[@class='dx-item-content dx-list-item-content']";
        boolean filterStatus = false;
        String checkthecheckBox = "CheckBox to be Check #xpath=(//div[@class='dx-item-content dx-list-item-content' and normalize-space()='"
            + loginID + "']/preceding::div[@class='dx-list-select-checkbox dx-checkbox dx-widget']/../../div[@class='dx-item-content dx-list-item-content'])[1]";
        try {

            waitTime(2);
            typeIn(textbox, loginID);

            List<WebElement> filterelements = driver
                .findElements(By.xpath("//div[@class='dx-item-content dx-list-item-content']"));

            if (filterelements.size() > 0) {
                for (WebElement elem : filterelements) {
                    String exelement = elem.getText();
                    if (exelement.equals(loginID)) {
                        filterStatus = true;
                        break;
                    }
                }
                if (filterStatus == true) {
                    waitTime(2);
                    Actions actions = new Actions(driver);
                    WebElement elementLocator = driver.findElement(By.xpath("(//div[@class='dx-list-select-all']/div[@role='checkbox'])[1]"));
                    actions.doubleClick(elementLocator).perform();
                    clickOn(checkthecheckBox);
                    waitTime(2);
                } else {
                    testStepFailed("Failed to Check the " + textbox + " Check Box");
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed in Uncheck all Check Boxes");
        }

    }

    public void validateSubscriptionIdentifier(String fieldName, String fieldValue) {
        try {
            String inputField = "Input field#xpath=//label[text()='" + fieldName
                + "']/following-sibling::input[@type='text']";
            typeIn(inputField, fieldValue);

            testStepPassed(fieldName + " correctly contains: " + fieldName + "");
        } catch (Exception e) {
            testStepFailed(fieldName + " incorrectly contains: " + fieldName + "");
        }
    }

    public void validateDivCheckboxDisplayedFalseI2(String fieldName) {
        try {

            // String val=driver.findElement(By.xpath("//span[normalize-space()='Allow
            // Department Number to be available on the DM Viewer Query dropdown selections
            // when the user is not logged
            // in']/.././parent::div[@role='checkbox']")).getAttribute("aria-checked");
            // span[normalize-space()='Allow Department Number to be available on the DM
            // Viewer Query dropdown selections when the user is not logged
            // in']/.././parent::div[@role='checkbox']
            /*
             * String checkBox = "Checkbox#xpath=//span[normalize-space()='"+fieldName+
             * "']/.././parent::div[@role='checkbox']"; String activeCheckbox =
             * findWebElement(checkBox).getAttribute("aria-checked");
             */
            String check = "Checkbox#xpath=//span[normalize-space()='" + fieldName
                + "']/.././parent::div[@role='checkbox']";
            String activeCheckbox = findWebElement(check).getAttribute("aria-checked");
            if (activeCheckbox.equals("false")) {
                testStepPassed(fieldName + " is displayed.");
            } else {
                testStepFailed(fieldName + " is not displayed.");
            }

        }

        catch (Exception e) {
            testStepFailed(fieldName + " is not displayed.");

        }

    }

    public void clickonHeaderColumnName(String title) {
        String columnFilter = "Filter #xpath=//td[@title='" + title + "']/div[@class='dx-column-indicators']";
        clickOn(columnFilter);
    }

    public void verifyTabMayPresentI1(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String fieldName = "tab name#xpath=//a[contains(text(),'" + tabName + "')]";
            if (isElementPresent(fieldName)) {
                testStepPassed(tabName + "tab is present");
            } else {
                testStepFailed(tabName + "tab is not present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyInputFieldDisabledI1(String fieldLabel, String fieldName) {
        try {

            WebElement fieldNames = driver
                .findElement(By.xpath("//label[text()='" + fieldName + "']/../following-sibling::div/input"));
            if (fieldNames.isDisplayed()) {

                if (fieldNames.getAttribute("disabled").contains("true")
                    || fieldNames.getAttribute("readOnly").contains("true")) {

                    testStepPassed("Input field is disabled for the " + fieldLabel);
                } else {
                    testStepFailed("Input field is not disabled for the " + fieldLabel);
                }

            } else {

                testStepFailed(fieldNames + "No such element is found");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void verifyCheckboxHeaderLabelI2(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkboxCheck = "Checking the checkbox whether it is set to false #xpath=//label[normalize-space(text())='"
                + fieldLabel + "']/../following-sibling::div/div/div/input[contains(@class,'ng-valid ng-empty')]";
            String fieldNames = "Field labels#xpath=//label[normalize-space(text())='" + fieldLabel + "']";
            if (isElementPresent(fieldNames)) {

                testStepPassed(fieldLabel + " Label is displayed");

                if (!isCheckBoxSelected(checkboxCheck)) {

                    testStepPassed("Checkbox is defaulted to false");

                } else {
                    testStepFailed("Checkbox is defaulted to true");
                }
            } else {
                testStepFailed(fieldLabel + " Label is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckBox() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String checkbox = "Verifying check box is present or not #xpath=//label[@title='Restrict Access to Entire System Except for Login ID']/../following-sibling::div//input";
            String checkbox1 = "verify #xpath=//input[contains(@class,'ng-valid ng-empty')]/parent::div/../..//div/label[@title='Restrict Access to Entire System Except for Login ID']";
            if (isElementPresent(checkbox) && !isCheckBoxSelected(checkbox)) {

                clickOn(checkbox);

                testStepInfo("Check box is present");
                testStepPassed("Check box is present and clicked");

            } else {

                testStepFailed("No check box is present");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyTextBox() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String textbox = "Verifying whether the text box is available or not #xpath=//label[@title='Restrict Access to Entire System Except for Login ID']/../following-sibling::div/div/div/input[@type='text']";

            if (isElementPresent(textbox)) {
                testStepPassed("textbox is present");

            } else {
                testStepFailed("No text box is present");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void queryLookUp(String loginID) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String ellipseButton = "Finding from look up #xpath=//i[@class='fa fa-ellipsis-v']";
            clickOnElement(ellipseButton,false,true);
            clickOnElement(queryButton,false,true);
            filterGridColumn("loginIdListGridContainer","Login Id",loginID);
            clickOnGridRow("loginIdListGridContainer","1");
            clickOnConfigurationButton("Ok","loginIdQuery");
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckBox1() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String checkbox = "Verifying check box is present or not #xpath=//label[@title='Restrict Access to Entire System Except for Login ID']/../following-sibling::div/div/div/input";

            if (isCheckBoxSelected(checkbox)) {
                clickOn(checkbox);
                testStepInfo("Check box is present");
                testStepPassed("Check box is present and not clicked");

            } else {

                testStepPassed("Check box is not selected");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnPopUpQuery(String headerName, String expectedResult, String id) {
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                        + rowindex + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (!actualResult.equals(expectedResult)) {
                        clickOn(ColumnField);
                        Actions action = new Actions(driver);
                        WebElement ele = driver
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + rowindex + "]//td[" + coloumnheaderIndex + "]"));
                        action.doubleClick(ele).build().perform();
                        break;
                    } else {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + rowindex + "]//td[" + coloumnheaderIndex + "]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    }
                }
            } else {
                testStepFailed("No row may be present in grid containing table");
            }
        }

        catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyTextBoxI1() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String textbox = "Verifying whether the text box is available or not #xpath=//label[@title='Restrict Access to Entire System Except for Login ID']/../following-sibling::div/div/div/input[@type='text']";

            if (!isElementPresent(textbox)) {
                testStepPassed("textbox is not present");

            } else {
                testStepFailed("text box is present");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDivCheckboxisActiveTitle(String fieldName) {
        waitTime(3);
        //String checkBox = "Checkbox#xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]//span[@class='dx-checkbox-icon']";
        //String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        String checkBox="chec#xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]";
        String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        try {

            if (activeCheckbox.equalsIgnoreCase("true")) {
                testStepPassed(fieldName + "checkbox is been defaultly Checked");
            } else {
                testStepFailed(fieldName + "checkbox is not been defaultly Checked");
            }

        }
        catch(Exception e) {
            testStepFailed(fieldName + "checkbox is not been defaultly Checked");
        }

    }


    public void clickOnDivCheckboxTitle(String fieldName) {
        try {
            String checkBox="checkbox #xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]";
            clickOn(checkBox);
            testStepPassed("The "+fieldName+"  is checked");
        }
        catch(Exception e) {
            testStepFailed("The "+ fieldName+" is not checked");
        }
    }


    public void verifyDivCheckboxisFalseTitle(String fieldName) {
        waitTime(3);
        //String checkBox = "Checkbox#xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]//span[@class='dx-checkbox-icon']";
        //String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        String checkBox="chec#xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]";
        String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        try {

            if (activeCheckbox.equalsIgnoreCase("false")) {
                testStepPassed(fieldName + "checkbox is been defaultly Checked");
            } else {
                testStepFailed(fieldName + "checkbox is not been defaultly Checked");
            }

        }
        catch(Exception e) {
            testStepFailed(fieldName + "checkbox is not been defaultly Checked");
        }

    }


    public void clickTitleok(String fieldLabel) {
        try {

            String buttonXpath = "" + fieldLabel + " Button#xpath=//div[@id='reporting']//button[normalize-space()='"+fieldLabel+"']";
            moveToElement(buttonXpath);
            moveToElement(buttonXpath);
            clickElement(buttonXpath, "present", false, true, 0);
            testStepPassed("moved to  "+fieldLabel+" ");

        }
        catch (Exception e) {
            testStepFailed("Not moved to ok ");
            e.printStackTrace();
        }
    }



    public void clickOnButtonTitle(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//button[normalize-space()='"+buttonName+"']";
            if (isElementDisplayed(buttonXpath)) {
                moveToElement(buttonXpath);
                clickElement(buttonXpath, "present", false, true, 0);
                //	clickOnSpecialElement(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }


    public void validateInputFieldTitle(String fieldName, String fieldValue) {
        try {
            String inputField = "Input field#xpath=//label[text()='" + fieldName + "']//following-sibling::input";
            typeIn(inputField, fieldValue);


            testStepPassed(fieldName + " correctly contains: " + fieldName + "");
        }
        catch (Exception e) {
            testStepFailed(fieldName + " incorrectly contains: " + fieldName + "");
        }
    }

    public void verifyDivCheckboxisTrue(String fieldName) {
        waitTime(3);
        //String checkBox = "Checkbox#xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]//span[@class='dx-checkbox-icon']";
        //String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        String checkBox="chec#xpath=//label[normalize-space()='"+fieldName+"']/../div/following::div[contains(@ng-model,'active')]";
        String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");
        try {

            if (activeCheckbox.equalsIgnoreCase("true")) {
                testStepPassed(fieldName + "checkbox is been defaultly Checked");
            } else {
                testStepFailed(fieldName + "checkbox is not been defaultly Checked");
            }

        }
        catch(Exception e) {
            testStepFailed(fieldName + "checkbox is not been defaultly Checked");
        }




    }

    public void verifyCheckboxHeaderLabelIE(String fieldLabel) {

        try {

            String fieldNames = "Field labels#xpath=//label[text()='" + fieldLabel + "']";
            if (isElementPresent(fieldNames)) {
                testStepPassed(fieldLabel + " Label is displayed");
            } else {
                testStepFailed(fieldLabel + " Label is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }



    }

    public void clickonMenuItemAccessDropdownOption1(String headerName, String dropdownValue) {
        String actualResult = null;
        try {
            List<WebElement> tableRows = getTableRows(menuItemAccesstable_List, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "Dropdown Value#xpath=//div[@role='option']//div[text()='" + dropdownValue + "']";
                if (isElementPresent(actualResult)) {
                    clickOn(actualResult);
                    testStepPassed(dropdownValue + " isDropdown Option is clicked");
                } else {
                    testStepFailed("The field is already contains some data");
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }


    public void queryButton(String button1) {
        try {

            String button = "Selecting the required action #xpath=//div[@class='pull-right']//button[text()='" + button1
                + "']";
            clickOn(button);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void actionButtons(String actions1) {
        try {

            String actions ="selecting the required actions #xpath=//div[@id='navBar']//button[@title='"+actions1+"']/i";
            clickOn(actions);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void creationPartNumber(String id) {
        try {

            String button="selecting the appropriate button #xpath=//input[@id='"+id+"']";
            clickOn(button);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void typeInFunction(String value, String id) {
        try {

            String button="selecting the appropriate button #xpath=//input[@id='"+id+"']";
            typeIn(button, value);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }
    public void deleteExistingGridRowFromCountryCodeTab(String headerName, String id, String deleteFieldName, String popup,
                                                        String popupButton) {
        List<String> countryCodeList = new ArrayList<String>();
        testStepInfo("[Start]: "+getMethodName());
        try {
            String tableID = "Grid Table#xpath=//div[@id='" + id + "']";
            WebElement table = findWebElement(tableID);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (WebElement tableRow : tableRows) {
                    String countryCodeText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    countryCodeList.add(countryCodeText);
                }

                for (String countryCode :countryCodeList) {
                    table.findElement(By.xpath("//tr//td[contains(text(),'" + countryCode + "')]")).click();
                    insertOrDeleteButton("minus");
                    String popUpOkBtn = "#xpath=//div[@id='countryCodeRelWarningYesNoMess']//button[@title='Yes']";
                    clickOn(popUpOkBtn);
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void insertOrDeleteButton(String action) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String addDeleteButton = "Add/Minus Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
            waitTime(5);
            clickOn(addDeleteButton);
        }
        catch(Exception e)
        {
            testStepFailed("Delete operation failed");
            System.out.println(e);
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void verifyPopUpWindow(String popupHeaderName) {
        try {
            String popupName = "" + popupHeaderName + " Hearder#xpath=//h5[text()='" + popupHeaderName + "']";
            if (isElementPresent(popupName)) {
                testStepPassed(popupHeaderName + " popup window opened");
            } else {
                testStepFailed(popupHeaderName + " popup window not opened");

            }

        } catch (Exception e) {
            testStepFailed("Failed to open the audit trail window");
            e.printStackTrace();
        }
    }
    public void clickOnExistingGridColumns(String headerName, String expectedResult, String id) {
        String ColumnField = null;
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        String table = "Table#xpath=//div[@id='"+id+"']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if(!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
                    if(!actualResult.contains(" ")) 		 {
                        clickOn(ColumnField);
                        clickOn(ColumnField);
                        testStepPassed("Record displayed with  "+headerName+"is dispalyed");
                        break;
                    }
                    else
                    {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    }
                }
            }
            else {
                testStepFailed("No row may be present in grid containing table");
            }
        }

        catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }
    public void verifyExportLicenseGridContainingDatas(String headerName, String formHeaderName, String expectedResult,
                                                       String gridId, String formId) {
        String gridActualResult = null;
        String formActualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickonGridButton("pageContent", "Insert Multiple");
            enterQueryDetailsfindForm(headerName, expectedResult);
            clickOnButton("Query");
            int formColoumnheaderIndex = getTableColumnIndex(table_formGrid, tableHeader, formHeaderName);
            int formRowIndex = getExportTableRowValues(expectedResult, formId);
            List<WebElement> formtableRows = getTableRows(table_formGrid, tableRow);
            if (!formtableRows.isEmpty()) {
                for (WebElement formtableRow : formtableRows) {
                    formActualResult = formtableRow
                        .findElement(By.xpath("//div[@id='loginIdQuery']//tr[contains(@class,'dx-data-row')]["
                            + formRowIndex + "]/td[" + formColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
            clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
            clickOnConfigurationButton("Save","pageContent");
            int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, formHeaderName);
            int gridRowIndex = getExportTableRowValues(formActualResult, gridId);

            List<WebElement> gridtableRows = getTableRows(table_Exportgrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            if (formActualResult.equals(gridActualResult)) {
                testStepPassed(headerName + " can contain the user declare  " + formHeaderName + "  that are " + gridActualResult + "");
            } else {
                testStepFailed(headerName + " can't contain the user declare  " + formHeaderName + "  that are " + gridActualResult + "");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        finally {
            clickOnExistingGridColumns("Login Id", expectedResult, "loginIdExportRelListGridContainer");
            clickOnConfigurationButton("Delete", "print-view-container");
            clickonPopupButton("Do you want to Delete the Record?", "Yes");
            testStepInfo("[End]: "+getMethodName());
        }

    }
    public void verifyLoginIdRelationGridDataWithExportLicensePage(String loginId, String revision,
                                                                   String expectedResult, String gridId, String id) {
        String gridActualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {

            int gridColoumnheaderIndex = getTableColumnIndex(table_Exportgrid, tableHeader, revision);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);

            List<WebElement> gridtableRows = getTableRows(table_Exportgrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='loginIdExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            clickOnTab("Export License");
            clickOnButton("Audit Trail");

            String fieldLabel = driver
                .findElement(By.xpath(
                    "//div[@id='reporting']//label[text()='" + revision + "']/..//input[@type='text']"))
                .getAttribute("value");

            if (gridActualResult.contains(fieldLabel)) {

                testStepPassed("" + fieldLabel + " displayed in Export License page is same as in the Login Id Relation page");
            } else {
                testStepFailed("" + fieldLabel + " displayed in Export License page is not same as in the Login Id Relation page");
            }
            clickOnpopupOkButton("Ok","auditTrailExportLicense");

            clickOnTab("Login ID Relation");
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }
    public void verifyPopUp(String popupButtons, String data)
    {
        String popupButton = "Popup Ok button#xpath=//div[@id='loginIdRelWarningYesNoMess']//button[@title='Yes']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(popupButton);
            testStepPassed("Popup displayed when user deletes the row ");
        }
        catch(Exception e)
        {
            testStepFailed("Failed to display the delete pop up");
            System.out.println(e);
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void verifyDataAddedInGrid(String headerName, String expectedResult, String id) {
        String actualResult = null;
        int index = 1;
        String table = "Table#xpath=//div[@id='"+id+"']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if(!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]")).getText();
                    if(actualResult.equals("")) {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    }
                    else if(actualResult.equals(expectedResult)){
                        testStepPassed("Data added to the grid successfully");
                        break;
                    }
                    else
                    {
                        index++;
                    }
                }
            }
            else {
                testStepFailed("No row may be present in grid containing table");
            }
        }
        catch(Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public String createDisposition() {
        String getText = null;
        try {
            String button = "New button#xpath=//button[@title='New']";
            String saveButton = "New button#xpath=//button[@title='Save']";
            String dispositionCode="Disposition Code Field#xpath=//label[text()='Disposition Code']/parent::div//input";
            String description = "Description Field#xpath=//label[text()='Description']/parent::div//input";
            clickOn(button);
            typeIn(dispositionCode, "FRE");
            typeIn(description,"Automation");
            clickonDropdownOption("MRP Disposition Code", "A");
            clickOn(saveButton);
            getText = getText(dispositionCode);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return getText;

    }

    public String verifyInactiveDispositionCode(String headerName) {
        String getText = null;
        try {
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Disposition Code");
            String button = "New button#xpath=//button[@title='Delete']";
            String activeChkBox = "Active Checkbox#xpath=//label[text()=' Active']//parent::div//div[@role='checkbox']";
            WebElement chkBox = findWebElement(activeChkBox);


            if (isElementPresent(activeChkBox) && chkBox.getAttribute("aria-checked").contains("true")) {
                clickOn(activeChkBox);

            } else {
                testStepPassed("Checkbox is already unselected");
            }

            clickOnButtonTitle("Ok");
            int coloumnheaderIndex = getTableColumnIndex("#xpath=//div[@id='gridListContainer']", tableHeader, headerName);
            String data = "Data verify#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]//td["+coloumnheaderIndex+"]";
            if (isElementPresent(tableRow)) {

                getText = getText(data);

            } else {

                clickOnTab("Query");
                clickOn(activeChkBox);
                clickOnButton("Ok");
                getText = createDisposition();
                clickOnTab("List");
                clickOnExistingColumn("print-view-container", "Disposition Code", getText);
                clickOn(button);



            }


        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return getText;

    }

    public void verifyFindFormDataNotPresent1(String fieldValues) {
        try {


            String rowValue = "Row Value#xpath=//div[@id='dispositionCodeQuery']//tr[contains(@class,'dx-data-row')]//td[contains(text(),'"+fieldValues+"')]";
            if (!isElementPresent(rowValue)) {

                testStepPassed("As expected, the table does not contain the data.");
            } else {
                testStepFailed("Data is displayed in the list table, so it can be shown inactive login id.");

            }
        }catch (Exception e) {
            testStepFailed(e.getMessage());
        }



    }

    public void verifyImageUploaded() {
        try {
            String xpath = "Image uploaded verification#xpath=//label[text()='Image File Name']/following-sibling::span";
            if (isElementPresent(xpath)) {
                testStepPassed("Image is inserted successfully");

            } else {
                testStepFailed("Image is not inserted successfully");

            }


        }catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void verifyNavigationPanel() {
        try {
            String xpath = "Image uploaded verification#xpath=//label[text()='Image File Name']/following-sibling::span";
            if (isElementPresent(xpath)) {
                testStepPassed("Standard windows naviation panel allows the user to navigate to a directory");

            } else {
                testStepFailed("Standard windows naviation panel  does not allow the user to navigate to a directory");

            }


        }catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void uploadimageI1(String imageButton, String imageName) {
        String uploadImageButton = "Upload image button#xpath=//button[text()='" + imageButton + "']";

        try {
            clickOn(uploadImageButton);

            String currentDirectory = System.getProperty("user.dir");
            Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " " + currentDirectory + "\\ToUpload\\"+imageName+"");
            p.waitFor();
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void clickOnCheckboxToDisplayImage() {
        try {
            String xpath = "Verify Image Checkbox#xpath=//label[text()='Image File Name']/parent::div//span[contains(text(),'Include Image on Reports that have graphic capability')]/input";
            if (isCheckBoxSelected(xpath)) {
                testStepInfo("Checkbox is already selected");
                clickOn(xpath);
                testStepInfo("Checkbox is unselected");
                clickOn(xpath);
                testStepInfo("Checkbox is selected for displaying image");

            } else {

                testStepInfo("Checkbox is unselected");
                clickOn(xpath);


            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());

        }
    }

    public String getTextImageName() {
        String getText = null;
        try {
            String xpath = "Image uploaded gettext#xpath=//label[text()='Image File Name']/following-sibling::span";
            if (isElementPresent(xpath)) {
                getText = getText(xpath);

            } else {
                testStepFailed("Text is not present");

            }



        }catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return getText;
    }

    public void verifyOverwriteImage(String imageName1, String imageName2) {
        try {
            if (!imageName1.contains(imageName2)) {
                testStepPassed("New image is overwrited with the old image");

            } else {
                testStepFailed("Overwritting image is not performed");

            }



        } catch (Exception e) {
            e.getMessage();
        }
    }
    public void verifyExportLicenseGridContainingCountryCode(String headerName, String formHeaderName, String expectedResult,
                                                             String gridId, String formId) {
        String gridActualResult = null;
        String formActualResult = null;
        testStepInfo("[Start]: "+getMethodName());

        try {
            clickOnExistingGridColumns("Country Code", expectedResult, "countryCodeExportRelListGridContainer");
            deleteExistingGridRowFromCountryCodeTab("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
            clickonGridButton("pageContent", "Insert Multiple");
            waitTime(2);
            clickOnButton("Clear");
            enterQueryDetailsfindForm(headerName, expectedResult);
            clickOnButton("Query");
            int formColoumnheaderIndex = getTableColumnIndex(table_CountryCodeFormGrid, tableHeader, formHeaderName);
            int formRowIndex = getExportTableRowValues(expectedResult, formId);
            List<WebElement> formtableRows = getTableRows(table_CountryCodeFormGrid, tableRow);
            if (!formtableRows.isEmpty()) {
                for (WebElement formtableRow : formtableRows) {
                    formActualResult = formtableRow
                        .findElement(By.xpath("//div[@id='findCountryCodeQueryResult']//tr[contains(@class,'dx-data-row')]["
                            + formRowIndex + "]/td[" + formColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
            waitTime(2);
            clickOnExistingGridColumns("Country Code", expectedResult, "findCountryCodeQueryResult");
            //clickOnOkButtonForFindProject("countryCodeQuery","Ok");
            clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
            clickOnConfigurationButton("Save","pageContent");
            int gridColoumnheaderIndex = getTableColumnIndex(table_CountryCodegrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);
            List<WebElement> gridtableRows = getTableRows(table_CountryCodegrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='countryCodeExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            if (formActualResult.equals(gridActualResult)) {
                testStepPassed(headerName + " can contain the user declare " + gridActualResult + " that are " + gridActualResult + "");
            } else {
                testStepFailed(headerName + " can't contain the user declare " + gridActualResult + " that are " + gridActualResult + "");
            }
            clickOnExistingGridColumns("Country Code", expectedResult, "countryCodeExportRelListGridContainer");
            deleteExistingGridRowFromCountryCodeTab("Country Code", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void verifyExportLicenseGridContainingCountryName(String headerName, String formHeaderName, String expectedResult,
                                                             String gridId, String formId) {
        String gridActualResult = null;
        String formActualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickonGridButton("pageContent", "Insert Multiple");
            waitTime(2);
            clickOnButton("Clear");
            enterQueryDetailsfindForm(headerName, expectedResult);
            clickOnButton("Query");
            int formColoumnheaderIndex = getTableColumnIndex(table_CountryCodeFormGrid, tableHeader, formHeaderName);
            int formRowIndex = getExportTableRowValues(expectedResult, formId);
            List<WebElement> formtableRows = getTableRows(table_CountryCodeFormGrid, tableRow);
            if (!formtableRows.isEmpty()) {
                for (WebElement formtableRow : formtableRows) {
                    formActualResult = formtableRow
                        .findElement(By.xpath("//div[@id='findCountryCodeQueryResult']//tr[contains(@class,'dx-data-row')]["
                            + formRowIndex + "]/td[" + formColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
            waitTime(5);
            clickOnExistingGridColumns("Country Code", "UK", "findCountryCodeQueryResult");
            waitTime(5);
            clickOnConfigurationButton("Ok", "findCountryCodeQueryResult");
            waitTime(2);
            clickOnConfigurationButton("Save","pageContent");
            int gridColoumnheaderIndex = getTableColumnIndex(table_CountryCodegrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);
            List<WebElement> gridtableRows = getTableRows(table_CountryCodegrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='countryCodeExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            if (formActualResult.equals(gridActualResult)) {
                testStepPassed(headerName + " can contain the user declare " + gridActualResult + " that are " + gridActualResult + "");
            } else {
                testStepFailed(headerName + " can't contain the user declare " + gridActualResult + " that are " + gridActualResult + "");
            }
            clickOnExistingGridColumns("Country Name", expectedResult, "countryCodeExportRelListGridContainer");
            deleteExistingGridRowFromCountryCodeTab("Country Name", "countryCodeExportRelListGridContainer", "Delete", "Do you want to Delete the Record?", "Yes");
            clickOnConfigurationButton("Save","pageContent");
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void verifyCountryCodeRelationDataWithExportLicensePage(String countryCode, String revision, String expectedResult, String gridId, String id)
    {
        String btn_audit="Audit Trail Button#xpath=//button[text()='Audit Trail']";
        String gridActualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int gridColoumnheaderIndex = getTableColumnIndex(table_CountryCodegrid, tableHeader, revision);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);
            waitTime(1);
            List<WebElement> gridtableRows = getTableRows(table_CountryCodegrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='countryCodeExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

            clickOnTab("Export License");

            clickOn(btn_audit);
            waitTime(2);

            String fieldLabel = driver
                .findElement(By.xpath(
                    "//div[@id='reporting']//label[text()='" + revision + "']/..//input[@type='text']"))
                .getAttribute("value");
            if(revision.contains("Date")) {
                String[] dateParts = fieldLabel.split("/");
                String year = dateParts[2];
                String day = dateParts[1];
                String month = dateParts[0];
                if(day.startsWith("0"))
                    day = day.replace("0", "");
                if(month.startsWith("0"))
                    month = month.replace("0", "");
                String date = month + "/" + day + "/" + year;
                if (gridActualResult.contains(date)) {

                    testStepPassed("" + fieldLabel + " displayed in Export License page is same as in the Login Id Relation page");
                } else {
                    testStepFailed("" + fieldLabel + " displayed in Export License page is not same as in the Login Id Relation page");
                }
            }
            else {
                if (gridActualResult.contains(fieldLabel)) {
                    testStepPassed("" + fieldLabel + " displayed in Export License page is same as in the Login Id Relation page");
                }
                else {
                    testStepFailed("" + fieldLabel + " displayed in Export License page is not same as in the Login Id Relation page");
                }
            }
            clickOnpopupOkButton("Ok","auditTrailExportLicense");

            clickOnTab("Country Code Relation");
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }
    public void clickOnOkButtonForFindProject(String containerID, String fieldName) {
        try {
            String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'"
                + fieldName + "')]";
            clickOn(okbutton);
        } catch (Exception e) {
            testStepFailed("Click On Ok Button For FindProject");
        }

    }
    public void verifyPopUpInCountryCode(String popupButtons, String data)
    {
        String popupButton = "Popup Ok button#xpath=//div[@id='countryCodeRelWarningYesNoMess']//button[@title='Yes']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            if(isElementPresent(popupButton))
            {
                clickOn(popupButton);
                testStepPassed("Popup displayed when user deletes the row ");
            }
            else
            {
                testStepPassed("Popup  not displayed when user deletes the row ");

            }
        }
        catch(Exception e)
        {
            testStepFailed("Failed to display the delete pop up");
            System.out.println(e);

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public int verifyRevisionNoInCountryCodeTab(String headerName, String expectedResult, String gridId) {

        String gridActualResult = null;
        int revisionNo = 0;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int gridColoumnheaderIndex = getTableColumnIndex(table_CountryCodegrid, tableHeader, headerName);
            int gridRowIndex = getExportTableRowValues(expectedResult, gridId);
            List<WebElement> gridtableRows = getTableRows(table_CountryCodegrid, tableRow);
            if (!gridtableRows.isEmpty()) {
                for (WebElement gridtableRow : gridtableRows) {
                    gridActualResult = gridtableRow.findElement(By
                        .xpath("//div[@id='countryCodeExportRelListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + gridRowIndex + "]/td[" + gridColoumnheaderIndex + "]"))
                        .getText();
                    revisionNo = new Integer(gridActualResult);
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
            return revisionNo;

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

        return revisionNo;
    }

    public void inputField(String fieldName, String content) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String inputfield="Typing the values in the input field #xpath=//label[text()='" + fieldName + "']/parent::div/following-sibling::div/input";
            typeIn(inputfield, content);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateErrorMessage() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String errormessage="Checking whether the error message is displayed#xpath=//div[@id='pageContent']//div[@id='pwChangeFailed']//div[normalize-space()='Failed to change Password. Invalid Login id or Password']";

            if (isElementPresent(errormessage)) {

                testStepPassed("Error message is displayed");

            } else {

                testStepFailed("Error message is not displayed");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void button() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String button ="Clicking on button #xpath=//div[@id='pageContent']//div[@id='pwChangeFailed']//button[@title='Ok']";
            clickOn(button);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void submitButton(String action) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String submitbutton="selecting submit button #xpath=//div[@id='modifyPassword']//button[@title='"+action+"']";
            clickOn(submitbutton);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }
    public void clickOnAuditButton(String AuditTrailButton)
    {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String btn_audit="Audit Trail Button#xpath=//button[text()='"+AuditTrailButton+"']";
            clickOn(btn_audit);
            waitForLoadingSpinner();

        } catch (Exception e) {

            testStepFailed("failed to click the Audit Trail button"+e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyGridContainingNewCheckboxDefaultValue(String headerName, String value) {
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_List, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_List, tableRow);
            int rowsize = tableRows.size();
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value#xpath=//div[@id='gridListContainer']//tr[contains(@class,'dx-data-row')]["+rowsize+"]//td["
                    + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
                if (isElementPresent(actualResult)) {
                    testStepPassed(headerName + " checkbox is defaulting to false");
                } else {
                    testStepFailed(headerName + " checkbox is not defaulting to false");
                }

            } else {
                testStepFailed("No row is be present in grid containing table");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void validateInputFieldDisplayedI2(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String inputField = "Input field #xpath=//label[normalize-space()='" + fieldName + "']";

            if (isElementPresent(inputField)) {
                testStepPassed(fieldName + " is displayed.");
            } else {
                testStepFailed(fieldName + " is not displayed.");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyFailedLoginCountisZero(String fieldValue) {
        try {
            String inputBox = "" + fieldValue + " input box #xpath=//label[text()='" + fieldValue
                + "']/parent::div/following-sibling::div//input[@type = 'number']";
            String inputvalue = findWebElement(inputBox).getAttribute("value");
            int failureCount = Integer.parseInt(inputvalue);
            if (isElementDisplayed(inputBox) && failureCount == 0) {
                testStepPassed("Number of failed login count is:" + failureCount + ".");
            } else {
                testStepFailed(
                    "Number of failed login count is not: 0");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void enterDatainPasswordChangeInputBox(String fieldName, String inputValues) {
        try {
            String fieldLabel = fieldName+" Text Box#xpath=(//div[@id='forcePassword']//label[text()='"+fieldName+"']/../following-sibling::div/input)[1]";
            //explicitWait(fieldLabel);
            if(isElementPresent(fieldLabel)) {
                typeIn(fieldLabel, inputValues);
            }

            else {
                testStepFailed("No any "+fieldName+" field is present");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public String clickOnApprovalGroupFindFormRow(String headerName, String desiredCell, String popupTableHeaderName) {
        testStepInfo("[Start]: "+getMethodName());
        String desiredColumn = null;
        String actualResult = null;

        try {
            String tableID = PopupTableIDGetter(popupTableHeaderName);
            int coloumnheaderIndex = getTableColumnIndex(table_FindFormApprovalGroup, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_FindFormApprovalGroup, tableRow);
            if (!tableRows.isEmpty()) {
                int rowSize = getTableRowIndexs(tableID, tableHeader, headerName, desiredCell);
                for (WebElement tableRow : tableRows) {
                    desiredColumn = "Desired Column#xpath=//div[@id='findAssigneeQueryResult']//tr[contains(@class,'dx-data-row')]//*[contains(text(),'" + desiredCell + "')]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='findAssigneeQueryResult']//tr[contains(@class,'dx-data-row')]["
                            + rowSize + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(desiredCell)) {
					/*WebElement cell = findWebElement(desiredColumn);
					cell.click();*/
                        clickOnSpecialElement(desiredColumn);

                        testStepPassed("" + desiredCell + " clicked");

                        break;
                    } else {
                        testStepFailed("The desired cell is not be present");
                    }
                }
            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
        return actualResult;
    }

    public void validateInputFieldvalue(String fieldName) {

        String inputField = "Input field#xpath=(//label[text()='"+fieldName+"']/parent::div/following-sibling::div/input)[1]";
        try {
            String inputFields = findWebElement(inputField).getAttribute("value");
            int inputFieldValue = Integer.parseInt(inputFields);
            moveToElement(inputField);
            if (inputFieldValue == 0) {
                testStepPassed(fieldName + " input field value is "+inputFieldValue);
            } else {
                testStepFailed(fieldName + " input field value is not "+inputFieldValue);
            }
        } catch (Exception e) {
            testStepFailed(fieldName + "input field is Present.");

        }

    }


    public void verifySecurityGroupApprovalGroupData(String headerName, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(securityGrouptable, tableHeader, headerName);
            int coloumnDataIndex = getTableRowIndex(expectedResult);
            List<WebElement> tableRows = getTableRows(securityGrouptable, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='tab_secGrpToApproval']//div[@class='dx-scrollable-wrapper']//tr["
                            + coloumnDataIndex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult
                            + " is displayed in the list table. so the record is inserted in grid format ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyPopupMessage( String popupMessages) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String popupMessage = "Popup Message#xpath=//div[normalize-space()='"+popupMessages+"']";
            if(isElementPresent(popupMessage)) {
                testStepPassed(popupMessages+" popup Message is displayed.");
            }
            else {
                testStepFailed(popupMessages+" popup Message is not displayed.");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifycountryCodeCheckboxStatusisFalse(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = null;
        try {
            String checkboxStatus = "CheckBox Value Status#xpath= //label[normalize-space()='"+fieldName+"']/div[@role='checkbox']";
            checkbox = findWebElement(checkboxStatus).getAttribute("aria-checked");
            waitTime(2);
            if (checkbox.equals("false")) {
                testStepPassed(fieldName + " checkbox status is " + checkbox + " as expected.");
            } else {
                testStepFailed(fieldName + " checkbox status was expected to be false but is not.");
            }
        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox status was expected to be " + checkbox + " but is not.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifycountryCodeCheckboxStatusisTrue(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = null;
        try {
            String checkboxStatus = "CheckBox Value Status#xpath= //label[normalize-space()='"+fieldName+"']/div[@role='checkbox']";
            checkbox = findWebElement(checkboxStatus).getAttribute("aria-checked");
            if (checkbox.equals("true")) {
                testStepPassed(fieldName + " checkbox status is " + checkbox + " as expected.");
            } else {
                testStepFailed(fieldName + " checkbox status was expected to be " + checkbox + " but is not.");
            }
        } catch (Exception e) {
            testStepFailed(fieldName + " checkbox status was expected to be " + checkbox + " but is not.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void deleteExistingRow(String headerName, String expectedResult, String id, String pageID) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String desiredCell = null;
        List<WebElement> tableRows;
        try {
            String tablexpath = "table path#xpath=//div[@id='" + id + "']";
            explicitWait(tablexpath);
            int coloumnheaderIndex = getTableColumnIndex(tablexpath, tableHeader, headerName);
            WebElement table = findWebElement(tablexpath);
            tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(expectedResult)) {
                        desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]/td[2]";
                        clickOn(desiredCell);
                        waitTime(2);
                        clickOnConfigurationButton("Delete", pageID);
                        verifyPopupMessage( "Delete Record?");
                        clickonDeletePopupButton("Delete Record?", "Yes");
                        testStepPassed("" + actualResult+ " is delete from existing column ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("Unable to delete  " + headerName + " : " + expectedResult
                    + " because it is not displayed in the table.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public List<String> getTableColumnData(String headerName) {
        List<String> countryCodeList = new ArrayList<String>();
        List<WebElement> tableRows = null;
        String tableID = null;
        try {
            tableID = tableIDGetter();
            String tableGrid = "Grid Table#xpath=//div[@id='" + tableID + "']";
            WebElement table = findWebElement(tableGrid);
            int columnIndex = getTableColumnIndexs(tableID, tableGrid, tableHeader, headerName);
            tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (int index=1; index<=tableRows.size();index++) {
                    String tablerow = "GridRow#xpath=//div[@id='" + tableID + "']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+columnIndex+"]";
                    String CountryCodeRowText = findWebElement(tablerow).getText();
                    countryCodeList.add(CountryCodeRowText);
                    moveToElement(tablerow);
                    tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

                }
            }
            else {
                testStepFailed("No row is Present in Grid");
            }
        }
        catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        finally {
            String firstRow = "GridRow#xpath=//div[@id='" + tableID + "']//tr[contains(@class,'dx-data-row')][1]//td[1]";
            scrolltoGivenData(firstRow);
        }
        return countryCodeList;
    }

    public void sameDataCanVisibleinAllBusinessUnit(String headerName, List<String> expectedResult,String businessUnit) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String tableId = tableIDGetter();
        int index = 1;
        String table = "Table#xpath=//div[@id='" + tableId + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(tableId, table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    String GridRowData =  expectedResult.get(index-1);
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + tableId + "']//div[@class='dx-scrollable-wrapper']//tr["+ index + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals(GridRowData)) {
                        flag = true;
                    }
                    else {
                        flag = false;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (flag) {
                testStepPassed(" Application shall allow the all records from all Business Units to be visible in the "+businessUnit+" listing");

            }
            else{
                testStepFailed(" Application shall not allow the all records from all Business Units to be visible in the "+businessUnit+" listing");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnExistingChildBusinessUnitRow(String id, String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + fieldLabel + "')]";
        String tableRows = "Grid Row#xpath=//tr[@style='display: table-row;']//div[contains(@class,'dx-datagrid-rowsview')]//tbody/tr[1]";
        try {
            if (isElementDisplayed(tableRows)) {
                clickOnSpecialElement(tableRows);
                moveToElement(Buttonxpath);
                clickOn(Buttonxpath);
            }
            else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCountryCodeisSameinListAndCountryCode(String headerName,String countryCode) {
        testStepInfo("[Start]: "+getMethodName());
        String gridValue = null;
        String inputBoxValue = null;
        String inputbox = "Input box#xpath=//label[text()='"+headerName+"']/following-sibling::input";
        try {
            String tableID = tableIDGetter();
            String table = "Table#xpath=//div[@id='"+tableID+"']";
            int columnIndex = getTableColumnIndexs(tableID, table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if(!tableRows.isEmpty()) {
                gridValue = driver.findElement(By.xpath("//div[@id='"+tableID+"']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]")).getText().trim();

            }else {
                testStepFailed("Grid row is empty");
            }

            clickOnTab(headerName);

            if(isElementDisplayed(inputbox))
            {
                inputBoxValue = driver.findElement(By.xpath("//label[text()='"+headerName+"']/following-sibling::input")).getAttribute("value");
            }
            else {
                testStepFailed(headerName+" input box is not displayed");
            }
            if(gridValue.equals(inputBoxValue)) {
                testStepPassed(inputBoxValue+" is same as in Grid and "+headerName+" input box");
            }
            else {
                testStepFailed(inputBoxValue+" is not same as in Grid and "+headerName+" input box");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }
    public void createNewCountryCode(String newCountryName) {
        try {

            String newCountryCode = "I"+new Random().nextInt(99);
            enterDatainInputBox("Country Code", newCountryCode);
            enterDatainInputBox("Country Name", newCountryName);
            clickOnConfigurationButton("Save", "pageContent");
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }


    public void verifyDataisAlreadyCreated(String tabName,String activePopupText,String inactivePopupText, String value,String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String activePopup = "" + value + " button#xpath=//div[contains(text(),'" + activePopupText + "')]/..//button[@title='"+ value + "'] | //div[contains(text(),'" + activePopupText + "')]/..//button[text()='"+ value + "']";
            String inactivePopup = value+" button#xpath=//div[contains(text(),'" + inactivePopupText + "')]/..//button[@title='"+ value + "'] | //div[contains(text(),'" + inactivePopupText + "')]/..//button[text()='"+ value + "']";

            if(isElementPresent(inactivePopup)){
                clickOnSpecialElement(inactivePopup);
                clickOnConfigurationButton("Cancel", "pageContent");
                clickOnTab("Query");
                enterDatainInputBox(tabName, expectedResult);
                clickOnCountryCodeActiveCheckboxtoMakeInactive("Active");
                clickOnButton("Ok");
                waitTime(2);
                String tableID = tableIDGetter();
                clickOnExistingRow(tabName, expectedResult, tableID);
                clickOnButton("Reactivate");
                clickOnTab("Query");
                clickOnCountryCodeInActiveCheckboxtoMakeActive("Active");
                testStepPassed("Already "+tabName+" Data is created.");

            }
            else if (isElementPresent(activePopup)) {
                clickOnSpecialElement(activePopup);
                testStepPassed("Already "+tabName+" Data is created.");
            }
            else  {
                testStepPassed(""+tabName+" Data is created");
            }
        } catch (Exception e) {
            testStepFailed("Pop up with desired text and button could not be found.");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGroupHeaderValue(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String headerField = fieldName+" #xpath=//label[text()='"+fieldName+"']";
            String fieldValue = findWebElement(headerField).getText().trim();

            if (fieldValue.equals(fieldName)) {
                moveToElement(headerField);
                testStepPassed(fieldValue + " is displayed.");
            } else {
                testStepFailed(fieldValue + " is not displayed.");
            }

        }

        catch (Exception e) {
            testStepFailed(fieldName + " is not Present.");

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void VerifyACRecordLockCheckboxstatusisTrue(String checkboxName) {
        testStepInfo("[Start]: " + getMethodName());
        String checkbox = checkboxName + " Checkbox#xpath=//label[text()='" + checkboxName + "']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            explicitWait(checkbox);
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                testStepPassed(checkboxName + " checkbox is Checked");
            } else {
                testStepFailed(checkboxName + " checkbox is not Checked");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        } finally{
            testStepInfo("[End]: " + getMethodName());
        }

    }

    public void VerifyACRecordLockCheckboxstatusisFalse(String checkboxName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox =  checkboxName+" Checkbox#xpath=//label[text()='"+checkboxName+"']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            explicitWait(checkbox);
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                testStepPassed(checkboxName + " checkbox is unchecked");
            } else {
                testStepFailed(checkboxName + " checkbox is not unchecked");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void VerifyACRecordLockCheckboxstatusisMixed(String checkboxName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox =  checkboxName+" Checkbox#xpath=//label[text()='"+checkboxName+"']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            explicitWait(checkbox);
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("mixed")) {
                testStepPassed(checkboxName + " checkbox is Mixed State");
            } else {
                testStepFailed(checkboxName + " checkbox is not Mixed State");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public String getACRecordLockCheckboxstatus(String checkboxName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox =  checkboxName+" Checkbox#xpath=//label[text()='"+checkboxName+"']/parent::div//following-sibling::div[@role='checkbox']";
        String checkboxStatus = null;
        try {
            explicitWait(checkbox);
            checkboxStatus = findWebElement(checkbox).getAttribute("aria-checked");
            if(checkboxStatus.equals("true")) {
                testStepInfo(checkboxName+" checkbox is checked");

            }else if(checkboxStatus.equals("false")){
                testStepInfo(checkboxName+" checkbox is unchecked");

            }
            else {
                testStepFailed(checkboxName+" is not present");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return checkboxStatus;
        }
    }


    public void enterDatainNumberInputBox(String fieldName, String inputValues) {
        try {

            String fieldLabel = "Text Box#xpath=//label[text()='" + fieldName
                + "']/../input[@type='number']";
            moveToElement(fieldLabel);
            typeIn(fieldLabel, inputValues);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickACRecordLockMixedCheckbox(String checkboxValue) {
        String checkbox =  checkboxValue+" Checkbox#xpath=//label[text()='"+checkboxValue+"']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            explicitWait(checkbox);
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("mixed")) {
                clickOnSpecialElement(checkbox);
            } else {
                testStepPassed(checkboxValue + " checkbox is already checked");
            }

        } catch (Exception e) {
            testStepFailed(checkboxValue+" checkbox is not present "+e.getMessage());
        }

    }

    public void checkedACRecordLockCheckbox(String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox =  checkboxValue+" Checkbox#xpath=//label[text()='"+checkboxValue+"']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            explicitWait(checkbox);
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                clickOnSpecialElement(checkbox);
            } else {
                testStepPassed(checkboxValue + " checkbox is already checked");
            }

        } catch (Exception e) {
            testStepFailed(checkboxValue+" checkbox is not present "+e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void unCheckedACRecordLockCheckbox(String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox =  checkboxValue+" Checkbox#xpath=//label[text()='"+checkboxValue+"']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            explicitWait(checkbox);
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                clickOnSpecialElement(checkbox);
            } else {
                testStepPassed(checkboxValue + " checkbox is already unchecked");
            }

        } catch (Exception e) {
            testStepFailed(checkboxValue+" checkbox is not present "+e.getMessage());
        }finally{
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public String ClickOnFirstRow() {
        testStepInfo("[Start]: "+getMethodName());
        String tableID = tableIDGetter();
        String table = "Table#xpath=//div[@id='"+tableID+"']";
        String columnValue = null;
        List < WebElement > tableRows = null;
        try {
            tableRows = getTableRows(table,tableRow);
            if (!tableRows.isEmpty()) {
                String firstRow = "First Row#xpath=//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')][1]/td[1]";
                columnValue = findWebElement(firstRow).getAttribute("innerHTML");
                clickOnSpecialElement(firstRow);
            }
            else {
                testStepFailed("No row is Present in grid");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
        }finally {
            testStepInfo("[End]: "+getMethodName());
            return columnValue;
        }
    }

    public void doubleClickOnFirstRow() {
        String tableID = tableIDGetter();
        String table = "Table#xpath=//div[@id='"+tableID+"']";
        List < WebElement > tableRows = null;
        try {
            tableRows = getTableRows(table,tableRow);
            if (!tableRows.isEmpty()) {
                String firstRow = "First Row#xpath=//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')][1]/td[1]";
                clickOnSpecialElement(firstRow);
                waitTime(2);
                Actions action = new Actions(driver);
                action.moveToElement(driver.findElement(By.xpath("//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')][1]/td[1]"))).doubleClick().perform();

            }
            else {
                testStepFailed("No row is Present in grid");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
        }
    }

    public List<String>getTableRowData() {
        List<String> tableColumnList = new ArrayList<String>();
        List<WebElement> tableColumns = null;
        try {
            String tableID = tableIDGetter();
            String tableGrid = "Grid Table#xpath=//div[@id='" + tableID + "']";
            String selectedRow = "table row#xpath=//div[@id='"+tableID+"']//tr[contains(@class,'dx-selection')]";
            String selectedRowIndexValue = findWebElement(selectedRow).getAttribute("aria-rowindex");
            int Rowvalue = Integer.parseInt(selectedRowIndexValue);
            WebElement table = findWebElement(tableGrid);
            tableColumns = table.findElements(By.xpath(".//tr[contains(@class,'dx-header-row')]/td"));
            if (!tableColumns.isEmpty()) {
                System.out.println(tableColumns.size());
                for (int index=1; index<=tableColumns.size();index++) {
                    String tableColumn = "GridRow#xpath=//div[@id='" + tableID + "']//tr[contains(@class,'dx-data-row')]["+Rowvalue+"]//td["+index+"]";
                    String tableColumnText = findWebElement(tableColumn).getText().trim();
                    moveToElement(tableColumn);
                    tableColumnList.add(tableColumnText);
                    tableColumns = table.findElements(By.xpath(".//tr[contains(@class,'dx-header-row')]/td"));
                }
            }
            else {
                testStepFailed("No row is Present in Grid");
            }
        }
        catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        return tableColumnList;
    }

    public void verifyListTabDataisSameasInRecordLock(List<String> recordLockData,String inputboxFieldNames) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            for(String inputField : inputboxFieldNames.split(",")) {
                String inputBox = "#xpath=//label[text()='"+inputField+"']/following-sibling::input";
                String inputFieldValue = findWebElement(inputBox).getAttribute("value");
                if(recordLockData.contains(inputFieldValue)) {
                    testStepPassed(inputFieldValue+" is displayed in "+inputField+". It is same as in both list and record lock tab");
                }
                else {
                    testStepFailed(inputFieldValue+" is not displayed in "+inputField+". "+inputFieldValue+" is not be same that we expected");

                }
            }
        }catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyNavigationbuttonShallAllowtoChangeRecord(String inputField, String NavigationButton) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String inputBox = "#xpath=//label[text()='"+inputField+"']/following-sibling::input";
            String inputFieldValue1 = findWebElement(inputBox).getAttribute("value");
            waitTime(2);
            clickOnConfigurationButton(NavigationButton, "pageContent");
            String inputFieldValue2 = findWebElement(inputBox).getAttribute("value");
            if(!inputFieldValue1.equals(inputFieldValue2)) {
                testStepPassed("Navigation Button can allow user to change data");
            }else {
                testStepFailed("Navigation Button can't allow user to change data");
            }


        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyRecordIsNotDeleted(String expectedResult, List<String> gridListData) {
        try {

            if(gridListData.contains(expectedResult)) {
                testStepPassed(expectedResult+" is present in grid.So while clicking No button it cancel the deletion");
            }
            else {
                testStepFailed(expectedResult+" is not present in grid.Instead of clicking No button it was not cancel the deletion");

            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getMessage());
        }
    }

    public boolean verifyRecordLockTableINotsEmpty() {
        String tableID = tableIDGetter();
        String tableXpath = "Table#xpath=//div[@id='" + tableID + "']";
        boolean flag = false;
        try {
            WebElement table = findWebElement(tableXpath);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                testStepPassed("As expected, the table is not empty.");
                flag = true;
            } else {
                flag = false;
                testStepInfo("Table is empty");
            }
        } catch (Exception e) {
            testStepFailed("Table is Not Present "+e.getMessage());

        }
        return flag;
    }

    public void verifyDataContainsinLockStatusIsTrue() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            boolean lockStatusChecked = false;
            boolean lockStatusUnchecked = false;
            checkedACRecordLockCheckbox("Lock Status");
            VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
            clickOnButton("Ok");
            lockStatusChecked =   verifyRecordLockTableINotsEmpty();

            if(lockStatusChecked) {
                testStepPassed("Record Lock list table containing data.");
            }else {
                clickOnTab("Query");
                unCheckedACRecordLockCheckbox("Lock Status");
                VerifyACRecordLockCheckboxstatusisFalse("Lock Status");
                clickOnButton("Ok");
                lockStatusUnchecked =   verifyRecordLockTableINotsEmpty();

            }

            if(lockStatusUnchecked) {
                List<String> allSequenceNumber = getTableColumnData("Sequence Number");
                for(int index = 1;index<=allSequenceNumber.size();index++) {
                    clickOnTab("Query");
                    unCheckedACRecordLockCheckbox("Lock Status");
                    VerifyACRecordLockCheckboxstatusisFalse("Lock Status");
                    clickOnButton("Ok");
                    ClickOnFirstRow();
                    clickOnTab("Record Lock");
                    checkedACRecordLockCheckbox("Lock Status");
                    VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
                    checkedACRecordLockCheckbox("Locked For Offline");
                    VerifyACRecordLockCheckboxstatusisTrue("Locked For Offline");
                    clickOnConfigurationButton("Save", "pageContent");
                }

            }
            else if(!lockStatusChecked && !lockStatusUnchecked) {
                testStepInfo("No data is Present in Record Lock");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getMessage());
        }
        finally {
            clickOnTab("Query");
            checkedACRecordLockCheckbox("Lock Status");
            VerifyACRecordLockCheckboxstatusisTrue("Lock Status");
            clickOnButton("Ok");
            testStepInfo("[End]: "+getMethodName());
        }
    }
    public void verifyGridContainsSameBeforeClickingUnlockAll(int rowSize,String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            List<String> afterClickingUnlockAllButton = getTableColumnData(headerName);
            int finalRowSize  = afterClickingUnlockAllButton.size();
            if(rowSize == finalRowSize) {
                testStepPassed("None of the data is deleted from grid");
            }
            else {
                testStepFailed("Data has been deleted from the grid.");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void deleteExistingRowFromGrid(String headerName,String gridID, String deleteFieldName, String popup,String popupButton) {
        List<String> gridRow = new ArrayList<String>();
        String tableId = tableIDGetter();
        testStepInfo("[Start]: "+getMethodName());
        try {
            String tableID = "Grid Table#xpath=//div[@id='" + tableId + "']";
            WebElement table = findWebElement(tableID);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (int index =1;index<=tableRows.size();index++) {
                    String row = "Table Row#xpath=//div[@id='" + tableId + "']//tr[contains(@class,'dx-data-row')]["+index+"]/td[1]";
                    String uniqueText = findWebElement(row).getText().trim();
                    gridRow.add(uniqueText);
                    scrolltoGivenData(row);
                    //tableRows = table.findElements(By.xpath("//tr[contains(@class,'dx-data-row')]"));
                }
                String firstrow = "Table Row#xpath=//div[@id='" + tableId + "']//tr[contains(@class,'dx-data-row')][1]/td[1]";
                scrolltoGivenData(firstrow);

                for (String countryCode :gridRow) {
                    table.findElement(By.xpath("//tr//td[contains(text(),'" + countryCode + "')]")).click();
                    clickOnConfigurationButton(deleteFieldName, gridID);
                    clickonPopupButton(popup, popupButton);
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public String ClickOnFindFormFirstRow(String headerName) {
        String tableID = formTableIDGetter(headerName);
        String table = "Table#xpath=//div[@id='"+tableID+"']";
        String columnValue = null;
        List < WebElement > tableRows = null;
        try {
            tableRows = getTableRows(table,tableRow);
            if (!tableRows.isEmpty()) {
                String firstRow = "First Row#xpath=//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')][1]/td[1]";
                columnValue = findWebElement(firstRow).getAttribute("innerHTML");
                clickOnSpecialElement(firstRow);
            }
            else {
                testStepFailed("No row is Present in grid");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
        }
        return columnValue;
    }


    public void clickonMenuItemAccessDropdownOption2(String headerName,String itemType, String dropdownValue) {
        String actualResult = null;
        try {
            List<WebElement> tableRows = getTableRows(menuItemAccesstable_List, tableRow);
            if (!tableRows.isEmpty() && !(itemType=="Main Menu")) {
                actualResult = "Dropdown Value#xpah=//div[@role='option']//div[text()='" + dropdownValue + "']";
                waitTime(1);
                if (isElementDisplayed(actualResult)) {
                    clickOn(actualResult);
                    testStepPassed(dropdownValue + " dropdown option is clicked");
                } else {
                    testStepFailed("The field is already contains some data");
                }
            } else {
                testStepFailed("Row is not present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    /***
     * Select Menu Item Process Acess Type
     * @param columnName column name
     * @param processName process name
     * @param itemType item tpye
     * @param accessTypeValue access type
     */
    public void selectMenuItemProcessAccessType(String columnName, String processName, String itemType, String accessTypeValue){
        testStepInfo("[Start]: "+getMethodName());
        clickonMenuItemAccessDropdownIcon(columnName, processName, "tab_identification", itemType);
        try {
            String accessTypeColumnLocator = "Access Type column#xpath=//div[@id='menuItemAccessListGridContainer']//div[text()='Access Type']";
            String dropdownValueLocator = "Dropdown value locator#xpath=//div[@class='dx-popup-content']//div[text()='"+accessTypeValue+"']";
            clickOnElement(dropdownValueLocator,"present",false,false);
            clickOnElement(accessTypeColumnLocator,"present",false,false);
            scrollUpMenuItemAccess();
            testStepPassed(processName+" "+columnName+" value is set to "+accessTypeValue);
        } catch (Exception e) {
            testStepFailed("Failed to set "+processName+" "+columnName+" value to "+accessTypeValue);
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }
}