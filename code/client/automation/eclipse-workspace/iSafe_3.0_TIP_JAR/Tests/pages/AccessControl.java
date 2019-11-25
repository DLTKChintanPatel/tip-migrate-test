package pages;

import java.util.ArrayList;
import java.util.List;
import java.text.DateFormat;
import java.text.NumberFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class AccessControl extends ApplicationKeywords {

    //Start: Field label name
    public static final String countryCodeInputFieldName = "Country Code";
    public static final String countryNameInputFieldName = "Country Name";
    public static final String approvalGroupInputFieldName = "Approval Group";
    public static final String descriptionInputFieldName = "Description";
    public static final String departmentNumberInputFieldName = "Department Number";
    public static final String departmentCodeInputFieldName = "Department Code";
    public static final String departmentNameInputFieldName = "Department Name";
    public static final String exportClassificationInputFieldName = "Export Classification";
    public static final String exportLicenseInputFieldName = "Export License";
    public static final String jobCodeInputFieldName = "Job Code";
    public static final String personnelClassInputFieldName = "Personnel Class";
    public static final String personnelTypeInputFieldName = "Personnel Type";
    public static final String subscriptionIdentifierInputFieldName = "Subscription Identifier";
    public static final String titleOccupationInputFieldName = "Title/Occupation";
    public static final String workShiftInputFieldName = "Work Shift";
    //End: Field label name

    //Start: Column name
    public static final String countryNameColumnName = "Country Name";
    public static final String countryCodeColumnName = "Country Code";
    public static final String approvalGroupColumnName = "Approval Group";
    public static final String descriptionColumnName = "Description";
    public static final String departmentNumberColumnName = "Department Number";
    public static final String departmentCodeColumnName = "Department Code";
    public static final String departmentNameColumnName = "Department Name";
    public static final String exportClassificationColumnName = "Export Classification";
    public static final String exportLicenseColumnName = "Export License";
    public static final String jobCodeColumnName = "Job Code";
    public static final String personnelClassColumnName = "Personnel Class";
    public static final String personnelTypeColumnName = "Personnel Type";
    public static final String subscriptionIdentifierColumnName = "Subscription Identifier";
    public static final String titleOccupationColumnName = "Title/Occupation";
    public static final String workShiftColumnName = "Work Shift";
    //End: Column name

    //Start: Tab name
    public static final String approvalGroupTabName = "Approval Group";
    public static final String countryCodeTabName = "Country Code";
    public static final String queryTabName = "Query";
    public static final String listTabName = "List";
    public static final String departmentTabName = "Department";
    public static final String exportClassificationTabName = "Export Classification";
    public static final String exportLicenseTabName = "Export License";
    public static final String jobCodeTabName = "Job Code";
    public static final String personnelClassTabName = "Personnel Class";
    public static final String personnelTypeTabName = "Personnel Type";
    public static final String subscriptionIdentifierTabName = "Subscription Identifier";
    public static final String titleOccupationTabName = "Title/Occupation";
    public static final String workShiftTabName = "Work Shift";
    //End: Tab name

    //Start: Button name
    public static final String newButtonName = "New";
    public static final String okButtonName = "Ok";
    public static final String clearButtonName = "Clear";
    public static final String saveButtonName = "Save";
    public static final String deleteButtonName = "Delete";
    public static final String yesButtonName = "Yes";
    public static final String reactivateButtonName = "Reactivate";
    //End: Button name

    //Start: Check box name
    public static final String activeCheckboxName = "Active";
    //End: Check box name

    //Start: Pop up text
    public static final String deleteRecordPopUpText = "Delete Record?";
    public static final String deleteRecordConfirmationPopUpText = "Are you sure you wish to delete the selected record?";
    public static final String deleteConfirmationPopUpText = "Do you want to Delete the Record?";
    //End: Pop up text

    private static final String LoginID_lnk = "login Id#xpath=//a[contains(text(),'Login Id')]";
    private static final String btn_access_control = "Access control Button#xpath=//span[contains(text(),'Access Control')]";
    private static final String tbl_accessControlTable = "Access Control Table#xpath=//div[@id='accessControlLoginIdListGridContainer']";
    private static final String tbl_accessControlTableRows = "Access Control Table Rows#xpath=//tr[contains(@class,'dx-row dx-data-row')]";
    private static final String tbl_accessControlTableHeader = "Access Control Table Header#xpath=//td[@role='columnheader']";
    private static final String dropdown_ProjectAccess = "Dropdown Box#xpath=//select[@id='allow-deny']";
    private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
    private static final String dropdownBottomLinesXpath = "Dropdown Box Bottom Lines#xpath=//div[@id='reporting']";
    private static final String dropdownBottomLinesXpathPara = "Dropdown Box Bottom Lines#xpath=//p";
    private static final String tableaccessControlTable = "Access Control Table#xpath=//div[@id='reporting']";
    private static final String table = "Access Control Table Rows#xpath=//div[@id='loginIdSupplierAccessGridContainer']";
    private static final String table_Security = "Access Control Table Rows#xpath=//div[@id='loginIdSecurityGroupListGridContainer']";
    private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
    private static final String menuItemAccessPopup = "Menu Item Access#xpath=//div[@id='accessControlModule']";
    private static final String dropdown_MenuItemAccess = "Dropdown Box#xpath=//div[@id='tab_identification']//select";
    private static final String table_MenuItemAccess = "table#xpath=//div[@id='tab_identification']";
    private static final String tableHeader__MenuItemAccess = "table header Row#xpath=//tr[@class='dx-row dx-column-lines dx-header-row']//td";
    private static final String LoginIdheader = "Login ID Header#xpath=//div[contains(text(),'Login ID')]";
    private static final String tableSecurityGroup = "Access Control Table#xpath=//div[@id='acSecurityGroupGridContainer']";
    private static final String table_containerID = "Table Rows#xpath=//tipgrid";
    private static final String table_process_FindForm = "Access Control Table#xpath=//div[@id='findSupplierQueryResult']";
    private static final String table_CUBAuditTrail = "Current business unit Table#xpath=//div[@id='currentBusinessUnitAuditTrailListGridContainer']";
    private static final String remove_tablerecord = "remove table record#xpath=//button[@title='Audit Trail']//preceding-sibling::button//i[@class='glyphicon glyphicon-minus noMargin']";
    private static final String saveIcon = "save icon#xpath=//button//i[@class='glyphicon glyphicon-ok noMargin']";
    private static final String ok_btn = "ok button#xpath=//div[normalize-space()='Audit Trail']/following-sibling::div[contains(@class,'footer')]/button[text()='Ok']";
    private static final String tableHeader1 = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
    private static final String OK_btn = "ok button#xpath=//div[@id='projectAccessAllBusinessUnits']//button[text()='Ok' and @data-dismiss='modal']";
    private static final String tableHeader2 = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";

    private static final String query_cancel = "Cancel Department number query#xpath=//div[@id='findDepartmentQueryResult']//div//div//button//div[text()='Cancel ']";
    private static final String querySupplier_cancel = "Cancel supplier query#xpath=//div[@id='findSupplierQueryResult']//div//div//button//div[text()='Cancel ']";
    private static final String querySecurity_cancel = "Cancel security query#xpath=//div[@id='findSecurityGroupQueryResult']//div//div//button//div[text()='Cancel ']";
    private static final String queryCountry_cancel = "cancel Country code cancel#xpath=//div[@id='findCountryCodeQueryResult']//div//div//button//div[text()='Cancel ']";
    private static final String queryProject_cancel = "Cancel Project Query#xpath=//div[@id='findProjectQueryResult']//div//div//button//div[text()='Cancel ']";
    private static final String queryCustomer_cancel = "Cancel Project Query#xpath=//div[@id='findCustomerQueryResult']//div//div//button//div[text()='Cancel ']";
    private static final String Ok_Btn = "ok button#xpath=//div[@id='pageContent']//button[text()='Ok']";
    private static final String okButton = "Clicking on ok button #xpath=//button[text()='Ok']";

    private static final String ncDispositionRelationID = "tab_secGrpToDispCd";
    public static final String arrovalGroupID = "approvalGroupListGridContainer";
    private static final String warningYesButton = "Clicking on Yes button #xpath=//div[@class= 'modal-dialog']//div[contains(text(),'Delete Record')]/following-sibling::div//button[@title='Yes'] | //div[@class= 'modal-dialog']//div[contains(text(),'Delete Record')]/following-sibling::div//button[text()='Yes']";
    String divNCModalID = "nonConformanceModule";
    public static final String divIDauditManagementModule = "auditManagementModule";
    public static final String divIDgridListContainer = "gridListContainer";
    public static final String pageContentDivId = "pageContent";
    public static final String reportingDivId = "reporting";
    public static final String printViewContainerDivId = "print-view-container";
    public static final String countryCodeGridContainerDivId = "countryCodeGridContainer";
    public static final String codeMaintenanceDepartmentListGridContainerDivId = "CodeMaintenanceDepartmentListGridContainer";
    public static final String exportClassificationGridContainerDivId = "CodeMaintenanceExportClassificationGridContainer";
    public static final String subscriptionIdentifierGridContainerDivId = "CodeMaintenanceSubscriptionIdentifierGridContainer";
    public static final String specificInstructionListGridContainerDivId = "specificInstructionListGridContainer";
    public static final String CodeMaintenanceWorkShiftGridContainerDivId = "CodeMaintenanceWorkShiftGridContainer";

    //Start: Menu Access Item page locators
    public static final String divIDSecurityGroupListGrid = "securityGroupListGridContainer";
    //End: Menu Access Item page locators

    //Start: Work Day page locators
    private static final String plusButtonLocator = "Button Plus Locator #xpath=//button[@class='btn ng-scope' and @title='New']";
    private static final String fromTextboxLocator = "From Textbox Locator #Xpath=//input[@id='sdate']";
    private static final String toTextboxLocator = "To Textbox Locator #Xpath=//input[@id='edate']";
    private static final String searchFromTextboxLocator = "Search from Textbox Locator #Xpath=//label[text()='From:']/following-sibling::input";
    private static final String calendarGridTotalCountLocator = "Calendar Grid total count locator #xpath=//div[@id='acWorkDaysGridContainer']//div[@class='dx-datagrid-content']//tbody/tr[1]/td[@tabindex='0']";
    private static final String deleteButton_locator = "Calendar delete button locator #xpath=//div[@id='pageContent']//button[@title='Delete']";
    //End: Work Day page locators

    //Start: Business Unit page locators
    public static final String divIDbusinessUnitSetupListGridContainer = "businessUnitSetupListGridContainer";
    //Start: Business Unit page locators

    //Start: Login Id page locators
    public static final String divIDaccessControlLoginIdListGridContainer = "accessControlLoginIdListGridContainer";
    public static final String loginIdFieldName = "Login Id";
    public static final String loginIdSecurityGroupListGridContainer = "loginIdSecurityGroupListGridContainer";
    public static final String securityGroupListTab = "Security Group List";
    public static final String menuItemAccessTabName = "Menu Item Access";
    public static final String loginIdOkButton = "Ok";
    public static final String loginIdSecurityGroupColumn = "Security Group";
    public static final String loginIdSecurityGroupDescriptionColumn = "Description";
    //Start: Login Id page locators

    //Start: Security group page locators
    public static final String divIDacSecurityGroupGridContainer = "acSecurityGroupGridContainer";
    public static final String btn_options = "Button#xpath=//button[contains(@class,'btn btn-primary ng-scope')]//div[text()='Ok']";
    public static final String moduleDropdown = "Module";
    //Start: Security group page locators

    public AccessControl(BaseClass obj) {
        super(obj);

    }

    public void ClickAccessControlbtn() {
        clickOn(btn_access_control);
        // clickOn(access_control_page);
    }

    public void ClickLoginIdbtn() {
        clickOn(LoginID_lnk);
        // clickOn(access_control_page);
    }

    /**
     * Get access control table rows
     *
     * @return
     */
    public List<WebElement> getAccessControlTableRows() {
        return getTableRows(tbl_accessControlTable, tbl_accessControlTableRows);

    }

    public void verifyButtonisNotDisabled(String fieldLabel, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            WebElement button = driver
                .findElement(By.xpath("//div[@id='" + id + "']//button[text()='" + fieldLabel + "']"));
            if (button.isEnabled()) {
                testStepPassed(fieldLabel + " button is enable in edit mode");
            } else {
                testStepFailed(fieldLabel + " button is not enable in edit mode");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyTabisNotPresent(String tabName) {
        String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='pageContent']//a[@title='" + tabName + "']";
        try {
            if (!isElementDisplayed(btn_tabName)) {
                testStepPassed(tabName + " tab is not displayed");
            } else {
                testStepFailed(tabName + " tab is displayed");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public int getAccessControlTableColumnIndex(String headerName) {
        return getTableColumnIndex(tbl_accessControlTable, tbl_accessControlTableHeader, headerName);
    }

    public int getGridContainingTableColumnIndex(String headerName) {
        return getTableColumnIndex(table, tableHeader, headerName);
    }

    /**
     * Entering data in field name
     *
     * @param fieldName
     * @param inputData
     */
    public void enterQueryDetails(String fieldName, String inputData) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')= '" + fieldName.toLowerCase() + "')]/following-sibling::input";
            setValueInToElement(fieldXpath, inputData, false);
            testStepPassed("Successfully set value in '"+fieldName+"' field");
        } catch (Exception e) {
            testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void selectProjectClickOK(String containerID, String fieldName, String partNumber) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String slct_project = " " + partNumber + " Project#xpath=//td[contains(text(),'" + partNumber + "')]";
            String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'" + fieldName + "')]";
            clickOnElement(slct_project, true, true);
            clickOnElement(okbutton, false, true);
            testStepPassed("Successfully clicked on the ProjectClickOK button");
        } catch (Exception e) {
            writeToLogFile("INFO", "Exception :" + e);
            testStepFailed("Failed to click on the ProjectClickOK button");
        }		finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /**
     * Validating query details in list table
     *
     * @param gridContainerDivId
     */
    public int GetSecuritygroupcolumnValuesI1(String gridContainerDivId) {
        testStepInfo("[Start]: "+getMethodName());
        ArrayList<String>list5=new ArrayList<String>();
        List<WebElement> listOfRow;
        int listSize = -1;
        try {
            WebDriverWait wait = new WebDriverWait(driver, elementLoadWaitTime);
            String tableele="table elements#xpath=//div[@id='"+gridContainerDivId+"']//tr[contains(@class,'dx-data-row')]";
            listOfRow = wait.until(ExpectedConditions.refreshed(ExpectedConditions.presenceOfAllElementsLocatedBy(formLocatorBy(tableele))));
            listSize = listOfRow.size();
			/*
			List<WebElement>l1=findWebElements(tableele);
			int i=0;
			for(WebElement l2:l1) {
				String text=l2.getText();
				i++;
				if(text.equalsIgnoreCase("Security Group")) {
					break;
				}
			}
			String ele1="table ele#xpath=//div[@gridContainerDivId='"+ gridContainerDivId +"']//table//tr//td["+i+"]";
			List<WebElement>l3=findWebElements(ele1);
			for(WebElement l4:l3) {
				String text=l4.getText();
				// System.out.println(text);
				// if(!text.isEmpty()) {
				list5.add(text);
				//}
			}
			*/
        }
        catch(Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to get the Security group column values"+e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
        return listSize;
    }
    public ArrayList<String> GetSecuritygroupcolumnValues(String id,String value) {
        testStepInfo("[Start]: "+getMethodName());
        ArrayList<String>list5=new ArrayList<String>();
        try {
            String tableele="table elements#xpath=//div[@id='"+id+"']//div[contains(@class,'header')]//td";
            List<WebElement>l1=findWebElements(tableele);
            int i=0;
            for(WebElement l2:l1) {
                String text=l2.getText();
                i++;
                if(text.equalsIgnoreCase(value)) {
                    break;
                }
            }
            String ele1="table ele#xpath=//div[@id='"+id+"']//table//tr//td["+i+"]";
            List<WebElement>l3=findWebElements(ele1);
            for(WebElement l4:l3) {
                String text=l4.getText();
                System.out.println(text);
                // if(!text.isEmpty()) {
                list5.add(text);
                //}
            }
        }
        catch(Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to get the Security group column values"+e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
        return(list5);
    }
    public void clickOnOK_Btn() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(Ok_Btn);
            waitForLoadingSpinner();
            testStepPassed("Succesfully clicked on Okbutton in security page");
        }
        catch(Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Ok button");
        }
        testStepInfo("[End]: "+getMethodName());
    }
    public void validateQueryDetails(String headerName, String expectedResult) {
        try {
            List<WebElement> accessControlTableRows = getAccessControlTableRows();
            if (accessControlTableRows.size() != 0) {
                testStepPassed("[" + accessControlTableRows.size() + "] results displayed for the " + headerName + "");

            } else {
                testStepFailed("No results displayed for the " + headerName + "");
            }

        } catch (Exception e) {
            testStepFailed("Validating Query Details functionality failed. ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    /**
     * Click on find form in the query details page
     *
     * @param fieldName
     */
    public void clickOnFormIcon(String fieldName) {
        try {
            String iconXpath = "" + fieldName + " Icon#xpath=//label[contains(text(),'" + fieldName
                + "')]/..//span[contains(@class,'form-control-feedback')]";
            moveToElement(iconXpath);
            waitTime(5);
            if (isElementDisplayed(iconXpath)) {
                clickOnSpecialElement(iconXpath);
            } else {
                testStepFailed("Icon is not available for the [" + fieldName + "] field");
            }

        } catch (Exception e) {
            testStepFailed("Click on [" + fieldName + "] form icon failed. ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    /**
     * Fill query form details
     *
     * @param fieldName
     * @param iterationNumber
     */
    public void fillAndValidateQueryForm(String fieldName, int iterationNumber) {
        boolean flag = false;
        String inputValue = null;
        String actualFieldText = null;

        try {
            String textField = "" + fieldName + " Field#xpath=//div[@id='" + getFormID(fieldName)
                + "']//div[@class='col-sm-3']/label";
            List<WebElement> fieldElements = findWebElements(textField);
            List<String> fieldLables = new ArrayList<>();
            for (WebElement fieldElement : fieldElements) {
                actualFieldText = fieldElement.getText();
                writeToLogFile("INFO", "Getting form field: " + actualFieldText);
                inputValue = retrieve(iterationNumber, actualFieldText);
                if (!inputValue.isEmpty()) {
                    fieldLables.add(fieldElement.getText());
                    findWebElementFrom(fieldElement, "#xpath=/../../div[@class='col-sm-9']/input").sendKeys(inputValue);
                    testStepPassed("[" + inputValue + "] is entered in [" + actualFieldText + "]");
                    flag = true;
                }

            }
            if (flag == false) {
                testStepFailed("[" + inputValue + "] is not entered in [" + actualFieldText + "]");
            }
            waitTime(5);
            clickOnButtonInForm(fieldName, "Query");
            validateFormList(iterationNumber, fieldLables, fieldName);
        } catch (Exception e) {
            testStepFailed("Fill query form functionality failed. ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void validateFormList(int iterationNumber, List<String> fieldLables, String fieldName) {
        for (String actualFieldText : fieldLables) {
            String inputValue = retrieve(iterationNumber, actualFieldText);
            validateFormQueryDetails(fieldName, actualFieldText, inputValue);
        }
    }

    public String getFormID(String fieldName) {
        String fieldID = "";
        switch (fieldName) {
            case "Department Number":
                fieldID = "findDepartmentQuery";
                break;

            case "Supplier":
                fieldID = "findSupplierQuery";
                break;

            case "Security Group":
                fieldID = "findSecurityGroupQuery";
                break;

            case "Country Code":
                fieldID = "findCountryCodeQuery";
                break;

            case "Restrict Access To Customer":
                fieldID = "findCustomerQuery";
                break;

            case "Project":
                fieldID = "findProjectQuery";
                break;

            default:
                break;
        }
        return fieldID;
    }

    /**
     * Validate form query details
     *
     * @param fieldName
     * @param headerName
     * @param expectedResult
     */
    public void validateFormQueryDetails(String fieldName, String headerName, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        try {
            String tableXpath = "Query List Table#xpath=//div[@id='" + getFormID(fieldName) + "Result']";
            int headerIndex = getTableColumnIndex(tableXpath, tbl_accessControlTableHeader, headerName);
            List<WebElement> tableRows = getTableRows(tableXpath, tbl_accessControlTableRows);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(".//td[" + headerIndex + "]")).getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present for search query");
            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate form query details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    /**
     * Click on button in form
     *
     * @param formName
     * @param buttonName
     */
    public void clickOnButtonInForm(String formName, String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + getFormID(formName)
                + "']//button[contains(text(),'" + buttonName + "')]";
            clickOn(buttonXpath);
        } catch (Exception e) {
            testStepFailed("Click on button in query form functionality failed. ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    /**
     * Click on button in form list
     *
     * @param formName
     * @param buttonName
     */
    public void clickOnButtonInFormList(String formName, String buttonName) {
        try {
            waitTime(5);
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + getFormID(formName)
                + "Result']//button[@title='" + buttonName + "']";
            clickOn(buttonXpath);
        } catch (Exception e) {
            testStepFailed("Click on button in query form functionality failed. ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyIsAutoFillElementPresent(String elementLabel) {
        String autoFillTextbox = "Auto fill column#xpath=//input[contains(@ng-model,'vm.domain.loginIdQuery."
            + elementLabel + "') and contains(@class,'ng-not-empty')]";
        if (isElementPresent(autoFillTextbox)) {
            testStepPassed(elementLabel + " textbox is auto filled.");
            clickOnButton("Clear");

        } else {
            testStepFailed(elementLabel + " textbox is not auto filled.");
        }
    }

    public void enterQueryAndVerifyAutoFillElementPresent(String fieldName, String inputData, String elementLabel) {
        enterQueryDetails(fieldName, inputData);
        clickOnButton("Ok");
        clickOnTab("Query");
        verifyIsAutoFillElementPresent(elementLabel);
    }

    public void isColumnHeaderPresent(String columnName) {
        String columnHeader = "Column header#xpath=//div[contains(text(),'" + columnName + "')]";

        if (isElementPresent(columnHeader)) {
            testStepPassed(columnName + " column name is present in the login ID list header.");
        } else {
            testStepFailed(columnName + "column name is not present in the login ID list header.");
        }

    }

    public void clickOnCheckbox() {
        String checkbox = "Checkbox#xpath=(//span[@class='dx-checkbox-icon'])[2]";
        try {
            if(isElementDisplayed(checkbox)) {
                clickOn(checkbox);
            }
            else {
                testStepFailed("Checkbox is not displayed");
            }

        } catch (Exception e) {
            testStepFailed("Checkbox is not present" +e.getMessage());

        }
    }

    public void clickOnCheckboxInNC(String fieldName) {

        String checkBox = "Check Box#xpath=//label[normalize-space()='" + fieldName
            + "']//span[@class='dx-checkbox-icon']";

        clickOn(checkBox);

    }

    public void validateMassUpdateScreenWindow() {
        String label_showPartCost = "label show part cost#xpath=//label[@title='Show Part Cost']";

        if (isElementDisplayed(label_showPartCost)) {
            testStepPassed("Show part cost label is displayed in mass update screen.");
        } else {
            testStepFailed("Show part cost label is not displayed in mass update screen.");
        }

    }

    public void verifyIfCheckBoxIsDisplayedForOption(String option) {
        String checkbox = "CheckBox#xpath=//label[contains(text(),'" + option + "')]/preceding-sibling::div//div//span";

        if (isElementDisplayed(checkbox)) {
            testStepPassed("Checkbox is displayed for " + checkbox);
        } else {
            testStepFailed("Checkbox is not displayed for " + checkbox);
        }

    }

    public void enterDataInto(String labelName, String inputData) {
        String textbox = "Textbox#xpath=//label[contains(text(),'" + labelName + "')]/../following-sibling::div//input";

        typeIn(textbox, inputData);

    }

    public void enterDataIntoGrid(String inputData) {
        String textbox = "Textbox#xpath=//div[contains(@class,'dx-texteditor-container')]/input[@type='text']";

        typeIn(textbox, inputData);
        clickOn(LoginIdheader);
    }

    public void clickOnOkbuttonForMassUpdate() {
        String btn_clickOk = "Button OK#xpath=(//label[text()='Department Number']/../../../following-sibling::div//button//div[contains(text(),'Ok')])[1]";
        clickOn(btn_clickOk);
    }

    public void clickOnModalButton(String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        String btn_options = "Button#xpath=//button[contains(@class,'btn btn-primary ng-scope')]//div[text()='"+buttonName+"']";
        try {
            clickOnElement(btn_options,false,true);
            testStepPassed("Successfully clicked on "+buttonName+" button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on "+buttonName+" button");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCurrentyBusinessUnitTabFieldLabels(String fieldLabelName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldLabel = "field label locator#xpath=//div[@id='reporting']//label[text()='" + fieldLabelName + "']";

        if (isElementDisplayed(fieldLabel)) {
            testStepPassed(fieldLabelName + " field label is displayed in the current business unit tab");
        } else {
            testStepFailed(fieldLabelName + " field label is not displayed in the current business unit tab");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyFieldNameToTheRight(String fieldName, String fieldNameOnTheRight) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldLabel = "field label locator#xpath=//label[text()='" + fieldName
            + "']/../following-sibling::div//label[contains(text(),'" + fieldNameOnTheRight + "')]";

        if (isElementDisplayed(fieldLabel)) {
            testStepPassed(fieldNameOnTheRight + " field label is displayed to the right of " + fieldName);
        } else {
            testStepFailed(fieldNameOnTheRight + " field label is not displayed to the right of " + fieldName);
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDefaultPasswordRevalidation(String fieldName) {
        try {

            String fieldContent = "field label locator #xpath=//label[@title='Password Revalidation Time(seconds)']/../following-sibling::div/input[contains(@class,'ng-valid ng-not-empty')]";

            if (isElementDisplayed(fieldContent)) {
                testStepPassed("Default password is displayed as zero.");
            } else {
                testStepFailed("Default password is not displayed as zero.");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void verifyGridConfigurationFieldLabels(String gridFieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String gridcolumnlabel = "field label locator#xpath=//div[@id='reporting']//div[text()='" + gridFieldName
                + "']";

            if (isElementDisplayed(gridcolumnlabel)) {
                testStepPassed(
                    gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
            } else {
                testStepFailed(gridFieldName
                    + " Grid Containing column label is not displayed in the Grid Configuration Field");
            }
        } catch (Exception e) {
            testStepFailed(
                gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");// TODO
            // Auto-generated
            // catch
            // block
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDefaultBorderedLabel(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String borderLabel = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]";

        String borderText = findWebElement(borderLabel).getText().trim();

        if (fieldName.equals(borderText)) {
            testStepPassed(fieldName + "is been defaulting to  border label text");
        } else {
            testStepFailed(fieldName + "is not been defaulting to  border label text");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGridConfigurationFieldLabelsExportLicenseList(String gridFieldName) {

        String gridcolumnlabel = "field label locator#xpath=//div[@id='exportLicenseListGrid']//div[text()='"
            + gridFieldName + "']";

        if (isElementDisplayed(gridcolumnlabel)) {
            testStepPassed(
                gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
        } else {
            testStepFailed(
                gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
        }

    }

    public void verifyConfigurationButtonisPresent(String configureButton) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String buttonLabel = "field label locator#xpath=//button[text()='" + configureButton + "']";

            if (isElementDisplayed(buttonLabel)) {
                testStepPassed(configureButton + " button is displayed ");
            } else {
                testStepFailed(configureButton + " button is not displayed");
            }
        } catch (Exception e) {
            // TODO Auto-generated catch block
            e.printStackTrace();
            testStepFailed(configureButton + " button is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonGridAddOrDeleteButton(String buttonName, String id) {

        String buttonXpath = "Button#xpath=//div[@id='" + id + "']//button[@title='" + buttonName + "']";

        clickOn(buttonXpath);

    }

    public void validateDropDownOption(String fieldLabel, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        int index = 1;
        String[] dropDownValue = expectedResult.split(",");
        for (String expectedDropdownValue : dropDownValue) {

            String dropdownElement = "Dropdown Options#xpath=//button[contains(text(),'" + fieldLabel
                + "')]/..//following-sibling::div//select[contains(@class,'form-control')]";
            WebElement dropdown = findWebElement(dropdownElement);
            List<WebElement> dropdownOptions = dropdown.findElements(By.xpath(".//option"));

            if (!dropdownOptions.isEmpty()) {
                actualResult = driver.findElement(By.xpath("//button[contains(text(),'" + fieldLabel
                    + "')]/..//following-sibling::div//select[contains(@class,'form-control')]//option[" + index
                    + "]")).getText();

                if (expectedDropdownValue.equals(actualResult)) {
                    testStepPassed("" + actualResult + " dropdown value is displayed in " + fieldLabel + " dropdown");
                } else {
                    testStepFailed(
                        "" + actualResult + " dropdown value is not displayed in " + fieldLabel + " dropdown");
                }

            }
            index++;

        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateDateRevisedinProcess(String headerName, String PrjectLabel, String id) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        DateFormat dateFormat = new SimpleDateFormat("M/d/yyyy");
        Date date = new Date();
        String currentDate = dateFormat.format(date);
        String table = "table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(PrjectLabel);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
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
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateAuditTrailUpdateChanges(String headerName, String PrjectLabel, String id, String auditTrailId,
                                                String buttonName, String okButton) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        String auditTrailactualResult = null;
        int index = 1;
        boolean flag = false;
        String table = "table#xpath=//div[@id='" + id + "']";
        List<WebElement> auditTrailtableRows = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(PrjectLabel);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowheaderIndex + "]/td[" + coloumnheaderIndex + "]"))
                        .getText().trim();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }
            clickOnButton(buttonName);
            String auditTrailtable = "table#xpath=//div[@id='" + auditTrailId + "']";
            int auditTrailColoumnheaderIndex = getTableColumnIndex(auditTrailtable, tableHeader, headerName);
            auditTrailtableRows = getTableRows(auditTrailtable, tableRow);
            if (!tableRows.isEmpty()) {
                //int auditTrailRowheaderIndex = getTableRowIndexs(auditTrailId, tableHeader, headerName, actualResult);
                for (index = 1;index<=auditTrailtableRows.size();index++) {
                    System.out.println(auditTrailtableRows.size());
                    String gridRow ="Audit Trail table Row#xpath=//div[@id='" + auditTrailId + "']//tr[contains(@class,'dx-data-row')]["+ index + "]/td[" + auditTrailColoumnheaderIndex +"]";
                    auditTrailactualResult=findWebElement(gridRow).getText().trim();
                    if (actualResult.equals(auditTrailactualResult)) {
                        testStepPassed("Audit trail button shall record any changes to the grid");
                        flag = true;
                        break;
                    } else if(auditTrailactualResult.equals("")){
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='loginIdSupplierHistoryGridContainer']//tr[contains(@class,'dx-data-row')]["+index+"]//td[" + coloumnheaderIndex + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            scrollBar);
                        auditTrailtableRows = getTableRows(auditTrailtable, tableRow);
                        gridRow ="Audit Trail table Row#xpath=//div[@id='" + auditTrailId + "']//tr[contains(@class,'dx-data-row')]["+ index + "]/td[" + auditTrailColoumnheaderIndex +"]";
                        auditTrailactualResult=findWebElement(gridRow).getText().trim();
                        if (actualResult.equals(auditTrailactualResult)) {
                            testStepPassed("Audit trail button shall record any changes to the grid");
                            flag = true;
                            break;
                        }
                        else {
                            moveToElement(gridRow);
                            auditTrailtableRows = getTableRows(auditTrailtable, tableRow);
                            index++;
                            flag = false;

                        }
                    }else {
                        moveToElement(gridRow);
                        index++;
                        flag = false;
                        auditTrailtableRows = getTableRows(auditTrailtable, tableRow);
                    }

                }
            } else {
                testStepFailed("No data present in the column");
            }
            if(!flag) {
                testStepFailed("Audit trail button shall not record any changes to the grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGridMayNotAllowtoSorting(String headerName) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_MenuItemAccess, tableHeader);
            if (!tableRows.isEmpty()) {
                actualResult = "Grid Table#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-header-row')]//td["
                    + coloumnheaderIndex + "]";
                WebElement sorting = findWebElement(actualResult);
                String inputValue = sorting.getAttribute("aria-sort");

                if (inputValue.equals("none")) {
                    testStepPassed("Menu Item Access are not allow user to sort the grid data");
                } else {
                    testStepFailed("Menu Item Access are  allow user to sort the grid data");
                }
            } else {
                testStepFailed("No data present in the column");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCurrentBusinessUnitfieldValues(String headerName, String model, String id, String title) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        String inputField = "Input field#xpath=//label[text()='" + headerName
            + "']/parent::div/following-sibling::div//input[@ng-model='" + model + "']";
        String okButton = "Ok button#xpath=//div[@id='" + id + "']//div[@class='modal-footer']//button[@title='Ok' and @data-dismiss='modal']";
        try {
            String inputFieldText = findWebElement(inputField).getAttribute("value");
            clickOnButton("Audit Trail");
            waitTime(2);
            int coloumnheaderIndex = getTableColumnIndexs(id, table_CUBAuditTrail, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table_CUBAuditTrail, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='currentBusinessUnitAuditTrailListGridContainer']//tr[contains(@class,'dx-data-row')][1]//td["
                            + coloumnheaderIndex + "]"))
                        .getText();
                    break;
                }

            }

//			clickOn(okButton);
            if (actualResult.contains("/")) {
                DateFormat dateFormat = new SimpleDateFormat("M/dd/yyyy");
                Date date = dateFormat.parse(actualResult);
                actualResult = dateFormat.format(date);
            }
            clickOnElement(okButton,false,true);
            if (inputFieldText.contains(actualResult)) {
                testStepPassed(
                    "" + inputFieldText + " is same as that we expected in Audit trail are " + actualResult + "");
            } else {
                testStepFailed("" + inputFieldText + " is not same as that we expected in Audit trail are "
                    + actualResult + "");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed Verify Current Business Unit field Values");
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

    public void verifyCancelButtontoDiscardChanges(String headerName, String expectedResult, String id, String itemType,
                                                   String dropdownvalue) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownColumn = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
            int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
            List<WebElement> tableRows = getTableRows(table_MenuItemAccess, tableRow);
            if (!tableRows.isEmpty()) {
                dropdownColumn = "Dropdown Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                    + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";

                String dropdownColumns = findWebElement(dropdownColumn).getText();

                if (isElementPresent(dropdownColumn)) {
                    // JavascriptExecutor js = (JavascriptExecutor) driver;
                    WebElement scrollBar = driver
                        .findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                            + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
                    ((JavascriptExecutor) driver).executeScript(
                        "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                        scrollBar);

                    if (dropdownColumns.equals(dropdownvalue)) {
                        testStepPassed("" + dropdownvalue + " is displayed so the changes will discard");
                    } else {
                        testStepFailed("" + dropdownvalue + " is not displayed so the changes will not discard");
                    }
                } else {
                    testStepFailed("No Dropdown icon May Present");

                }

            } else {
                testStepFailed("No row may be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnUIAdministrationCheckboxforDeselect(String fieldName) {
        try {

            String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
                + "')]/parent::div//following-sibling::div//div[@aria-checked]";
            WebElement checkboxs = findWebElement(checkBox);
            String checkboxvalue = checkboxs.getAttribute("aria-checked");
            if (checkboxvalue.equals("true")) {
                clickOn(checkBox);
            } else {
                testStepPassed("Already Checkbox is unselected");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void clickOnUIAdministrationCheckboxforselect(String fieldName) {
        String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
            + "')]/parent::div//following-sibling::div//div";
        WebElement checkboxs = findWebElement(checkBox);
        String checkboxvalue = checkboxs.getAttribute("aria-checked");
        if (checkboxvalue.equals("false")) {
            clickOn(checkBox);
        } else {
            testStepPassed("Already Checkbox is selected");
        }

    }

    public void verifySaveButtontoSaveChanges(String headerName, String expectedResult, String id, String itemType,
                                              String dropdownvalue) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownColumn = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
            int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
            List<WebElement> tableRows = getTableRows(table_MenuItemAccess, tableRow);
            if (!tableRows.isEmpty()) {
                dropdownColumn = "Dropdown Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                    + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";

                String dropdownColumns = findWebElement(dropdownColumn).getText();

                if (isElementPresent(dropdownColumn)) {
                    // JavascriptExecutor js = (JavascriptExecutor) driver;
                    WebElement scrollBar = driver
                        .findElement(By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                            + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]"));
                    ((JavascriptExecutor) driver).executeScript(
                        "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                        scrollBar);

                    if (dropdownColumns.equals(dropdownvalue)) {
                        testStepPassed("" + dropdownvalue + " is displayed so the changes will saved");
                    } else {
                        testStepFailed("" + dropdownvalue + " is not displayed so the changes will not saved");
                    }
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

    public void validateGridDropDownOption(String headerName, String expectedResult, String dropdownvalues, String id,
                                           String itemType) {
        String actualResult = null;
        int index = 1;
        String[] dropDownValue = dropdownvalues.split(",");
        int coloumnheaderIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader, headerName);
        int rowheaderIndex = getMenuItemAccessTableRowValues(id, itemType, expectedResult);
        List<WebElement> tableRows = getTableRows(table_MenuItemAccess, tableRow);
        if (!tableRows.isEmpty()) {
            for (String expectedDropdownValue : dropDownValue) {
                String dropdownElement = "Dropdown Options#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                    + rowheaderIndex + "]//td[" + coloumnheaderIndex + "]";
                WebElement dropdown = findWebElement(dropdownElement);
                List<WebElement> dropdownOptions = driver
                    .findElements(By.xpath("//div[@role='option'][" + index + "]"));
                if (!dropdownOptions.isEmpty()) {
                    for (WebElement dropdownOption : dropdownOptions) {
                        actualResult = dropdownOption.getText().trim();

                        if (expectedDropdownValue.equals(actualResult)) {
                            testStepPassed("" + actualResult + " dropdown value is displayed in Grid dropdown");
                            break;
                        } else {
                            testStepFailed("" + actualResult + " dropdown value is not displayed in Grid dropdown");
                            break;
                        }

                    }
                    index++;

                }

            }
        } else {
            testStepFailed("No Row is present in grid");
        }

    }

    public void deleteExistingGridRow(String id, String buttonName) {
        List<String> fieldList = new ArrayList<String>();
        try {

            WebElement table = findWebElement(tableaccessControlTable);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (WebElement tableRow : tableRows) {
                    String fieldText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    fieldList.add(fieldText);
                }

                for (String fields : fieldList) {
                    table.findElement(By.xpath("//tr//td[contains(text(),'" + fields + "')]")).click();
                    clickonGridAddOrDeleteButton(buttonName, id);
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifyCurrentBusinessUnitInputBoxRelationship(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String readonlyTextbox = "Auto fill column#xpath=//label[text()='" + fieldLabel
            + "']/..//preceding-sibling::div//input[@type='text']";
        if (isElementDisplayed(readonlyTextbox)) {
            testStepPassed("Readonly textbox is displayed");

        } else {
            testStepFailed("Readonly textbox is notx displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonSaveConfigurationButton(String id, String titleName, String data, String popupButtons) {
        testStepInfo("[Start]: "+getMethodName());
        String buttonXpath = "" + titleName + " Button#xpath=//div[@id='" + id + "']//button[@title='" + titleName
            + "']";
        String popupButton = "Popup Ok button#xpath=//div[@class='modal-content ng-scope']//div[@class='modal-body ng-binding']/..//button[@title='"
            + popupButtons + "']";
        clickOnElement(buttonXpath, false, true);
        String actualResult = null;
        try {

            WebElement popup = driver.findElement(
                By.xpath("//div[@class='modal-content ng-scope']//div[@class='modal-body ng-binding']"));
            actualResult = popup.getText().trim();
            if (actualResult.equalsIgnoreCase(data)) {
                clickOnElement(popupButton, true, false);
                testStepPassed("The record is already inserted");
            } else {
                testStepPassed("New Record is inserted");
            }

        } catch (Exception e) {
            testStepFailed("Save option functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void enterQueryDetailsofProjectAccess(String fieldName, String inputData) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldXpath = "" + fieldName + " Field Name#xpath=//label[text()='" + fieldName
                + "']/../following-sibling::div//input[@type='text']";
            //	String fieldXpath1=" Field Name#xpath=//label[text()='Country Name']/../following-sibling::div//input[@type='text']";
            clearEditBox(fieldXpath);
            //clearEditBox(fieldXpath1);
            typeIn(fieldXpath, inputData);
        } catch (Exception e) {
            testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void clickOnOkButtonForFindProject(String containerID, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String okbutton = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//div[contains(text(),'"
                + fieldName + "')]";
            clickOnSpecialElement(okbutton);
        } catch (Exception e) {
            // TODO: handle exception
            testStepFailed("Click On Ok Button For FindProject");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void checkElementMayPresentInGrid(String fieldName, String cancelButton, String id) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String popupBox = "Duplicate security group dialog box#xpath=//div[@id='" + id
                + "']//div[contains(text(),'A duplicate Login ID Relation already exists for this module. Please re-enter.')]/..";
            String popupOkButton = "Popup Ok Button#xpath=//div[@id='" + id
                + "']//div[@class='modal-content']//button[text()='" + fieldName + "']";
            String cancelButtons = "Cancel button#xpath=//div[@id='tab_secGrpToNcType']//button[@title='" + cancelButton
                + "']";
            String mailpopupBox = "Duplicate security group dialog box#xpath=//div[@id='" + id
                + "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..";
            String mailpopupOkButton = "Mail Not Contain Id Ok Button#xpath=//div[@id='" + id
                + "']//div[contains(text(),'The following Login ID(s) do not have a corresponding email address and/or are not setup')]/..//div//button[text()='"
                + fieldName + "']";
            if (!isElementPresent(popupBox) && !isElementPresent(mailpopupBox)) {
                testStepPassed("This data is added");
            } else if (isElementPresent(popupBox)) {
                clickOn(popupOkButton);
                testStepPassed("This data is aleady exist");
                clickOn(cancelButtons);
            } else if (isElementPresent(mailpopupBox)) {
                clickOn(mailpopupOkButton);
                testStepFailed("This login id doesn't contain mail id");
                clickOn(cancelButtons);
            } else {
                testStepFailed("No data may found");

            }
        }catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }


    }

    public void selectFromSettingsDropDown(String optionName) {
        try {
            String dropdownOptions = "Dropdown Options#xpath=//select[@id='allow-deny']//option[text()='" + optionName
                + "']";
            clickOn(dropdown_ProjectAccess);
            if (isElementDisplayed(dropdownOptions)) {
                testStepPassed(optionName + " Dropdown Option is displayed ");
            } else {
                testStepFailed(optionName + " Dropdown Option is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void selectFromSettingsDropDownI1(String optionName) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdown = "project access dropdown#xpath=//div//label[text()='Project Access']/..//select[@id='allow-deny']";
        try {
            selectFromDropdown(dropdown, optionName);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void ProjectAccessdropdownvalueAbbrevation(String expansionName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String locator = "Description#xpath=//p[contains(.,'"+expansionName+"')]";
            if(isElementPresent(locator)){
                testStepPassed(expansionName + " is Displayed");
            }
            else {
                testStepFailed(expansionName + " is not Displayed under Dropdown Box ");
            }

        } catch (Exception e) {
            // TODO Auto-generated catch block
            e.printStackTrace();
            testStepFailed(expansionName + " is not Displayed under Dropdown Box ");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateColumnDetails(String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the Grid");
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

    public String verifyRevisedByField(String headerName, String expectedResult) {
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(expectedResult);

            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    break;
                }
            } else {
                testStepFailed("No data present in the column");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        return actualResult;

    }

    public String verifySecurityRevisedByField(String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Security, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(expectedResult);

            List<WebElement> tableRows = getTableRows(table_Security, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();

                }
            } else {
                testStepFailed("No data present in the column");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
        return actualResult;

    }

    public void validateDateRevised(String headerName, String PrjectLabel) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
        Date date = new Date();
        String currentDate = dateFormat.format(date);
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(PrjectLabel);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(currentDate)) {
                        testStepPassed("" + actualResult + " current date is displayed in the list table");
                        flag = true;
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
        testStepInfo("[End]: "+getMethodName());
    }
    /*
     * public String deleteGridConfiguration(String headerName, String
     * expectedResult) { String actualResult = null; try { int columnIndex =
     * getTableRowIndexs(expectedResult); int coloumnheaderIndex =
     * getTableColumnIndex(table_Security, tableHeader, headerName);
     * List<WebElement> tableRows = getTableRows(table_Security, tableHeader);
     * if(!tableRows.isEmpty()) { for (WebElement tableRow : tableRows) {
     * actualResult = tableRow.findElement(By.xpath(
     * "//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]["
     * +columnIndex+"]//td["+coloumnheaderIndex+"]")).getText(); if
     * (actualResult.contains(expectedResult)) { clickOn(actualResult); break; } } }
     * else { testStepFailed("No data present in the column"); }
     *
     * } catch (Exception e) {
     * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
     * + e.getClass()); e.printStackTrace(); } return actualResult;
     *
     * }
     */

    public void verifySecurityGroupColumnValues(String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Security, tableHeader, headerName);
            int rowIndex = getTableRowIndex(expectedResult);

            List<WebElement> tableRows = getTableRows(table_Security, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]["
                            + rowIndex + "]/td[" + coloumnheaderIndex + "]"))
                        .getText().trim();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("User select " + actualResult + " and we get same as " + expectedResult + "");
                        break;

                    } else {
                        testStepFailed("User select " + actualResult + " but we get " + expectedResult + "");
                        break;

                    }
                }
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateSecurityDateRevised(String headerName, String PrjectLabel) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        DateFormat dateFormat = new SimpleDateFormat("M/d/yyyy");
        Date date = new Date();
        String currentDate = dateFormat.format(date);
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_Security, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndex(PrjectLabel);
            List<WebElement> tableRows = getTableRows(table_Security, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='loginIdSecurityGroupListGridContainer']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.contains(currentDate)) {
                        testStepPassed("" + actualResult + " current date is displayed in the list table");
                        flag = true;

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
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnOK_btn(String divId) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String OK_btn = "ok button#xpath=//div[@id='"+divId+"']//button[text()='Ok' and @data-dismiss='modal']";
//			clickOn(OK_btn);
            clickOnElement(OK_btn,false,true);
            testStepPassed("Succesfully clicked on Ok button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyLoginDetailsforRevisebByField(String loginID, String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String LoginIdinRevisedBy = verifyRevisedByField(headerName, expectedResult);

            if (loginID.equals(LoginIdinRevisedBy)) {

                testStepPassed(loginID + "is Same as in both input by user and in Revised By Field");
            } else {
                testStepFailed(loginID + "is not Same as in both input by user and in Revised By Field");

            }
        } catch (Exception e) {
            testStepFailed(loginID + "is not Same as in both input by user and in Revised By Field");// TODO
            // Auto-generated
            // catch block
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyLoginDetailsforSecurityRevisebByField(String loginID, String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        String LoginIdinRevisedBy = verifySecurityRevisedByField(headerName, expectedResult);

        if (loginID.equals(LoginIdinRevisedBy)) {

            testStepPassed(loginID + " is Same as in both input by user and in Revised By Field");
        } else {
            testStepFailed(loginID + " is not Same as in both input by user and in Revised By Field");

        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGridConfigurationFieldLabelsMenuItemAccess(String gridFieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String gridcolumnlabel = "field label locator#xpath=//div[@id='tab_identification']//div[text()='"
            + gridFieldName + "']";

        if (isElementDisplayed(gridcolumnlabel)) {
            testStepPassed(
                gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
        } else {
            testStepFailed(
                gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDefaultToSecurityGroup(String gridFieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String gridcolumnlabel = "field label locator#xpath=//div[@id='tab_identification']//div[text()='"
            + gridFieldName + "']";

        if (isElementDisplayed(gridcolumnlabel)) {
            testStepPassed("The Menu Item Access screen Should default to the 'Security Group List' tab on page load");
        } else {
            testStepFailed(
                "The Menu Item Access screen Should not be default to the 'Security Group List' tab on page load");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateGridCheckboxisFalse(String id, String headerName, String fieldHeaderName, String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        WebElement actualResult = null;
        try {
            String table = "table#xpath=//div[@id='" + id + "']";
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndexs(id, tableHeader, fieldHeaderName, fieldLabel);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"));
                    if (!actualResult.isSelected()) {
                        testStepPassed("" + headerName + " is defaulting to false");
                        break;
                    }
                }
            } else {
                testStepFailed("" + headerName + " is not defaulting to false");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateGridCheckboxisTrue(String id, String headerName, String fieldHeaderName, String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        WebElement actualResult = null;
        try {
            String table = "table#xpath=//div[@id='" + id + "']";
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowheaderIndex = getTableRowIndexs(id, tableHeader, fieldHeaderName, fieldLabel);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]['"
                            + rowheaderIndex + "']/td[" + coloumnheaderIndex + "]"));
                    if (actualResult.isSelected()) {
                        testStepPassed("" + headerName + " is defaulting to true");
                        break;
                    }
                }
            } else {
                testStepFailed("" + headerName + " is not defaulting to true");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyTabPresent(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='pageContent']//a[contains(text(),'" + tabName
            + "')]";

        if (isElementDisplayed(btn_tabName)) {
            testStepPassed(tabName + " tab is displayed ");
        } else {
            testStepFailed(tabName + " tab is not displayed ");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void dropdownvalidateinMenuItemAccess(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownXpath = "Dropdown Box#xpath=//div[@id='pageContent']//label[text()='" + fieldName
            + "']/../following-sibling::div//select";

        if (isElementDisplayed(dropdownXpath)) {
            testStepPassed(fieldName + " dropdown box is displayed in the Menu Item Access");
        } else {
            testStepFailed(fieldName + " dropdown box is not displayed in the Menu Item Access");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnMenuItemAccessTabss(String fieldName) {
        String fieldNameXpath = "" + fieldName + "Tab#xpath=//div[@id='pageContent']//a[contains(text(),'" + fieldName
            + "')]";
        clickOn(fieldNameXpath);

    }

    public void verifyMenuItemAccessTabPopup(String popupMessages) {
        testStepInfo("[Start]: "+getMethodName());
        String popupMessage = "Popup Message#xpath=//div[contains(text(),'" + popupMessages + "')]";
        WebElement MenuItemAccesspopup = findWebElement(popupMessage);
        String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
        if (popupMessages.equals(popupMessageMenuItemAccess)) {

            testStepPassed(popupMessages + " is Displayed");

        } else {
            testStepFailed(popupMessages + " is not Displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void selectDropdownMenuItemAccessValue(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownXpath = "Dropdown Box value " + fieldName
                + "#xpath=//div[@id='pageContent']//label[text()='Module']/../following-sibling::div//select//option[text()='"
                + fieldName + "']";
            if (waitForElementToBeVisible(dropdownXpath)) {
                clickOn(dropdownXpath);
                waitForLoadingSpinner();
                testStepPassed(fieldName + " dropdown value is clicked");
            } else {
                testStepFailed(fieldName + " dropdown value is not present in this dropdown options");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnOkButton(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String okButtonXpath = "Ok Button#xpath=//div[@class='modal-content ng-scope']//button[@title='Ok']//div[text()='"
            + fieldLabel + "']";
        if (waitForElementToBeVisible(okButtonXpath)){
            clickOnElement(okButtonXpath, false, true);
            testStepPassed("Successfully clicked on the modal popup OK button");
        }else{
            testStepFailed("Ok button in modal is not present");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateDropdownOption(String optionName) {

        String dropdownOptions = "Dropdown Options#xpath=//div[@id='tab_identification']//select//option[text()='"
            + optionName + "']";
        clickOn(dropdown_MenuItemAccess);
        if (isElementDisplayed(dropdownOptions)) {
            testStepPassed(optionName + " Dropdown Option is displayed ");
        } else {
            testStepFailed(optionName + " Dropdown Option is not displayed");
        }

    }

    public void verifyGridConfigurationFieldLabelsinMenuItemAccess(String gridFieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String gridcolumnlabel = "field label locator#xpath=//div[@id='tab_identification']//div[text()='"
            + gridFieldName + "']";

        if (isElementDisplayed(gridcolumnlabel)) {
            testStepPassed(
                gridFieldName + " Grid Containing column label is displayed in the Grid Configuration Field");
        } else {
            testStepFailed(
                gridFieldName + " Grid Containing column label is not displayed in the Grid Configuration Field");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void buttonIsDisabled(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldNames = "button#xpath=//div[@id='tab_identification']//button[text()='" + fieldName + "'] | //div[@id='reporting']//button[text()='" + fieldName + "']";
        try {
            WebElement button = findWebElement(fieldNames);

            if (!button.isEnabled()) {
                testStepPassed(fieldName + " button is Disabled");
            } else {
                testStepFailed(fieldName + " button is not Disabled");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateGridRowHeader(String columnField) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        try {
            int headerIndex = getTableColumnIndex(table_MenuItemAccess, tableHeader__MenuItemAccess, columnField);
            List<WebElement> tableRows = getTableRows(table_MenuItemAccess, tableHeader__MenuItemAccess);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='tab_identification']//tr[@class='dx-row dx-column-lines dx-header-row']//td[@role='columnheader']["
                            + headerIndex + "]//div[text()='" + columnField + "']"))
                        .getText();
                    if (actualResult.equals(columnField)) {
                        testStepPassed("" + columnField + " is displayed and present in order no " + headerIndex
                            + " in list table ");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + columnField + " is not displayed in the list table, Instead we get [" + actualResult
                    + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void validateDropdownFields(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdownXpath = "Dropdown Box value " + fieldName
            + "#xpath=//div[@id='pageContent']//label[text()='Module']/../following-sibling::div//select//option[text()='"
            + fieldName + "']";
        if (isElementDisplayed(dropdownXpath)) {
            testStepPassed(fieldName + " dropdown option is present");
        } else {
            testStepFailed(fieldName + " dropdown option is not present");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDefaultDropdownOption(String dropdownValue) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdown = "Dropdown#xpath=//div[@id='tab_identification']//select//option[@selected]";
        WebElement MenuItemAccessXpath = findWebElement(dropdown);
        String dropdownName = MenuItemAccessXpath.getText().trim();
        if (dropdownName.equals(dropdownValue)) {

            testStepPassed(dropdownValue + " is Default dropdown Value");

        } else {
            testStepFailed(dropdownValue + " is not Default dropdown Value");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    /*
     * public void validateColumnDetailsMenuItemAccess(String headerName, String
     * columnField1, String columnField2, String columnField3) { boolean flag =
     * false; String actualResult = null; String[]columnField =
     * {columnField1,columnField2,columnField3}; try { for(String columnFields :
     * columnField) { int columnIndex = getTableColumnIndex(table_MenuItemAccess,
     * tableHeader__MenuItemAccess, headerName); int rowIndex =
     * getTableRowIndex(table_MenuItemAccess,
     * tableColumn__MenuItemAccess,columnFields ); List<WebElement> tableRows =
     * getTableRows(table_MenuItemAccess, tableHeader__MenuItemAccess);
     * if(!tableRows.isEmpty()) { for (WebElement tableRow : tableRows) {
     * actualResult =
     * tableRow.findElement(By.xpath("//div[@id='tab_identification']//tr["+rowIndex
     * +"]//td["+columnIndex+"]")).getText().trim(); if
     * (actualResult.equals(columnFields)) { testStepPassed("" + headerName + " : "
     * + actualResult + " is displayed in the list table.Table data is present ");
     * flag = true; break; } }
     *
     * } else { testStepFailed("No data present in the column"); } } if (!flag) {
     * testStepFailed("" + headerName + " : " + columnField +
     * " is not displayed in the list table, Instead we get [" + actualResult +
     * "]"); }
     *
     * } catch (Exception e) {
     * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
     * + e.getClass()); e.printStackTrace(); }
     *
     * }
     */

    /*
     * public void validateColumnDetailsMenuItemAccess(String rowField) { String
     * actualResult = null; int index = 0; String[] rowFields = rowField.split("-");
     * try { for (int rowIndex = 1; rowIndex <= rowFields.length; rowIndex++) { int
     * columnIndexValue = 0; String[] columnField = rowFields[index].split(","); for
     * (int columnIndex = 1; columnIndex <= columnField.length; columnIndex++) { int
     * rowIndexvalue = getTableRowIndex(columnField[0]); List < WebElement >
     * tableRows = getTableRows(table_MenuItemAccess, tableRow); if
     * (!tableRows.isEmpty()) { for (WebElement tableRowvalue: tableRows) { String
     * menuItemAccessTableRow = "" + columnField[columnIndexValue] +
     * " table row#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
     * + rowIndexvalue + "]//td[" + columnIndex + "]";
     * moveToElement(menuItemAccessTableRow); actualResult =
     * tableRowvalue.findElement( By.xpath(
     * "//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')][" +
     * rowIndexvalue + "]//td[" + columnIndex + "]")) .getText().trim(); if
     * (actualResult.equals(columnField[columnIndexValue])) { testStepPassed( "'" +
     * actualResult + "' is displayed in the list table.Table data is present ");
     * break; }
     *
     * else if(actualResult.equals("")) {
     *
     *
     * } else { testStepFailed("'" + columnField[columnIndexValue] +
     * "' is not displayed in the list table, Instead we get [" + actualResult +
     * "]"); break;
     *
     * } }
     *
     * } else { testStepFailed("No data present in the column"); }
     * columnIndexValue++; } index++; }
     *
     * } catch (Exception e) {
     * testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :"
     * + e.getClass()); e.printStackTrace(); }
     *
     * }
     */
    public void verifyMenuItemAccessTabModulefieldHeader(String popupMessages) {
        String popupMessage = "Popup Message#xpath=//label[contains(text(),'" + popupMessages + "')] | //legend[contains(text(),'" + popupMessages + "')]";
        try {
            WebElement MenuItemAccessXpath = findWebElement(menuItemAccessPopup);

            List<WebElement> tabsXpath = findWebElementsFrom(MenuItemAccessXpath, popupMessage);
            for (WebElement element : tabsXpath) {
                String popupMessageMenuItemAccess = element.getText().trim();
                if (popupMessageMenuItemAccess.equals(popupMessages)) {

                    testStepPassed(popupMessages + " is Displayed in popup");

                } else {
                    testStepFailed(popupMessages + " is not Displayed in popup");
                }

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }
    public void verifyAccessControlSetupFormisDisplayed(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String popup = "popup#xpath=//h5[contains(text(),'" + fieldLabel + "')] | //h3[contains(text(),'" + fieldLabel + "')]";
        try {
            if (isElementDisplayed(popup)) {
                testStepPassed(fieldLabel + " form is displayed");
            } else {
                testStepFailed(fieldLabel + " form is not displayed");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally{
        	testStepInfo("[End]: "+getMethodName());
        }        
    }

    public void verifyRadioButton(String fieldName) {

        String fieldNameXpath = "//label[contains(text(),'" + fieldName + "')]";
        try {
            if (isElementDisplayed(fieldNameXpath)) {
                testStepPassed(fieldName + " radio button is present");
            } else {
                testStepFailed(fieldName + " radio button is not present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void clickOnButtonAccessControl(String fieldLabel) {

        String Button = "Ok Button#xpath=//div[@id='accessControlModule']//button[text()='" + fieldLabel + "']";
        try {
            clickOnElement(Button, false, true);
            testStepPassed(fieldLabel + " is Clicked Successfully");
        } catch (Exception e) {
            testStepFailed(Button + " is not displayed");
        }

    }

    public void verifyFullAccessRadioisEnabled(String className, String fieldName) {

        String radioButtonXpath = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className
            + "']//input";
        try {
            WebElement radioButtonChecking = findWebElement(radioButtonXpath);

            if (radioButtonChecking.isSelected()) {
                testStepPassed(fieldName + " Radio button is Default Selected");
            } else {
                testStepFailed(fieldName + " Radio button is not Default Selected");
            }

        } catch (Exception e) {
            testStepFailed(fieldName + " is not displayed");
        }

    }

    public void verifyFullAccessCheckboxisEnabled(String className, String fieldName) {

        String classNames = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className + "']";
        try {
            WebElement checkboxXpath = findWebElement(classNames);

            if (!checkboxXpath.isSelected()) {
                testStepPassed(fieldName + "Checkbox is not Default Selected");
            } else {
                testStepFailed(fieldName + "Checkbox is Default Selected");
            }
        } catch (Exception e) {
            testStepFailed(fieldName + " is not displayed");
        }
    }

    public void clickOnRadioButton(String className1, String className2, String fieldName) {

        String radioButton1 = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className1 + "']//input";
        String radioButton2 = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className2 + "']//input";

        try {
            WebElement radioButtonChecking1 = findWebElement(radioButton1);
            // WebElement radioButtonChecking2 = findWebElement(radioButton2);

            if (radioButtonChecking1.isSelected()) {
                clickOnSpecialElement(radioButton2);
                testStepPassed(fieldName + "Radio button is unchecked");

            } else {
                clickOnSpecialElement(radioButton1);
                testStepPassed(fieldName + "Radio button is checked");

            }

        } catch (Exception e) {
            testStepFailed(fieldName + " is not displayed");
        }

    }

    public void verifyOkButtonSaveChanges(String className) {

        String radioButtonXpath = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className
            + "']//input";
        try {
            WebElement radioButtonChecking = findWebElement(radioButtonXpath);

            if (radioButtonChecking.isSelected()) {
                testStepPassed("Access Control Setup Can allow to save changes");
            } else {
                testStepFailed("Access Control Setup Can't allow to save changes");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void verifyCancelButtontoRestoreChanges(String className) {

        String radioButtonXpath = "button#xpath=//div[@id='accessControlModule']//div[@class='" + className
            + "']//input";
        try {
            WebElement radioButtonChecking = findWebElement(radioButtonXpath);

            if (!radioButtonChecking.isSelected()) {
                testStepPassed("Access Control Setup Can allow to Cancel Changes");
            } else {
                testStepFailed("Access Control Setup Can't allow to Cancel changes");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void verifyModalWindowIsDisplayed(String id) {
        testStepInfo("[Start]: "+getMethodName());
        String modalWindow = "ModalWindow#xpath=//div[@id='"+id+"']//div[contains(@class,'modal-dialog')]";
        explicitWait(modalWindow);
        try {
            if (isElementDisplayed(modalWindow)) {
                testStepPassed("Modal window is displayed");
            } else {
                testStepFailed("Modal window is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyModalWindowText(String modalText, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String modalWindow = "Modal Window#xpath=//div[@id='" + id
            + "']//div[contains(@class,'modal-body') and normalize-space()='" + modalText + "']";

        try {
            if (isElementDisplayed(modalWindow)) {
                testStepPassed("Correct message is displayed in the modal window");
            } else {
                testStepFailed("Correct message could not be found in the modal window");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void verifyModalWindowTextV1(String modalText) {
        String modalWindow = "Modal Window#xpath=//div[contains(@class,'modal-body') and normalize-space()='"
            + modalText + "']";

        try {
            if (isElementDisplayed(modalWindow)) {
                testStepPassed("Correct message is displayed in the modal window");
            } else {
                testStepFailed("Correct message could not be found in the modal window");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void buttonIsEnabled(String id, String fieldName) {
        String fieldNames = "button#xpath=//div[@id='" + id + "']//button[@title='" + fieldName + "']";
        try {
            WebElement tableXpath = findWebElement(fieldNames);

            if (tableXpath.isEnabled()) {
                testStepPassed(fieldName + " button is Enabled");
            } else {
                testStepFailed(fieldName + " button is not Enabled");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void isInsertMultipleButtonPresent(String id) {
        testStepInfo("[Start]: "+getMethodName());
        String insertMultipleButton = "Insert Multiple Button#xpath=//div[@id='" + id
            + "']//button[contains(text(),'Insert Multiple')]";
        try {
            if (isElementPresent(insertMultipleButton)) {
                testStepPassed("Insert Multiple button is present.");
            } else {
                testStepFailed("Insert Multiple button is not present.");
            }
        } catch (Exception e) {
            testStepFailed("Insert Multiple button is displayed");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public int getTableRowValues(String fieldName, String id) {
        String columnData = "Grid Table#xpath= //div[@id='" + id + "']//td[text()='" + fieldName + "']/..";
        int inputValue = 1;
        try {

            int index = 0;
            WebElement table = findWebElement(table_MenuItemAccess);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]//td[1]"));
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    String rowtext = tableRow.getText().trim();
                    if (rowtext.equals("")) {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath(
                            "//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + inputValue + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            scrollBar);
                        rowtext = tableRow.getText().trim();
                        if (rowtext.equals(fieldName)) {
                            WebElement columnDataValues = findWebElement(columnData);
                            inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));
                            break;
                        } else {
                            inputValue++;
                        }

                    } else {
                        if (rowtext.equals(fieldName)) {
                            WebElement columnDataValues = findWebElement(columnData);
                            inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));
                            break;
                        } else {
                            inputValue++;
                        }
                    }
                }
            } else {
                testStepFailed("No table row may present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

        return inputValue;

    }

    public void clickOnExistingGridColumn(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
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
                    if (!actualResult.contains(" ")) {
                        clickOn(ColumnField);
                        waitForLoadingSpinner(60);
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
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyLoginIdInputFieldType(String fieldName, String type) {
        String fieldPath = "Label input#xpath=//label[@title='" + fieldName
            + "']/parent::div/following-sibling::div//input";
        try {
            String fieldType = findWebElement(fieldPath).getAttribute("type");

            if (fieldType.equals(type)) {
                testStepPassed(fieldName + " field is correctly set to type: " + type);
            } else {
                testStepFailed(fieldName + " field is incorrectly not set to type: " + type);
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void verifycheckboxDisabled(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldPath = "Label input#xpath=//label[contains(text(),'" + fieldName
                + "')]/preceding-sibling::input[@type='checkbox']";

            String fieldDisabled = findWebElement(fieldPath).getAttribute("disabled");

            if (fieldDisabled.equals("disabled") || fieldDisabled.equals("true")) {
                testStepPassed(fieldName + " field is disabled.");
            } else {
                testStepFailed(fieldName + " field is not disabled.");
            }

        } catch (Exception e) {
            testStepFailed("" + fieldName + " checkbox is not present");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifySecurityGroupScreenHeader(String headerName, String fieldClassName) {
        boolean flag = false;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(tableSecurityGroup, tableHeader, headerName);
            String inputBox = "Security Group input box#xpath=//div[@class='" + fieldClassName
                + "']//input[@type='text']";
            WebElement ApprovalGroupInputBox = findWebElement(inputBox);
            String inputText = ApprovalGroupInputBox.getAttribute("value");
            List<WebElement> tableRows = getTableRows(tableSecurityGroup, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath(
                        "//div[@id='acSecurityGroupGridContainer']//div[@class='dx-scrollable-wrapper']//tr[1]//td["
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

    public void clickOnButton1(String buttonName, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='" + id + "']//button[text()='" + buttonName + "']";
            moveToElement(buttonXpath);
            clickOnElement(buttonXpath, false, true);
            testStepPassed("Successfully to click on button [" + buttonName+"]");
        } catch (Exception e) {
            testStepFailed("Failed to click on button [" + buttonName+"]");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void VerifyCheckboxstatus(String checkboxValue) {
        // String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName +
        // "')]/..//div[@role='checkbox']";
        String checkbox = "Checkbox#xpath=//h3[text()='Audit Management Setup']/parent::div/..//label[normalize-space()='"
            + checkboxValue + "']/div[@role='checkbox']";
        // WebElement acCheckbox = findWebElement(checkbox);
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                testStepPassed(checkboxValue + " checkbox is default to true");
                clickOn(checkbox);
                testStepInfo(checkboxValue + "successfully unchecked");
            } else {
                testStepFailed(checkboxValue + " checkbox is not default to true");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void VerifyCheckboxstatus1(String checkboxValue, String moduleid) {
        testStepInfo("[Start]: "+getMethodName());
        // String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName +
        // "')]/..//div[@role='checkbox']";
        String checkbox = "Checkbox#xpath=//h3[text()='" + moduleid + "']/parent::div/..//label[normalize-space()='"
            + checkboxValue + "']/div[@role='checkbox']";
        // WebElement acCheckbox = findWebElement(checkbox);
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                testStepPassed(checkboxValue + " checkbox is default to true");
                clickOn(checkbox);
                testStepInfo(checkboxValue + "successfully unchecked");
            } else {
                testStepFailed(checkboxValue + " checkbox is not default to true");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void Selectcheckbox(String checkboxValue) {
        String checkbox = "Checkbox#xpath=//h3[text()='Audit Management Setup']/parent::div/..//label[normalize-space()='"
            + checkboxValue + "']/div[@role='checkbox']";

        WebElement acCheckbox = findWebElement(checkbox);

        clickOn(checkbox);
        testStepPassed("selected the checkbox");

    }

    public void Selectcheckbox1(String popupheader, String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = "Checkbox#xpath=//h3[text()='" + popupheader + "']/parent::div/..//label[normalize-space()='"
            + checkboxValue + "']/div[@role='checkbox']";

        try {
            WebElement acCheckbox = findWebElement(checkbox);
            clickOn(checkbox);
            testStepPassed("selected the checkbox");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to select checkbox");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoTrue(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/..//div[@role='checkbox' and contains(@class,'dx-checkbox-checked')]";

            WebElement acCheckbox = findWebElement(checkBox);

            if (isElementPresent(checkBox)) {
                testStepPassed(fieldName + " checkbox is been defaulting to True");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to True");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed and handled in exception");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonRightScopeIconinInputBox(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String rightScope = null;
        try {

            rightScope = "Right Scope#xpath=//label[text()='" + fieldLabel
                + "']/..//following-sibling::div//input//following-sibling::span[contains(@class,'form-control-feedback')]";
            if (isElementPresent(rightScope)) {
                WebElement rightScopeIcon = findWebElement(rightScope);
                rightScopeIcon.click();
                testStepPassed("RightScope icon is clicked in "+fieldLabel  );
            } else {
                testStepFailed("RightScope icon is not present in "+fieldLabel  );
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void enterQueryDetailsofBusinessUnit(String id, String fieldName, String inputData) {

        try {
            String fieldXpath = "" + fieldName + " Field Name#xpath=//div[@id='" + id + "']//label[text()='" + fieldName
                + "']/../following-sibling::div//input[@type='text']";
            typeIn(fieldXpath, inputData);

        } catch (Exception e) {
            testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
            e.printStackTrace();
        }

    }

    public void clickOnButtonForQuery(String containerID, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String button = "" + fieldName + " button#xpath=//div[@id='" + containerID + "']//button[contains(text(),'"
            + fieldName + "')]";

        clickOn(button);
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyModuleAreNotShownCBUuncheckedValue(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        List<String> module = new ArrayList<String>();
        String pageID = "Page#xpath=//div[@id='pageContent']";

        try {

            WebElement pageElement = findWebElement(dropdownBottomLinesXpath);
            List<WebElement> checkBox = pageElement
                .findElements(By.xpath("//label[text()='" + fieldName + "']/..//div[@class='row']//label"));
            for (WebElement checkBoxs : checkBox) {
                String checkBoxText = checkBoxs.getText();
                String checkboxValue = checkBoxs.findElement(By.xpath("./preceding-sibling::div"))
                    .getAttribute("aria-checked");
                if (checkboxValue.equals("false")) {
                    module.add(checkBoxText);
                }
            }

            clickOnSideTab("Access Control");
            clickOnTab("Menu Item Access");

            WebElement page = findWebElement(pageID);
            List<WebElement> dropDown = page.findElements(By.xpath(".//select//option"));
            int modulesize = module.size();
            if (modulesize == 0) {
                testStepPassed("All the values are false and hence the the module drop down is empty");

            } else {
                for (WebElement dropdowns : dropDown) {
                    String dropdownText = dropdowns.getText();

                    for (String moduleValue : module) {

                        if (!moduleValue.equals(dropdownText)) {
                            testStepPassed(" " + moduleValue + " doesn't contain in the dropdown");
                            break;

                        } else {
                            testStepFailed("" + moduleValue + " does contain in this module dropdown value");

                        }
                    }
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to verify Module Are Not Shown CBU unchecked Value");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifytextBoxdata(String inputFieldLabels, String model, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String inputFieldvalues = driver
                .findElement(By.xpath("//label[text()='" + inputFieldLabels
                    + "']/parent::div//following-sibling::div//input[@ng-model='" + model + "']"))
                .getAttribute("value");

            if (expectedResult.equalsIgnoreCase(inputFieldvalues)) {
                testStepPassed("" + inputFieldvalues + " is displayed in " + inputFieldLabels + "");
            } else {
                testStepFailed("" + inputFieldvalues + " is not displayed in " + inputFieldLabels + "");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to verify text box data");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public int getMenuItemAccessTableRowValues(String fieldName, String id) {
        String columnData = "Security Group Grid column data box#xpath= //div[@id='" + id + "']//td[contains(text(),'"
            + fieldName + "')]/..";
        WebElement columnDataValues = findWebElement(columnData);
        int inputValue = new Integer(columnDataValues.getAttribute("aria-rowindex"));

        return inputValue;

    }

    public void verifyGridContainingCheckboxisDefaultValue(String Suppiler, String headerName, String value) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(tableaccessControlTable, tableHeader, headerName);
            int rowValues = getMenuItemAccessTableRowValues(Suppiler, "loginIdSupplierAccessGridContainer");
            List<WebElement> tableRows = getTableRows(tableaccessControlTable, tableRow);
            if (!tableRows.isEmpty()) {
                actualResult = "CheckBox Value Status#xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]["
                    + rowValues + "]//td[" + coloumnheaderIndex + "]//div[@aria-checked='" + value + "']";
                if (isElementDisplayed(actualResult)) {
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
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnProcessExistingGridColumn(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String ColumnField = null;
        String actualResult = null;
        try {
            int coloumnheaderIndex = getTableColumnIndex(table_process_FindForm, tableHeader, headerName);
            int rowindex = getMenuItemAccessTableRowValues(expectedResult, id);
            List<WebElement> tableRows = getTableRows(table_process_FindForm, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='findSupplierQueryResult']//tr[contains(@class,'dx-data-row')]["
                        + rowindex + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow.findElement(
                        By.xpath("//div[@id='findSupplierQueryResult']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (!actualResult.equals(" ")) {
                        clickOn(ColumnField);
                        break;
                    } else {
                        // JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(
                            By.xpath("//div[@id='findSupplierQueryResult']//tr[contains(@class,'dx-data-row')]["
                                + rowindex + "]//td[" + coloumnheaderIndex + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            scrollBar);
                    }
                }
            } else {
                testStepFailed("No row may be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void deleteSuppilerExistingGridRow(String id, String buttonName) {
        List<String> fieldList = new ArrayList<String>();
        try {

            WebElement table = findWebElement(tableaccessControlTable);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (WebElement tableRow : tableRows) {
                    String fieldText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    fieldList.add(fieldText);
                }

                for (String fields : fieldList) {
                    table.findElement(By.xpath("//tr[" + tableRows.size() + "]//td")).click();
                    clickonGridAddOrDeleteButton(buttonName, id);
                }
            } else {
                testStepPassed("No any table row may have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifyUIAdministratorCheckboxDefaultingtoFalse(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName
                + "')]/..//following-sibling::div//div[@role='checkbox']";

            WebElement acCheckbox = findWebElement(checkBox);
            if (!acCheckbox.isSelected()) {
                testStepPassed(fieldName + " checkbox is been defaulting to False for New record");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to False for New record");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed and handled in exception");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoFalseInMenuItemAccess(String modelName, String fieldName) {

        String checkBox = "Checkbox#xpath=//div[@ng-model='" + modelName + "']";

        WebElement acCheckbox = findWebElement(checkBox);
        if (!acCheckbox.isSelected()) {
            testStepPassed(fieldName + " checkbox is been defaulting to False");
        } else {
            testStepFailed(fieldName + " checkbox is not been defaulting to false");
        }

    }

    public void verifyCheckboxDefaultingtoTrueInMenuItemAccess(String modelName, String fieldName) {

        String checkBox = "Checkbox#xpath=//div[@ng-model='" + modelName + "']";

        WebElement acCheckbox = findWebElement(checkBox);
        if (acCheckbox.isSelected()) {
            testStepPassed(fieldName + " checkbox is been defaulting to True");
        } else {
            testStepFailed(fieldName + " checkbox is not been defaulting to True");
        }
    }

    public void verifyMenuItemAccessTabPopupGroupName(String popupMessages) {
        try {
            String popupMessage = "Popup Message#xpath=//div/label[contains(text(),'" + popupMessages + "')]";
            WebElement MenuItemAccesspopup = findWebElement(popupMessage);
            String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
            if (popupMessages.equals(popupMessageMenuItemAccess)) {

                testStepPassed(popupMessages + " is Displayed");
            } else {
                testStepFailed(popupMessages + " is not Displayed");
            }
        } catch (Exception e) {
            testStepFailed("Validate Add button functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifyButtonisDisabled(String fieldLabel, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            WebElement button = driver
                .findElement(By.xpath("//div[@id='" + id + "']//button[@title='" + fieldLabel + "']"));

            if (!button.isEnabled()) {
                testStepPassed(fieldLabel + " button is disabled. Application shall allow a user to view only");
            } else {
                testStepFailed(fieldLabel + " button is not disabled. Application shall allow to edit");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyRadioButtonDefaultingtoTrueInMenuItemAccess(String popUpHeaderName, String groupHeaderName,
                                                                  String fieldName) {
        String radioButton = "RadioButton#xpath=//*[text()='" + popUpHeaderName
            + "']/parent::div/..//label[normalize-space()='" + groupHeaderName + "']/..//child::div//label[text()='"
            + fieldName + "']//input[@type='radio']";

        WebElement radiobuttons = findWebElement(radioButton);

        if (radiobuttons.isSelected()) {
            testStepPassed(fieldName + " radio button is been defaulting to True");
        } else {
            testStepFailed(fieldName + " radio button is not been defaulting to True");
        }

    }

    public void verifyRadioButtonsPresent(String popUpHeaderName, String buttonName) {
        String[] buttonLabel = buttonName.split(",");

        try {
            for (String buttonTitle : buttonLabel) {
                String buttonNames = "Button Title Name#xpath=//*[text()='" + popUpHeaderName
                    + "']/parent::div/..//label[normalize-space()='" + buttonTitle + "']//input[@type='radio']";
                WebElement button = findWebElement(buttonNames);
                // String buttons = button.getText();

                if (isElementDisplayed(buttonNames)) {
                    testStepPassed("" + buttonTitle + " radio button is displayed");
                } else {

                    testStepFailed("" + buttonTitle + " radio button is not displayed");

                }
            }
        }

        catch (Exception e) {
            testStepFailed("Validate radio button functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();

        }

    }

    public void verifyGridFieldValues(String id, String siteCode, String suppilerNumber, String suppilerName) {
        testStepInfo("[Start]: "+getMethodName());
        int rowindex = 0;
        String tableRowInformation = null;

        try {
            String tables = "table#xpath=//div[@id='" + id + "']";
            WebElement table = findWebElement(tables);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                int tableRowsize = tableRows.size();
                List<String> tableRowData = new ArrayList<String>();
                for (rowindex = 1; rowindex <= tableRowsize; rowindex++) {
                    List<WebElement> tablecolumn = table
                        .findElements(By.xpath(".//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td"));

                    int tablecolumnsize = tablecolumn.size();

                    for (WebElement tablecolumns : tablecolumn) {
                        for (int columnindex = 1; columnindex <= tablecolumnsize; columnindex++) {

                            tableRowInformation = tablecolumns.findElement(By.xpath(
                                "//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + columnindex + "]"))
                                .getText();
                            tableRowData.add(tableRowInformation);

                        }
                        break;
                    }
                    if (tableRowData.contains(siteCode) && tableRowData.contains(suppilerNumber)
                        && tableRowData.contains(suppilerName)) {
                        testStepPassed("SiteCode:" + siteCode + " is displayed");
                        testStepPassed("Suppiler Number:" + suppilerNumber + " is displayed");
                        testStepPassed("Suppiler Name:" + suppilerName + " is displayed");
                    } else if (rowindex == tableRowsize) {
                        if (tableRowData.contains(siteCode) && tableRowData.contains(suppilerNumber)
                            && tableRowData.contains(suppilerName)) {
                            testStepPassed("SiteCode:" + siteCode + " is displayed");
                            testStepPassed("Suppiler Number:" + suppilerNumber + " is displayed");
                            testStepPassed("Suppiler Name:" + suppilerName + " is displayed");
                        } else {
                            testStepFailed("The expected value SiteCode:" + siteCode + ", Suppiler Number:"
                                + suppilerNumber + ", Suppiler Name:" + suppilerName + " is not displayed");
                        }

                    }

                }
            } else {
                testStepFailed("No row may present in the table");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }


    public void verifyDateFieldisDisplayed(String fieldName) {

        String dateField = "Date Field#xpath=//label[text()='" + fieldName
            + "']/..//following-sibling::div//input[@type='date']";
        try {
            if (isElementDisplayed(dateField)) {
                testStepPassed("Date field is Displayed");

            } else {
                testStepFailed("Date field is not Displayed");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());

        }


    }

    public void verifyButtonisDisabledInSM(String fieldLabel, String id) {
        try {
            String buttonPath = "Label input#xpath=//span[@class='glyphicon glyphicon-plus']";

            String buttonDisabled = findWebElement(buttonPath).getAttribute("disabled");
            if (buttonDisabled.equalsIgnoreCase("disabled") || buttonDisabled.equals("true")) {
                testStepPassed(buttonPath + " button is disabled.");
            } else {
                testStepFailed(buttonPath + " button is not disabled.");
                testStepInfo(buttonDisabled + " button is disabled.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Add button functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifyButtonisDisabledInSM() {
        try {
            String buttonPath = "Label input#xpath=//button[@ng-click='vm.insertRow()']";

            String buttonDisabled = findWebElement(buttonPath).getAttribute("disabled");
            String buttonDisabled1 = findWebElement(buttonPath).getAttribute("disabled");
            testStepInfo("buttonDisabled1 value" + buttonDisabled1);
            if (buttonDisabled.equalsIgnoreCase("disabled") || buttonDisabled.equals("true")) {
                testStepPassed(buttonPath + " button is disabled.");
            } else {
                testStepFailed(buttonPath + " button is not disabled.");
                testStepInfo(buttonDisabled + " button is disabled.");
            }
        } catch (Exception e) {
            testStepFailed("Validate Add button functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifyDataIsAlreadyExist(String headerName, String expectedResult, String id, String button) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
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
                        clickOnExistingGridColumn(headerName, expectedResult, id);
                        clickOnConfigurationButton(button, id);
                        testStepPassed("" + actualResult
                            + " is deleted in the list table. So user is allowed to add new Row ");
                        break;
                    }
                }
            } else {
                testStepPassed("No " + expectedResult + " row may have. We can insert new row.");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxStatusTrueInMenuItemAccess(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//label[normalize-space()='Nonconformance Tab Sheet Located in Process Menu Item']/../div/div/label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='"
                + fieldName + "']/div";
            String checkBox1 = "Check Box#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldName
                + "']//span[@class='dx-checkbox-icon']";

            String checkboxs = findWebElement(checkBox).getAttribute("aria-checked");

            if (checkboxs.equals("true")) {
                testStepPassed(fieldName + " checkbox is been defaulting to True");

            } else {
                clickOn(checkBox1);
            }
        } catch (Exception e) {
            testStepFailed("" + fieldName + " Validate checkbox functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
        	JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                .findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();
            testStepInfo("[End]: "+getMethodName());        	
        }
    }

    public void verifyCheckboxStatusFalseInMenuItemAccess(String fieldName) {
        try {
            String checkBox = "Checkbox#xpath=//label[normalize-space()='Nonconformance Tab Sheet Located in Process Menu Item']/../div/div/label[normalize-space()='"
                + fieldName + "']/div";
            String checkBox1 = "Check Box#xpath=//label[normalize-space()='" + fieldName
                + "']//span[@class='dx-checkbox-icon']";
            String checkboxs = findWebElement(checkBox).getAttribute("aria-checked");
            if (checkboxs.equals("false")) {
                testStepPassed(fieldName + " checkbox is been defaulting to false");

            } else {

                clickOn(checkBox1);
                JavascriptExecutor js = (JavascriptExecutor) driver;
                WebElement scrollBar = driver
                    .findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
                js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
                scrollBar.click();

            }
            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                .findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));

            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();

        } catch (Exception e) {
            testStepFailed("Validate checkbox functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void VerifyPage(String text) {
        try {
            String xpath = "Page Title#xpath=//div[@class='modal-header']//h3[contains(text(),'" + text + "')]";
            if (isElementPresent(xpath)) {
                testStepPassed(text + " is successfully launched");
            } else {
                testStepFailed(text + " is not launched");

            }

        } catch (Exception e) {
            testStepFailed(text + " is not found");

        }

    }

    public void verifyPageSubTitle(String title) {
        try {
            String xpath = "Sub Title#xpath=//div[@class='modal-body module-setup']//legend[contains(text(),'" + title
                + "')]";
            if (isElementPresent(xpath)) {
                testStepPassed(title + " is successfully launched");

            } else {
                testStepFailed(title + " is not launched");

            }

        } catch (Exception e) {
            testStepFailed(title + " is not found");
        }

    }

    public void verifyCheckboxDefault() {
        try {
            String checkbox = "Checkbox Xpath#xpath=";
            if (isElementPresent(checkbox)) {
                testStepPassed("Checkbox is present");
                if (isCheckBoxSelected(checkbox)) {
                    testStepPassed("Checkbox default is checked");

                } else {
                    testStepFailed("Chechbox default value is unchecked");
                }
            } else {
                testStepFailed("Checkbox is not present");
            }
        } catch (Exception e) {
            // TODO: handle exception
        }

    }

    public void verifyCheckboxDefaultValueisTrue(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = "Checkbox#xpath=//*[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))= '"+checkboxValue.toLowerCase()+"']/div[@role='checkbox']";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                testStepPassed(checkboxValue + " checkbox is default to true");
            } else {
                testStepFailed(checkboxValue + " checkbox is not default to true");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = "Checkbox#xpath=//*[text()='" + popUpHeaderName + "']/parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))= '"+checkboxValue.toLowerCase()+"']/div[@role='checkbox']";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                testStepPassed(checkboxValue + " checkbox is default to false");
            } else {
                testStepFailed(checkboxValue + " checkbox is not default to false");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void moduleSetUpSingleCheckBoxCheckDM(String popUpHeaderName, String checkboxValue, String action) {
        try {

            String checkbox = "Checking the checkbox #xpath=//h3[text()='" + popUpHeaderName
                + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
            testStepInfo(checkbox);

            if (isCheckBoxSelected(checkbox)) {
                testStepInfo("Checkbox is already selected");

            } else {

                testStepInfo("CheckBox is not selected upto this step");
                clickOn(checkbox);
            }

            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                .findElement(By.xpath("//div[@id='documentManagementModule']//button[text()='" + action + "']"));
            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();

        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void moduleSetUpSingleCheckBoxUnCheckDM(String popUpHeaderName, String checkboxValue, String action) {
        try {

            String checkbox = "Checking the checkbox #xpath=//h3[text()='" + popUpHeaderName
                + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
            testStepInfo(checkbox);

            if (isCheckBoxSelected(checkbox)) {

                clickOn(checkbox);

            } else {

                testStepInfo("Checkbox is already unchecked");

            }

            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                .findElement(By.xpath("//div[@id='documentManagementModule']//button[text()='" + action + "']"));
            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void verifyCheckboxSelected(String popUpHeaderName, String checkboxValue) {
        try {
            String checkbox = "Checking the checkbox #xpath=//h3[text()='" + popUpHeaderName
                + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
            if (isCheckBoxSelected(checkbox)) {
                testStepPassed("Checkbox is selected");
                testStepPassed("No changes happened");

            } else {
                testStepFailed("Checkbox is not selected");
                testStepFailed("Changes reflected");
            }
        } catch (Exception e) {
            testStepPassed("Checkbox is not available");
        }
    }

    public void verifyCheckboxUnSelected(String popUpHeaderName, String checkboxValue) {
        try {
            String checkbox = "Checking the checkbox #xpath=//h3[text()='" + popUpHeaderName
                + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
            if (isCheckBoxSelected(checkbox)) {
                testStepFailed("Checkbox is selected");
                testStepFailed("No changes happened");

            } else {
                testStepPassed("Checkbox is not selected");
                testStepPassed("Changes reflected");
            }

        } catch (Exception e) {
            testStepPassed("Checkbox is not available");
        }
    }

    public void verifyAccessControlSetupFormisDisplayedInIP(String fieldLabel) {
        try {
            String popup = "popup#xpath=//h3[contains(text(),'" + fieldLabel + "')]";
            if (isElementDisplayed(popup)) {
                testStepPassed(fieldLabel + " form is displayed");
            } else {
                testStepFailed(fieldLabel + " form is not displayed");
            }
        } catch (Exception e) {
            testStepPassed("Failed to display the form name");
        }
    }

    public void verifyMenuItemAccessTabPopupGroupNames(String popupMessages) {
        try {
            String popupMessage = "Popup Message#xpath=//legend[text()='" + popupMessages + "']";
            WebElement MenuItemAccesspopup = findWebElement(popupMessage);
            String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
            if (popupMessages.equals(popupMessageMenuItemAccess)) {
                testStepPassed(popupMessages + " is Displayed");
            } else {
                testStepFailed(popupMessages + " is not Displayed");
            }
        } catch (Exception e) {
            testStepPassed("Failed to display the form name");
        }

    }

    public void clickOnCheckbox(String popUpHeaderName, String checkboxValue, String option) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//*[text()='" + popUpHeaderName+ "']/parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxValue.toLowerCase() + "']/div[@aria-checked='" + option+ "']";
            String clickableCheckBox = "Checkbox#xpath=//*[text()='" + popUpHeaderName+ "']/parent::div/..//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))='" + checkboxValue.toLowerCase() + "']/div";
            moveToElement(clickableCheckBox);
            if (!isElementPresent(checkBox)) {
                clickOnElement(clickableCheckBox,false,false);
                testStepPassed(checkboxValue+" checkbox is checked");
            } else {
                testStepPassed(checkboxValue+" already checkbox is selected");
            }
        } catch (Exception e) {
            testStepFailed("Failed to check the checkbox");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void moduleSetUpSingleCheckBox(String contents, String action, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String checkbox = "Checking the checkbox #xpath=//label[normalize-space()='"+contents+"']/..//div[@role='checkbox' and @aria-checked='false']";
            if (isElementPresent(checkbox)) {
                clickOn(checkbox);
                testStepPassed(contents+" checkbox is checked");
            } else {
                testStepFailed(contents+" failed to check checkbox");
//				clickOn(checkbox);
            }
            clickOnConfigurationButton(action,id);

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void moduleSetUpSingleCheckBoxUnCheck(String contents, String action, String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String checkbox = "Checking the checkbox #xpath=//label[normalize-space()='"+contents+"']/..//div[@role='checkbox' and @aria-checked='true']";
            if (isElementPresent(checkbox)) {
                clickOn(checkbox);
                testStepPassed(contents+" checkbox is unchecked");
            } else {
                testStepFailed(contents+" failed to uncheck checkbox");
//				clickOn(checkbox);
            }
            clickOnConfigurationButton(action,id);

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyPage(String pageTitle) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String pageDisplay = "Checking the page content #xpath=//div[@class='modal-header']//h3[text()='"
                + pageTitle + "']";

            if (isElementDisplayed(pageDisplay)) {
                testStepInfo("Page is correct ");
                testStepPassed("The pop up is opened");

            } else {
                testStepInfo("Page is incorrect");
                testStepFailed("No such title exists");

            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Verify Page method failed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyPageTitles(String pageTitle, String id, String action) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String pageDisplay = "Checking the page content #xpath=//div[@class='modal-header']//h5[@class='modal-title text-center']//b[normalize-space()='"
                + pageTitle + "']";

            if (isElementDisplayed(pageDisplay)) {
                testStepInfo("Page name is as expected ");
                testStepPassed("The form up is opened");

            } else {
                testStepInfo("Page is incorrect");
                testStepFailed("No form opened");

            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Verify Page method failed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifymoduleSetUpSingleCheckBoxUnChecked(String contents, String action) {
        try {
            String checkbox = "Checking the checkbox #xpath=//div[@id='correctiveActionModule']//label[normalize-space()='"
                + contents + "']//span[@class='dx-checkbox-icon']";
            testStepInfo(checkbox);

            if (isCheckBoxSelected(checkbox)) {
                testStepInfo("Checkbox is unselected");
                testStepPassed("Checkbox is unselected");

            } else {
                testStepFailed("Checkbox is selected already");

            }

            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                .findElement(By.xpath("//div[@id='correctiveActionModule']//button[text()='" + action + "']"));
            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void innerText(String values) {
        try {

            String titles = "All titles in the page #xpath=//legend[text()='" + values + "']";
            if (isElementDisplayed(titles)) {
                testStepInfo("Page contains this title ");
                testStepPassed("The page contains this title");

            } else {
                testStepInfo("Page doesnt contains this title ");
                testStepFailed("Page doesnt contains this title");

            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void contentTitle(String values1) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String title = " title #xpath=//b[normalize-space()='" + values1 + "']";

            if (isElementDisplayed(title)) {
                testStepInfo("Page contains this title ");
                testStepPassed("The page contains this title");

            } else {
                testStepInfo("Page doesnt contains this title ");
                testStepFailed("Page doesnt contains this title");

            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void personalMasterOptions(String option1, String option2, String option3) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            List<WebElement> options = driver
                .findElements(By.xpath("//div[@id='trainingManagementModule']//div[@class='col-sm-4']//label"));

            int count = options.size();
            System.out.println(count);

            for (int index = 1; index <= count; index++) {
                String lists = "#xpath=(//div[@id='trainingManagementModule']//div[@class='col-sm-4']//label)[" + index
                    + "]";

                System.out.println(lists);
                String list = getText(lists);

                if (list.equals(option1) || list.equals(option2) || list.equals(option3)) {
                    testStepInfo("The option and radio button is present");
                    testStepPassed("Option and radio button is present");

                }

                else {
                    testStepFailed("No such radio button and option is available");
                }

            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void defaultCheckBox(String value2) {
        testStepInfo("[Start]: "+getMethodName());
        WebElement radioButton;
        try {
            String checkbox = "Default radio button is been selected #xpath=//div[@id='trainingManagementModule']//div[@class='col-sm-4']//label[text()='"+value2+"']//input[contains(@class,'ng-not-empty')]";

            if (isElementDisplayed(checkbox)) {
                radioButton = findWebElement(checkbox);
                if (radioButton.isSelected()) {
                    testStepPassed("Default value is been checked");
                }

                else {
                    testStepFailed("Default value is some other value");
                }

            } else {

                testStepFailed("No checkbox is been selected");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void checkBoxOptions(String checkbox1) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String options = "Options #xpath=//h5/child::b[normalize-space()='Training Management Setup']/../parent::div/..//label[normalize-space()='"
                + checkbox1 + "']/div";

            if (!isCheckBoxSelected(options)) {

                testStepPassed("Check box is not selected");

            } else {

                testStepFailed("Checkbox is selected");

            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("checkBoxOptions method failed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void okAndCancelButton(String id, String action) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                .findElement(By.xpath("//div[@id='" + id + "']//button[text()='" + action + "']"));
            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyMenuItemAccessTabPopupGroupheaderName(String popupMessages) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String popupMessage = "Popup Message#xpath=//div[@id='complaintHandlingModule']//legend[normalize-space()= '" + popupMessages + "'] | //h5[text()='" + popupMessages + "']";
            WebElement MenuItemAccesspopup = waitAndGetElementByPresence(popupMessage, 0);
            String popupMessageMenuItemAccess = MenuItemAccesspopup.getText().trim();
            System.out.println(popupMessageMenuItemAccess);
            if (popupMessages.equals(popupMessageMenuItemAccess)) {

                testStepPassed(popupMessages + " is Displayed");
            } else {
                testStepFailed(popupMessages + " is not Displayed");
            }
        } catch (Exception e) {
            testStepFailed("Validate Add button functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyMenuItemAccessTabModulefieldHeaderForAuditManagementSetup(String popupMessages) {
        try {
            int textIter = 0;
            String popupMessage = "Header title#xpath=//div[@id='auditManagementModule']//legend[contains(text(),'"
                + popupMessages + "')]";
//	WebElement MenuItemAccessXpath = findWebElement(menuItemAccessPopup);

            List<WebElement> tabsXpath = findWebElements(popupMessage);
            for (textIter = 0; textIter < tabsXpath.size(); textIter++) {
                String popupMessageMenuItemAccess = tabsXpath.get(textIter).getText().trim();
                if (popupMessageMenuItemAccess.equals(popupMessages)) {

                    testStepPassed(popupMessages + " is Displayed in popup ");
                    break;

                } else {
                    if (textIter == (tabsXpath.size() - 1)) {
                        testStepFailed(popupMessages + " is not Displayed in popup");
                    }
                }

            }
        } catch (Exception e) {
// TODO: handle exception
            testStepFailed(e.getMessage());
        }
    }

    public void verifyGTSetupFormisDisplayed(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String popup = "popup#xpath=//legend[contains(text(),'" + fieldLabel + "')]";
        if (isElementDisplayed(popup)) {
            testStepPassed(fieldLabel + " form is displayed");
        } else {
            testStepFailed(fieldLabel + " form is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGTSetupFormHeaderisDisplayed(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String popup = "popup#xpath=//div[@id='gageAndToolModule']//h3[contains(text(),'" + fieldLabel + "')]";
        if (isElementDisplayed(popup)) {
            testStepPassed(fieldLabel + " form is displayed");
        } else {
            testStepFailed(fieldLabel + " form is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGTCheckboxDefaultValueisTrue(String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = "Checkbox#xpath=//div[@id='gageAndToolModule']//label[normalize-space()='" + checkboxValue
            + "']/div[@role='checkbox']";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("true")) {
                moveToElement(checkbox);
                testStepPassed(checkboxValue + " checkbox is default to true");
            } else {
                moveToElement(checkbox);
                testStepFailed(checkboxValue + " checkbox is not default to true");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyGTCheckboxDefaultValueisFalse(String popUpHeaderName, String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = "Checkbox#xpath=//h3[text()='" + popUpHeaderName
            + "']/parent::div/..//label[normalize-space()='" + checkboxValue + "']/div[@role='checkbox']";
//String checkbox ="Checkbox#xpath=//div[@id='gageAndToolModule']//label[normalize-space()='"+ checkboxValue +"']/div[@role='checkbox']";
        try {
            String check = findWebElement(checkbox).getAttribute("aria-checked");
            if (check.equalsIgnoreCase("false")) {
                moveToElement(checkbox);
                testStepPassed(checkboxValue + " checkbox is default to false");
            } else {
                moveToElement(checkbox);
                testStepFailed(checkboxValue + " checkbox is not default to false");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void movetotop(String fieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String Button = "popup#xpath=//legend[contains(text(),'" + fieldLabel + "')]";
            moveToElement(Button);
            moveToElement(Button);
            testStepPassed("moved to " + fieldLabel + " ");

        }

        catch (Exception e) {
            testStepFailed("Not moved to ok ");
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void deleteTablerecord(String data) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String ele = "table record#xpath=//div[@id='loginIdSupplierAccessGridContainer']//table//tbody//tr//td[text()='"+ data + "']";
// String ele1="table
// record#xpath=//div[@id='loginIdSupplierAccessGridContainer']//table//tbody//tr//td[text()='"+data1+"']";
//			clickOn(ele);
            clickOnElement(ele,true,false);
            clickOn(remove_tablerecord);
            /*
             * if(isElementDisplayed(ok)) { clickOn(ok);
             * testStepPassed("Succesfully clicked on pop up OK button"); //clickOn(ele1);
             *
             * }
             */

            clickOnSpecialElement(saveIcon);
            waitForLoadingSpinner();
        }

        catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnOK() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(ok_btn);
            testStepPassed("Succesfully clicked on Ok button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnInActiveCheckboxtoMakeActive(String fieldName) {

        try {

            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[contains(@class,'ng-not-empty')]";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("false")) {
                clickOn(checkBox);
            }

        } catch (Exception e) {
            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[contains(@class,'ng-not-empty')]";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("true")) {
                testStepInfo("Already Checkbox is checked");
            }

        }
    }

    public void verifyDataAddedInGrid(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        int index = 1;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader1, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id
                        + "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals("")) {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                + index + "]//td[" + coloumnheaderIndex + "]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    } else if (actualResult.equals(expectedResult)) {
                        testStepPassed("Data added to the grid successfully");
                        break;
                    } else {
                        index++;
                    }
                }
            } else {
                testStepFailed("No row may be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonPopupButton(String popupText, String value) {

        String button = "" + value + " button#xpath=//div[contains(text(),'" + popupText
            + "')]//following-sibling::div//button[@title='" + value + "']";

        if (isElementDisplayed(button)) {
            clickOnSpecialElement(button);
            testStepPassed("Pop up with desired text and button found and clicked on the " + value + " button.");
        } else {
            testStepFailed("Pop up with desired text and button could not be found.");
        }
    }

    public void verifyDataAddedNotInGrid(String headerName, String expectedResult, String id) {
        // String columnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    // columnField = "
                    // Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals("")) {

                        testStepPassed("Inactive data not present in grid containing table successfully");
                    } else {
                        testStepFailed("Inactive data present in grid containing table");
                    }

                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void enterText(String fieldName, String value) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='" + fieldName + "']/parent::div/input";
            clickOn(textEnter);
            typeIn(textEnter, value);
            String txt_value = driver.findElement(By.xpath("//label[text()='" + fieldName + "']/parent::div/input"))
                .getAttribute("value");
            if (txt_value.equalsIgnoreCase(value)) {
                testStepPassed("Successfully text entered in '" + fieldName + "' ");

            } else {
                testStepFailed("Not entered data in '" + fieldName + "' field");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnActiveCheckboxtoMakeInactive(String fieldName) {
        try {

            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[contains(@class,'ng-not-empty')]";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("true")) {
                clickOnElement(checkBox, false, true);
            }

        } catch (Exception e) {
            String checkBox = " Checkbox#xpath=//label[normalize-space(text()) ='" + fieldName
                + "']/..//div[contains(@class,'ng-not-empty')]";
            String activeCheckbox = findWebElement(checkBox).getAttribute("aria-checked");

            if (activeCheckbox.equals("false")) {
                testStepInfo("Already Checkbox is unchecked");
            }

        }

    }

    public void verifyCheckboxDefaultingtoFalse(String fieldName) {

        try {

            String checkbox = "Checkbox#xpath=//h3[text()='Audit Management Setup']/parent::div/..//label[normalize-space()='"
                + fieldName + "']/div[@role='checkbox']";

            String checkboxs = findWebElement(checkbox).getAttribute("aria-checked");

            if (checkboxs.equals("false")) {
                testStepPassed(fieldName + " checkbox is been defaulting to False");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to false");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void verifytextBoxdata1(String inputFieldLabels, String expectedResult) {

        try {
            String inputFieldvalues = driver.findElement(By.xpath("//label[text()='" + inputFieldLabels
                + "']/parent::div//following-sibling::div//input[contains(@class,'ng-touched ng-not-empty')"))
                .getAttribute("value");

            if (expectedResult.equalsIgnoreCase(inputFieldvalues)) {
                testStepPassed("" + inputFieldvalues + " is displayed in " + inputFieldLabels + "");
            } else {
                testStepFailed("" + inputFieldvalues + " is not displayed in " + inputFieldLabels + "");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to verify text box data");
        }
    }

    public void clickOnLoginIdExistingRow(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {

            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader2, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader2, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                        + rowindex + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow
                        .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]//td[" + coloumnheaderIndex + "]"))
                        .getText();
                    if (actualResult.equals(expectedResult)) {
                        clickOn(ColumnField);

// wait(5);
                        /*
                         * Actions action = new Actions(driver); WebElement ele =
                         * driver.findElement(By.xpath("//div[@id='"+id+
                         * "']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+
                         * coloumnheaderIndex+"]")); action.doubleClick(ele).build().perform();
                         */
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
        testStepInfo("[End]: "+getMethodName());
    }

    public void loginIdMultiClickcheckbox(String newLoginId) {
        testStepInfo("[Start]: "+getMethodName());
        String newId = "New Id #xpath=//td[text()='" + newLoginId + "']/..//td[@aria-selected='false']";

        try {
            if (!isCheckBoxSelected(newId)) {
                clickOn(newId);
                testStepPassed("succesfully multi checked the " + newLoginId + " checkbox");
            } else {
                testStepPassed("" + newLoginId + " checkbox is unchecked");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("failed to locate " + newLoginId + " check box");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void selectDropdownMenu(String fieldName) {

        String dropdownXpath = "Dropdown Box value " + fieldName
            + "#xpath=//input[@id='dx-col-478'] /parent::div/parent::div//input[@value='" + fieldName + "']";
        clickOn(dropdownXpath);
    }

    public void selectOverallDropdownMenu(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownXpath = "Dropdown Box value " + fieldName
                + "#xpath=//div[@id='pageContent']//select//option[text()='" + fieldName + "']";
            clickOn(dropdownXpath);
            testStepPassed("Overall dropdown value is selected");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnButton(String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//button[normalize-space(text())='" + buttonName
                + "']";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
                testStepPassed("[" + buttonName + "]is available and displayed in the page");
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnMassUpdateCheckbox(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBoxXpath = "Dropdown Box#xpath=//label[text()='" + fieldName
                + "']/parent::div//div[@role='checkbox']";
            clickOn(checkBoxXpath);
            testStepPassed("Click on mass update checkbox");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnLoginIdTabs(String titleName, String id) {
        testStepInfo("[Start]: "+getMethodName());
        String tabXpath = "" + titleName + " tab#xpath=//div[@id='" + id + "']//a[normalize-space()='" + titleName
            + "'] ";
        if (isElementDisplayed(tabXpath)) {
            clickOn(tabXpath);
            testStepPassed("" + titleName + " tab is clicked");
        } else {
            testStepFailed("" + titleName + " tab is not clicked");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnDepartmentQuery(String titleName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String buttonXpath = "" + titleName + " Button#xpath=//label[text()='" + titleName
                + "']/parent::div/following-sibling::div//span";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
                testStepPassed("" + titleName + " button is clicked");
            } else {
                testStepFailed("" + titleName + " button is not clicked");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void popUp() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String popUpText = "Pop up box #xpath=//h5[normalize-space()='Access Control Business Unit History']";
            String okButton = "Clicking on Ok Button in the pop up #xpath=//div[@class='modal-dialog modal-lg']/div[@class='modal-content']/div[@class='modal-footer']/button[1]";
            if (isElementDisplayed(popUpText)) {
                clickOn(okButton);
                testStepPassed("Ok button in the pop up box is clicked");
            } else {

                testStepFailed("No pop up box is present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCurrentyBusinessUnitTabFieldLabels1(String fieldLabelName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String fieldLabel = "field label locator #xpath=//label[@title='" + fieldLabelName + "']";

            if (isElementDisplayed(fieldLabel)) {

                testStepPassed(fieldLabelName + " field label is displayed in the current business unit tab");
            } else {

                testStepFailed(fieldLabelName + " field label is not displayed in the current business unit tab");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyDefaultPasswordRevalidation1(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String fieldContent = "field label locator #xpath=//label[@title='Password Revalidation Time(seconds)']/../following-sibling::div/input[contains(@class,'ng-valid ng-not-empty')]";

            if (isElementDisplayed(fieldContent)) {
                testStepPassed("Default password is displayed as zero.");
            } else {
                testStepFailed("Default password is not displayed as zero.");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyCheckboxDefaultingtoFalse1(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/preceding-sibling::div";

            if (!isCheckBoxSelected(checkBox)) {

                testStepPassed(fieldName + " checkbox is been defaulting to False");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to false");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyLoginIdInputFieldValue(String fieldName, String loginID) {
        String fieldPath = "Label input#xpath=//div[@id='reporting']//label[text()='" + fieldName + "']/../input";
        try {
            String fieldValue = findWebElement(fieldPath).getAttribute("value");

            if (fieldValue.equals(loginID)) {
                testStepPassed(fieldName
                    + " field is re-populating the same values should the user return to the query tab without leaving the Login ID page. And the value is:"
                    + fieldValue);
            } else {
                testStepFailed(fieldName
                    + " field is not re-populating the same values should the user return to the query tab without leaving the Login ID page. And the value is:"
                    + fieldValue);
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void validateColumnDetailsMenuItemAccess() {
        testStepInfo("[Start]: "+getMethodName());
        String tableRows = "Table Row#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]";
        int index = 1;
        try {

            List<WebElement> fieldRows = findWebElements(tableRows);

            for (WebElement tableRow : fieldRows) {
                String tableColumns = " Table Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                    + index + "]//td";
                List<WebElement> fieldColumns = findWebElements(tableColumns);
                int columnIndex = 1;

                for (WebElement tableColumn : fieldColumns) {
                    String tableCells = " Table Column#xpath=//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')]["
                        + index + "]//td[" + columnIndex + "]";
                    String fieldValues = findWebElement(tableCells).getText().trim();
                    if (fieldValues.equals("")) {
                        WebElement scrollBar = driver.findElement(
                            By.xpath("//div[@id='tab_identification']//tr[contains(@class,'dx-data-row')][" + index
                                + "]//td[" + columnIndex + "]"));
                        ((JavascriptExecutor) driver).executeScript(
                            "arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});",
                            scrollBar);
                        fieldValues = findWebElement(tableCells).getText().trim();
                        testStepPassed(fieldValues + " is displayed in grid");

                    } else {
                        testStepPassed(fieldValues + " is displayed in grid");
                    }
                    columnIndex++;
                }
                index++;
                fieldRows = findWebElements(tableRows);
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyListofDetaisDisplayed() {
        try {

            List<WebElement> tableRows = getTableRows(tbl_accessControlTable, tableRow);

            if (!tableRows.isEmpty()) {
                testStepPassed("Data is present in the grid");
            } else {
                testStepFailed("data is not present in the grid");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void QueryinLoginIdPage(String fieldName) {
        String button = " Query #xpath=//label[text()='" + fieldName + "']/..//span";

        try {
            if (isElementDisplayed(button)) {

                clickOn(button);
                testStepPassed("" + fieldName + " is available and clicked");
            } else {
                testStepFailed("" + fieldName + " is not available");
            }

        } catch (Exception e) {
            testStepFailed("" + fieldName + " is not available in the page");
            e.printStackTrace();

        }
    }

    public void clickQueryInFindPage(String id, String fieldName) {

        try {
            String button = "Query button in Department Number #xpath=//div[@id='" + id + "']//button[text()='"
                + fieldName + "']";
            clickOn(button);
        }

        catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickQueryInFindCustomerPage(String fieldName) {
        String button = "Query button in Department Number#xpath=//h5[text()='" + fieldName
            + "']/following::div//div[@id='findCustomerQuery']//div//div//button[text()='Query']";

        try {
            if (isElementDisplayed(button)) {

                clickOn(button);
                testStepPassed("" + fieldName + " is available");
            } else {
                testStepFailed("" + fieldName + " is not available");
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickQuerySupplierInFindPage(String fieldName) {

        try {
            String button = "Query button in Department Number #xpath=//div[@id='findSupplierQuery']//button[text()='"
                + fieldName + "']";
            clickOn(button);
        }

        catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickonDepartmentQueryCancel() {
        try {
            clickOn(query_cancel);
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickonSupplierQueryCancel() {
        try {
            clickOn(querySupplier_cancel);
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickonSecurityQueryCancel() {
        try {
            clickOn(querySecurity_cancel);
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickonCountryQueryCancel() {
        try {
            clickOn(queryCountry_cancel);
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void clickonProjectQueryCancel() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(queryProject_cancel);
            testStepPassed("Successfully clicked on cancel button");
        } catch (Exception e) {
            testStepFailed("Unable to click on cancel button");
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickonCustomerQueryCancel() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(queryCustomer_cancel);
            testStepPassed("Successfully clicked on cancel button");
        } catch (Exception e) {
            testStepFailed("Unable to click on cancel button");
            e.printStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void isReadOnly(String FieldName) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            WebElement e = driver
                .findElementByXPath("//label[normalize-space()='" + FieldName + "']/../../div//input");
            if (e.getAttribute("readonly").contains("true"))
                testStepPassed(" field is read only ");
            else
                testStepFailed(" field is not read only ");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("isReadOnly method failed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnExistingGridColumnI1(String headerName, String expectedResult, String id, String type) {
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);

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
                    if (!actualResult.contains(" ")) {
                        clickOn(ColumnField);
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

    public void listData() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            List<WebElement> row = driver
                .findElements(By.xpath("//tr[contains(@class,'dx-row dx-data-row dx-column')]"));
            int rows = row.size();
            System.out.println(rows);

            if (rows >= 1) {
                testStepPassed("Grid contains values in  List");

            } else {

                testStepFailed("Grid doesnt have any values");

            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void queryOkButton() {
        try {
            clickOn(okButton);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void singlerInsert(String action) {
        try {

            String button = "selecting the button #xpath=//button[@class='btn btn-default' and @title='" + action
                + "']";
            clickOn(button);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void countryCodeInsert(String countrycodedata) {
        try {

            String countryCode = "Entering the country code #xpath=//div[@id='countryCodeExportRelListGridContainer']//div[@class='dx-texteditor-container']/input[@role='textbox']";
            typeIn(countryCode, countrycodedata);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void actionButtons(String actions1) {
        try {

            String actions ="selecting the required actions #xpath=//button[@title='"+actions1+"']/i";
            clickOn(actions);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void partNumberInsert(String value) {
        try {

            String insert="Entering the values in the textbox #xpath=//div[contains(@class,'uppercase dx-textbox')]/div/input";
            typeIn(insert, value);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void insertMultiple() {
        try {

            String insertMultiple = "clicking on insert multiple button #xpath=//button[text()='Insert Multiple']";
            clickOn(insertMultiple);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }


    public void popUpActionButton(String actionField, String id) {
        try {

            String action = "Selcting the options #xpath=//div[@id='" + id + "']//button[@title='" + actionField + "']";
            clickOn(action);
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void elementPresent(String fieldName) {
        try {

            String label = "Checking the pop up label #xpath=//h5[normalize-space()='" + fieldName + "']";
            if (isElementDisplayed(label)) {
                testStepPassed("The pop up label header is present");

            } else {
                testStepFailed("The pop up label header is not present");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }


    public void borderText(String title) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String borderText = "Checking for the Bordered group label #xpath=//legend[normalize-space()='" + title
                + "']";
            if (isElementDisplayed(borderText)) {
                testStepInfo("The label is available");
                testStepPassed("Bordered group label text in the company tab is available");
            } else {
                testStepInfo("The label is not available");
                testStepPassed("Bordered group label text in the company tab is not available");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("border text method failed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void exceededNumberCheckbox() {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String checkbox = "checking for the Lock Users Out if Maximum Number of Users is Exceeded checkbox is default to false #xpath=//label[normalize-space()='Lock Users Out if Maximum Number of Users is Exceeded']/../input[@type='checkbox' and contains(@class,'ng-valid ng-empty')]";
            if (isElementDisplayed(checkbox)) {
                testStepInfo("Checkbox is default to false");
                testStepPassed("Lock Users Out if Maximum Number of Users is Exceeded checkbox is default to false");
            } else {
                testStepInfo("Checkbox is default to false");
                testStepPassed(
                    "Lock Users Out if Maximum Number of Users is Exceeded checkbox is not default to false");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("exceededNumberCheckbox method failed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void moduleCheckBox(String label) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String checkboxInput = "Checking for the input value #xpath=//label[normalize-space()='" + label
                + "']/..//input[@type='checkbox' and contains(@class,'ng-valid ng-not-empty')]";
            if (isElementDisplayed(checkboxInput)) {
                testStepInfo("check Box is present");
                testStepInfo("check Box is checked for the label");
                testStepPassed("Checkbox is selected");
            } else {
                testStepInfo("CheckBox is not selected");
                testStepPassed("Checkbox is not selected by default");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("moduleCheckBox method failed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void gridTextCheck(String labelname) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String labelCheck = "Checking the lable in the grid #xpath=//div[contains(@class,'dx-datagrid-text-content') and normalize-space()='"
                + labelname + "']";
            System.out.println(labelCheck);
            if (isElementDisplayed(labelCheck)) {
                testStepInfo("The label is available in the grid");
                testStepPassed("The label is available in the grid");
            } else {
                testStepInfo("The label is not available in the grid");
                testStepFailed("The label is not available in the grid");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("gridTextCheck method failed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void gridContentCheck(String Gridlabel, String GridlabelContent) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String updatedlabelandContent = "Checking #xpath=//td[normalize-space()='" + Gridlabel
                + "']/following-sibling::td[normalize-space()='" + GridlabelContent + "']";
            String text = getText(updatedlabelandContent);
            System.out.println(text);
            if (updatedlabelandContent.contains(text)) {
                if (isElementDisplayed(updatedlabelandContent)) {
                    testStepInfo("The grid value and its content are  available");
                    testStepPassed("The description and the module are available");
                } else {
                    testStepInfo("The grid value and its content are not available");
                    testStepPassed("The description and the module are note available");
                }
            }
            else {
                testStepInfo("No module or descriptions are available");
                testStepFailed("No module or descriptions are available");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("gridContentCheck method failed");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void isReadOnly(String id, String field) {
        testStepInfo("[Start]: "+getMethodName());
        WebElement e = driver.findElementByXPath("//input[@id='" + id + "']");
        try {
            if (e.getAttribute("disabled").contains("true"))
                testStepPassed(field + " field is read only ");
            else
                testStepFailed(field + " field is not read only ");
        } catch (Exception es) {
            try {
                if (e.getAttribute("readonly").contains("true"))
                    testStepPassed(field + " field is read only ");
                else
                    testStepFailed(field + " field is not read only ");
            } catch (Exception ef) {
                ef.printStackTrace();
            }
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void readOnly(String fieldname) {
        testStepInfo("[Start]: "+getMethodName());
        WebElement e = driver.findElementByXPath("//label[normalize-space()='" + fieldname + "']/../..//input");
        try {
            if (e.getAttribute("disabled").contains("true")) {
                testStepPassed(" field is read only ");
            } else {
                testStepFailed(" field is not read only ");
            }
        } catch (Exception ex) {
            try {
                if (e.getAttribute("readonly").contains("true")) {
                    testStepPassed(" field is read only ");
                } else {
                    testStepFailed(" field is not read only ");
                }
            } catch (Exception ed) {
                testStepFailed(ed.getMessage());
            }
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyNumber(String fieldname) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            WebElement e = driver
                .findElementByXPath("//label[normalize-space()='" + fieldname + "']/../..//input");
            if (e.getAttribute("type").contains("text")) {

                testStepPassed(" Field contains number values ");
                String text = e.getText();
                System.out.println(text);
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void actionBusinessUnit(String actionfieldname) {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String action = "Selecting the appropriate menu #xpath=//button[@title='" + actionfieldname + "']";
            clickOn(action);
            waitForLoadingSpinner();
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void businessUnit() {
        try {
            String dropdown = "Pop up drop down selection #xpath=//option[@label='MASTER']/..";

            selectFromDropdown(dropdown, "MASTER");

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void verifyReadOnlyBusinessUnit() {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String readyOnly = "Checking the field is readonly or not #xpath=//label[@title='Master Business Unit']/../following-sibling::div/select";
            String button = "clicking cancel button in the pop up #xpath=//div[@id='buCreateModal']//button[@title='Cancel']";
            String input = getAttributeValue(readyOnly, "disabled");
            if (input.contains("true")) {
                testStepPassed("The field is disabled");
            } else {
                testStepFailed("The field is not disabled");
            }
            clickOn(button);
            waitForLoadingSpinner();
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyCheckboxDefaultingtoFalse2(String fieldName) {
        try {
            String checkbox = "Checkbox#xpath=//label[@title='Allow Access to Current Business Unit']/parent::div/div";

            String checkboxs = findWebElement(checkbox).getAttribute("aria-checked");

            if (checkboxs.equals("false")) {
                testStepPassed(fieldName + " checkbox is been defaulting to False");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to false");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void cancelButtonClicking() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String form="Checking for data in the form #xpath=//div[@id='customerListGridContainer']//span[normalize-space(text())='No data']";

            List<WebElement> rowscount= driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
            int rowlist = rowscount.size();
            System.out.println(rowlist);
            String cancel="Clicking on cancel button #xpath=//div[@id='findCustomerQueryResult']//button[@title='Cancel']";

            if(rowlist==0) {


                if (isElementPresent(form)) {
                    clickOn(cancel);

                }

            } else {clickOnOkButtonForFindProject("findCustomerQueryResult", "Ok");
            }


        }catch (Exception e) {

            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }
    public void verifytextBoxdata2(String inputFieldLabels, String expectedResult) {

        try {
            String inputFieldvalues = "Getting the value #xpath=(//label[normalize-space(text())='Description']/following::div)[13]/input";

            String value =getAttributeValue(inputFieldvalues, "value");

            if (expectedResult.equalsIgnoreCase(value)) {
                testStepPassed("" + value + " is displayed in " + inputFieldLabels + "");
            } else {
                testStepFailed("" + value + " is not displayed in " + inputFieldLabels + "");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void verifyCheckboxDefaultingtoTrueI1(String fieldName) {

        try {
            String checkBox = "Checkbox#xpath=//label[contains(text(),'" + fieldName + "')]/preceding-sibling::div";

            if (isCheckBoxSelected(checkBox)) {

                testStepPassed(fieldName + " checkbox is  default to true");
            } else {
                testStepFailed(fieldName + " checkbox is not been defaulting to true");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void enterDateinInputBox(String fieldName, String inputValues, String id) {
        boolean flag = false;
        try {
            String[] date = inputValues.split("/");
            for (int index = 0; index < date.length; index++) {
                // typeIn(fieldLabel, date[index]);
                String dataInputField = fieldName+" inputfield#xpath=(//div[@id='"+id+"']//label[text()='"+fieldName+"']/..//following-sibling::div//input)[1]";
                WebElement dateField = driver.findElement(By.xpath("(//div[@id='" + id + "']//label[text()='" + fieldName+ "']/..//following-sibling::div//input)[1]"));
                if(isElementDisplayed(dataInputField)) {
                    dateField.sendKeys(date[index]);
                    dateField.sendKeys(Keys.ENTER);
                    flag = true;
                }else {
                    flag = false;
                    break;
                }
            }

            if(flag) {
                testStepPassed(inputValues+" date is typed in "+fieldName+" input field");
            }else {
                testStepFailed(inputValues+" date is not typed in "+fieldName+" input field");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }


    }

	/*public void verifyFailedLoginCount(String fieldValue) {
		try {
			String inputField = ""+fieldValue+" input field//label[text()='"+fieldValue+"']/parent::div/following-sibling::div/input";
			String inputFieldValue = getAttributeValue(inputField, "value");
			int fieldValues = Integer.parseInt(inputFieldValue);
			if(fieldValues > 0) {
				testStepPassed(""+fieldValue+" value is "+fieldValues+"");
			}
			else {
				testStepFailed(""+fieldValue+" value is 0");
			}
		} catch (Exception e) {
			testStepFailed(fieldValue+" input field is not present");
		}
	}*/


    public void verifypopupisDisplayed(String fieldLabel) {
        try {
            String popup =fieldLabel+" popup#xpath=//div[normalize-space(text())='"+fieldLabel+"']";
            if (isElementDisplayed(popup)) {
                testStepPassed(fieldLabel + " popup is displayed");
            } else {
                testStepFailed(fieldLabel + " popup is not displayed");
            }

        } catch (Exception e) {
            testStepFailed(fieldLabel + " popup is not present");
        }

    }

    public void clickonSaveorCancel(String id, String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldNames = "button#xpath=//div[@id='" + id + "']//button[@title='" + fieldName + "']";
        try {
            WebElement tableXpath = findWebElement(fieldNames);

            if (tableXpath.isEnabled()) {
                clickOn(fieldNames);
            } else {
                clickOn(fieldNames);
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void clickOnUploadAttachment() {
        try {
            String uploadAttachmentButton = "Upload Button #xpath=//div[@id='reporting']//button[@id='attachment-management']";
            clickOnSpecialElement(uploadAttachmentButton);
        } catch (Exception e) {
            testStepFailed("Button is not visible");
        }
    }

    public void RemoveImage(String imageName, String radioButtons) {
        try {
            String image = "Image #xpath= //button[@title='"+imageName+"']";
            String radioButton = radioButtons+" radio button#xpath=//label[normalize-space()='"+radioButtons+"']/../input[@type='radio']";
            String OkButton = "Ok Button#xpath=//label[text()='User Signature Image']/parent::div//fieldset//button[normalize-space()='Ok']" ;
            String ConformOkButton  = "Ok Button#xpath=//label[text()='User Signature Image']/parent::div//div[@aria-labelledby='attachment-management']//button[normalize-space()='Ok']";

            if(isElementPresent(image)) {
                clickOnSpecialElement(radioButton);
                clickOnSpecialElement(OkButton);
                waitTime(2);
                clickOnSpecialElement(ConformOkButton);
            }
            else {
                testStepFailed("No any Image is Present");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }


    public void uploadImage(String radioButtons) {
        try {
            String radioButton = radioButtons+" radio button#xpath=//label[normalize-space()='"+radioButtons+"']/../input[@type='radio']";
            String OkButton = "Ok Button#xpath=//label[normalize-space()='User Signature Image']/parent::div//fieldset/span/button[normalize-space()='Ok']" ;

            if(isElementPresent(radioButton)) {
                clickOnSpecialElement(radioButton);
                waitTime(5);
                clickOnSpecialElement(OkButton);
                String currentDirectory = System.getProperty("user.dir");
                Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
                    + currentDirectory + "\\ToUpload\\indium_software.png");
                p.waitFor();
            }
            else {
                testStepFailed("Unable to locate the image");
            }

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }
    public void validateLoginIDLabelisDisplayed(String labelName) {
        try {
            String label = "Input field#xpath=//div[@id='reporting']//label[normalize-space(text()) ='" + labelName + "']";

            if (isElementDisplayed(label)) {
                moveToElement(label);
                testStepPassed(labelName + "  is displayed.");
            } else {
                testStepFailed(labelName + " is not displayed.");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void verifyUserSignatureImageRelationshipWithButton(String buttonName) {

        String buttonNameXpath = "" + buttonName
            + " Button#xpath=//label[normalize-space(text()) ='User Signature Image']/parent::div//button[@title='"+buttonName+"']";
        String buttonTitleXpath = "" + buttonName
            + " Button#xpath=//label[normalize-space(text()) ='User Signature Image']/parent::div//button[@title='"+buttonName+"']";
        if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
            testStepPassed("[" + buttonName + "] button is available in User Signature Image");
        } else {
            testStepFailed("[" + buttonName + "] button is not available in User Signature Image");
        }
    }

    public void clickOnCountryCodeAuditTrailButton(String fieldLabel,String buttonName) {
        try {
            String button = buttonName+" button#xpath=//label[text()='"+fieldLabel+"']/parent::div//button[text()='"+buttonName+"']";
            clickOnSpecialElement(button);
        } catch (Exception e) {
            testStepFailed(buttonName+" is not displayed.");
        }
    }

    public void enterDatainSearchBox(String headerName, String inputValue) {
        testStepInfo("[Start]: "+getMethodName());
        String tableID = null;
        try {
            tableID = tableIDGetter();
            String table = "table#xpath=//div[@id='"+tableID+"']";
            int coloumnDataIndex = getTableColumnIndexs(tableID,table, tableHeader,headerName);
            String searchBox = headerName+" Search box#xpath=//div[@id='"+tableID+"']//td["+coloumnDataIndex+"]//input[@type='text']";
            if(isElementDisplayed(searchBox)) {
                typeIn(searchBox, inputValue);
            }
            else {
                testStepFailed(searchBox+" : "+inputValue+" fieldvalue is not typed ");
            }
        } catch (Exception e) {
            testStepFailed(headerName+" searchbox is not displayed");
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void enterDatainPopupSearchBox(String headerName,String popupHeaderName, String inputValue) {
        String tableID = null;
        try {
            tableID = PopupTableIDGetter(popupHeaderName);
            String table = "table#xpath=//div[@id='"+tableID+"']";
            int coloumnDataIndex = getTableColumnIndexs(tableID,table, tableHeader,headerName);
            String searchBox = headerName+" Search box#xpath=//div[@id='"+tableID+"']//td["+coloumnDataIndex+"]//input[@type='text']";
            if(isElementDisplayed(searchBox)) {
                typeIn(searchBox, inputValue);
            }
            else {
                testStepFailed(searchBox+" : "+inputValue+" fieldvalue is not typed ");
            }
        } catch (Exception e) {
            testStepFailed(headerName+" searchbox is not displayed");
        }

    }

    public void enterDatainDateSearchBox(String headerName, String popupHeaderName) {
        String currentDate = null;
        String tableID = null;
        try {
            tableID = PopupTableIDGetter(popupHeaderName);
            String table = "table#xpath=//div[@id='"+tableID+"']";
            int coloumnDataIndex = getTableColumnIndexs(tableID,table, tableHeader,headerName);
            String searchBox = headerName+" Search box#xpath=//div[@id='"+tableID+"']//td["+coloumnDataIndex+"]//input[@type='text']";
            if(isElementDisplayed(searchBox)) {
                Date date = new Date();
                String strDateFormat = "M/d/yyyy";
                DateFormat dateFormat = new SimpleDateFormat(strDateFormat);
                currentDate= dateFormat.format(date);
                typeIn(searchBox, currentDate);
            }
            else {
                testStepFailed(searchBox+" : "+currentDate+" fieldvalue is not typed ");
            }
        } catch (Exception e) {
            testStepFailed(headerName+" searchbox is not displayed");
        }

    }

    public void verifyLoginIDisNotPresentInList(String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String tableID = null;
        String table = null;
        try {
            tableID = tableIDGetter();
            table = "Table#xpath=//div[@id='"+tableID+"']";
            int coloumnheaderIndex = getTableColumnIndexs(tableID, table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                int rowindex = getTableRowIndexs(tableID, tableHeader, headerName, expectedResult);
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='"+tableID+"']//div[@class='dx-scrollable-wrapper']//tr["+rowindex+"]//td["+ coloumnheaderIndex + "]")).getText();
                    if (!actualResult.equals(expectedResult)) {
                        flag = true;
                    }

                    else {
                        flag = false;
                        break;
                    }
                }
            }
            else {
                testStepFailed("No Row is Present in Grid");
            }
            if (flag) {
                testStepPassed(expectedResult + " is not displayed in Grid.Based on this the inactive ID is not shown in active login ID ");
            }
            else {
                testStepFailed(expectedResult + " is displayed in Grid.Based on this the inactive ID is shown in active login ID ");

            }


        } catch (Exception e) {
            testStepFailed("Validate "+headerName+" functionality failed.ERROR :" + e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyLoginIDisPresentInList(String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;
        String actualResult = null;
        String tableID = null;
        String table = null;
        try {
            tableID = tableIDGetter();
            table = "Table#xpath=//div[@id='"+tableID+"']";
            int coloumnheaderIndex = getTableColumnIndexs(tableID, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(tableID, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='"+tableID+"']//div[@class='dx-scrollable-wrapper']//tr["+rowindex+"]//td["+ coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals(expectedResult)) {
                        flag = true;
                        break;
                    }

                    else {
                        flag = false;
                    }
                }
            }
            else {
                testStepFailed("No Row is Present in Grid");
            }
            if (flag) {
                testStepPassed(expectedResult + " is displayed in Grid.Based on this the Security Group Login ID List tab shall display a grid listing each user associated to the selected security group");
            }
            else {
                testStepFailed(expectedResult + " is displayed not in Grid.Based on this the Security Group Login ID List tab shall not display a grid listing each user associated to the selected security group");

            }


        } catch (Exception e) {
            testStepFailed("Validate "+headerName+" functionality failed.ERROR :" + e.getMessage());
            e.getStackTrace();
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void selectFromPasswordRequirementDropDown(String optionName, String dropdownValue) {
        testStepInfo("[Start]: "+getMethodName());
        String dropdown = "project access dropdown#xpath=//label[text()='"+optionName+"']/parent::div/following-sibling::div/select";
        try {

            selectFromDropdown(dropdown, dropdownValue);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void verifyRecordIsInserted(String headerName, String expectedResult) {
        testStepInfo("[Start]: "+getMethodName());
        String actualResult = null;
        String tableID = tableIDGetter();
        boolean flag = false;
        List < WebElement > tableRows = null;
        try {
            String table = "Grid Table#xpath=//div[@id='"+tableID+"']";
            int coloumnheaderIndex = getTableColumnIndexs(tableID, table, tableHeader, headerName);
            tableRows = getTableRows(table,tableRow);
            if (!tableRows.isEmpty()) {
                int tableRowSize = tableRows.size();
                for (int rowIndex =1;rowIndex<=tableRowSize;rowIndex++) {
                    String GridRow = "Table Row#xpath=//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')][" + rowIndex + "]/td[" + coloumnheaderIndex + "]";
                    actualResult = findWebElement(GridRow).getText().trim();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("User can allow to insert "+expectedResult+" new record.");
                        flag = true;
                        break;

                    } else {
                        moveToElement(tableRow);
                        tableRows = getTableRows(table,tableRow);
                        flag = false;
                        actualResult = findWebElement(GridRow).getText().trim();
                        if (actualResult.equals(expectedResult)) {
                            testStepPassed("User can allow to insert "+expectedResult+" new record.");
                            flag = true;
                            break;
                        }
                    }
                }
            }
            else {
                testStepFailed("No row is Present in grid");
            }
            if(!flag) {
                testStepFailed("User can't allow to insert "+expectedResult+" new record.");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getMessage());
        }
        testStepInfo("[End]: "+getMethodName());
    }

    public void SelectValueFromDropdownMenuItemAccess(String menuItemAccessValue) {
        try {
            String dropdown = "Pop up drop down selection #xpath=//button[text()='Default All']/parent::div//following-sibling::div//select";

            selectFromDropdown(dropdown, menuItemAccessValue);

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void verifyCheckboxisDisplayed(String checkboxValue) {
        testStepInfo("[Start]: "+getMethodName());
        String checkbox = checkboxValue+" CheckBox#xpath=//label[contains(text(),'"+checkboxValue+"')]/parent::div//following-sibling::div[@role='checkbox']";
        try {
            if (isElementDisplayed(checkbox)) {
                testStepPassed(checkboxValue+" Checkbox is displayed.");
            } else {
                testStepFailed(checkboxValue+" Checkbox is not displayed.");
            }

        }
        catch (Exception e) {
            testStepFailed(checkboxValue+" Checkbox is not Present. "+e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void ClickOnCountryCodeAuditTrailOkButton(String popUpMessage, String buttonName) {
        try {
            String button = "Ok Button#xpath=(//div[normalize-space()='"+popUpMessage+"'])[1]/parent::div//div[@class='modal-footer']/button[@data-dismiss='modal']/div[text()='"+buttonName+"']";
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
    }



    public void clickOnACCheckbox(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String checkBox = "Checkbox#xpath=//label[text()='"+fieldName+"']/parent::div//following-sibling::div[@role='checkbox']";
        try {
            if(isElementDisplayed(checkBox)) {
                clickOn(checkBox);
            }
            else {
                testStepFailed("checkbox is not displayed");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void isInsertMultipleButtonPresentinGridHeader(String id) {
        String insertMultipleButton = "Insert Multiple Button#xpath=//div[@id='" + id
            + "']/..//preceding-sibling::div//button[contains(text(),'Insert Multiple')]";

        if (isElementPresent(insertMultipleButton)) {
            testStepPassed("Insert Multiple button is present.");
        } else {
            testStepFailed("Insert Multiple button is not present.");
        }

    }

    public void verifyPartNumberColumnHeaderisPresent(String headerName, String id, String tableName) {
        boolean flag = false;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        testStepInfo("[Start]: "+getMethodName());
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows("Table#xpath=//div[@id='" + id + "']", tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id+ "']//div[@class='dx-datagrid-headers']//tr//td[@role='columnheader'][" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals(headerName)) {
                        testStepPassed("" + headerName + " is displayed in the "+tableName+" column Header");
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

    public void verifyTheFindPartNumber(String formName)
    {
        try {
            testStepInfo("[Start]: "+getMethodName());
            String form = formName+" form#xpath=//h5[text()='"+formName+"']/ancestor::div[@class='modal-content']";
            if(isElementDisplayed(form)) {
                testStepPassed(formName+" form is displayed");
            }else {
                testStepFailed(formName+" form is not displayed");

            }
        } catch (Exception e) {
            testStepFailed(formName+" form is not present");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyTheEditPartNumberRelation(String buttonName ) {
        String button= buttonName+" Button#xpath=//div[@id='pageContent']//button[@title='"+buttonName+"']";
        try {
            testStepInfo("[Start]: "+getMethodName());
            WebElement buttonStatus = findWebElement(button);
            if (buttonStatus.isEnabled()) {
                testStepPassed(buttonName+" button is enabled in edit mode");
            } else {
                testStepFailed(buttonName+" button is not enabled in edit mode");

            }

        } catch (Exception e) {
            testStepFailed(buttonName+" button is not Present");

        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public List<String> clickOnFindFormFirstThreeRow(String formHeaderName) {
        String tableID = formTableIDGetter(formHeaderName);
        String table = "Table#xpath=//div[@id='"+tableID+"']";
        String columnValue = null;
        List <String> rowValues = new ArrayList<String>();
        List < WebElement > tableRows = null;
        int tableColumnHeader = getTableColumnIndexs(tableID, table, tableHeader2, "Part Number");
        try {
            doubleClickFindFromCheckBox(formHeaderName);
            tableRows = getTableRows(table,tableRow);
            if (!tableRows.isEmpty()) {
                for (int index = 2; index<=3; index++) {
                    columnValue = driver.findElement(By.xpath("//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+tableColumnHeader+"]")).getAttribute("innerHTML");
                    String secondrow = columnValue+" Row#xpath=//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')]["+index+"]/td[1]";
                    rowValues.add(columnValue);
                    driver.findElement(By.xpath("//div[@id='"+tableID+"']//tr[contains(@class,'dx-data-row')]["+index+"]//td[1]")).click();
                }
            }
            else {
                testStepFailed("No row is Present in grid");

            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
        }
        return rowValues;
    }

    public String clickOnFindFormFirstRow(String formHeaderName) {
        String tableID = formTableIDGetter(formHeaderName);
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
    public void doubleClickFindFromCheckBox(String findFormHeaderName)
    {
        String tableId = formTableIDGetter(findFormHeaderName);
        String checkBox="Table checkbox#xpath=//div[@id='"+tableId+"']//tr[contains(@class,'dx-header-row')]/td/div[@role='checkbox']";
        try {
            if(isElementDisplayed(checkBox)) {
                //WebElement element = findWebElement(checkBox);
                //((JavascriptExecutor)driver).executeScript("arguments[0].doubleClick();", element);
                clickOnSpecialElement(checkBox);
                clickOnSpecialElement(checkBox);

            }else {
                testStepFailed("Checkbox is Not double clicked");
            }

        } catch (Exception e) {
            testStepFailed("Checkbox is not present");

        }
    }

    public void verifyTableIsEmpty(String tabName) {
        String tableID = tableIDGetter();
        String tableXpath = "Table#xpath=//div[@id='" + tableID + "']";
        try {
            WebElement table = findWebElement(tableXpath);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (tableRows.isEmpty()) {
                testStepPassed("As expected, the table is empty. Application shall populate the '"+tabName+"' Listing tab with the results of the query");
            } else {
                testStepFailed("Table is not empty");
            }
        } catch (Exception e) {
            testStepFailed("Table is Not Present "+e.getMessage());

        }
    }

    public int getAuditTrailrevisionValue(String fieldName) {
        String inputField = "Input field#xpath=//div[@id='"+fieldName+"']//label[text()='Revision']/following-sibling::input";
        String value = findWebElement(inputField).getAttribute("value");
        int result = Integer.parseInt(value);
        return result;
    }




    public void deleteExistingGridRowInPartNumberRelation(String headerName, String popup, String popupButton) {
        List<String> countryCodeList = new ArrayList<String>();
        List<WebElement> tableRows;
        try {
            String dynamicId=tableIDGetter();
            String tableID = "Grid Table#xpath=//div[@id='" + dynamicId + "']";
            int columnindex = getTableColumnIndexs(dynamicId, tableID, tableHeader, headerName);
            WebElement table = findWebElement(tableID);
            tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

            if (!tableRows.isEmpty()) {
                System.out.println(tableRows.size());
                for (int index=1;index<=tableRows.size();index++) {
                    String gridRows ="Row#xpath=//div[@id='" + dynamicId + "']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+columnindex+"]";
                    String countryCodeText = findWebElement(gridRows).getText().trim();
                    countryCodeList.add(countryCodeText);
                    scrolltoGivenData(gridRows);
                    tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));

                }

                for (String countryCode :countryCodeList) {
                    String firstRow ="firstRow#xpath=//div[@id='" + dynamicId + "']//tr[contains(@class,'dx-data-row')][1]//td["+columnindex+"]";
                    scrolltoGivenData(firstRow);
                    table.findElement(By.xpath("//tr//td[contains(text(),'" + countryCode + "')]")).click();
                    insertOrDeleteButton("minus");
                    String popUpOkBtn = "#xpath=//div[@id='partNumberRelWarningYesNoMess']//button[@title='Yes']";
                    clickOn(popUpOkBtn);
                }
                clickOnConfigurationButton("Save", "pageContent");
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void insertOrDeleteButton(String action) {
        try {
            String addDeleteButton = "Add/Minus Button#xpath=//div[@id='partNumberRelWarningYesNoMess']//div[text()="+action+"]";
            waitTime(5);
            clickOn(addDeleteButton);
        }
        catch(Exception e)
        {
            testStepFailed("Delete operation failed");
            System.out.println(e);
        }
    }


    public void verifyPartNumberRelationTableData(String headerName, List<String> expectedResult, String id) {
        boolean flag = false;
        boolean partNumberFlag = false;
        String actualResult = null;
        try {

            String table = "Table#xpath=//div[@id='" + id + "']";
            for (String partNumber: expectedResult){
                int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
                int rowIndex = getTableRowIndexs(id, tableHeader, headerName, partNumber);
                List<WebElement> tableRows = getTableRows(table, tableRow);
                if (!tableRows.isEmpty()) {
                    for (WebElement tableRow : tableRows) {
                        actualResult = tableRow
                            .findElement(By.xpath("//div[@id='" + id + "']//div[@class='dx-scrollable-wrapper']//tr["
                                + rowIndex + "]//td[" + coloumnheaderIndex + "]"))
                            .getText();
                        if (actualResult.equals(partNumber)) {
                            testStepPassed("" + headerName + " : " + expectedResult
                                + " is displayed in the list table.");
                            flag = true;
                            partNumberFlag = true;
                            break;
                        }
                    }
                } else {
                    partNumberFlag = false;
                }

            }
            if (!flag) {
                testStepFailed("" + headerName + " : " + expectedResult
                    + " is not displayed in the list table, Instead we get [" + actualResult + "]");
            }

            if(!partNumberFlag){
                testStepFailed("No data present in the column");

            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }



    public void enterDateInRecordLockquery(String fieldName, String inputValues, String dateID) {
        testStepInfo("[Start]: "+getMethodName());
        String[] date = inputValues.split("/");
        String inputField = "input Field#xpath=(//label[text()='" + fieldName +"']/..//following-sibling::div//input[@type='" + dateID +"'])[1]";
        try {
            for (int index = 0; index < date.length; index++) {
                // typeIn(fieldLabel, date[index]);
                WebElement dateField = driver.findElement(By.xpath("(//label[text()='" + fieldName +"']/..//following-sibling::div//input[@type='" + dateID +"'])[1]"));
                System.out.println("Select the "+ fieldName + " date ");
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


    public void verifyRecordLockTableIsNotEmpty(String id) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String tableXpath = "Table#xpath=//div[@id='" + id + "']";
            WebElement table = findWebElement(tableXpath);
            List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
            if (!tableRows.isEmpty()) {
                testStepPassed("As expected, the table contains the data.");
            } else {
                testStepFailed("Table should be empty, so no data is displaying.");
            }
        }catch(Exception e){
            testStepFailed(e.getMessage());
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    public void verifyAuditButtonInRevision(String buttonName) {

        String buttonNameXpath = "" + buttonName
            + " Button#xpath=//label[normalize-space(text()) ='Revision']/parent::Div//button[normalize-space()='"+buttonName+"']";
        String buttonTitleXpath = "" + buttonName
            + " Button#xpath=//label[normalize-space(text()) ='Revision']/parent::Div//button[@title='"+buttonName+"']";
        if (isElementDisplayed(buttonNameXpath) || isElementDisplayed(buttonTitleXpath)) {
            testStepPassed("[" + buttonName + "] button is available");
        } else {
            testStepFailed("[" + buttonName + "] button is not available");
        }
    }

    /***
     * click on checkbox if not checked by label name and then click Ok button
     * @param fieldName
     */
    public void selectNCSetupModalCheckbox(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkboxLocator = "Checking the checkbox #xpath=//div[@id='"+ this.divNCModalID +"']//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))= '" + fieldName.toLowerCase() + "']//";
            waitForElementToBeVisible(checkboxLocator+"span");
            WebElement checkbox = findWebElement(checkboxLocator+"div");
            moveToElement(checkboxLocator+"span");
            if (checkbox.getAttribute("aria-checked").equals("true")) {
                testStepPassed(fieldName+" checkbox is already selected");
            } else {
                clickOn(checkboxLocator+"span");
                testStepPassed(fieldName+" checkbox is successfully checked");
            }
            String okButton = "Click on Ok button of the Popup module #xpath=//div[@id='" + this.divNCModalID + "']/descendant::button[@title='Ok']";
            clickOn(okButton);
            waitForLoadingSpinner();
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to perform action in '" + fieldName + "' checkbox");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * click on checkbox to unchecked by label name and then click Ok button
     * @param fieldName
     */
    public void deselectNCSetupModalCheckbox(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String okButton = "Click on Ok button of the Popup module #xpath=//div[@id='" + this.divNCModalID + "']/descendant::button[@title='Ok']";
        try {
            String checkboxLocator = "Checking the checkbox #xpath=//div[@id='"+ this.divNCModalID +"']//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))= '" + fieldName.toLowerCase() + "']//";
            waitForElementToBeVisible(checkboxLocator+"span");
            WebElement checkbox = findWebElement(checkboxLocator+"div");
            moveToElement(checkboxLocator+"span");
            if (checkbox.getAttribute("aria-checked").equals("true")) {
                clickOnElement(checkboxLocator+"span", "present", false, true);
                testStepInfo("Checkbox is unchecked");
            } else {
                testStepInfo("CheckBox is already unchecked");
            }            
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to perform action in '" + fieldName + "' checkbox");
        }
        finally {
            clickOnElement(okButton, "present", false, true);
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * click on delete button to clear all the table data
     *
     */
    public void deleteAllItemsInNCDispositionRelationTabTable() {

        List<String> fieldList = new ArrayList<String>();
        try {
            String tableaccessControl = "Clicking on Yes button #xpath=//div[@id= 'gridListContainer']//div[@class= 'dx-datagrid-content']//tbody/tr";
            List<WebElement> tableRows = findWebElements(tableaccessControl);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    String fieldText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    if(!fieldText.isEmpty())
                        fieldList.add(fieldText);
                }

                for (String fields : fieldList) {
                    clickonGridAddOrDeleteButton("Delete", ncDispositionRelationID);
                    waitForLoadingSpinner(20);
                    clickOn(warningYesButton);
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    /***
     * Insert A Test Disposition Code
     * new implementation 07-07-2019
     *
     */
    public void insertDispositionCodeNCType(String dispositionCode) {
        try {
            String tableaccessControl = "Clicking on 1st cell of table#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr[1]/td[1]";
            String inputCell = "Text cell of table#xpath=//div[@id='gridListContainer']//div[@class='dx-datagrid-content']//tbody/tr/td//input";
            if(!isElementDisplayed(tableaccessControl)){
                clickonGridAddOrDeleteButton("New", ncDispositionRelationID);
                clickOn(tableaccessControl);
                waitForLoadingSpinner(10);
                typeIn(inputCell, dispositionCode);
                clickonGridAddOrDeleteButton("Save", ncDispositionRelationID);
                testStepPassed("Able to add new Disposition code.");
            }
            else {
                testStepFailed("Unable to add new Disposition code.");

            }
        }catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to find to add new Disposition code");
        }
    }

    /***
     * click on delete button to clear all the table data
     *
     */
    public void deleteAllItemsFromTable() {

        List<String> fieldList = new ArrayList<String>();
        try {
            String tableaccessControl = "Clicking on Yes button #xpath=//*[contains(@id,'istContainer')]//div[@class= 'dx-datagrid-content']//tbody/tr";
            List<WebElement> tableRows = findWebElements(tableaccessControl);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    String fieldText = tableRow.findElement(By.xpath(".//td[1]")).getText();
                    if(!fieldText.isEmpty())
                        fieldList.add(fieldText);
                }

                for (String fields : fieldList) {
                    clickonGridAddOrDeleteButton("Delete", "pageContent");
                    waitForLoadingSpinner(20);
                    clickOn(warningYesButton);
                }
            } else {
                testStepPassed("No any table row is have in grid");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    /***
     * Insert A Test Code For Relation
     * new implementation 09-09-2019
     *
     */
    public void insertCodeRelationRow(String codeRelationText) {
        try {
            String tableaccessControl = "Clicking on 1st cell of table#xpath=//*[contains(@id,'istContainer')]//div[@class='dx-datagrid-content']//tbody/tr[1]/td[1]";
            String inputCell = "Text cell of table#xpath=//*[contains(@id,'istContainer')]//div[@class='dx-datagrid-content']//tbody/tr/td//input";
            if(!isElementDisplayed(tableaccessControl)){
                clickonGridAddOrDeleteButton("New", "pageContent");
                clickOn(tableaccessControl);
                waitForLoadingSpinner(10);
                typeIn(inputCell, codeRelationText);
                clickonGridAddOrDeleteButton("Save", "pageContent");
                testStepPassed("Able to add new code for relation.");
            }
            else {
                testStepFailed("Unable to add new code.");
            }
        }catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to find to add new code");
        }
    }

    /***
     * Insert A Test Disposition Code
     * new implementation 10-07-2019
     *
     */
    public void findAndClickOnExistingGridColumn(String searchText) {
        try {
            String searchFieldAccessControl = "Search text box of Security Group#xpath=//div[@class='dx-datagrid-headers']//td[@aria-label='Column Security Group, Filter cell']//input";
            if(isElementDisplayed(searchFieldAccessControl)){
                waitForLoadingSpinner(60);
                typeIn(searchFieldAccessControl, searchText);
                clickOnSecurityGroupListGridItem(searchText, false);
                testStepPassed("Able to Type in Search Field.");
            }
            else {
                testStepFailed("Unable to Type in Search Field.");

            }
        }catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to find Search Field");
        }
    }

    /***
     * Click on security group list grid Item in access control
     *
     */
    public void clickOnSecurityGroupListGridItem(String textToClicked, boolean firstitem) {
        clickOnGridRow(divIDSecurityGroupListGrid, textToClicked, firstitem);
    }

    /***
     * Set value in to specific field.
     * @param fieldLabelName
     * @param inputFieldValue
     */
    public void setValueInFindLoginIDPopup(String fieldLabelName, String inputFieldValue) {
        String fieldXpath = fieldLabelName + " #xpath=//div[@id='findLoginIdQuery']//label[normalize-space(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')= '" + fieldLabelName.toLowerCase() + "')]/../..//input";
        if (waitForElementToBeVisible(fieldXpath, 60)) {
            typeIn(fieldXpath, inputFieldValue);
            testStepPassed("Successfully to set field value in "+ fieldLabelName);
        } else {
            testStepFailed("Failed to set field value in "+ fieldLabelName);
        }
    }

    /***
     * Click on the grid item of approval group
     * @param itemText
     * @param firstItem
     */
    public void clickOnApprovalGroupGridRow(String itemText, boolean firstItem) {
        clickOnGridRow(arrovalGroupID, itemText, firstItem);
    }

    /***
     * Check/Uncheck specific checkbox with checkbox name
     * @param checkboxName
     * @param selectStatus
     */
    public void verifyCheckUncheckSpecificCheckbox(String checkboxName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkbox_locator = checkboxName + " Checkbox in NC Type Setup#xpath=//label[normalize-space(text())='" + checkboxName + "']/..//input[@type='checkbox']";
            verifyCheckUncheckCheckbox(checkbox_locator, selectStatus);
            testStepPassed("Changing Status of " + checkboxName + " Checkbox.");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(checkboxName + " Checkbox is not there");
        }
        finally {
            testStepInfo("[Start]: "+getMethodName());
        }
    }

    /***
     * Set value into From field
     * @param fromDate
     */
    public void setValueIntoAddCalendarFromTextfield(String fromDate) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            setValueInToElement(fromTextboxLocator, fromDate, false);
            testStepPassed("Successfully set add calendar from date");
        } catch (Exception e){
            e.printStackTrace();
            testStepFailed("Unable to set add calendar from date");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Set value into To field
     * @param toDate
     */
    public void setValueIntoAddCalendarToTextfield(String toDate) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            setValueInToElement(toTextboxLocator, toDate, false);
            testStepPassed("Successfully set add calendar to date");
        } catch (Exception e){
            e.printStackTrace();
            testStepFailed("Unable to set add calendar to date");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Set value into search From field
     * @param fromDate
     */
    public void setValueIntoSearchCalendarFromTextfield(String fromDate) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            WebElement element = null;
            element = waitAndGetElementByPresence(searchFromTextboxLocator, 60);
            element.click();
            element.sendKeys(Keys.ARROW_LEFT);
            element.sendKeys(Keys.ARROW_LEFT);
            element.sendKeys(fromDate);
            testStepPassed("Successfully set from date to search calendar");
        } catch (Exception e){
            testStepFailed("Unable to set " + fromDate + " into from date to search calendar");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Delete existing calenders
     */
    public void deleteExistingCalendars() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBePresent(calendarGridTotalCountLocator, 10)){
                while (waitForElementToBePresent(calendarGridTotalCountLocator, 3)) {
                    clickOnElement(deleteButton_locator, "present", false, true);
                    if (!waitForElementToBePresent(calendarGridTotalCountLocator, 2)){
                        testStepPassed("Successfully deleted all rows from calendar");
                        break;
                    }
                }
            }else{
                testStepInfo("There is no data in the calendar grid");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to delete rows from calendar grid");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * click on checkbox if not checked by label name and then click Ok button
     * @param fieldName checkbox name
     * @param clickOnOkbutton ok button click status
     */
    public void selectNCSetupModalCheckbox(String fieldName, boolean clickOnOkbutton) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkboxLocator = "Checking the checkbox #xpath=//div[@id='"+ this.divNCModalID +"']//label[normalize-space(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'))= '" + fieldName.toLowerCase() + "']//";
            waitForElementToBeVisible(checkboxLocator+"span");
            WebElement checkbox = findWebElement(checkboxLocator+"div");
            moveToElement(checkboxLocator+"span");
            if (checkbox.getAttribute("aria-checked").equals("true")) {
                testStepPassed(fieldName+" checkbox is already selected");
            } else {
                clickOn(checkboxLocator+"span");
                testStepPassed(fieldName+" checkbox is successfully checked");
            }
            if (clickOnOkbutton) {
                String okButton = "Click on Ok button of the Popup module #xpath=//div[@id='" + this.divNCModalID + "']/descendant::button[@title='Ok']";
                clickOnElement(okButton, true, true);
                waitForLoadingSpinner();
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to perform action in '" + fieldName + "' checkbox");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * click on checkbox to unchecked by label name and then click Ok button
     * @param fieldName checkbox name
     * @param clickOnOkButton ok button click status
     */
    public void deselectNCSetupModalCheckbox(String fieldName, boolean clickOnOkButton) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkboxLocator = "Checking the checkbox #xpath=//div[@id='"+ this.divNCModalID +"']/descendant::label[normalize-space()= '" + fieldName + "']//";
            waitForElementToBeVisible(checkboxLocator+"span");
            WebElement checkbox = findWebElement(checkboxLocator+"div");
            moveToElement(checkboxLocator+"span");
            if (checkbox.getAttribute("aria-checked").equals("true")) {
                clickOn(checkboxLocator+"span");
                testStepInfo("Checkbox is unchecked");
            } else {
                testStepInfo("CheckBox is already unchecked");
            }
            if (clickOnOkButton) {
                String okButton = "Click on Ok button of the Popup module #xpath=//div[@id='" + this.divNCModalID + "']/descendant::button[@title='Ok']";
                clickOnElement(okButton, true, true);
                waitForLoadingSpinner();
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to perform action in '" + fieldName + "' checkbox");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * click on checkbox if not checked by label name and then click Ok button
     * @param divID
     * @param fieldName checkbox name
     * @param clickOnOkbutton ok button click status
     */
    public void selectNCSetupModalCheckbox(String divID, String fieldName, boolean clickOnOkbutton) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkboxLocator = "Checking the checkbox #xpath=//div[@id='"+divID+"']/descendant::label[normalize-space()= '" + fieldName + "']//";
            waitForElementToBeVisible(checkboxLocator+"span");
            WebElement checkbox = waitAndGetElementByPresence(checkboxLocator+"div", 0);
            moveToElement(checkboxLocator+"span");
            if (checkbox.getAttribute("aria-checked").equals("true")) {
                testStepPassed(fieldName+" checkbox is already selected");
            } else {
                clickOn(checkboxLocator+"span");
                testStepPassed(fieldName+" checkbox is successfully checked");
            }
            if (clickOnOkbutton) {
                String okButton = "Click on Ok button of the Popup module #xpath=//div[@id='" +divID+ "']/descendant::button[@title='Ok']";
                clickOnElement(okButton, true, true);
                waitForLoadingSpinner();
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to perform action in '" + fieldName + "' checkbox");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * click on checkbox to unchecked by label name and then click Ok button
     * @param divID
     * @param fieldName checkbox name
     * @param clickOnOkButton ok button click status
     */
    public void deselectNCSetupModalCheckbox(String divID, String fieldName, boolean clickOnOkButton) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkboxLocator = "Checking the checkbox #xpath=//div[@id='"+divID+"']/descendant::label[normalize-space()= '" + fieldName + "']//";
            waitForElementToBeVisible(checkboxLocator+"span");
            WebElement checkbox = waitAndGetElementByPresence(checkboxLocator+"div", 0);
            moveToElement(checkboxLocator+"span");
            if (checkbox.getAttribute("aria-checked").equals("true")) {
                clickOn(checkboxLocator+"span");
                testStepInfo("Checkbox is unchecked");
            } else {
                testStepInfo("CheckBox is already unchecked");
            }
            if (clickOnOkButton) {
                String okButton = "Click on Ok button of the Popup module #xpath=//div[@id='" +divID+ "']/descendant::button[@title='Ok']";
                clickOnElement(okButton, true, true);
                waitForLoadingSpinner();
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to perform action in '" + fieldName + "' checkbox");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * select deselect host organization
     * @param checkStatus
     */
    public void selectDeselectHostOrganizationCheckbox(boolean checkStatus){
        testStepInfo("[Start]: "+getMethodName());
        String checkboxLocator = "Host Organization Checkbox Locator#xpath=//legend[normalize-space(text())='Host Organization ASL']/..//input[@type='checkbox']";
        try{
            boolean checkboxStatus = getCheckboxStatus(checkboxLocator, false);
            if (checkStatus){
                if (checkboxStatus == false){
                    clickOnElement(checkboxLocator, false, true);
                    testStepPassed("Successfully checked host organization checkbox");
                }else{
                    testStepPassed("Host Organization Checkbox is already checked");
                }
            }else{
                if (checkboxStatus) {
                    clickOnElement(checkboxLocator, false, true);
                    testStepPassed("Successfully checked host organization checkbox");
                }else{
                    testStepPassed("Host Organization Checkbox is already unchecked");
                }
            }
        }catch (Exception e){
            e.printStackTrace();
            testStepFailed("Failed to check/uncheck Host Organization Checkbox");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click On Item In the data grid
     * @param clickItemText
     * @param firstItem
     */
    public void clickOnBusinessUnitSetupGridRow( String clickItemText, boolean firstItem) {
        testStepInfo("[Start]: "+getMethodName());
        String gridItemLocator = "'"+ clickItemText +"' item text locator #xpath=//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-treelist-content']//div[normalize-space(text())='" + clickItemText + "']";
        if (firstItem){
            gridItemLocator = "First row item locator #xpath=//div[@id='businessUnitSetupListGridContainer']//div[@class='dx-treelist-content']//tr[@aria-rowindex='1']//td[@aria-colindex='2']";
        }
        try {
            if (waitForElementToBePresent(gridItemLocator)) {
                clickOnElement(gridItemLocator, "present", true, true);
                testStepPassed("Successfully clicked on the Grid row");
            }else {
                if (firstItem) {
                    testStepFailed("Failed to click on the First row item in the grid");
                }else{
                    testStepFailed("Failed to click on the '"+clickItemText+"' item in the grid");
                }
            }
        }catch (Exception e){
            e.printStackTrace();
            testStepFailed("Failed to click on the grid item");
        } finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select deselect checkbox in MasterData
     * @param divID
     * @param checkboxName
     * @param expectedStatus
     */

    public void selectDeselectActiveCheckboxInAccessControl(String divID, String checkboxName, boolean expectedStatus){
        testStepInfo("[Start]: "+getMethodName());
        String checkboxStatusFieldLocator = null;
        String checkboxIconLocator = null;
        if (divID != null && !divID.equals("")) {
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/preceding::input[1] | //div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/preceding::input[1]";
            checkboxIconLocator = "'" + checkboxName + "' checkbox field locator#xpath=//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/preceding::span[1] | //div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/preceding::span[1]";
        }else{
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=//label[normalize-space(text())='" + checkboxName + "']/preceding::input[1] | //span[normalize-space(text())='" + checkboxName + "']/preceding::input[1]";
            checkboxIconLocator = "'" + checkboxName + "' checkbox field locator#xpath=//label[normalize-space(text())='" + checkboxName + "']/preceding::span[1] | //span[normalize-space(text())='" + checkboxName + "']/preceding::span[1]";
        }
        try {
            boolean currentStatus = getCheckboxStatus(checkboxStatusFieldLocator, true);
            if (currentStatus == expectedStatus){
                if(currentStatus) {
                    testStepPassed("'" + checkboxName + "' Checkbox is already checked");
                }else{
                    testStepPassed("'" + checkboxName + "' Checkbox is already Unchecked");
                }
            }else{
                clickOnElement(checkboxIconLocator, false, true);
                testStepPassed("Successfully checked '"+checkboxName+"' Checkbox");
            }
        }catch (Exception e){
            e.printStackTrace();
            testStepFailed("Failed check the '"+checkboxName+"' checkbox");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select deselect checkbox in MasterData
     * @param divID Check box container div id
     * @param checkboxName Check box name
     * @param expectedStatus Check box select status
     * @param indexNummber Check box input field index number
     */
    public void selectDeselectCheckboxWithIndexValue(String divID, String checkboxName, boolean expectedStatus, String indexNummber){
        testStepInfo("[Start]: "+getMethodName());
        String checkboxStatusFieldLocator = null;
        String checkboxIconLocator = null;
        if (divID != null && !divID.equals("")) {
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=(//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/..//input)[" + indexNummber + "] | (//div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/..//input)[" + indexNummber + "]";
            checkboxIconLocator = "'" + checkboxName + "' checkbox field locator#xpath=(//div[@id='" + divID + "']//label[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon'])[ " + indexNummber + " ] | (//div[@id='" + divID + "']//span[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon'])[ " + indexNummber + " ]";
        }else{
            checkboxStatusFieldLocator = "'" + checkboxName + "' checkbox field locator#xpath=(//label[normalize-space(text())='" + checkboxName + "']/..//input)[" + indexNummber + "] | (//span[normalize-space(text())='" + checkboxName + "']/..//input)[" + indexNummber + "]";
            checkboxIconLocator = "'" + checkboxName + "' checkbox field locator#xpath=(//label[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon'])[ " + indexNummber + " ] | (//span[normalize-space(text())='" + checkboxName + "']/..//span[@class='dx-checkbox-icon'])[ " + indexNummber + " ]";
        }
        try {
            boolean currentStatus = getCheckboxStatus(checkboxStatusFieldLocator, true);
            if (currentStatus == expectedStatus){
                if(currentStatus) {
                    testStepPassed("'" + checkboxName + "' Checkbox is already checked");
                }else{
                    testStepPassed("'" + checkboxName + "' Checkbox is already Unchecked");
                }
            }else{
                clickOnElement(checkboxIconLocator, false, true);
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


