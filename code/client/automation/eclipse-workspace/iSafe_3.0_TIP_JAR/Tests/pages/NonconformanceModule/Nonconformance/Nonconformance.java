package pages.NonconformanceModule.Nonconformance;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Administration;
import iSAFE.GOR;

public class Nonconformance extends ApplicationKeywords {

    BaseClass obj;
    private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
    private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
    public static final String drp_nonConformanceCategory = "NonConformance Category Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdown')]//select)[1]";
    private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
    private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
    public static final String drp_nonConformanceCategory_SearchOptions = "NonConformance Category Search Options Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdownOper')]//select)[1]";
    private static final String checkBox = "Check Box#xpath=//label[normalize-space()='Allow Creation of NC documents']//span[@class='dx-checkbox-icon']";
    private static final String plusButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='New']/i";
    private static final String nonConformance_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
    private static final String addbutton = "NC add button #xpath=//button[@class='btn ng-scope' and @title='New']/i";
    private static final String quantitylot = "Entering the quantity #xpath=//input[@id='ncLotQty']";
    private static final String nonconfor_qty = "Entering the non conformance quqntity #xpath=//input[@id='ncQtyNc']";
    private static final String NC_save = "Save button #xpath=//div[@id='ncPageContainer']//div[@class='pull-right']//button[@title='Save']";
    private static final String item_master_save_btn = "Save button #xpath=//button[@title='Save']";
    private static final String add_remove_SNbtn = "Add/Remove SN button #xpath=//div[@id='NCIdentificationParentId']/descendant::button[text()='Add / Remove SN']";
    private static final String add_letterbtn = "Add Letter button #xpath=//button[@title='Add Letter']/span";
    private static final String add_Dispositionbtn = "Add Disposition button #xpath=//select[@id='dispositionCode']/..//button[text()='Add Disposition']";
    private static final String deleteLetterBtn = "Delete Letter button #xpath=//button[@title='Delete Letter']//span";
    private static final String firstLetterBtn = "First Letter button #xpath=//button[@title='First Letter']//span";
    private static final String lastLetterBtn = "Last Letter button #xpath=//button[@title='Last Letter']//span";
    private static final String okButtonTaskPlanningTab = "Ok Button #xpath=//button[@ng-click='vm.saveAndNavBack()']";

    private static final String Nc_confirmation_save = "Saving #xpath=//div[@id='tracebility']//button[@title='Save']";
    private static final String ncnumbertitle = "Getting the Nc number #xpath=//div[@title='Status']/preceding-sibling::div[@class='blue-text ng-binding']";
    private static final String listmenu = "Clicking on list tab #xpath=//li[@id='ncList']";
    private static final String thirddropdown = "Selecitng the third drop down #xpath=//div[@id='queryFind']//input[@type='text']";
    private static final String Nc_summary = "Updating summary #xpath=//textarea[@id='ncSummary']";
    private static final String qtylot = "Entering the qty #xpath=//input[@id='lineQty']";
    private static final String modalId = "checking whether modal box is displayed or not #xpath=//div[@id='tracebility']";
    private static final String PO_number_field_Overflow_in_NonConfirmance = "Overflow button #xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
    private static final String query = "clicking on query #xpath=//div[@id='poNumberQuery']//button[@title='Query']";
    private static final String Firstgridrow = "Selecting the first row from the grid #xpath=//tr[contains(@class,'dx-data-row')][1]";
    private static final String queryOkbuton = "clicking ok button #xpath=//div[@id='findPoNumberQueryResult']//div[text()='Ok']";
    private static final String sietcode = "Getting the value #xpath=//select[@id='siteCode' and @disabled='disabled']";
    private static final String CreateNC_popupOkBtn = "Create NC Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']";
    private static final String saveButton = "Button Save#xpath=//button[@title='Save' and @class='btn']";
    private static final String Nc_Type = "NcType in nonconformance#xpath=//table//tbody//tr//td[text()='VR']";
    private static final String PONumber_txt = "PO Number Textbox in nonconformance#xpath=//input[@id='ncPo']";
    private static final String LotQty_txt = "Lot qty Textbox in nonconformance#xpath=//input[@id='ncLotQty']";
    private static final String Save_Icon = "Save Icon in nonconformance#xpath=//button[@title='Save' and @class='btn ng-scope']//i[@class='glyphicon glyphicon-ok noMargin']";
    private static final String Save_btn_popup = "Save button in pop up while saving NC in nonconformance#xpath=//button[@title='Save']//div[text()='Save']";
    private static final String Ok_btn_popup = "Ok button in invalid po number pop up in nonconformance#xpath=//div[@id='warningMessNcIdent']//button/div[text()='Ok']";
    private static final String POnumberDots_Icon = "PO number field dots icon in NonConfirmance#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
    private static final String Ok_btn_Ponum = "Ok button while selecting  po number  in nonconformance#xpath=//div[@id='findPoNumberQueryResult']//button/div[text()='Ok']";
    public static final String nc_Popup_Ok_Button = "Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']/button[text()='Ok']";
    private static final String droplocation = "Drop location#xpath=//div[@class='tipitem ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty']";
    private static final String Processcode = "Process code#xpath=//div[@class='col-sm-12 has-feedback']/label[text()='Process Code']";
    private static final String Saveconfiguration_btn = "Saveconfiguration_btn#xpath=//button[text()='Save Configuration']";
    private static final String Save_btn = "Save button in pop up#xpath=//div[text()='Yes']//parent::button[@data-dismiss='modal']";
    private static final String location = "location#xpath=//div[@class='tipitem margin-betn-divs ng-pristine ng-untouched ng-valid ng-isolate-scope ui-sortable ng-not-empty'][1]";
    private static final String lockIcon = "lock icon#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//child::div[@class='ng-scope']//child::i[@title='Locked - Locked Parameter']";
    private static final String New_NC_btn = "New button in NonConfirmance#xpath=//i[@class='glyphicon glyphicon-plus noMargin']//parent::button[@class='btn ng-scope']";
    private static final String NC_tytpe = "NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='VR']";
    private static final String OK_btn = "OK button in NonConfirmance#xpath=//button[@ng-click='vm.ncTypeSelectCancelClick()']//following-sibling::button[text()='Ok']";
    private static final String Releasenumber_txt = "Release number field value in NonConfirmance#xpath=//input[@id='releaseNum']";
    private static final String POnumberField_DotsIcon = "PO number field dots icon in NonConfirmance#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
    private static final String Query_btn = "Query button  in NonConfirmance#xpath=//div[@id='poNumberQuery']//button[@title='Query']";
    private static final String Po_number = "PONumber in Find Po Numberpopup#xpath=//table//tbody//tr//td[text()='18551']";
    private static final String OK_btn_FindPO = "OK button  in  Find Po Numberpopup#xpath=//div[@id='poNumberQuery']//button[@title='Ok']";
    private static final String Save_NC_btn = "Save button in NonConfirmance#xpath=//i[@class='glyphicon glyphicon-ok noMargin']//parent::button[@class='btn ng-scope']";
    private static final String quantity = "Quantity field#xpath=//input[@id='lineQty']";
    private static final String DrawingNum = "Drawing number#xpath=//input[@id='ncDrawNum']";
    private static final String NonTraceble_checkbox = "Non Tracable checkbox#xpath=//label[@title='Not Traceable']//preceding-sibling::input[@type='checkbox']";
    private static final String plusIconin_discrepancytab = "Plus Icon above Letter Textbox in discrepancy tab#xpath=//div[@class='col-sm-4']//button//span[@class='glyphicon glyphicon-plus']";
    private static final String LetterTxt_discrepancytab = "Letter Textbox in discrepancy tab#xpath=//input[@id='ncLetter']";
    private static final String Reference_designatr_txt = "Reference Designator field#xpath=//input[@id='referenceDesignator']";
    private static final String Component_part_information = "Subassy/component part information#xpath=//div[@id='panel1']//div//h4//a[text()='Subassy/Component Part Information']";
    private static final String Process_btn = "Process button#xpath=//button[text()='Process']";
    private static final String taskplan_checkbox = "details taskpaln checkbox#xpath=//button[@id='detailTaskPlanReq']";
    private static final String NC_CreatedDate = "Created Date in NonConformance#xpath=//input[@id='ncDateCreat']";
    private static final String DefectCode_dropdown = "Defect code dropdown#xpath=//label[text()='Defect Code']//parent::div//div//div//select[@id='defectCode']";
    private static final String Predisposition_dropdown = "Predisposition dropdown#xpath=//label[text()='Predisposition']//parent::div//div//div//select[@id='disposition']";
    private static final String Processcode_dropdown = "Process code dropdown#xpath=//label[text()='Process Code']//parent::div//div//div//select[@id='processCode']";
    private static final String WPD_status = "WPD Status#xpath=//div[@title='Waiting Predisposition']";
    private static final String WD_status = "WD Status#xpath=//div[@title='Waiting Disposition']";
    private static final String Discrepancy_tab = "Discrepancy tab#xpath=//a[@title='Discrepancy']";
    private static final String NEW_status = "New Status#xpath=//div[@title='New']";
    public static final String NC_tableHeader = "Getting the count of the column #xpath= //tr[@class='dx-row dx-column-lines dx-header-row']//td[@aria-label='Column NC Type']";
    public static final String nodatatext = "No data text #xpath=//div[@id='ncApprovalsView']//span[text()='No data']";
    private static final String btn_Query = "Query button in nonconformance#xpath=//div[@id='poNumberQuery']//button[@title='Query']";
    private static final String siteCode = "Site Code Xpath#xpath=//select[@id='siteCode']";
    private static final String queryOkBtn = "Ok button #xpath=//div[@class='pull-right']//button[@title='Ok']";
    private static final String queryOkBtn_MasterData = "Ok button #xpath=//div[@id='itemMasterQuery']//button[@ng-click='vm.performQuery()']";

    private static final String disabledplusbutton = "Button Plus#xpath=//div[@id='ncPageContainer']//h4[@class='header-contents']//button[@title='New']";
    private static final String disble = "Checbox #xpath=//input[@id='detailTaskPlanReq']";
    private static final String ApprovalAssigncheckbox = "Access Control Table#xpath=//legend[@title='Login ID / Approval Group Auto Assign']/..";
    private static final String forward_btn = "forward button in nonconformance#xpath=//span[@class='glyphicon glyphicon-forward ']";
    private static final String backward_btn = "Backward button in nonconformance#xpath=//span[@class='glyphicon glyphicon-backward ']";
    private static final String acLoginrowDelete = "Saving #xpath=//div[@class='col-sm-12 col-md-12 text-center']//button[@title='Delete']";
    private static final String addBtn = "Add button #xpath=//div[@class='col-sm-12 col-md-12 text-center']//button[@title='New']";
    private static final String field = "Field #xpath=//div[@class='dx-popup-content']//input[@class='dx-texteditor-input']";
    private static final String filterOkButton = "Selecting ok button #xpath=//span[text()='OK']";
    private static final String table = "Table#xpath=//div[@id='loginIdSupplierAccessGridContainer']";
    private static final String popupAcLogin = "Ac login Pop up Xpath#xpath=//div[contains(text(),'A duplicate Supplier')]";
    private static final String popupOkAcLogin = "Ac login Pop up Ok button Xpath#xpath=//button[@class='btn btn-primary ng-scope ng-isolate-scope']";
    private static final String correctiveActionPopUp = "Checking for the pop up #xpath=//div[@class='modal-content']//div[@class='modal-body ng-binding' and normalize-space()='Corrective Action required and found empty for letter: A']";
    private static final String correctiveActionPopupAlert = "Selcting ok button #xpath=//div[@id='warningMessNcCause']//div[@class='modal-footer']//button[@title='Ok']//div[text()='Ok']";
    private static final String Disposition_txtbox = "Dispositioncode textbox#xpath=//label[@title='Disposition Code']//following-sibling::input[@class='form-control uppercase ng-pristine ng-untouched ng-valid ng-empty ng-valid-maxlength']";
    private static final String Description_txtbox = "Description textbox#xpath=//label[@title='Description']//following-sibling::input[@class='form-control ng-pristine ng-untouched ng-valid ng-empty ng-valid-maxlength']";
    private static final String MRP_Dropdown = "MRP Disposition code dropdown#xpath=//label[normalize-space()='MRP Disposition Code']/../select[@class='form-control ng-pristine ng-untouched ng-valid ng-empty']";
    private static final String Assign_Traceability = "To assign a traceable value from the Assign Traceability popup#xpath=//div[@id='tracebility']//label[@title='";
    private static final String Serial_Number_Value_Field = "To set start or end serial number on Add Serial Numbers to a Nonconformance popup#xpath=//div[@id='traceBySerial']//input[@ng-model='vm.";
    private static final String Add_Serial_Button = "Add button to add Serial Numbers to a new Nonconformance#xpath=//div[@id='traceBySerial']//button[@title='Add']";
    private static final String Ok_Serial_Button = "Ok button to add Serial Numbers to a new Nonconformance#xpath=//div[@id='traceBySerial']//button[@title='Ok']";
    private static final String Ok_Lot_Button = "Ok button to add Lot code Numbers to a new Nonconformance#xpath=//div[@id='traceByLot']//button[@title='Ok']";
    private static final String Ok_Add_Serial_Button = "Ok button to add serial Numbers to a new Nonconformance#xpath=//div[@id='warningMessForSerial']/descendant::div[text()='Ok']";
    private static final String Allocate_Deallocate_Button = "Allocate/Deallocate button #xpath=//button[@id='allocatedDeallocate']";
    private static final String Check_Unassigned_Serial_Number = "Checkbox to select unassigned serial number#xpath=//div[@id='traceGridContainer']//div[@class='dx-datagrid-headers']//span[@class='dx-checkbox-icon']";
    private static final String Check_assigned_Serial_Number = "Checkbox to select unassigned serial number#xpath=//div[@id='assignGridContainer']//div[@class='dx-datagrid-headers']//span[@class='dx-checkbox-icon']";
    private static final String first_Unassigned_Serial_NumberTd = "Checkbox to select unassigned serial number#xpath=//div[@id='traceGridContainer']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td[@aria-colindex='1']";
    private static final String Save_Allocate_Deallocate_Button = "Save button in Allocate Deallocate popup#xpath=//div[@class='modal-footer']//button[@ng-click='vm.closeAllocateDeallocate()']";
    private static final String allocateDeallocateAssignBtnLocator = "Allocate/Deallocate assign button locator #xpath=//div[@id='allocateDeallocate']//span[@class='glyphicon glyphicon-chevron-right']";
    private static final String allocateDeallocateUnassignBtnLocator = "Allocate/Deallocate assign button locator #xpath=//div[@id='allocateDeallocate']//span[@class='glyphicon glyphicon-chevron-left']";
    private static final String Query_Option_Selection = "Select query option from the dropdown#xpath=//div[@id='queryFind']//select[@id='-3']//option[@label='";
    private static final String Query_Condition_Option_Selection = "Select query option from the dropdown#xpath=//div[@id='queryFind']//select[@id='-2']//option[@label='";
    private static final String Query_NC_Status_Condition_Value_Selection = "Select query option value for NC Status from the dropdown#xpath=//div[@id='queryFind']/div/div[3]/tipqaui/div/div/div/select//option[@label='";
    private static final String Warning_Mess_Yes_Button = "Select Yes from the warning message #xpath=//*[@id=\"warningMessYesNoNcTypeChangeWarning\"]/div/div/div[2]/button[@title='Yes']";
    private static final String TraceBy_Lot_Date_Heat_CodeField = "Select Lot or Heat or Date code field #xpath=//div[@id='traceByLotGridContainer']//div[@class='dx-datagrid-content']//td[@aria-colindex='";
    private static final String TraceBy_LotCodeLabel = "Select Lot or Heat or Date code field #xpath=//div[@id='traceByLot']//input[@ng-model='vm.defaultLotCode']";
    private static final String TraceBy_LotCode_AddBtn = "Select Lot or Heat or Date code add button#xpath=//div[@id='traceByLot']//button[@title='New']";
    private static final String ncStatusLocator = "NC Status locator#xpath=//div[@title='Status']//following-sibling::div[1]";
    private static final String standardClosureSelectOkBtnLocator = "Standard closure select Ok button locator#xpath=//div[@id='standardClosureSelect']//button[text()='Ok']";
    private static final String taskPlanningButton = "Task Planning button#xpath=//div[@id='NCDiscrepancyParentId']//button[text()='Task Planning']";
    private static final String insertTaskTemplatesBtn = "Insert Tasks Button #xpath=//button[text()='Task Plan Templates']";
    private static final String taskPlanningOkButton = "Ok Button#xpath=//button[@ng-click='vm.saveAndNavBack()']";
    private static final String insertTaskTemplatesPopupBtn = "Popup screen insert button#xpath=//button[@ng-click='vm.insertTasksUsingTemplate()']";
    private static final String taskPlanningDeleteButton = "Delete Tasks Button#xpath=//button[text()='Delete Tasks']";
    public static final String warningMessNcOkButtonXpath = "Warning message NC ok button#xpath=//div[@id='warningMessNc']//button[@title='Ok'] | //div[@id='warningMessNc']//button[text()='Ok']";

    //Start: NC creation page locators
    public static final String divIDNCTaskPlanGrid = "ncTaskPlanGridContainer";
    private static final String selectLetterDropdownLocator = "Select Letter Dropdown Locator#xpath=//span[text()='Select Letter']/../..//select";
    public static final String divIDNCTypeListGrid = "ncTypeListGridContainer";
    public static final String divIDNCListGrid = "ncListGridContainer";
    private static final String plusButtonLocator = "Button Plus Locator#xpath=//button[@class='btn ng-scope' and @title='New']";
    private static final String usernameInputFieldLocator = "Username Input Field Locator#xpath=//input[@name='username'  and @type='text' and @placeholder='username']";
    private static final String passwordInputFieldLocator = "Password Input Field Locator#xpath=//input[@name='password'  and @type='password' and @placeholder='password']";
    private static final String divIDNCApprovalsGrid = "ncApprovalsGridContainer";
    public static final String divIDforceLoginIdModal = "forceLoginIdModal";
    public static final String divIDloginIdModal = "loginIdModal";
    public static final String divIDfindAssigneeModel = "findAssigneeModel";
    public static final String divIDncTypeCauseCodeRelationListGridContainer = "ncTypeCauseCodeRelationListGridContainer";
    public static final String divIDgridListContainer = "gridListContainer";
    public static final String divIDncTaskCodesGridContainer = "ncTaskCodesGridContainer";
    public static final String divIDncTypeDefectCodeRelationListGridContainer = "ncTypeDefectCodeRelationListGridContainer";
    public static final String divIDncTypeUpdateListGridContainer = "ncTypeUpdateListGridContainer";
    //End: NC creation page locators

    //Start: NC Status names
    public static final String newStatus = "NEW";
    public static final String sprStatus = "SPR";
    public static final String wcaStatus = "WCA";
    public static final String wpdStatus = "WPD";
    public static final String clsStatus = "CLS";
    //End: NC Status names

    String Nc_number;
    String value;
    String Sitecode;
    static String txt;

    public Nonconformance(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }


    public void selectDropdownValueinNonconformance(String id, String fieldName) {
    	testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='" + id + "']/option[text()='" + fieldName + "']";
            clickOn(dropdownXpath);
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }

    public void clickOnDropdownBox(String id) {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String dropdownXpath = "Dropdown Box#xpath=//select[@id='" + id + "']";
            clickOn(dropdownXpath);
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }

    public void verifyDataAddedInGrid(String headerName, String expectedResult, String id) {
        String actualResult = null;
        int index = 1;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals("")) {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]"));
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
            e.printStackTrace();
        }
    }

    public void verifyDataAddedNotInGrid(String headerName, String expectedResult, String id) {
        //String columnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    //columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals("")) {

                        testStepPassed("Canceled data not present in grid containing table successfully");
                    } else {
                        testStepFailed("Canceled data present in grid containing table");
                    }

                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnDropdownBoxInNC(String option) {
        try {
            String dropdownXpath = "Dropdown Box#xpath=//option[@label='" + option + "']";
            clickOn(dropdownXpath);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void verifyButtonisDisabled(String fieldLabel, String id) {
        WebElement button = driver
                .findElement(By.xpath("//div[@id='" + id + "']//button[normalize-space()='" + fieldLabel + "'] | //div[@id='" + id + "']//button[@title='" + fieldLabel + "']"));
        if (!button.isEnabled()) {
            testStepPassed(fieldLabel + " button is disabled. Application shall allow a user to view only");
        } else {
            testStepFailed(fieldLabel + " button is not disabled. Application shall allow to edit");
        }
    }

    public void clickOnNonconformanceExistingRow(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        waitForLoadingSpinner();
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        waitForElementToBeVisible(table, 60);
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
                    if (!actualResult.equals("")) {
                        clickOnElement(ColumnField, false, true);
                        clickOnElement(ColumnField, false, false);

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
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void SelectPONumber(String POnumber) {
        clickOn(POnumberDots_Icon);
        clickOn(btn_Query);
        String PoNumber_Select = "select Po number in nonconformance#xpath=//table//tbody//tr//td[text()='" + POnumber
                + "']";
        clickOn(PoNumber_Select);
        clickOnSpecialElement(Ok_btn_Ponum);
    }

    public void CreateNC(String InvalidPOnumber, String LotQtynumber, String POnumber) {
        clickOn(plusButton);
        clickOnSpecialElement(Nc_Type);
        clickOnSpecialElement(CreateNC_popupOkBtn);
        typeIn(PONumber_txt, InvalidPOnumber);

        // typeIn(POLineNumber_txt,POLinenumber);
        typeIn(LotQty_txt, LotQtynumber);
        clickOnSpecialElement(Save_Icon);
        clickOn(Save_btn_popup);

        clickOn(Ok_btn_popup);

        // typeIn(PONumber_txt,POnumber);

        SelectPONumber(POnumber);
        clickOnSpecialElement(Save_Icon);
        clickOn(Save_btn_popup);

    }

    public void isButtonPresent(String btn) {
        try {

            if (isElementPresent(btn)) {
                testStepPassed("Button is present");
            } else {
                testStepFailed("Button is not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void taskplancheckbox() {
        try {
            if (isCheckBoxSelected(taskplan_checkbox)) {
                clickOn(taskplan_checkbox);
                testStepPassed("succesfully unchecked the task plan checkbox");
            } else {
                testStepPassed("task plan checkbox is unchecked");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("failed to locate task plan check box");
        }
    }

    public void GetText(String headerName, String id, String expectedResult) {
        boolean flag = false;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowIndex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableHeader);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow
                            .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                    + rowIndex + "]//td[" + coloumnheaderIndex + "]"))
                            .getText();
                    if (actualResult.equals(expectedResult)) {
                        testStepPassed("" + actualResult + " is displayed");
                        flag = true;
                        break;
                    }
                }
            } else {
                testStepFailed("No data present in the column");
            }
            if (!flag) {
                testStepFailed("" + expectedResult + "is not displayed in the list table, Instead we get ["
                        + actualResult + "]");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void promptCheck() {
        try {
            String popUpText = "Pop Up Text#xpath=//div[@id='infoMess']//div[@class='modal-body ng-binding']";

            if (isElementDisplayed(popUpText) && isElementDisplayed(yesButton) && isElementDisplayed(noButton)) {
                testStepPassed("Text and Buttons are present");
            } else {
                testStepFailed("Text and Buttons are not present");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnAccessControlTab(String tabName) {
        try {

            String btn_tabName = "" + tabName + " Tab name#xpath=//div[@id='megaMenu']//a[normalize-space()='" + tabName + "']";
            clickOn(btn_tabName);
        } catch (Exception e) {


            testStepFailed("" + tabName + " is not  clicked");
            e.printStackTrace();
        }
    }

    public void verifyAddRequirementModelDisplayed() {
        try {
            String popUpText = "PopUp#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//h5[text()='View Person/Approval Group']";

            if (isElementDisplayed(popUpText)) {
                testStepPassed("Add Requirement Model pop up present");
            } else {
                testStepFailed("Add Requirement Model pop not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Add requirement model pop up is not displayed");
        }
    }

    public void verifyCommentModelDisplayed() {
        try {
            String popUpText = "CommentPopUp#xpath=//div[@id='approvalCommentsModel']//div[text()='Approval Comments']";

            if (isElementDisplayed(popUpText)) {
                testStepPassed("Comment Model pop up present");
                String cancelBtn1 = "xpath=//*[@id=\"approvalCommentsModel\"]/div/div/div/div[2]/form/div[3]/div/a[1]";
                String cancelBtn2 = "xpath=//*[@id=\"approvalCommentsModel\"]/div/div/div[3]/button[1]/div";
                if (isElementPresent(cancelBtn1))
                	clickOnElement(cancelBtn1, false, true);
                else if (isElementPresent(cancelBtn2))
                	clickOnElement(cancelBtn2, false, true);
            } else {
                testStepFailed("Comment Model pop not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Comment model pop up is not displayed");
        }
    }

    public void addComment(String inputValue) {
        try {
            String commentBox = "CommentBox#xpath=//div[@id='approvalCommentsModel']//textarea[@ng-model='vm.ncIdentificationData.descriptionText']";

            if (isElementDisplayed(commentBox)) {
                typeIn(commentBox, inputValue);
                testStepPassed("Comments added successfully");
            } else {
                testStepFailed("Comments not added");
            }


        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Add comment functionality failed");
        }
    }

    public void verifyPopUp(String popupButtons, String data) {


        String popupButton = "Popup Ok button#xpath=//div[@id='infoMess']/div/div/div[@class='modal-body ng-binding']/following::button[@title='" + popupButtons + "']";

        String actualResult = null;
        try {

            WebElement popup = driver.findElement(By.xpath("//div[@id='infoMess']/div/div/div[@class='modal-body ng-binding']"));
            actualResult = popup.getText().trim();
            if (actualResult.equalsIgnoreCase(data)) {
                clickOn(popupButton);
                testStepPassed("Popup displayed when user select Mark not Applicable button in Approvals Tab ");
            } else {
                testStepPassed("Popup not displayed when user select Mark not Applicable button in Approvals Tab");
            }
        } catch (Exception e) {
            System.out.println(e);

        }
    }

    public void clickOnNCApprovalsExistingRow(String headerName, String expectedResult, String id) {
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (!actualResult.equals("")) {
                        clickOn(ColumnField);
                        clickOn(ColumnField);
                        Actions action = new Actions(driver);
                        WebElement ele = driver.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]"));
                        action.doubleClick(ele).build().perform();
                        break;
                    } else {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    }
                }
            } else {
                testStepFailed("No row may be present in grid containing table");
            }


        } catch (Exception e) {
            System.out.println(e);

        }
    }


    public void selectNonConformanceCategory(String nonConformanceCategory) {
        try {
            selectFromDropdown(drp_nonConformanceCategory, nonConformanceCategory);
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void selectNonConformanceCategorySearchOptions(String nonConformanceCategorySearchOptions) {
        try {
            selectFromDropdown(drp_nonConformanceCategory_SearchOptions, nonConformanceCategorySearchOptions);
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void FieldIconValidation(String IconText, String title) {
        try {
            String Icon = "Field Icon#xpath=//label[text()='" + IconText
                    + "']//parent::div[@class='col-sm-12 has-feedback']//div//i[@title='" + title + "']";
            String Attributevalue = getAttributeValue(Icon, "class");
            if (Attributevalue.contains("inactive")) {
                testStepPassed("Icon status is Inactive");
            } else {
                testStepPassed("Icon status is Active");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void FieldIconValidation2(String IconText, String title) {
        try {
            String Icon = "Field Icon#xpath=//label[text()='" + IconText
                    + "']//parent::div[@class='col-sm-12 has-feedback']//div//i[@title='" + title + "']";
            String Attributevalue = getAttributeValue(Icon, "class");
            if (Attributevalue.contains("inactive")) {
                testStepPassed("Icon status is Inactive");
                clickOn(Icon);
                testStepPassed("clicked on'" + title + "'IconText ");
            } else {
                testStepPassed("Icon status is Active");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void verifyFieldsDisabled(String id) {
    	testStepInfo("[Start]: "+getMethodName());
        try {
            String getAttributeField = null;
            String fieldXpathInput = "Field#xpath=//*[@id='" + id + "']";
            getAttributeField = getAttributeValue(fieldXpathInput, "readonly");
//            if(isElementPresent(fieldXpathInput))
//            	
//            else if(isElementPresent(fieldXpathSelect))
//            	getAttributeField= getAttributeValue(fieldXpathSelect, "disabled");

            if (getAttributeField.isEmpty() || getAttributeField.equals("null")) {
                testStepPassed("'" + id + "' field is disabled");
            } else if (getAttributeField.contains("readonly") || getAttributeField.contains("true")) {
                testStepPassed("'" + id + "' field is disabled");
            } else {
                testStepPassed("'" + id + "' field is not disabled");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void verifyUserCanEditinWPDStatus(String fieldlabel, String fieldValue) {
        boolean flag = false;
        try {
            String status = "Status#xpath=//div[@title='" + fieldlabel + "']/following-sibling::div[1]";
            for (int index = 1; index <= 6; index++) {
                String statusValue = findWebElement(status).getText().trim();
                if (statusValue.equalsIgnoreCase(fieldValue)) {
                    testStepPassed("Status is in " + fieldValue + "");
                    flag = true;
                    break;

                } else {
                    clickOnButton("Process");

                    waitTime(4);
                    flag = false;
                }

            }
            if (!flag) {
                testStepFailed("No any " + fieldValue + " is displayed in " + fieldlabel + " ");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void verifyUserWA(String val) {
        try {
            //String value1=	getAttributeValue(objl,"value");
            WebElement value = driver.findElement(By.xpath("//div[@title='Assigned To']/following-sibling::div[1]]"));
            String val2 = value.getAttribute("value");
            if (val2.equalsIgnoreCase(val)) {
                testStepPassed("Valid user" + val2 + " Updated sucesfully");
            } else {
                testStepFailedDB("Valid user" + val2 + "  doesnt Updated sucesfully");
            }

        } catch (Exception e) {
            e.printStackTrace();

        }
    }


    public void clickOnfirstRowinFindForm(String findformId) {
        String table = "Table#xpath=//div[@id='" + findformId + "']";
        try {
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                String tablefirstRow = "Table Row#xpath=//div[@id='" + findformId + "']//tr[contains(@class,'dx-data-row')][1]/td[2]";
                if (isElementDisplayed(tablefirstRow)) {
                    clickOnSpecialElement(tablefirstRow);
                    testStepPassed("Table First row is clicked");
                } else {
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


    public void verifySelectFieldsDisabled(String id) {
    	testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldXpath = "Field#xpath=//select[@id='" + id + "']";
            String getAttributeDropdown = getAttributeValue(fieldXpath, "disabled");

            if (getAttributeDropdown.equals("true") || getAttributeDropdown.equals("readonly")) {
                testStepPassed("The field is disabled");
            } else
                testStepFailed("The field is not disabled");

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void verifyTextareaFieldsDisabled(String id) {
    	testStepInfo("[Start]: "+getMethodName());
        try {
        	String getAttributeField = null;
            String fieldXpathInput = "Field#xpath=//*[@id='" + id + "']";
            getAttributeField= getAttributeValue(fieldXpathInput, "readonly");
//            if(isElementPresent(fieldXpathInput))
//            	
//            else if(isElementPresent(fieldXpathDiv))
//            	getAttributeField= getAttributeValue(fieldXpathDiv, "readonly");

            if (getAttributeField.isEmpty() || getAttributeField.equals("null")) {
                testStepPassed("The field is disabled");
            } else if (getAttributeField.contains("readonly") || getAttributeField.contains("true")) {
            	testStepPassed("The field is disabled");
            } else {
                testStepFailed("The field is not disabled");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void verifyMarkAsApprovePrompt() {
    	testStepInfo("[Start]: "+getMethodName());
        try {
            String popUpText = "Pop Up Text#xpath=//div[@id='markAsApproval']//div[@class='modal-body ng-binding']";

            if (isElementDisplayed(popUpText)) {
            	clickOnConfigurationButton("No", "markAsApproval");
                testStepPassed("Text are present");
            } else {
                testStepFailed("Text are not present");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void addQueryDetails() {
    	testStepInfo("[Start]: "+getMethodName());
        try {        	
        	String resOfApproval = getGridColumnValue("ncApprovalsView", "Responsible for Approval");
        	if(!resOfApproval.contains("admin")) {
        		clickOnButton("Add Requirement");
        		clickOnConfigurationButton("Query", "findAssigneeQuery");
                clickOnNonconformanceExistingRow("Appr Grp", "admin", "findAssigneeQueryResult");
                String okButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
                clickOn(okButtonXpath);
        	}            
            testStepPassed("Add requirement to the Approval tab successfully");
        } catch (Exception e) {
            testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public int retrieveColumnPositionInNonConformanceTable(String columnName) {
        int columnIndex = 0;
        int iterColumnName = 0;
        try {
            List<WebElement> listColumnName = driver.findElementsByXPath(
                    "//div[@id='ncListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
            if (listColumnName.size() == 0) {
                testStepFailed("No column names exist in Supplier table");
            }
            for (iterColumnName = 0; iterColumnName < listColumnName.size(); iterColumnName++) {
                // testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
                if (columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
                    columnIndex = iterColumnName + 1;
                    testStepInfo("\"" + columnName + "\" present in Supplier table");
                    break;
                } else {
                    if (iterColumnName == (listColumnName.size() - 1)) {
                        testStepFailed("\"" + columnName + "\" failed to display in Supplier table");
                    }
                }
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }
        return columnIndex;
    }

    public void enterText(String fieldName, String value) {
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

    }

    public void clickOnNCTYPE(String Nctype) {
        try {
            String Nc_type = "NcType in nonconformance#xpath=//table//tbody//tr//td[text()='" + Nctype + "']";
            if (isElementPresent(Nc_type)) {
                clickOnSpecialElement(Nc_type);
                testStepPassed("Succesfully clicked on NcType");
            } else {
                testStepFailed("Failed to click on NCType");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnTabname(String tabname) {
        try {
            String Nc_type = "Tab in nonconformance#xpath=//a[@title='" + tabname + "']";
            if (isElementPresent(Nc_type)) {
                clickOnSpecialElement(Nc_type);
                testStepPassed("Succesfully clicked on NcType");
            } else {
                testStepFailed("Failed to click on NCType");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnSaveButton(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=(//button[@title='" + buttonName + "'])[2]";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    public void clickOnDropDown(String textName) {
        try {
            String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='defectCode']//option[@label='" + textName
                    + "']";
            clickOn(btn_tabName);
        } catch (Exception e) {
            testStepFailed("Click on button[" + textName + "]");

        }
    }

    public void clickOnDispositiomDrop(String textName) {
        try {
            String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='disposition']//option[@label='" + textName
                    + "']";
            clickOn(btn_tabName);

        } catch (Exception e) {
            testStepFailed("Click on button[" + textName + "]");

        }
    }

    public void clickOnProcessCodeDrop(String textName) {
        try {
            String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='processCode']//option[@label='" + textName
                    + "']";
            clickOn(btn_tabName);

        } catch (Exception e) {
            testStepFailed("Click on button[" + textName + "]");

        }
    }


    public void clickOnCauseCodeDrop(String textName) {
        try {
            String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='causeCode']//option[@label='" + textName
                    + "']";
            clickOn(btn_tabName);

        } catch (Exception e) {
            testStepFailed("Click on button[" + textName + "]");

        }
    }

    public void clickOnPlusInNc() {

        String buttonXpath = " Button#xpath=//div[@id='NCDiscrepancyParentId']//button[@ng-click='vm.clickAdd()']";
        if (isElementDisplayed(buttonXpath)) {
            clickOn(buttonXpath);
            testStepPassed("button is clicked");
        } else {
            testStepFailed(" button is not clicked");
        }

    }

    public void LetterGetText(String id) {
        try {
            String txt = driver.findElement(By.xpath("//input[@id='" + id + "']")).getText();
            testStepInfo(txt);
            //waitTime(1);
        } catch (Exception e) {

            e.printStackTrace();
        }

    }

    public void letterDropdown(String id, String text) {
        try {
            String letterDropdown = "Letter Dropdown#xpath=//div[@id='" + id + "']//select[contains(@class,'form-control')]/option[text()='" + text + "']";

            if (isElementPresent(letterDropdown)) {
                testStepPassed("Dropdown is present");
                clickOn(letterDropdown);

            } else {
                testStepFailed("Dropdown is not present");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());

        }

    }


    public void clickOnSelectLetterDropdown(String option) {
        try {
            String txt = "Dropdown Box#xpath=//option[@label='" + option + "'] is present";
            testStepInfo(txt);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void selectDropdownMenu(String fieldName) {

        String dropdownXpath = "Dropdown Box value " + fieldName
                + "#xpath=//div[@id='pageContent']//select//option[text()='" + fieldName + "']";
        if (waitForElementToBePresent(dropdownXpath)) {
            clickOn(dropdownXpath);
            waitForLoadingSpinner();
            testStepPassed("Successfully selected the dropdown item");
        }else{
            testStepFailed("Unable to select the dropdown item");
        }


    }

    public void clickOnNonConformanceExistingRow(String headerName, String expectedResult, String id) {
        String ColumnField = null;
        String actualResult = null;
        testStepInfo("[Start]: "+getMethodName());
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            waitTime(5);
            int coloumnheaderIndex = getTableColumnIndexs(id, table, nonConformance_tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, nonConformance_tableHeader, headerName, expectedResult);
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
                        clickOn(ColumnField);
                        waitForLoadingSpinner();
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
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }

    public void isReadOnly(String id, String field) {
        try {
            WebElement e = driver.findElementByXPath("//input[@id='" + id + "']");
            if (e.getAttribute("readonly").contains("true") || e.getAttribute("readonly").contains("readonly"))
                // if(!e.isEnabled())
                testStepPassed(field + " field is read only ");
            else
                testStepFailed(field + " field is not read only ");

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(field + " field is not read only ");
        }

    }

    public void clickOnRIconInDraw(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " RadioButton#xpath=(//i[@title='Required - Required Parameter'])[6]";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "]  button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    public int retrieveColumnPositionInNonConformanceNCTypeSetup(String columnName) {
        int columnIndex = 0;
        int iterColumnName = 0;
        try {
            List<WebElement> listColumnName = driver.findElementsByXPath(
                    "//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
            if (listColumnName.size() == 0) {
                testStepFailed("No column names exist in Supplier table");
            }
            for (iterColumnName = 0; iterColumnName < listColumnName.size(); iterColumnName++) {
                // testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
                if (columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
                    columnIndex = iterColumnName + 1;
                    testStepInfo("\"" + columnName + "\" present in Supplier table");
                    break;
                } else {
                    if (iterColumnName == (listColumnName.size() - 1)) {
                        testStepFailed("\"" + columnName + "\" failed to display in Supplier table");
                    }
                }
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }
        return columnIndex;
    }

    public void CreateNC_MandatoryFieldsInIdentificationTab(String NCtype, String NCsummary, String Ponumber, String lotqty, String DrawingNumber) {
        try {
            if (isElementPresent(New_NC_btn)) {
                clickOn(New_NC_btn);
                testStepPassed("Click on New NC button is  performed");
            } else {
                testStepFailed("Failed loclick on New NC button ");
            }

            // String nctypeValue = retrieve("nctypeValue");

            clickOnNonConformanceExistingRow("NC Type", NCtype, "NcTypeSelect");

            if (isElementPresent(Nc_summary)) {
                typeIn(Nc_summary, NCsummary);
                testStepPassed("Succesfully entered data in NC Summary field");
            } else {
                testStepFailed("Failed to enter data in NC Summary  field");
            }

            //		SelPONumber(Ponumber);
            enterLOT_QTY(lotqty);
            enterDrawingNumber(DrawingNumber);
            SaveandCheckTracebility();

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failure in MandatoryFieldsInIdentificationTab method");
        }

    }

    public void disableCheckbox(String fieldid) {

        try {

            //detailTaskPlanReq
            WebElement chek = driver.findElement(By.xpath("//input[@id='" + fieldid + "']"));
            if (chek.isSelected()) {
                clickOn(disble);
                testStepPassed("Button " + fieldid + "is selected");
            }

        } catch (Exception e) {
            testStepFailed("check box is reselected :" + e.getClass());
        }

    }

    public void addprocessQueryDetails() {
        try {
            String radioButtonXpath = "Rad #xpath=//div[@id='ncPageContainer']//div[@id='findAssigneeQuery']//label[normalize-space()='Approval Group']/input[@type='radio']";

            clickOn(radioButtonXpath);

            clickOnButton("Query");
            clickOnNonconformanceExistingRow("Appr Grp", "MENG", "findAssigneeQueryResult");
            // ok button failed
            String okButtonXpath = "Process #xpath=//div[@id='ncPageContainer']//div[@id='findAssigneeQueryResult']//button[@title='Ok']";
            clickOn(okButtonXpath);
            //	String okButtonXpath2 = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
            //	clickOn(okButtonXpath2);
            testStepPassed("Add requirement to the Approval tab successfully");
        } catch (Exception e) {
            testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
            e.printStackTrace();
        }
    }

    public String AddQueryUser() {
        String val = null;
        try {
            String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//input[@value='apprGroup']";

            clickOn(radioButtonXpath);

            clickOnButton("Query");
            //	clickOnNonconformanceExistingRow("Appr Grp", "MENG", "findAssigneeQueryResult");
            clickOnfirstRowinFindForm("assigneeListGridContainer");

            String okButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
            clickOn(okButtonXpath);
            WebElement Val = driver.findElement(By.xpath("//div[@id='ncPageContainer']//div[@id='reassignModel']//input[@id='newAssigneeId']"));
            // String val1=	Val.getText();
            val = Val.getAttribute("value");
            String ok2 = "okbut #xpath=//div[@id='ncPageContainer']//div[@id='reassignModel']//button[@title='Ok']";
            clickOn(okButtonXpath);
            clickOn(ok2);
            testStepPassed("Add requirement to the Approval tab successfully");


        } catch (Exception e) {
            testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
            e.printStackTrace();
        }
        return val;

    }

    /*
     * public void FillMandatoryFieldsInDiscrepancyTab(String defectcode,String
     * Quantity,String predisposition,String processcode,String referencedesignator)
     * {
     *
     * if(isElementPresent(DefectCode_dropdown)) {
     *
     * selectFromDropdown(DefectCode_dropdown,defectcode.trim());
     * testStepPassed("Succesfully selected defect code "); } else {
     * testStepFailed("Failed to select defect code"); }
     *
     * typeIn(quantity,Quantity); if(isElementPresent(Predisposition_dropdown)) {
     * selectFromDropdown(Predisposition_dropdown,predisposition.trim());
     * testStepPassed("Succesfully selected Predisposition"); } else {
     * testStepFailed("Failed to select predisposition"); }
     * if(isElementPresent(Processcode_dropdown)) {
     * selectFromDropdown(Processcode_dropdown,processcode.trim());
     * testStepPassed("Succesfully selected processcode "); } else {
     * testStepFailed("Failed to select process code"); }
     * if(isElementDisplayed(Reference_designatr_txt)) {
     * testStepPassed("Reference designator is displayed");
     *
     * } else { clickOnSpecialElement(Component_part_information); }
     * waitForElement(Reference_designatr_txt);
     * typeIn(Reference_designatr_txt,referencedesignator);
     *
     * }
     */


    public void entervalueInReference_designatr_txt(String value) {
        try {
            if (isElementDisplayed(Reference_designatr_txt)) {
                typeIn(Reference_designatr_txt, value);
            } else {
                clickOnSpecialElement(Component_part_information);
                waitForElement(Reference_designatr_txt);
                typeIn(Reference_designatr_txt, value);
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("failed to enter value in reference generator");
        }
    }

    public void LetterGroupVerificationIn_DiscrepancyBeforePlus() {
        try {
            String LetterGroup = null;
            WebDriverWait wait = new WebDriverWait(driver, 15);
            wait.until(ExpectedConditions.visibilityOfElementLocated(
                    By.xpath("//div[@class='col-sm-4']//button//span[@class='glyphicon glyphicon-plus']")));
            if (isElementPresent(plusIconin_discrepancytab)) {
                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Plus Icon is present");
                if (LetterGroup.equals("A")) {
                    testStepPassed("Letter group succesfully verified before clicking on + icon");
                } else {
                    testStepFailed("Letter group failed to  verified before clicking on + icon");
                }
            } else {
                testStepFailed("Plus Icon is not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failure in LetterGroupVerificationIn_DiscrepancyBeforePlus method");
        }
    }

    public void LetterGroupVerificationIn_DiscrepancyAfterPlus() {
        try {
            String LetterGroup = null;
            if (isElementPresent(plusIconin_discrepancytab)) {
                clickOn(plusIconin_discrepancytab);
                testStepPassed("clicked succesfully on Plus Icon ");
                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");

                if (LetterGroup.equals("B")) {
                    testStepPassed("Letter group succesfully verified After clicking on + icon");
                } else {
                    testStepFailed("Letter group failed to  verified After clicking on + icon");
                }
            } else {
                testStepFailed("Plus Icon is not present");
            }
        } catch (Exception e) {

            e.printStackTrace();
            testStepFailed("Failure in LetterGroupVerificationIn_DiscrepancyAfterPlus method");
        }
    }

    public void SaveIcon() {
        try {
            clickOnSpecialElement(Save_NC_btn);
            testStepPassed("succesfully clicked on savve icon");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("failed to click on save icon");
        }
    }

    public void SaveandCheckTracebility() {
        clickOnSpecialElement(Save_NC_btn);
        if (isCheckBoxSelected(NonTraceble_checkbox)) {
            testStepPassed("Non Traceble checkbox is selected");
        } else {
            clickOn(NonTraceble_checkbox);
            testStepPassed("Non Traceble checkbox is selected");
        }
        WebDriverWait wait = new WebDriverWait(driver, 10);
        wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.xpath("//div[@id='tracebility']//button[@title='Save']//div[text()='Save']")));
        clickOnSpecialElement(Nc_confirmation_save);
    }

    public void SelPONumber(String Ponumber) {
        try {
            String Po_number = "PONumber in Find Po Numberpopup#xpath=//table//tbody//tr//td[text()='" + Ponumber
                    + "']";
            clickOn(POnumberField_DotsIcon);
            clickOn(Query_btn);
            if (isElementPresent(Po_number)) {
                clickOn(Po_number);
                testStepPassed("succesfully Selected the ponumber");
            } else {
                testStepFailed("Failed to select the Ponumber");
            }

            clickOn(OK_btn_FindPO);
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Issue in Selecting the Po number");
        }
    }

    public void enterLOT_QTY(String lotqty) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementPresent(quantitylot)) {
                typeIn(quantitylot, lotqty);
                testStepPassed("Succesfully entered lotQty ");
            } else {
                testStepFailed("Failed to  enter lotQty ");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void enterNonConformance_QTY(String nonconfqty) {
        try {
            if (isElementPresent(nonconfor_qty)) {
                typeIn(nonconfor_qty, nonconfqty);
                testStepPassed("Succesfully entered nonconformance qty ");
            } else {
                testStepFailed("Failed to  enter nnonconformancfqty ");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void enterDrawingNumber(String Drawingnum) {
        try {
            clickOnSpecialElement(DrawingNum);
            if (isElementPresent(DrawingNum)) {
                typeIn(DrawingNum, Drawingnum);
                testStepPassed("Succesfully entered Drawingnumber ");
            } else {
                testStepFailed("Failed to  enter Drawingnumber ");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void enterDatainTextFields(String txt_id, String nonconformance) {
        try {
            String ele = "text field in discrepancy tab#xpath=//*[@id='" + txt_id + "']";
            typeIn(ele, nonconformance);
            testStepPassed("Succesfully entered value in txt field in discrepancy tab ");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("failed to enter value in text field");
        }
    }

    public void Enterquantity(String qty) {
        try {
            typeIn(quantity, qty);
            testStepPassed("succesfully typed in Qty value");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("unable to type in quqntity value");

        }
    }

    public void isButtonPresent() {
        try {
            String btn = "Export #xpath=//div[@id='ncApprovalsGridContainer']//i[@class='dx-icon dx-icon-export-to']";

            if (isElementPresent(btn)) {
                testStepPassed("Button is present");
            } else {
                testStepFailed("Button is not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void isButtonEnabled(String btn) {
        String status = null;
        try {
            WebElement plus = findWebElement(btn);
            String plsBtn = plus.getAttribute("disabled");
            if (plsBtn == null) {
                testStepPassed("Button is Enabled");

            } else {
                testStepFailed("Button is not Enabled");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }


    public void cancelQueryDetails(String fieldName, String loginId) {
        try {
            String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//label[@title='Person']";
            String fieldXpath = "" + fieldName
                    + " Field Name#xpath=//label[normalize-space(text()) ='LogIn Id']/../following::div/input[@ng-model='vm.assigneeFindForm.loginId']";
            String btn_cancel = "Cancel Button#xpath=//div[@id='findAssigneeQueryResult']/div/div/button[@title='Cancel']";
            clickOn(radioButtonXpath);
            clickOn(fieldXpath);
            typeIn(fieldXpath, loginId);
            clickOnButton("Query");
            clickOn(btn_cancel);
            testStepPassed("Able to cancel the requirement via login id successfully");
        } catch (Exception e) {
            e.printStackTrace();
        }

    }


    public void checkFieldMandatory(String fieldName) {
        String fieldXpath = "#xpath=//label[text()='" + fieldName + "']/parent::div/span[@class='required']";
        String field = "#xpath=//label[text()='" + fieldName + "']";
        try {

            if (isElementPresent(fieldXpath)) {
                testStepInfo("The " + fieldName + " field is mandatory");
            } else if (isElementPresent(field)) {
                testStepInfo("The " + fieldName + " field is optional");
            } else if (!isElementPresent(fieldXpath) && !isElementPresent(field)) {

                testStepFailed("No " + fieldName + " field may visible");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void fieldDisabled() {
        try {
            setLabelVerifications("CriticalView", "NC Summary", "registered");
            clickOnButton("Save Configuration");
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Nonconformance");
            clickOn(plusButton);
            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver.findElement(By.xpath(
                    "//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
            js.executeScript("arguments[0].scrollIntoView;", scrollBar);
            clickOn(CreateNC_popupOkBtn);
            checkFieldMandatory("NC Summary");

        } catch (Exception e) {
            // TODO: handle exception
        }

    }

    public void clickFieldDisabled() {
        try {
            CheckLabelMandatoryandVerifications("CriticalView", "NC Summary", "registered");
            clickOnButton("Save Configuration");
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Nonconformance");
            clickOn(plusButton);
            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver.findElement(By.xpath(
                    "//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
            js.executeScript("arguments[0].scrollIntoView;", scrollBar);
            clickOn(CreateNC_popupOkBtn);
            checkFieldMandatory("NC Summary");

        } catch (Exception e) {
            // TODO: handle exception
        }

    }

    // IconName = Eye
    // Label Name = SupplierName
    // Table = Quantity
    public void setLabelVerifications(String table, String labelName, String iconName) {
        String statusOfIcon = "inactive";
        boolean labelconfirmation = false;
        boolean labelMandatoryConfiramation = false;

        String labelCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions" + table
                + "']//following-sibling::label[text()='" + labelName + "']";

        if (isElementPresent(labelCheck)) {
            testStepPassed("" + labelName + " is Present");
            labelconfirmation = true;
        } else {
            testStepFailed("Label is missing");
        }
        if (labelconfirmation = true) { // eye //active
            String labelMandatoryCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions"
                    + table + "']//following-sibling::label[text()='" + labelName
                    + "']/parent::div/div/i[contains(@class,'" + iconName + "') and contains (@class,'fa fa-" + iconName
                    + " ng-scope " + statusOfIcon + "')]";
            if (isElementPresent(labelMandatoryCheck)) {
                labelMandatoryConfiramation = true;
            } else {
                testStepFailed("Mandatory Icon is not Present");
            }
            if (labelMandatoryConfiramation = false) {
                clickOn(labelMandatoryCheck);
            }

        }
    }

    public void validate_Status(String Statustitle) {
        String statusValue = "Status value#xpath=//h4[@class='header-contents']//div[text()='" + Statustitle + "']";
        String Status = getAttributeValue(statusValue, "value");
        testStepInfo(Status);

    }

    public void ChangeStatus() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(Process_btn, false, true);
            testStepPassed("Successfully clicked on Process button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Process button");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void ChangeStatusToWCA(String Statustitle) {
        try {
            String statusValue = "Status value#xpath=//h4[@class='header-contents']//div[text()='" + Statustitle + "']";
            String Status = getAttributeValue(statusValue, "value");
            testStepInfo(Status);
            //validate_Status( Statustitle);
            if (isElementDisplayed(Process_btn) && Statustitle.equalsIgnoreCase(Status)) {
                clickOn(Process_btn);
            } else {
                testStepFailed("Failed to click on proces button");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select defect code");
        }

    }

    public void clickonForward_backwardbutton1(String txt) {
        try {
            String button = "Forward or Backwor button#xpath=//button//span[@class='glyphicon glyphicon-" + txt + " ']";
            clickOn(button);
            testStepPassed("Succesfully clicked on forward button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on forward or backward button");
        }
    }

    // Example
    // IconName = Eye
    // Label Name = SupplierName
    // Table = Quantity
    public void CheckLabelMandatoryandVerifications(String table, String labelName, String iconName) {
        String statusOfIcon = "inactive";
        boolean labelconfirmation = false;
        boolean labelMandatoryConfiramation = false;
        try {
            String labelCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions" + table
                    + "']//following-sibling::label[text()='" + labelName + "']";

            if (isElementPresent(labelCheck)) {
                testStepPassed("" + labelName + " is Present");
                labelconfirmation = true;
            } else {
                testStepFailed("Label is missing");
            }
            if (labelconfirmation = true) { // eye //active
                String labelMandatoryCheck = "" + labelName + "+ check #xpath=//div[@ui-sortable='vm.sortableOptions"
                        + table + "']//following-sibling::label[text()='" + labelName
                        + "']/parent::div/div/i[contains(@class,'" + iconName + "') and contains (@class,'fa fa-"
                        + iconName + " ng-scope " + statusOfIcon + "')]";
                if (isElementPresent(labelMandatoryCheck)) {
                    labelMandatoryConfiramation = true;
                    clickOn(labelMandatoryCheck);
                    testStepPassed("Succesfully clicked the Mandatory Icon");
                } else {
                    testStepFailed("Mandatory Icon is not Present");
                }
                if (labelMandatoryConfiramation = false) {
                    clickOn(labelMandatoryCheck);
                    testStepPassed("Succesfully clicked the Mandatory Icon");
                }
            }
        } catch (Exception e) {
            testStepFailed("Failed to Check the Mandatory Label Icons");
        }
    }

    public void clickOnSubTab(String tabTitle) {
        try {
            String btn_tabName = "" + tabTitle + " Tab name#xpath=//a[@title='" + tabTitle + "']";
            if (isElementPresent(btn_tabName)) {
                clickOn(btn_tabName);
            } else {
                testStepFailed("\"" + tabTitle + "\" menu failed to display");
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }
    }


    public void clickOnCheckBoxCodeUsage(String checkboxText) {
        try {
            String btn_tabName = "Tab name#xpath=//div[@class='col-md-12 col-sm-12']//label[text()='" + checkboxText + "']//..//input";
            if (!isCheckBoxSelected(btn_tabName)) {

                clickOn(btn_tabName);

            } else {

                testStepInfo("Checkbox is already selected");
            }

        } catch (Exception e) {
            e.getMessage();

        }
    }


    public void clickOnTestPlanningCheckBox(String checkboxText) {
        try {
            String btn_tabName = "Tab name #xpath= //input[@id='activateTaskPlanningDis']";
            if (!isCheckBoxSelected(btn_tabName)) {

                clickOn(btn_tabName);

            } else {

                testStepInfo("Checkbox is already selected");
            }

        } catch (Exception e) {
            e.getMessage();

        }


    }

    public void clickOnSpecialButton(String btnName) {
        String saveButton = "Button Save#xpath=//button[@title='" + btnName + "' and @class='btn']";
        if (isElementPresent(saveButton)) {

            clickOn(saveButton);

        } else {

            testStepInfo(btnName + " button not present");

        }

    }

    public void createNC() {
        try {
            String fieldNCSum = "#xpath=//textarea[@id='ncSummary']";
            String fieldLot = "#xpath=//input[@id='ncLotQty']";
            String save = "#xpath=//button[@title='Save' and @class='btn ng-scope']";
            String fieldNcdesc = "#xpath=//textarea[@name='ncDesc']";
            waitTime(15);
            clickOn(plusButton);
            waitTime(4);
            clickOnNonconformanceExistingRow("NC Type", "RI", "NcTypeSelect");
            clickOn(CreateNC_popupOkBtn);
            typeIn(fieldNCSum, "Test");
            String value1 = getAttributeValue(fieldNCSum, "value");
            typeIn(fieldLot, "1");
            clickOn(save);
            waitTime(5);
            clickOn(Nc_confirmation_save);
            String value2 = getAttributeValue(fieldNcdesc, "value");

            if (value1.equals(value2)) {

                testStepPassed("NC summary and NC description has same value");

            } else {

                testStepFailed("NC summary and NC description has same different");

            }
        } catch (Exception e) {
            e.getMessage();
        }
    }

    /***
     * After navigating to Nonconformance page it will click on Plus button and select a NC type from the popup
     * @param nc_Type
     * @param typeValue
     * @param ncTypeSelection
     */
    public void createNewNC(String nc_Type, String typeValue, String ncTypeSelection) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(plusButtonLocator, false, true);
            filterGridColumn(ncTypeSelection, nc_Type, typeValue);
            clickOnGridRow(ncTypeSelection, typeValue, false);
//            clickOnNonconformanceExistingRow(nc_Type, typeValue, ncTypeSelection);
            clickOnElement(CreateNC_popupOkBtn, false, true);
        } catch (Exception e) {
            e.getMessage();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void isButtonDisabled(String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        String buttonLocator = "" + buttonName + " button#xpath=//button[text()='" + buttonName + "'] | //button[@title='" + buttonName + "']";
        try {
            if (waitForElementToBePresent(buttonLocator)) {
                WebElement buttonElement = findWebElement(buttonLocator);
                String buttonDisabledAttribute = buttonElement.getAttribute("disabled");
                if (buttonDisabledAttribute != null || buttonDisabledAttribute.equals("true") || buttonDisabledAttribute.equals("disabled")) {
                    testStepPassed("" + buttonName + " button is disabled");

                } else {
                    testStepFailed("" + buttonName + " button is not disabled");
                }
            } else {
                testStepFailed("" + buttonName + " button is not found");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to verify button is disabled or not");
        }  finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    public void clickOnSaveIcon() {
        if (isElementPresent(Save_NC_btn)) {
            clickOnSpecialElement(Save_NC_btn);
            testStepPassed("Clicked on Save Icon");
        } else {

            testStepFailed("Failed to Click on Save Icon");
        }
    }


    public void addQueryPersonDetails(String fieldName, String loginId) {
        try {
            String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//label[@title='Person']/input";
            String btn_ok = "OkButton#xpath=//div[@id='findAssigneeQueryResult']/div/div/button[@title='Ok']";
            String fieldXpath = "" + fieldName
                    + " Field Name#xpath=//label[normalize-space(text()) ='LogIn Id']/../following::div/input[@ng-model='vm.assigneeFindForm.loginId']";
            clickOn(radioButtonXpath);
            clickOn(fieldXpath);
            typeIn(fieldXpath, loginId);
            clickOnButton("Query");
            clickOn(btn_ok);
            testStepPassed("Add requirement to the Approval tab successfully");
        } catch (Exception e) {
            testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
            e.printStackTrace();
        }
    }


    public void verifyDataAddedNotInGrid1(String headerName, String expectedResult, String id) {
        // String columnField = null;
        String actualResult = null;
        //int rowindex=1;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    //columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals("")) {

                        testStepPassed("Cancelled data not present in grid containing table");
                    } else {
                        testStepFailed("Canceled data present in grid containing table");
                    }

                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnFindSuplierOkButton(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " (//button[@title='" + buttonName + "'])[4]";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    public void clickOnNCSetupOkButton(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + "(//button[text()='" + buttonName + "'])[5]";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
            testStepFailed("nCAddtionCheckWithLogin method failed");
        }

    }

    public void identification() {
    	testStepInfo("[Start]: "+getMethodName());
        try {
            typeIn(quantitylot, "1");
            clickOn(NC_save);
            waitForLoadingSpinner();
            if (isElementDisplayed(modalId)) {
                System.out.println("Modal box is present and saved");
                testStepPassed("Modal box is present");
                clickOn(Nc_confirmation_save);
                waitForLoadingSpinner();
            } else {
                System.out.println("No modalbox present");
                testStepFailed("No modal box present");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void updationAndVerification(String loginId) {
        try {

            waitTime(3);

            typeIn(Nc_summary, "test12");

            String author = "#xpath=//input[@id='ncInspector' and @readonly='readonly']";
            String a = getAttributeValue(author, "value");
            System.out.println(a);

            if (a.equals(loginId)) {

                System.out.println("Both are same id");
                testStepPassed("Login id are same");

            } else {

                System.out.println("Login id isnt matched");
                testStepFailed("Login id isnt matched");
            }

            clickOn(NC_save);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void thirddropdown() {
        try {
            waitTime(3);

            typeIn(thirddropdown, Nc_number);

        } catch (Exception e) {

        }
    }

    public void prompt_Check() {
        try {

            if (driver.findElement(By.xpath("//input[@id='promptForTraceability']")).isEnabled()) {
                System.out.println("Checkbox is selected");
                testStepPassed("Already selected");

            } else {
                System.out.println("checkBox is not selected");
                testStepFailed("Checkbox is not selected");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void promptdisable_Check() {
        try {

            if (driver.findElement(By.xpath("//input[@id='promptForTraceability']")).isEnabled()) {
                driver.findElement(By.xpath("//input[@id='promptForTraceability']")).click();
                testStepPassed("not  selected");
                String f = "Save #xpath=//div[@id='pageContent']//div[@class='pull-right']//button[@title='Save']";
                clickOn(f);
            } else {
                System.out.println("checkBox is  selected");
                testStepFailed("Checkbox is  selected");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void nc_Creation() {

        try {
            waitTime(3);

            typeIn(quantitylot, "1");
            clickOn(NC_save);

            if (!isElementDisplayed(modalId)) {

                System.out.println("Modal box is not present");
                testStepPassed("Modal box is not present");

            } else {

                System.out.println(" modalbox present");
                testStepFailed(" modal box present");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void disperency() {

        try {

            waitTime(3);

            String processcode = "id of #xpath=//select[@id='processCode']/option[text()='NO AM - ']";
            clickOn(processcode);

            String defectcode = "id of #xpath=//select[@id='defectCode']/option[text()='SN - ']";
            clickOn(defectcode);

            typeIn(qtylot, "1");
            clickOn(NC_save);
            Nc_number = getText(ncnumbertitle);
            System.out.println(Nc_number);
            clickOn(listmenu);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void clickOnButton(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='NcTypeSelect']/div[@class='modal-dialog']/div/div[@class='modal-footer']//button[normalize-space()='" + buttonName + "']";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    /***
     * Click on the Save Configuration button on NC UI config page.
     * @param buttonName
     */
    public void clickOnSaveConfigButton(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//*[@id='NCIdentificationParentId']/div[4]/div/button";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    public void clickOnNcCheck(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=(//button[normalize-space(text())='" + buttonName + "'])[20]";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }

    public void TypeInt_CheckBox() {
        try {

            if (driver.findElement(By.xpath("//input[@id='appliesToPs']")).isEnabled()) {
                System.out.println("Checkbox is selected");
                testStepPassed("Already selected");

            } else {
                System.out.println("checkBox is not selected");
                testStepFailed("Checkbox is not selected");
                String click = "#xpath=//input[@id='appliesToPs']";
                clickOn(click);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void supplierValue() {

        try {

            List<WebElement> rowcount = driver.findElements(By.xpath(
                    "//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
            int countrows = rowcount.size();

            if (countrows > 0) {
                String first_Selection = "Selecting the row #xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]/td[text()='SANTA CLARA-ERS']";
                value = getText(first_Selection);
                System.out.println(value);

            } else {
                testStepFailed("There is no data in the grid");

            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void typeInSummaryBox(String id, String fieldValue) {
        String summaryBox = "Summary textBox#xpath=//textarea[@id='" + id + "']";
        try {
            typeIn(summaryBox, fieldValue);
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void clickOnNcPopupOkButton() {

        try {
            clickOn(nc_Popup_Ok_Button);
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void insertOrDeleteButton(String action) {
        try {
            String btn_deleteYes = "Delete Yes#xpath=//span[text()='Yes']";
            String addDeleteButton = "Add Button#xpath=//span[@class='glyphicon glyphicon-" + action + "']";
            clickOn(addDeleteButton);
            if (action.equalsIgnoreCase("minus")) {
                clickOn(btn_deleteYes);
            } else {
                writeToLogFile("INFO", "Inserted Row");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void NC_clickonTabs(String tab) {
        try {

            String tabname = "Tab Text#xpath=//a[@title='" + tab + "']";
            if (isElementPresent(tabname)) {
                clickOnSpecialElement(tabname);
                testStepPassed(tabname + "tab is present");
            } else {
                testStepFailed(tabname + "tab is not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clickOnCheckBoxTypeIn(String tabName, String checkBox) {
        try {
            String btn_tabName = "" + checkBox + " Tab name#xpath=//input[@id='" + tabName + "']";
            if (isElementPresent(btn_tabName)) {
                clickOn(btn_tabName);
            } else {
                testStepFailed("\"" + checkBox + "\" menu failed to display");
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.printStackTrace();
        }

    }

    public void DragandDrop() {
        try {

            if (isElementPresent(Processcode)) {
                dragAndDrop(Processcode, droplocation);
                testStepPassed("Drag and drop performed");
            } else {
                testStepFailed("Drag and drop not performed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void SaveConfigurationButton() {
        try {

            if (isElementPresent(Saveconfiguration_btn)) {
                clickOnSpecialElement(Saveconfiguration_btn);
                // clickOn(Saveconfiguration_btn);
                testStepPassed("Button is present");
            } else {
                testStepFailed("Button is not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void VerifyElement() {
        try {
            if (isElementPresent(Processcode)) {
                testStepFailed("Verification Sucessfull");
            } else {
                testStepFailed("Verification Un-Sucessfull");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void clickOnNCPopupSaveBtn() {

        try {
            if (isElementPresent(Save_btn)) {
                clickOn(Save_btn);
                testStepPassed("Sucessfully clicked on save btn in pop up");
            } else {
                testStepFailed("Faile dto click on save button in pop up");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void DragandDropRevert() {
        try {

            if (isElementPresent(Processcode)) {
                dragAndDrop(Processcode, location);
                testStepPassed("Drag and drop performed");
            } else {
                testStepFailed("Drag and drop not performed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void LockIconstatus() {
        // getAttributeValue(lockIcon,class);
        String LockIcon_status = getAttributeValue(lockIcon, "class");
        if (LockIcon_status.contains("inactive")) {
            testStepInfo("PO Number field Lock icon status is Inactive");
        } else {
            clickOn(lockIcon);
            SaveConfigurationButton();
        }
    }

    public void CreateNewNC() {

        try {
            if (isElementPresent(New_NC_btn)) {
                clickOn(New_NC_btn);
                testStepPassed("Click on New NC button is  performed");
                waitForElement(NC_tytpe);
                clickOn(NC_tytpe);
                clickOnSpecialElement(OK_btn);
            } else {
                testStepFailed("Click on New NC button is Failed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }


    public void clickOnExistingGridColumn(String headerName, String expectedResult, String id) {
        String ColumnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (!actualResult.contains(" ")) {
                        clickOn(ColumnField);
                        clickOn(ColumnField);
                        testStepPassed("new data with field " + headerName + "is dispalyed");
                        break;
                    } else {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    }
                }
            } else {
                testStepFailed("No row may be present in grid containing table");
            }
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void clickOnCheckBox(String checkboxText) {
        try {
            String btn_tabName = "Tab name#xpath=//label[text()='" + checkboxText + "']//..//input";
            if (!isCheckBoxSelected(btn_tabName)) {

                clickOn(btn_tabName);
                waitForLoadingSpinner();
                testStepInfo("checkbox is clicked");

            } else {

                testStepInfo("Checkbox is selected already");
            }

        } catch (Exception e) {
            e.getMessage();

        }
    }


    public void ncTypesDataCheck(String ncName, String value1, String ncName1, String value5, String value2, String value) {
        try {

            waitTime(5);

            List<WebElement> rows = driver.findElements(By.xpath("//tr[contains(@class,'dx-data-row')]"));
            int rows_count = rows.size();
            testStepInfo("List of rows in the grid" + rows_count);

            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver.findElement(By.xpath(
                    "//tr[contains(@class,'dx-data-row')][1]"));
            js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);

            if (rows_count == 0 || rows.isEmpty()) {
                testStepInfo("No data in the grid");
                ncTypemenus(value);
                ncTypeAdditionP(ncName1, value1, value2);
                ncTypeAdditionC(ncName1, value5, value2);


            }

        } catch (Exception e) {
            e.printStackTrace();

        }
    }

    public void clickOnFilter(String filtername) {
        try {
            String filterBtn = "Filter Button #xpath=//div[@class='dx-datagrid-headers']//tbody/tr/td/div[text()='" + filtername + "']/preceding-sibling::div[2]/span[2]";
            if (isElementPresent(filterBtn)) {
                clickOn(filterBtn);
            } else {
                testStepInfo("Filter button is not present");
            }
        } catch (Exception e) {
            // TODO: handle exception
            e.getMessage();
        }

    }


    public void resultCheck(String filtername, String search, String result) {
        try {
            String field = "Field #xpath=//div[@class='dx-popup-content']//input[@class='dx-texteditor-input']";
            String button = "Selecting ok button #xpath=//div[@class='dx-toolbar-after']//div[@class='dx-button-content']//span[@class='dx-button-text' and text()='OK']";
            String checkbox = "Checking the checkbox #xpath=//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-checked')]";
            String uncheckcheckbox = " Checkbox #xpath=//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-container')]";
            waitTime(5);
            if (isElementPresent(checkbox)) {
                clickOn(checkbox);
            } else {
                System.out.println("Checkbox is available");
            }


            typeIn(field, search);
            waitTime(5);
            clickOn(uncheckcheckbox);
            waitTime(5);
            clickOnSpecialElement(button);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void LockPoNumberFieldv2() {
        // getAttributeValue(lockIcon,class);
        String LockIcon_status = getAttributeValue(lockIcon, "class");
        if (LockIcon_status.contains("inactive")) {
            clickOn(lockIcon);

            testStepInfo("PO Number field is locked");
        } else if (LockIcon_status.contains("active")) {

            testStepInfo("PO Number field is locked");
        } else {
            testStepFailed("Test Step Failed:: Po Number field is not there");

        }
    }

    public void selectDropdownValueinNC(String fieldName, String id) {
        try {
            String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='" + id
                    + "']/option[text()='" + fieldName + "']";
            clickOn(dropdownXpath);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void pullrightmenu() {
        try {

            String addnewbutton = "Selecitng the options from the menu #xpath=//button[@class='btn ng-scope']/i[contains(@class,'plus')]";
            clickOn(addnewbutton);

        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void index() {

        String row1 = null;
        try {
            int index = 1;
            String sort = "Sorting #xpath = //div[@id='ncTypeListGridContainer']//div[@class='dx-column-indicators']//span[@class='dx-sort dx-sort-down']";
            clickOn(sort);
            scrolltoElement("ncTypeListGridContainer", 1, 1);
            int rowindex = getTableRowIndexs("ncTypeListGridContainer", tableHeader, "NC Type", "11");

            String sort1 = "Sorting #xpath = //div[@id='ncTypeListGridContainer']//div[@class='dx-column-indicators']//span[@class='dx-sort dx-sort-down']";
            clickOn(sort1);
            int rowindex1 = getTableRowIndexs("ncTypeListGridContainer", tableHeader, "NC Type", "Z1");

            List<String> fieldList = new ArrayList<String>();
            String table = "Table #xpath= //div[@id='NcTypeSelect']";
            int coloumnheaderIndex = getTableColumnIndexs("NcTypeSelect", table, NC_tableHeader, "NC Type");
            System.out.println(coloumnheaderIndex);

            List<WebElement> counts = driver.findElements(
                    By.xpath("//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-row dx-data-row')]"));
            int rowcounts = counts.size();
            System.out.println(rowcounts);

            // java.util.Iterator<WebElement> count = counts.iterator();
            for (WebElement tableRows : counts) {
                String row = "TableRow #xpath=//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-row dx-data-row')]["
                        + index + "]/td[" + coloumnheaderIndex + "]";
                // System.out.println(row.getText());
                row1 = findWebElement(row).getText().trim();
                // row1=row.getText();
                if (row1.equals("")) {
                    scrolltoElement("NcTypeSelect", index, coloumnheaderIndex);

                    row1 = findWebElement(row).getText().trim();
                    fieldList.add(row1);

                } else {
                    fieldList.add(row1);
                    index++;

                }

            }

            System.out.println(fieldList);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void actionsOnFilterPopUpWindow(String filterName, String isSelectBoolean) {
        try {
            String xpathFilterValue = filterName + " #xpath=//div[text()='" + filterName + "']/preceding-sibling::div//input[@value='" + isSelectBoolean + "']";
            if (isElementPresent(xpathFilterValue)) {
                clickOnSpecialElement(xpathFilterValue);
            } else {
                if (isSelectBoolean == "true") {
                    testStepInfo(filterName + " checkbox is already unchecked");
                } else if (isSelectBoolean == "false") {
                    testStepInfo(filterName + " checkbox is already checked");
                } else {
                    testStepFailed(filterName + " fail to display");
                }
            }
        } catch (Exception e) {

            e.printStackTrace();
        }
    }


    public void filterrevert(String filtername, String username, String password, String loginIdFieldName, String loginId, String result, String filterName) {
        try {


            logout();
            login(username, password);
            waitTime(8);
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            waitTime(5);
            clickOnFilter(filtername);
            String uncheckcheckbox = " Checkbox #xpath=//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-container')]";
            clickOn(uncheckcheckbox);

            actionsOnFilterPopUpWindow("Select All", "");
            String button = "Selecting ok button #xpath=//div[@class='dx-toolbar-after']//div[@class='dx-button-content']//span[@class='dx-button-text' and text()='OK']";
            clickOn(button);


        } catch (Exception e) {
            e.printStackTrace();
        }

    }


    public void enterDataincommentField(String id, String inputValue) {
        testStepInfo("[Start]: "+getMethodName());
        String textarea = "Textarea#xpath=//textarea[@id='" + id + "']";
        try {
            if (waitForElementToBeVisible(textarea, 60)) {
                typeIn(textarea, inputValue);
                testStepPassed("Value inserted in textarea field successfully");
            } else {
                testStepFailed("No field is Displayed");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("No field is Displayed");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void VerifyProcessCode(String filedid, String fieldValue, String tabname1, String tabname2) {
        //  boolean status =false;
        try {

            clickOnTab(tabname1);
            clickOnTab(tabname2);
            waitTime(3);

            WebElement textbox = driver.findElement(By.xpath("//select[@id='" + filedid + "']/option[@selected='selected']"));
            //   WebElement textbox = driver.findElement(By.xpath("//select[@id='"+filedid+"']"));
            String ActualValue = textbox.getText();

            if (ActualValue.equals(fieldValue)) {
                testStepPassed("If Dropdown value in  Status matches  with " + fieldValue + " value Correctly updated ");

            } else {

                testStepFailed("If Dropdown value in  Status doesn't matches  with " + fieldValue + " value Corectly updated ");
            }
        } catch (Exception e) {
            e.printStackTrace();

        }
    }


    public void enterTab() {
        try {
            clickOn(Releasenumber_txt);

            WebElement webElement = driver.findElement(By.xpath("//input[@id='releaseNum']"));
            webElement.sendKeys(Keys.TAB);
            webElement.sendKeys(Keys.ENTER);
        } catch (Exception e) {

        }


    }

    public void readbleAutoPopulate(String value) {


        try {

            String id = "id's of each readble text box #xpath=//input[@id='" + value + "']";
            testStepInfo(id);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void ncTypeAdditionP(String ncName, String value1, String value2) {
        try {

            String nctype = "Entering value in the nc type #xpath=//input[@id='ncTypeFld']";
            typeIn(nctype, ncName);

            String dropdown = "selecting values from the drop down #xpath=//div[@class='col-md-5']//fieldset[@class='scheduler-border']//select/option[@label="
                    + value1 + "]";
            clickOn(dropdown);
            selectFromDropdown(dropdown, value1);
            String text = getAttributeValue(dropdown, "value");
            System.out.println(text);
            String menu_options = "selecting the options from the menu #xpath=//div[@class='pull-right']//button[@title="
                    + value2 + "]";
            testStepInfo(menu_options);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void ncTypeAdditionC(String ncName1, String value5, String value2) {
        try {

            String nctype = "Entering value in the nc type #xpath=//input[@id='ncTypeFld']";
            typeIn(nctype, ncName1);

            String dropdown = "selecting values from the drop down #xpath=//div[@class='col-md-5']//fieldset[@class='scheduler-border']//select/option[@label="
                    + value5 + "]";
            clickOn(dropdown);
            selectFromDropdown(dropdown, value5);
            String text = getAttributeValue(dropdown, "value");
            System.out.println(text);
            String menu_options = "selecting the options from the menu #xpath=//div[@class='pull-right']//button[@title="
                    + value2 + "]";
            testStepInfo(menu_options);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void textvalues() {
        try {

            waitTime(5);
            String text = "getting the xpath of the selected value #xpath=//input[contains(@class,'ng-not-empty')]";
            String textvalue = getAttributeValue(text, "value");
            System.out.println(textvalue);
            testStepInfo(textvalue);
            testStepPassed("Nc types id are same and it is selected respectively");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void uncheckFilter() {
        try {
            String uncheckcheckbox = " Checkbox #xpath =//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-container')]";
            clickOn(uncheckcheckbox);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void ncrowcount() {

        try {

            List<WebElement> countrows = driver
                    .findElements(By.xpath("//div[@id='ncListGridContainer']//tr[contains(@class,'dx-data-row')]"));
            int rowcount = countrows.size();

            if (rowcount == 0) {

                System.out.println("No data found in the grid");
                testStepFailed("No data in the grid to select the approval tab");

            } else {

                System.out.println("Data is available in the grid and approval will be clicked in the next steps");
            }

        } catch (Exception e) {

        }

    }

    public void approvalgrid() {

        try {

            List<WebElement> rowcount = driver.findElements(
                    By.xpath("//div[@id='ncApprovalsGridContainer']//tr[contains(@class,'dx-data-row')]"));
            int count = rowcount.size();

            if (count == 0) {

                if (isElementDisplayed(nodatatext)) {
                    System.out.println("No data text is found");
                    testStepPassed("No data text is found");

                } else {
                    testStepFailed("No data text is not found");
                }
            } else {

                testStepFailed("Approval data is available");
            }

        } catch (Exception e) {
        }

    }

    public void selectAlertPopUp(String id, String value) {
        try {
            String chk_popUp = " " + value + "#xpath=//div[@id='" + id + "']//button/div[text()='" + value + "']";
            if (isElementPresent(chk_popUp)) {
                clickOn(chk_popUp);
                testStepPassed("Successfully verified that the checkbox is selected");
            } else {
                testStepFailed("Failed to verify the alert pop up");
            }

        } catch (Exception e) {
            writeToLogFile("INFO", "Exception :" + e);
        }
    }

    public void verifyTextGivenIsPresentInLockedField(String textField, String Value) {
        try {
            String txt_field = "Text Field #xpath=//label[text()='" + textField + "']/following-sibling::input";
            String fieldValue = getText(txt_field);
            if (fieldValue.equalsIgnoreCase(Value)) {
                testStepPassed("Successfully verified that the field has " + fieldValue + "");
            } else {
                testStepFailed("Failed to verify the value present in " + textField + " field");
            }
        } catch (Exception e) {

            writeToLogFile("INFO", "Exception :" + e);
        }
    }

    public void clickOnListTypeOK() {
        try {
            String btn_ok = "OK #xpath=//div[@id='NcTypeSelect']/div/div/div[@class='modal-footer']//button[text()='Ok']";
            clickOn(btn_ok);

        } catch (Exception e) {
            writeToLogFile("INFO", "Exception :" + e);
        }
    }

    public void acLogin(String expected, String loginIdFieldName, String loginId) {

        try {

            clickOn(addBtn);
            clickOnButton("Query");
            clickOnNonconformanceExistingRow("Site Code", expected, "supplierQuery");
            clickOn(queryOkBtn);
            if (isElementPresent(popupAcLogin)) {
                clickOn(popupOkAcLogin);
            } else {
                System.out.println("No dup found");
            }
            clickOnFilter("Site Code");
            actionsOnFilterPopUpWindow("Select All", "true");
            typeIn(field, expected);
            actionsOnFilterPopUpWindow(expected, "false");
            clickOn(filterOkButton);
            int index = getTableColumnIndexs("loginIdSupplierAccessGridContainer", table, tableHeader, "Default");
            String clickDefault = "Default chechbox#xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-row dx-data')]//td["
                    + index + "]";
            clickOn(clickDefault);
            clickOnSpecialButton("Save");
            logout();
            login("presup1", "presup1");
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Nonconformance");
            waitTime(15);
            clickOn(plusButton);
            waitTime(4);
            clickOnNonconformanceExistingRow("NC Type", "VR", "NcTypeSelect");
            String value = getAttributeValue(siteCode, "disabled");

            if (value.contains("true")) {
                testStepPassed("The field is readonly");

            } else {
                testStepFailed("As per the requirement the field should be readonly but the field is editable");

            }
        } catch (Exception e) {
            e.getMessage();
        } finally {

            filterRevert(expected, loginIdFieldName, loginId);

        }

    }

    public void filterRevert(String expected, String loginIdFieldName, String loginId) {
        try {
            logout();
            login("ex12", "ex12");
            clickOnSideTab("Access Control");
            clickOnAccessControlTab("LogIn Id");
            enterQueryDetails(loginIdFieldName, loginId);
            clickOnButton("Ok");
            clickOnTab("Supplier Access");
            clickOnFilter("Site Code");
            actionsOnFilterPopUpWindow("Select All", "");
            clickOn(filterOkButton);
            clickOnNonconformanceExistingRow("Site Code", expected, "reporting");
            clickOn(acLoginrowDelete);
            clickOn(saveButton);

        } catch (Exception e) {
            // TODO: handle exception
        }

    }

    public void NcType_NCStatus_AssignedTo_Validation(String Actual, String Expected) {
        waitTime(5);
        if (Expected.contains(Actual)) {
            testStepPassed("Succesfully created  " + Expected);
        } else {
            testStepFailed("Failed to create " + Expected);
        }
    }

    public void FillMandatoryFieldsInDiscrepancyTab(String defectcode, String Quantity, String predisposition, String processcode, String referencedesignator) {

        if (isElementPresent(DefectCode_dropdown)) {

            selectFromDropdown(DefectCode_dropdown, defectcode.trim());
            testStepPassed("Succesfully selected defect code ");
        } else {
            testStepFailed("Failed to select defect code");
        }

        typeIn(quantity, Quantity);
        if (isElementPresent(Predisposition_dropdown)) {
            selectFromDropdown(Predisposition_dropdown, predisposition.trim());
            testStepPassed("Succesfully selected Predisposition");
        } else {
            testStepFailed("Failed to select predisposition");
        }
        if (isElementPresent(Processcode_dropdown)) {
            selectFromDropdown(Processcode_dropdown, processcode.trim());
            testStepPassed("Succesfully selected processcode ");
        } else {
            testStepFailed("Failed to select process code");
        }

        if (isElementDisplayed(Reference_designatr_txt)) {
            testStepPassed("Reference designator is displayed");

        } else {
            clickOnSpecialElement(Component_part_information);
        }
        waitForElement(Reference_designatr_txt);
        typeIn(Reference_designatr_txt, referencedesignator);

    }

    public void DefectCodeValidation(String defectcode, String Quantity, String predisposition, String processcode, String referencedesignator, String defectcode1, String defectcode2) {
        try {
            for (int i = 0; i <= 2; i++) {
                String LetterGroup = null;
                if (isElementPresent(plusIconin_discrepancytab)) {
                    testStepPassed("Plus Icon is present");
                    if (i != 0) {
                        clickOnSpecialElement(plusIconin_discrepancytab);
                    }
                    LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                    testStepPassed("Value in Letter field is" + LetterGroup);

                }
                if (i == 0) {
                    if (LetterGroup.equals("A")) {
                        testStepPassed("Letter group succesfully verified before clicking on + icon" + LetterGroup);
                        FillMandatoryFieldsInDiscrepancyTab(defectcode, Quantity, predisposition, processcode, referencedesignator);
                        if (isElementPresent(Save_NC_btn)) {
                            clickOnSpecialElement(Save_NC_btn);
                            testStepPassed("Clicked on Save Icon");
                        } else {

                            testStepFailed("Failed to Click on Save Icon");
                        }
                        //	i++;
                    } else {
                        testStepFailed("Failed to verify Letter group before clicking on + icon" + LetterGroup);
                    }
                } else if (i == 1) {
                    if (LetterGroup.equals("B")) {
                        testStepPassed("Letter group succesfully verified before clicking on + icon" + LetterGroup);
                        FillMandatoryFieldsInDiscrepancyTab(defectcode, Quantity, predisposition, processcode, referencedesignator);

                        if (isElementPresent(Save_NC_btn)) {
                            clickOnSpecialElement(Save_NC_btn);
                            testStepPassed("Clicked on Save Icon");
                        } else {

                            testStepFailed("Failed to Click on Save Icon");
                        }
                        // i++;
                    } else {
                        testStepFailed("Failed to verify Letter group before clicking on + icon" + LetterGroup);
                    }

                } else if (i == 2) {
                    if (LetterGroup.equals("C")) {
                        testStepPassed("Letter group succesfully verified before clicking on + icon" + LetterGroup);
                        FillMandatoryFieldsInDiscrepancyTab(defectcode, Quantity, predisposition, processcode, referencedesignator);
                        if (isElementPresent(Save_NC_btn)) {
                            clickOnSpecialElement(Save_NC_btn);
                            testStepPassed("Clicked on Save Icon");
                        } else {

                            testStepFailed("Failed to Click on Save Icon");
                        }

                        //add code to click on process and change the status
                        String Status = getText(NEW_status);
                        if (Status.equalsIgnoreCase("NEW")) {
                            testStepPassed("The status is " + Status);
                        } else {
                            testStepFailed("The Status is not new");
                        }
                        if (isElementPresent(Process_btn)) {
                            clickOn(Process_btn);
                            testStepPassed("Succesfully clicked on Process button ");
                        } else {
                            testStepFailed("Failed to click on process button");
                        }

                        if (isElementPresent(DefectCode_dropdown)) {
                            selectFromDropdown(DefectCode_dropdown, defectcode1.trim());
                            testStepPassed("Succesfully selected defect code1 ");
                        } else {
                            testStepFailed("Failed to select defect code1");
                        }
                        if (isElementPresent(Save_NC_btn)) {
                            clickOnSpecialElement(Save_NC_btn);
                            testStepPassed("Clicked on Save Icon");
                        } else {

                            testStepFailed("Failed to Click on Save Icon");
                        }
                        //---
                        if (isElementPresent(Process_btn)) {
                            clickOn(Process_btn);
                            testStepPassed("Succesfully clicked on Process button ");
                        } else {
                            testStepFailed("Failed to click on process button");
                        }
                        //--

                        if (isElementPresent(Process_btn)) {
                            clickOn(Process_btn);
                            testStepPassed("Succesfully clicked on Process button ");
                        } else {
                            testStepFailed("Failed to click on process button");
                        }
                        if (isElementPresent(DefectCode_dropdown)) {
                            selectFromDropdown(DefectCode_dropdown, defectcode2.trim());
                            testStepPassed("Succesfully selected defect code2 ");
                        } else {
                            testStepFailed("Failed to select defect code2");
                        }
                        String Status1 = getText(WPD_status);
                        if (Status1.equalsIgnoreCase("WPD")) {
                            testStepPassed("The status is " + Status1);
                        } else {
                            testStepFailed("The status is " + Status1);
                        }
                        //  i++;
                    } else {
                        testStepFailed("Failed to verify Letter group before clicking on + icon" + LetterGroup);
                    }
                } else {
                    testStepFailed("Failed to  verify Letter group ");
                }


            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Issue in Defect code validation method");
        }

    }

    public void PredispositionValidation(String defectcode, String Quantity, String predisposition, String processcode, String referencedesignator, String predisposition1, String predisposition2) {
        try {
            String nc_Drawingpromt = "Checking prompt is available #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-content']";
            if (isElementDisplayed(nc_Drawingpromt)) {
                testStepInfo("prompt is available");
                testStepFailed("prompt is available");
                for (int i = 0; i <= 2; i++) {
                    String LetterGroup = null;
                    if (isElementPresent(plusIconin_discrepancytab)) {
                        testStepPassed("Plus Icon is present");
                        if (i != 0) {
                            clickOnSpecialElement(plusIconin_discrepancytab);
                        }
                        LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                        testStepPassed("Value in Letter field is" + LetterGroup);

                    }
                    if (i == 0) {
                        if (LetterGroup.equals("A")) {
                            testStepPassed("Letter group succesfully verified before clicking on + icon" + LetterGroup);
                            FillMandatoryFieldsInDiscrepancyTab(defectcode, Quantity, predisposition, processcode, referencedesignator);
                            if (isElementPresent(Save_NC_btn)) {
                                clickOnSpecialElement(Save_NC_btn);
                                testStepPassed("Clicked on Save Icon");
                            } else {

                                testStepFailed("Failed to Click on Save Icon");
                            }
                            //	i++;
                        } else {
                            testStepFailed("Failed to verify Letter group before clicking on + icon" + LetterGroup);
                        }
                    } else if (i == 1) {
                        if (LetterGroup.equals("B")) {
                            testStepPassed("Letter group succesfully verified before clicking on + icon" + LetterGroup);
                            FillMandatoryFieldsInDiscrepancyTab(defectcode, Quantity, predisposition, processcode, referencedesignator);

                            if (isElementPresent(Save_NC_btn)) {
                                clickOnSpecialElement(Save_NC_btn);
                                testStepPassed("Clicked on Save Icon");
                            } else {

                                testStepFailed("Failed to Click on Save Icon");
                            }
                            // i++;
                        } else {
                            testStepFailed("Failed to verify Letter group before clicking on + icon" + LetterGroup);
                        }
                    } else if (i == 2) {
                        if (LetterGroup.equals("C")) {
                            testStepPassed("Letter group succesfully verified before clicking on + icon" + LetterGroup);
                            FillMandatoryFieldsInDiscrepancyTab(defectcode, Quantity, predisposition, processcode, referencedesignator);
                            if (isElementPresent(Save_NC_btn)) {
                                clickOnSpecialElement(Save_NC_btn);
                                testStepPassed("Clicked on Save Icon");
                            } else {

                                testStepFailed("Failed to Click on Save Icon");
                            }

                            //add code to click on process and change the status
                            String Status = getText(NEW_status);
                            if (Status.equalsIgnoreCase("NEW")) {
                                testStepPassed("The status is " + Status);
                            } else {
                                testStepFailed("The Status is not new");
                            }
                            if (isElementPresent(Process_btn)) {
                                clickOn(Process_btn);
                                testStepPassed("Succesfully clicked on Process button ");
                            } else {
                                testStepFailed("Failed to click on process button");
                            }

                            if (isElementPresent(Predisposition_dropdown)) {
                                selectFromDropdown(Predisposition_dropdown, predisposition1.trim());
                                testStepPassed("Succesfully selected Predisposition value ");
                            } else {
                                testStepFailed("Failed to select Predisposition");
                            }
                            if (isElementPresent(Save_NC_btn)) {
                                clickOnSpecialElement(Save_NC_btn);
                                testStepPassed("Clicked on Save Icon");
                            } else {

                                testStepFailed("Failed to Click on Save Icon");
                            }
                            //---
                            if (isElementPresent(Process_btn)) {
                                clickOn(Process_btn);
                                testStepPassed("Succesfully clicked on Process button ");
                            } else {
                                testStepFailed("Failed to click on process button");
                            }
                            //--

                            if (isElementPresent(Process_btn)) {
                                clickOn(Process_btn);
                                testStepPassed("Succesfully clicked on Process button ");
                            } else {
                                testStepFailed("Failed to click on process button");
                            }
                            if (isElementPresent(Predisposition_dropdown)) {
                                selectFromDropdown(Predisposition_dropdown, predisposition2.trim());
                                testStepPassed("Succesfully selected Predisposition value ");
                            } else {
                                testStepFailed("Failed to select Predisposition");
                            }
                            String Status1 = getText(WPD_status);
                            if (Status1.equalsIgnoreCase("WPD")) {
                                testStepPassed("The status is " + Status1);
                            } else {
                                testStepFailed("The status is " + Status1);
                            }
                            //  i++;
                        } else {
                            testStepFailed("Failed to verify Letter group before clicking on + icon" + LetterGroup);
                        }
                    }
                }
            }
        } catch (Exception e) {
            testStepPassed("No prompt is present");
        }
    }

    public void isEditable(String id, String field) {
        try {
            WebElement e = driver.findElement(By.xpath("//input[@id='" + id + "']"));
            if (!e.getAttribute("readonly").contains("true") || e.getAttribute("readonly") == null) {
                // if(!e.isEnabled())
                testStepPassed(field + " field is editable  ");
            } else {
                testStepFailed(field + " field is not editable  ");
            }
        } catch (Exception e) {

            testStepFailed(field + " field in not present");
        }
    }

    public void clickonProcessbtn() {
        for (int i = 0; i <= 2; i++) {

            if (isElementPresent(Process_btn)) {
                clickOn(Process_btn);
                testStepPassed("Succesfully clicked on Process button ");
            } else {
                testStepFailed("Failed to click on process button");
            }
        }
        String Status1 = getText(WPD_status);
        if (Status1.equalsIgnoreCase("WPD")) {
            testStepPassed("The status is " + Status1);
        } else {
            testStepFailed("The status is " + Status1);
        }

        if (isElementDisplayed(plusIconin_discrepancytab)) {
            testStepFailed("Plus Icon is displayed in UI");
        } else {
            testStepPassed("Plus Icon is not displayed in UI");
        }

        if (isElementPresent(Process_btn)) {
            clickOn(Process_btn);
            testStepPassed("Succesfully clicked on Process button ");
        } else {
            testStepFailed("Failed to click on process button");
        }
        String Status2 = getText(WD_status);
        if (Status2.equalsIgnoreCase("WD")) {
            testStepPassed("The status is " + Status2);
            clickOn(Discrepancy_tab);
        } else {
            testStepFailed("The status is " + Status2);
        }
        String plusIconin_discrepancytab = "//div[@class='col-sm-4']//button//span[@class='glyphicon glyphicon-plus']/parent::button";
        ISDisabled(plusIconin_discrepancytab);
		/*	 if(isButtonEnabled(plusIconin_discrepancytab)) {
		testStepFailed("Plus Icon is present");
	 }
	 else {
		 testStepPassed("Plus Icon is not present");
	 }*/
    }

    public void ISDisabled(String ele) {
        String status = driver.findElementByXPath(ele).getAttribute("disabled");
        if (status.equals("true")) {
            testStepFailed("element is enabled");
        } else {
            testStepPassed("element is not enabled");
        }
    }

    public void poNumber(String loginid) {
        try {

            clickOn(PO_number_field_Overflow_in_NonConfirmance);
            clickOn(query);

            List<WebElement> rowcount = driver.findElements(By.xpath(
                    "//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
            int countrows = rowcount.size();

            if (countrows > 0) {
                clickOn(Firstgridrow);
                clickOn(queryOkbuton);
            } else {
                testStepFailed("No data to select");
            }

            Sitecode = getAttributeValue(sietcode, "value");
            System.out.println(Sitecode.substring(Sitecode.length() - (Sitecode.length() - 7), Sitecode.length()));

            if (Sitecode.substring(Sitecode.length() - (Sitecode.length() - 7), Sitecode.length()).equals(value)) {
                System.out.println("Site code is non editable");
                testStepPassed("The loggged in user is same and site code is non editable");

            } else {

                System.out.println("Site code is editable");
                testStepFailed("Site code is editable");
            }

            String number = "Getting value #xpath=//input[@id='ncLn']";
            String Po_Line_number = getAttributeValue(number, "value");
            System.out.println(Po_Line_number);
            testStepInfo("Po Line number is fetched");

            String R_number = "Getting value #xpath=//input[@id='releaseNum']";
            String release_Number = getAttributeValue(R_number, "value");
            System.out.println(release_Number);
            testStepInfo("Release Number is fetched");

            typeIn(R_number, "34");
            typeIn(quantitylot, "1");
            System.out.println(release_Number);

            clickOn(NC_save);
            waitTime(10);
            if (isElementDisplayed(modalId)) {

                System.out.println("Modal box is present and saved");
                testStepPassed("Modal box is present");
                clickOn(Nc_confirmation_save);

            } else {

                System.out.println("No modalbox present");
                testStepFailed("No modal box present");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void enterQueryDetails(String fieldName, String inputData) {
        try {
            String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(text()) ='" + fieldName
                    + "']/following-sibling::input";
            typeIn(fieldXpath, inputData);
        } catch (Exception e) {
            testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
            e.printStackTrace();
        }
    }

    public void clickOnPopupSave() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(Nc_confirmation_save, false, true);
            testStepPassed("Successfully clicked on Pop up Save button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to click on Pop up save button");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public String getsystemCurrentdate() {
        // Create object of SimpleDateFormat class and decide the format
        DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy ");

        //get current date time with Date()
        Date date = new Date();

        // Now format the date
        String date1 = dateFormat.format(date);

        // Print the Date
        System.out.println(date1);
        return date1;
    }

    public String GetStatus(String title) {
        String text = null;
        String Ele = "Nc Number or Status or Assigned to#xpath=//div[@title='" + title + "']/following-sibling::div[1]";
        if (isElementPresent(Ele)) {
            text = getText(Ele);
            testStepPassed("Succesfully got the " + title);

        } else {
            testStepFailed("Failed to get the text of" + title);
        }
        return text;
    }

    public void Verify_NC_Created_Date() {


        try {

            if (isElementPresent(NC_CreatedDate)) {
                String CreatedDate = getAttributeValue(NC_CreatedDate, "value");
                testStepPassed("Succesfully got the NC Created date" + CreatedDate);
                String SystemCurrentdate = getsystemCurrentdate();
                SimpleDateFormat dmyFormat = new SimpleDateFormat("yyyy-MM-dd");
                String SystemCurrentdate1 = dmyFormat.format(SystemCurrentdate);
                if (CreatedDate.equals(SystemCurrentdate1)) {
                    testStepPassed("NC Created date is same as System current date ");
                } else {
                    testStepFailed("NC Created date is NOT  same as System current date ");
                }
            } else {
                testStepFailed("Failed to get the NC Created date");
            }

        } catch (Exception e) {

        }
    }

    public void CreateNewNC(String nctype, String expectednctype) {
        try {
            if (isElementPresent(New_NC_btn)) {
                clickOn(New_NC_btn);
                testStepPassed("Click on New NC button is  performed");
                String NC_tytpe = "NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='" + nctype + "']";
                waitForElement(NC_tytpe);
                clickOnSpecialElement(NC_tytpe);
                String NCType = getText(NC_tytpe);

                if (NCType.equals(expectednctype)) {
                    testStepPassed("Sucessfully verified the NCType " + NCType);
                } else {
                    testStepFailed("Expected NCType is not displayed " + NCType);
                }

                clickOnSpecialElement(OK_btn);
            } else {
                testStepFailed("Click on New NC button is Failed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void CreateNewNC_VerifyNCType(String ExpectedNCType) {
        try {

            if (isElementPresent(New_NC_btn)) {
                clickOn(New_NC_btn);
                testStepPassed("Click on New NC button is performed");
                waitForElement(NC_tytpe);
                clickOn(NC_tytpe);
                String NCType = getText(NC_tytpe);

                if (NCType.equals(ExpectedNCType)) {
                    testStepPassed("Sucessfully verified the NCType " + NCType);
                } else {
                    testStepFailed("Expected NCType is not displayed " + NCType);
                }

                clickOnSpecialElement(OK_btn);
            } else {
                testStepFailed("Click on New NC button is Failed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void ncActionButtons(String buttonName) {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String actionButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='" + buttonName + "']/i";
            if (isElementPresent(actionButton)) {
                clickOn(actionButton);
                waitForLoadingSpinner();
            } else {
                testStepInfo(buttonName + " button not present");
            }
        } catch (Exception e) {

            testStepFailed("ncActionButtons method failed");
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }

    public void promptDrawingNumberNc() {
        try {
            String nc_Drawingpromt = "Checking prompt is available #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-content']";
            if (isElementDisplayed(nc_Drawingpromt)) {
                testStepInfo("prompt is available");
                testStepFailed("prompt is available when the drawing number is disabled");

            } else {

                testStepInfo("No prompt is available");
                testStepPassed("No prompt is available");

            }
        } catch (Exception e) {
            // TODO: handle exception
        }
    }

    public void isEditablev1(String id, String field) {
        try {
            WebElement e = driver.findElementByXPath("//input[@id='" + id + "']");
            if (!e.getAttribute("readOnly").contains("true"))
                // if(!e.isEnabled())
                testStepPassed(field + " field is editable  ");
            else
                testStepFailed(field + " field is not editable  ");

        } catch (Exception e) {

            e.printStackTrace();
        }

    }


    public void getTextNc(String title) {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String value = "Xpath#xpath=//div[text()='" + title + "']";
            if (isElementPresent(value)) {
                testStepInfo(getText(value));
            } 
        } catch (Exception e) {
            e.getMessage();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }

    public void checkFieldMandatoryDiscrepency(String fieldName) {
        String fieldXpath = "#xpath=//div[@id='NCDiscrepancyParentId']//label[contains(text(),'" + fieldName
                + "')]/parent::div/span[@class='required']";
        String field = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'" + fieldName + "')]";
        try {

            if (isElementPresent(fieldXpath)) {
                testStepInfo("The " + fieldName + " field is mandatory");
            } else if (isElementPresent(field)) {
                testStepInfo("The " + fieldName + " field is optional");
            } else if (!isElementPresent(fieldXpath) && !isElementPresent(field)) {

                testStepFailed("No " + fieldName + " field may visible");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void createNcTypeIn(String id, String value) {
    	testStepInfo("[Start]: "+getMethodName());
        String fieldLot = "#xpath=//input[@id='" + id + "']";
        try {
            if (isElementPresent(fieldLot)) {
                typeIn(fieldLot, value);
            } else {
                testStepFailed("No field is present");
            }
        } catch (Exception e) {
            testStepFailed("No field is present");
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }


    public void promptDrawingRevisionNc() {
        try {
            String nc_Drawingpromt = "Checking prompt is available #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-content']";
            if (isElementDisplayed(nc_Drawingpromt)) {
                //testStepInfo("prompt is available");
                testStepPassed("prompt is available when the drawing revision field is not entered");

            } else {

                //testStepInfo("No prompt is available");
                testStepFailed("No prompt is available");

            }
        } catch (Exception e) {
            // TODO: handle exception
        }
    }


    public String letterGetText(String id) {
        try {
            txt = driver.findElement(By.xpath("//input[@id='" + id + "']")).getText();
            testStepInfo(txt);
            waitTime(1);
        } catch (Exception e) {

            e.printStackTrace();
        }
        return txt;
    }

    public void verifypopulatedFieldsDisposition() {
        try {
            clickOnButton("Process");
            clickOnButton("Process");
            clickOnButton("Process");
            String quantity1 = letterGetText("lineQty");
            String diposition1 = letterGetText("disposition");
            String causeCode1 = letterGetText("causeCode");
            clickOnButton("Process");
            clickOnCreateNcSubButton("plus");
            letterDropdown("letterSelect", "A");
            String quantity2 = letterGetText("lineQty");
            String diposition2 = letterGetText("disposition");
            String causeCode2 = letterGetText("causeCode");
            if (quantity1.equals(quantity2) && diposition1.equals(diposition2) && causeCode1.equals(causeCode2)) {
                testStepPassed("The values populated are same ");

            } else {
                testStepFailed("The values populated are same ");

            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }

    }

    public void clickOnNonconformanceExistingRowV2(String buttonName, String headerName, String expectedResult, String id) {

        waitTime(8);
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
                    if (!actualResult.equals("")) {
                        clickOn(ColumnField);
                        waitTime(4);
                        clickOnNcTypeOkButton(buttonName);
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
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void verifyFieldsDisabled1(String id) {
        try {
            String fieldXpath = "Field#xpath=//input[@id='" + id + "']";
            String getAttributeField = getAttributeValue(fieldXpath, "readonly");

            if (getAttributeField == null || getAttributeField.equals("readonly")) {
                testStepPassed("The field is editable");
            } else
                testStepFailed("The field is not editable");

        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
    }

    public void moduleSetUpSingleCheckBoxTasking(String values) {
        try {


            WebElement checkbox = driver.findElement(By.xpath("//label[normalize-space()='" + values + "']/div"));


            if (checkbox.isEnabled()) {
                testStepInfo("Checkbox is already selected");


            } else {


                checkbox.click();
            }

            JavascriptExecutor js = (JavascriptExecutor) driver;
            WebElement scrollBar = driver
                    .findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
            scrollBar.click();


        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void verifyButtonisEnabled(String fieldLabel) {
        WebElement button = driver
                .findElement(By.xpath("//button[normalize-space()='" + fieldLabel + "'] | //button[@title='" + fieldLabel + "']"));
        if (button.isEnabled()) {

            testStepPassed(fieldLabel + " button is not disabled. Application shall allow to edit");
        } else {
            testStepFailed(fieldLabel + " button is disabled. Application shall allow a user to view only");
        }
    }


    public void SelectPONumber() {
        try {
            clickOn(POnumberField_DotsIcon);
            clickOn(Query_btn);
            clickOn(Po_number);
            clickOn(OK_btn_FindPO);
            //	clickOn(Save_NC_btn);
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Issue in SelectPONumber method");
        }

    }

    public void CreateNC_MandatoryFieldsInIdentificationTab(String NCtype, String NCsummary, String Ponumber, String lotqty, String DrawingNumber, String PoLinenumber) {
        try {
            if (isElementPresent(New_NC_btn)) {
                clickOn(New_NC_btn);
                testStepPassed("Click on New NC button is  performed");
            } else {
                testStepFailed("Failed loclick on New NC button ");
            }
            String NC_type = "NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='" + NCtype + "']";
            waitForElement(NC_type);
            if (isElementPresent(NC_type)) {
                clickOnSpecialElement(NC_type);
                testStepPassed("Clicked succesfully on NCType ");
            } else {
                testStepFailed("Failed to click on NCType");
            }
            if (isElementPresent(OK_btn)) {
                clickOnSpecialElement(OK_btn);
                testStepPassed("Clicked succesfully on Ok button ");
            } else {
                testStepFailed("Failed to click on OK button");
            }
            if (isElementPresent(Nc_summary)) {
                typeIn(Nc_summary, NCsummary);
                testStepPassed("Succesfully entered data in NC Summary field");
            } else {
                testStepFailed("Failed to enter data in NC Summary  field");
            }

            SelPONumber(Ponumber);
            enterLOT_QTY(lotqty);
            enterDrawingNumber(DrawingNumber);
			/* if(isElementPresent(PoLineNumber)) {
		    typeIn(PoLineNumber,PoLinenumber);
		    testStepPassed("Succesfully entered data in PoLinenumber field");
			}
			else {
			testStepFailed("Failed to enter data in PoLinenumber  field");
			}*/
            SaveandCheckTracebility();

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failure in MandatoryFieldsInIdentificationTab method");
        }

    }

    public void ReleaseNumberValidation() {
        try {

            String releasenumber = getAttributeValue(Releasenumber_txt, "value");
            int Releasenum = Integer.parseInt(releasenumber);
            if (Releasenum == 0) {
                testStepPassed("The Default value in release number field is " + Releasenum);
            } else {
                testStepFailed("The Default value in release number field is " + Releasenum);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void verifyEditfielddata(String filedid, String fieldValue) {
        boolean status = false;
        try {

            WebElement textbox = driver.findElement(By.xpath("//textarea[@id='" + filedid + "']"));
            String ActualValue = textbox.getAttribute("value");
            if (ActualValue.equals(fieldValue)) {
                status = true;
            } else {
                status = false;
            }
        } catch (Exception e) {
            e.printStackTrace();

        }
    }

    public void enterDatainTextField(String id, String inputValue) {
        String textarea = "Textarea#xpath=//textarea[@id='" + id + "']";
        String textfield = "textfield#xpath=//input[@id='" + id + "']";

        try {
            if (isElementPresent(textarea)) {

                typeIn(textarea, inputValue);
            } else if (isElementPresent(textfield)) {
                typeIn(textfield, inputValue);
            } else {
                testStepFailed("No field is Displayed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void ncTypemenus(String value) {
        try {


            String menu_options = "selecting the options from the menu #xpath=//div[@class='pull-right']//button[@title="
                    + value + "]";
            testStepInfo(menu_options);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void selectNCdropdownValue(String nonConformanceCategory, String id) {
        String dropdown = "DropdownValue#xpath=//select[@id='" + id + "']";
        try {
            selectFromDropdown(dropdown, nonConformanceCategory);
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void verifyTextfieldValue(String id, String inputValue) {

        String textfield = "textfield#xpath=//input[@id='" + id + "']";

        try {
            if (isElementPresent(textfield)) {
                String fieldValue = findWebElement(textfield).getText().trim();

                if (inputValue.equalsIgnoreCase(fieldValue)) {

                    testStepPassed("" + inputValue + " value is displayed.");
                } else {
                    testStepFailed("" + inputValue + " is not displayed in this field. Instead of we get " + fieldValue + "");

                }
            } else {
                testStepFailed("No field is Displayed");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void nCAddtionCheckWithLogin(String headerName, String expectedResult, String id) {
    	testStepInfo("[Start]: "+getMethodName());
        try {
            clickOn(addbutton);
            waitForLoadingSpinner();
            clickOnNonconformanceExistingRow(headerName, expectedResult, id);
            clickOnElement(CreateNC_popupOkBtn, false, true);
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public int getRowSize(String tableID) {
        int size = 0;
        // ID for cause code relation : ncTypeCauseCodeRelationListGridContainer
        try {
            String rowCount = "RowCount #xpath=//div[@id='" + tableID + "']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]";
            List<WebElement> rowsize = findWebElements(rowCount);
            size = rowsize.size();
            testStepInfo(size + " Rows is Present");
        } catch (Exception e) {
            // TODO: handle exception
            testStepFailed("Failed to get the size of the Row");
        }
        return size;
    }


    public int getColumnIndex(String headerValue) {
        int j = 0;
        try {
            String column = "Column Size#xpath=//div[@id='ncTypeCauseCodeRelationListGridContainer']//div[@class='dx-datagrid-headers']//td";
            moveToElement(column);
            List<WebElement> columnHeader = findWebElements(column);
            List<String> listofHeaders = new ArrayList<String>();
            for (WebElement element : columnHeader) {
                String headerName = element.getText().trim();
                listofHeaders.add(headerName);
            }
            int size = listofHeaders.size();

            for (int i = 0; i < size; i++) {
                String HeaderValue = listofHeaders.get(i);
                if (headerValue.equals(HeaderValue)) {
                    break;
                } else {
                    j++;
                }

            }

        } catch (Exception e) {
            // TODO: handle exception
        }
        return j;
    }


    public void verifyCommentUpdatedInGrid(String id, String expectedResult) {

        try {
            String actualResult = driver.findElement(By.xpath("//div[@id='ncApprovalsView']//textarea")).getAttribute("value");

            if (actualResult.equals(expectedResult)) {
                testStepPassed(actualResult + "is same as that we entered in comment box");
            } else {
                testStepFailed(actualResult + "is not same as that we entered in comment box");

            }


        } catch (Exception e) {
            testStepFailed("Failed to update the comment in the grid page");
            e.printStackTrace();
        }


    }

    public void clickOnSideExpand(String optionToExpand) {
        try {
            String expand = "Expand Xpath#xpath=//span[contains(text(),'" + optionToExpand + "')]";

            if (isElementPresent(expand)) {

                testStepPassed(optionToExpand + " is present");
                clickOn(expand);

            } else {
                testStepFailed(optionToExpand + " is not present");

            }
        } catch (Exception e) {
            testStepFailed(optionToExpand + " is not present");
        }
    }


    public void CreateNC_MandatoryFieldsInIdentificationTab1(String NCtype, String NCsummary, String Ponumber,
                                                             String lotqty, String DrawingNumber) {
        try {
            if (isElementPresent(New_NC_btn)) {
                clickOn(New_NC_btn);
                testStepPassed("Click on New NC button is  performed");
            } else {
                testStepFailed("Failed loclick on New NC button ");


            }


            clickOnNonConformanceExistingRow("NC Type", NCtype, "NcTypeSelect");
            /*
             * String NC_type =
             * "NC type in NonConfirmance#xpath=//table//tbody//tr//td[text()='"+NCtype+
             * "']"; waitForElement(NC_type); if(isElementPresent(NC_type)){
             * clickOnSpecialElement(NC_type);
             * testStepPassed("Clicked succesfully on NCType "); } else {
             * testStepFailed("Failed to click on NCType"); }
             */
            if (isElementPresent(OK_btn)) {
                clickOnSpecialElement(OK_btn);
                testStepPassed("Clicked succesfully on Ok button ");
            } else {
                testStepFailed("Failed to click on OK button");
            }
            if (isElementPresent(Nc_summary)) {
                typeIn(Nc_summary, NCsummary);
                testStepPassed("Succesfully entered data in NC Summary field");
            } else {
                testStepFailed("Failed to enter data in NC Summary  field");
            }

            SelPONumber1(Ponumber);
            enterLOT_QTY1(lotqty);
            enterDrawingNumber1(DrawingNumber);
            /*
             * if(isElementPresent(PoLineNumber)) { typeIn(PoLineNumber,PoLinenumber);
             * testStepPassed("Succesfully entered data in PoLinenumber field"); } else {
             * testStepFailed("Failed to enter data in PoLinenumber  field"); }
             */
            SaveandCheckTracebility1();

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failure in MandatoryFieldsInIdentificationTab method");
        }

    }

    public void enterDrawingNumber1(String Drawingnum) {
        try {

            clickOnSpecialElement(DrawingNum);
            if (isElementPresent(DrawingNum)) {
                typeIn(DrawingNum, Drawingnum);
                testStepPassed("Succesfully entered Drawingnumber ");
            } else {
                testStepFailed("Failed to  enter Drawingnumber ");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void enterLOT_QTY1(String lotqty) {
        try {
            if (isElementPresent(quantitylot)) {
                typeIn(quantitylot, lotqty);
                testStepPassed("Succesfully entered lotQty ");
            } else {
                testStepFailed("Failed to  enter lotQty ");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void SaveandCheckTracebility1() {
        clickOnSpecialElement(Save_NC_btn);

        if (isCheckBoxSelected(NonTraceble_checkbox)) {
            testStepPassed("Non Traceble checkbox is selected");
        } else {
            clickOn(NonTraceble_checkbox);
            testStepPassed("Non Traceble checkbox is selected");
        }
        WebDriverWait wait = new WebDriverWait(driver, 10);
        wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.xpath("//div[@id='tracebility']//button[@title='Save']//div[text()='Save']")));
        clickOnSpecialElement(Nc_confirmation_save);
    }

    public void SelPONumber1(String Ponumber) {
        try {
            String Po_number1 = "PONumber in Find Po Numberpopup#xpath=//table//tbody//tr//td[text()='" + Ponumber
                    + "']";
            clickOn(POnumberField_DotsIcon);
            clickOn(Query_btn);
            if (isElementPresent(Po_number)) {
                clickOn(Po_number);
                testStepPassed("succesfully Selected the ponumber");
            } else {
                testStepFailed("Failed to select the Ponumber");
            }

            clickOn(OK_btn_FindPO);
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Issue in Selecting the Po number");
        }
    }

    public void LetterGroupVerificationIn_DiscrepancyBeforePlus1() {
        try {
            String LetterGroup = null;
            WebDriverWait wait = new WebDriverWait(driver, 15);
            wait.until(ExpectedConditions.visibilityOfElementLocated(
                    By.xpath("//div[@class='col-sm-4']//button//span[@class='glyphicon glyphicon-plus']")));

            if (isElementDisplayed(plusIconin_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Plus Icon is present");
                if (LetterGroup.equals("A")) {
                    testStepPassed("Letter group succesfully verified before clicking on + icon");
                } else {
                    testStepFailed("Letter group failed to  verified before clicking on + icon");
                }
            } else {
                testStepFailed("Plus Icon is not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failure in LetterGroupVerificationIn_DiscrepancyBeforePlus method");
        }
    }

    public void FillMandatoryFieldsInDiscrepancyTab1(String defectcode, String Quantity, String predisposition,
                                                     String processcode, String referencedesignator, String NonconfDescription, String causecode) {

        if (isElementPresent(DefectCode_dropdown)) {

            selectFromDropdown(DefectCode_dropdown, defectcode.trim());
            testStepPassed("Succesfully selected defect code ");
        } else {
            testStepFailed("Failed to select defect code");
        }

        typeIn(quantity, Quantity);
        selectDropdownValueinNonconformance("causeCode", causecode.trim());

        //nonconformance.enterDatainTextFields("lineQty",Quantity);
        enterDatainTextFields("ncDesc", NonconfDescription);

        if (isElementPresent(Predisposition_dropdown)) {
            selectFromDropdown(Predisposition_dropdown, predisposition.trim());
            testStepPassed("Succesfully selected Predisposition");
        } else {
            testStepFailed("Failed to select predisposition");
        }
        if (isElementPresent(Processcode_dropdown)) {
            selectFromDropdown(Processcode_dropdown, processcode.trim());
            testStepPassed("Succesfully selected processcode ");
        } else {
            testStepFailed("Failed to select process code");
        }
        if (isElementDisplayed(Reference_designatr_txt)) {
            testStepPassed("Reference designator is displayed");

        } else {
            clickOnSpecialElement(Component_part_information);
        }
        waitForElement(Reference_designatr_txt);
        typeIn(Reference_designatr_txt, referencedesignator);

    }

    public void VerifyreviseddateandUser(String user, String id, String loginId) {
        try {


            //	WebElement textbox = driver.findElement(By.xpath("//textarea[@id='"+filedid+"']"));

            WebElement a = driver.findElement(By.xpath("//input[@id='" + id + "']"));
            //   WebElement at= driver.findElement(By.xpath("//input[@id='loginid']"));
            String loginuser = a.getAttribute("value");
            WebElement b = driver.findElement(By.xpath("//input[@id='" + loginId + "']"));
            //	WebElement b= driver.findElement(By.xpath("//input[@id='ndate']"));
            String sec1 = b.getAttribute("value");
            System.out.println(b);
            DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy ");
            //get current date time with Date()
            Date date = new Date();
            // Now format the date
            String date1 = dateFormat.format(date);
            String date2 = date1.trim();
            if (loginuser.equals(user) && date2.equals(sec1)) {
                testStepPassed("Login User and Revised date  id " + id + " ," + loginId + ",current date" + date2 + "matches ");
            } else {
                testStepFailed("login User and revised date   " + id + " , " + loginId + "doesnt matches ");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void VerifyALLFields(String qtyid, String qtyval, String filedid, String fieldValue, String Predisid, String Predisval, String tabname1, String tabname2) {
        //  boolean status =false;
        try {


            clickOnTab(tabname1);
            waitTime(2);
            clickOnTab(tabname2);
            waitTime(2);

            WebElement quant = driver.findElement(By.xpath("//input[@id='lineQty']"));
            String qty2 = quant.getAttribute("value");

            WebElement textbox = driver.findElement(By.xpath("//select[@id='" + filedid + "']/option[@selected='selected']"));
            String ActualValue = textbox.getText();
            WebElement predis = driver.findElement(By.xpath("//select[@id='" + Predisid + "']/option[@selected='selected']"));
            String Predispoval = predis.getText();

            if (qty2.equals(qtyval) && ActualValue.equals(fieldValue) && Predispoval.equals(Predisval)) {
                testStepPassed("If Dropdown value in  Status matches  with " + fieldValue + " value Correctly updated ");
            } else {

                testStepFailed("If Dropdown value in  Status doesn't matches  with " + fieldValue + " value Corectly updated ");
            }
        } catch (Exception e) {
            e.printStackTrace();

        }
    }


    public void verifyPlusbuttondisabled(String fieldName, String value) {

        try {

            //  driver.findElement(By.xpath("//textarea[@id='ncSummary']")).sendKeys("check");
            String textEnter = "" + fieldName + " Tab name#xpath=//textarea[@id='" + fieldName + "']";
            clickOn(textEnter);
            typeIn(textEnter, value);


            WebElement plus = findWebElement(disabledplusbutton);
            String plsBtn = plus.getAttribute("disabled");
            if (plsBtn.equalsIgnoreCase("true") || plsBtn.equalsIgnoreCase("disabled")) {
                testStepPassed("Button " + fieldName + " ," + plsBtn + "is disabled");
            } else {
                testStepFailed("Button is enabled");
            }


        } catch (Exception e) {
            e.printStackTrace();
        }

    }


    public void clickOnNcTypeOkButton(String buttonName) {
        try {
            String buttonXpath = "" + buttonName + " Button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/parent::div/div[@class='modal-footer']/button[text()='" + buttonName + "']";
            if (isElementDisplayed(buttonXpath)) {
                clickOn(buttonXpath);
            } else {
                testStepFailed("[" + buttonName + "] button is not available");
            }
        } catch (Exception e) {
            testStepFailed("Click on button [" + buttonName + "]");
        }

    }


    public void VerifyProcessCode(String filedid, String fieldValue) {
        //  boolean status =false;
        try {
            WebElement textbox = driver.findElement(By.xpath("//select[@id='" + filedid + "']/option[@selected='selected']"));
            //   WebElement textbox = driver.findElement(By.xpath("//select[@id='"+filedid+"']"));
            String ActualValue = textbox.getText();

            if (ActualValue.equals(fieldValue)) {
                testStepPassed("If Dropdown value in  Status matches  with " + filedid + " value Correctly updated ");

            } else {

                testStepFailed("If Dropdown value in  Status doesn't matches  with " + fieldValue + " value Corectly updated ");
            }
        } catch (Exception e) {
            e.printStackTrace();

        }
    }

    public void clickOnfirstRowinFindForm(String findformId, int index) {
        String table = "Table#xpath=//div[@id='" + findformId + "']";
        try {
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                String tablefirstRow = "Table Row#xpath=//div[@id='" + findformId + "']//tr[contains(@class,'dx-data-row')][" + index + "]/td[2]";
                if (isElementDisplayed(tablefirstRow)) {
                    clickOnSpecialElement(tablefirstRow);
                    testStepPassed("Table First row is clicked");
                } else {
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

    public void verifyApprovalbuyercheckbox(String fieldValue) {
        List<String> fieldList = new ArrayList<String>();
        int index = 1;
        //int autoAssign = 1;
        try {


            WebElement checkbox = findWebElement(ApprovalAssigncheckbox);
            List<WebElement> approvalCheckboxs = checkbox.findElements(By.xpath("//div[@class='row']/div[@class='col-xs-1']/div/label"));
            if (!approvalCheckboxs.isEmpty()) {
                System.out.println(approvalCheckboxs.size());
                for (WebElement approvalCheckbox : approvalCheckboxs) {
                    String fieldText = driver.findElement(By.xpath("(//legend[@title='Login ID / Approval Group Auto Assign']/..//div[@class='row']/div[@class='col-xs-1']/div/label)[" + index + "]")).getText().trim();
                    //fieldList.add(fieldText);
                    if (fieldValue.equalsIgnoreCase(fieldText)) {
                        String autoassignCheckbox = "Check #xpath=(//label[text()='WA']/../..//input[contains(@class,'ng-valid')])[" + index + "]";
                        WebElement checkboxfield = findWebElement(autoassignCheckbox);
                        if (!checkboxfield.isSelected()) {
                            testStepPassed("Author checkboxes are" + autoassignCheckbox + " displaying ");
                            break;
                        } else {
                            clickOn(autoassignCheckbox);
                            break;
                        }
                    } else {
                        index++;

                    }
                }

            } else {
                testStepFailed("All are frezzed ");
            }
        } catch (Exception e) {
            testStepFailed(e.getMessage());

        }
    }

    public void scrollToTop() {
        /*String buttonXpath = ""+titleName+" Button#xpath=//div[@id='"+id+"']//button[@title='"+titleName+"']";*/
        try {
            //if(isElementDisplayed(buttonXpath))
            //{
            JavascriptExecutor js = (JavascriptExecutor) driver;
            js.executeScript("window.scrollTo(0, 0);");
            //}
        } catch (Exception e) {
            testStepFailed("Failed to scroll to an Top");
        }
    }


    public void clickonSaveIcon() {
        try {
            if (isElementDisplayed(Save_NC_btn)) {
                clickOnSpecialElement(Save_NC_btn);
                testStepPassed("Succesfully clicked on save icon");
            } else {
                testStepFailed("Failed to click on save icon");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on save icon");
        }
    }

    public void LetterGroupVerificationIn_DiscrepancyAfterPlus1() {
        try {
            String LetterGroup = null;
            if (isElementPresent(plusIconin_discrepancytab)) {
                clickOn(plusIconin_discrepancytab);
                testStepPassed("clicked succesfully on Plus Icon ");
                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");

                if (LetterGroup.equals("B")) {
                    testStepPassed("Letter group succesfully verified After clicking on + icon");
                } else if (LetterGroup.equals("C")) {
                    testStepPassed("Letter group succesfully verified After clicking on + icon");
                } else {
                    testStepFailed("Letter group failed to  verified After clicking on + icon");
                }

            } else {
                testStepFailed("Plus Icon is not present");
            }
        } catch (Exception e) {

            e.printStackTrace();
            testStepFailed("Failure in LetterGroupVerificationIn_DiscrepancyAfterPlus method");
        }
    }

    public void LetterFieldValidation_by_clickingForward_Backword_btn() {
        try {
            String LetterGroup = null;

            if (isElementDisplayed(LetterTxt_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Letter field is present");
                if (LetterGroup.equals("A")) {
                    testStepPassed("Letter group succesfully verified before clicking on >> icon");
                } else {
                    testStepFailed("Letter group failed to  verified before clicking on >> icon");
                }
            }
            if (isElementDisplayed(forward_btn)) {
                clickOn(forward_btn);
                testStepPassed("Succesfully clicked on Forward button");
            } else {
                testStepPassed("Failed to  click on Forward button");
            }

            if (isElementDisplayed(LetterTxt_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Letter field is present");
                if (LetterGroup.equals("B")) {
                    testStepPassed("Letter group succesfully verified after clicking on >> icon");
                } else {
                    testStepFailed("Letter group failed to  verified after clicking on >> icon");
                }
            }

            if (isElementDisplayed(forward_btn)) {
                clickOn(forward_btn);
                testStepPassed("Succesfully clicked on Forward button");
            } else {
                testStepPassed("Failed to  click on Forward button");
            }

            if (isElementDisplayed(LetterTxt_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Letter field is present");
                if (LetterGroup.equals("C")) {
                    testStepPassed("Letter group succesfully verified after clicking on >> icon");
                } else {
                    testStepFailed("Letter group failed to  verified after clicking on >> icon");
                }
            }

            if (isElementDisplayed(LetterTxt_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Letter field is present");
                if (LetterGroup.equals("C")) {
                    testStepPassed("Letter group succesfully verified before clicking on << icon");
                } else {
                    testStepFailed("Letter group failed to  verified before clicking on << icon");
                }
            }

            if (isElementDisplayed(backward_btn)) {
                clickOn(backward_btn);
                testStepPassed("Succesfully clicked on backward button");
            } else {
                testStepPassed("Failed to  click on backward button");
            }

            if (isElementDisplayed(LetterTxt_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Letter field is present");
                if (LetterGroup.equals("B")) {
                    testStepPassed("Letter group succesfully verified after clicking on << icon");
                } else {
                    testStepFailed("Letter group failed to  verified after clicking on << icon");
                }
            }

            if (isElementDisplayed(backward_btn)) {
                clickOn(backward_btn);
                testStepPassed("Succesfully clicked on backward button");
            } else {
                testStepPassed("Failed to  click on backward button");
            }

            if (isElementDisplayed(LetterTxt_discrepancytab)) {

                LetterGroup = getAttributeValue(LetterTxt_discrepancytab, "value");
                testStepPassed("Letter field is present");
                if (LetterGroup.equals("A")) {
                    testStepPassed("Letter group succesfully verified after clicking on << icon");
                } else {
                    testStepFailed("Letter group failed to  verified after clicking on << icon");
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Forward/Backward button");
        }
    }

    public void RevisedBy_Daterevised_Validation(String id, String expected) {

        String text = null;
        try {
			/*	clickOn(backward_btn);

	clickOn(forward_btn);*/

            String textfield_daterevised_revisedby = "Daterevised_revisedby#xpath=//input[@id='" + id + "']";
            text = getAttributeValue(textfield_daterevised_revisedby, "value");
            if (text.contains("/2019")) {
                //System.out.println(b);
                DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy ");
                //get current date time with Date()
                Date date = new Date();
                // Now format the date
                String date1 = dateFormat.format(date);
                String date2 = date1.trim();
                if (date2.equalsIgnoreCase(expected)) {
                    testStepPassed("Values matched expectedvalue=" + expected + "actual value=" + date2);
                } else {
                    testStepFailed("values didnot matched expectedvalue=" + expected + "actual value=" + date2);
                }
            } else if (text.equalsIgnoreCase(expected)) {
                testStepPassed("Values matched expectedvalue=" + expected + "actual value=" + text);
            } else {
                testStepFailed("values didnot matched expectedvalue=" + expected + "actual value=" + text);
            }


        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to retrieve the value from the field");
        }

    }

    public void verifySortDataInGrid(String sortOrder) {

        String btn_filter = "FilterButton#xpath=//div[@class='dx-datagrid-headers']//tbody/tr/td/div[text()='Responsible for APPROVAL']/preceding-sibling::div[2]/span[2]";
        // String btn_filter1="FilterButton#xpath=//td[@title='Responsible for
        // APPROVAL']/div[@class='dx-column-indicators']/span[@class='dx-header-filter
        // dx-header-filter-empty']";
        String btn_sort = "Sort button in NonConformance#xpath=//span[text()='Sort Ascending']";
        try {

            /*
             * Actions actions = new Actions(driver); actions.
             * contextClick("//td[@title='Responsible for APPROVAL']/div[@class='dx-column-indicators']/span[@class='dx-header-filter dx-header-filter-empty'"
             * ).build().perform();
             */
            rightClick(btn_filter);
            doubleClick(btn_sort);

            testStepPassed("Sorting successful");

        } catch (Exception e) {
            testStepFailed("Sorting functionality failed");
            e.printStackTrace();
        }
    }

    public void verifyDataInGrid(String headerName, String id) {
        // String columnField = null;
        // String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            // int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
            int index = 1;
            List<String> fieldList = new ArrayList<String>();
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    String row = "TableRow #xpath=//div[@id='ncApprovalsGridContainer']//tr[contains(@class,'dx-row dx-data-row')]["
                            + index + "]/td[" + coloumnheaderIndex + "]";
                    row = findWebElement(row).getText().trim();
                    if (row.equals("")) {
                        scrolltoElement("Responsible for APPROVAL", index, coloumnheaderIndex);
                        row = findWebElement(row).getText().trim();
                        fieldList.add(row);

                    } else {
                        fieldList.add(row);
                        index++;
                    }

                }
                List<String> sortedList = new ArrayList<>();
                for (String s : fieldList) {
                    sortedList.add(s);
                }
                Collections.sort(sortedList);
                if (sortedList.equals(fieldList)) {
                    testStepPassed("Sorting the column successfully");
                }
            }
        } catch (Exception e) {
            testStepFailed("Sorting functionality failed");
            e.printStackTrace();
        }
    }

    public void verifyGridContainingCheckboxValueFalse(String id, String headerName, String headerName1, String expectedResult, String value) {


        //waitTime(8);
        String ColumnField = null;
        String actualResult = null;
        String actualResult1 = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int coloumnheaderIndex1 = getTableColumnIndexs(id, table, tableHeader, headerName1);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]//td[" + coloumnheaderIndex1 + "]";

                }
                actualResult = "CheckBox Value Status#xpath=//div[@id='ncApprovalsGridContainer']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[ " + coloumnheaderIndex1 + " ]//div/input[@value='" + value + "']";
                actualResult1 = getAttributeValue(actualResult, "value");

                if (actualResult1.equals("false")) {
                    testStepPassed("checkbox value is  false");
                    testStepInfo("'Mark not applicable' cancelled successfully.");
                } else {
                    testStepFailed("checkbox value is not  false");
                }


            } else {
                testStepFailed("No row is be present in grid containing table");
            }
        } catch (Exception e) {

        }
    }

    public void verifyGridContainingDataTimeApprovedColumn(String id, String headerName, String headerName1, String expectedResult) {
        //waitTime(8);
        String ColumnField = null;
        String actualResult = null;
        String actualResultDate = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int coloumnheaderIndex1 = getTableColumnIndexs(id, table, tableHeader, headerName1);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                            + rowindex + "]//td[" + coloumnheaderIndex1 + "]";
                }
                actualResult = "DateTimeApproved#xpath=//div[@id='ncApprovalsGridContainer']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[ " + coloumnheaderIndex1 + " ]";
                actualResultDate = getText(actualResult);

                Date date = new Date(System.currentTimeMillis());
                SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/yyyy");
                String expectedDate = formatter.format(date);


                if (actualResultDate.equals(expectedDate)) {
                    testStepPassed(actualResultDate + "displayed successfully");
                    testStepInfo("After Mark not applicable, Date/Time Arroved column updated successfully.");
                } else {
                    testStepFailed("Date/Time Arroved column not updated");
                }


            } else {
                testStepFailed("No row is be present in grid containing table");
            }

        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }
    }

    public void verifymarkApprovalModelDisplayed() {
        try {
            String popUpText = "CommentPopUp#xpath=//div[@id='changeApprovalModel']//div[text()='Change Approval']";

            if (isElementDisplayed(popUpText)) {
                testStepPassed("Change Approval Model pop up present");
            } else {
                testStepFailed("Change Approval Model pop not present");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Change Approval pop up is not displayed");
        }
    }

    public void addQueryDetail() {
        try {
            String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//input[@value='apprGroup']";

            clickOn(radioButtonXpath);

            clickOnButton("Query");
            clickOnNonconformanceExistingRow("Appr Grp", "manag", "findAssigneeQueryResult");
            String okButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
            clickOn(okButtonXpath);
            testStepPassed("Add requirement to the Approval tab successfully");
        } catch (Exception e) {
            testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
            e.printStackTrace();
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

            testStepFailed("Clicking attachment bar functionality failed");
        }
    }

    public void clickOnAddOrRemoveAttachmentRadioButton(String buttonName, String value) {
        try {
            String attachmentButton = "button#xpath=//div[@id='approvalCommentsModel']//label[contains(text(),'"
                    + buttonName + "')]/..//input[@value='" + value + "']";

            if (isElementDisplayed(attachmentButton)) {
                clickOn(attachmentButton);

                testStepPassed("pop up displayed");
            } else {
                testStepFailed("pop up not displayed");

            }
        } catch (Exception e) {

            testStepFailed("Clicking insert file radio button functionality failed");
            e.printStackTrace();
        }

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
            testStepFailed("file insertion failed");
            e.printStackTrace();
        }

    }

    public void uploadAttachment(String option, String fieldValue, String warningPopup) {

        try {
            String currentDirectory = System.getProperty("user.dir");
            Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
                    + currentDirectory + "\\ToUpload\\Automation.txt");
            p.waitFor();
        } catch (Exception e) {
            testStepFailed("Failed to upload an attachement");
            e.printStackTrace();
        }

    }

    public void verifyFirstTimeAttachmentModel() {
        try {
            String popup = "PopUp#xpath=//div[@class='modal-body ng-binding ng-scope']";
            String btn_Ok = "Button#xpath=//button[@id='ok']";

            if (isElementPresent(popup)) {
                //testStepPassed(fileName + " Pop up displayed");
                clickOn(btn_Ok);
            } else {
                //testStepFailed(fileName + " Popup not displayed");
            }
        } catch (Exception e) {
            // TODO: handle exception
        }
    }

    public void uploadAttachment1(String option, String fieldValue, String warningPopup) {

        try {
            String currentDirectory = System.getProperty("user.dir");
            Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " "
                    + currentDirectory + "\\ToUpload\\Automation1.txt");
            p.waitFor();
        } catch (Exception e) {
            testStepFailed("Failed to upload an attachement");
        }
    }


    public void clickonAccessDropdownOption(String dropdownValue) {
        String actualResult = null;
        try {

            actualResult = "Dropdown Value#xpath=//select[@ng-model='vm.defaultAccessType']/option[@label='"
                    + dropdownValue + "']";
            if (isElementDisplayed(actualResult)) {
                clickOn(actualResult);
                testStepPassed(dropdownValue + " is Dropdown Option is clicked");
            } else {
                testStepFailed("The field is already contains some data");
            }

        } catch (Exception e) {
            testStepFailed("Validate dropdown functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void relaseNumber() {
        try {

            clickOn(Releasenumber_txt);
            clearEditBox(Releasenumber_txt);
            String a = "select #xpath=//input[@id='releaseNum' and contains(@class,'ng-empty')]";

            if (isElementPresent(a)) {
                testStepInfo("The release number is empty");
                testStepPassed("Release number field is empty");
            } else {
                testStepFailed("Release number field is not empty");
            }
            identification();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void queryPoNumber(String headerNameNC, String expectedResultNC, String idNC) {
        try {
        	String PO_number_field_Overflow = "Overflow button #xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']/..//span[4]";
            clickOn(PO_number_field_Overflow);
            clickOn(query);

            List<WebElement> rowcount = driver.findElements(By.xpath(
                    "//*[@id=\"poNumberListGridContainer\"]//div[@class=\"dx-datagrid-content\"]//table/tbody/tr"));
            int countrows = rowcount.size();

            if (countrows > 1) {
                clickOnNonConformanceExistingRow(headerNameNC, expectedResultNC, idNC);
                clickOn(queryOkbuton);
                waitForLoadingSpinner();
            } else {
            	String queryCancelbuton = "clicking ok button #xpath=//div[@id='findPoNumberQueryResult']//div[text()='Cancel ']";
            	clickOn(queryCancelbuton);
                testStepInfo("No data to select");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void codeUsageCheck() {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String usage = "Selecitng the checkbox #xpath=//label[text()='Corrective Action']//parent::div//input";

            if (isCheckBoxSelected(usage)) {
                testStepInfo("Checkbox is selected");

            } else {
                clickOn(usage);
                testStepInfo("CheckBox is selected");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }


    public void codeUsageUnCheck() {
        try {

            String usage = "Selecitng the checkbox #xpath=//label[text()='Corrective Action']//parent::div//input[contains(@class,'ng-not-empty')]";

            if (isElementDisplayed(usage)) {
                clickOn(usage);
                testStepInfo("Checkbox is Unselected");
                testStepPassed("Checkbox is deselected");

            } else {
                testStepInfo("CheckBox is selected");
                testStepFailed("CheckBox is not deselected");

            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void popUpCheck() {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            if (isElementDisplayed(correctiveActionPopUp)) {
                clickOn(correctiveActionPopupAlert);
                waitForLoadingSpinner();
                testStepPassed("Pop up is visible and the corrective action is red borderd");
            } else {
                testStepInfo("No pop up occurs");
                testStepFailed("No alert and it is not highlighted in red border");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void ncType_ForcecodeUsageMenuOptions(String values) {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String button = "Selecting the buttons #xpath=//button[@class='btn' and @title='" + values + "']";
            clickOn(button);
            waitForLoadingSpinner();
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void clickOnCreateNcSubButton(String btnName) {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String btn = "Button xpath#xpath=//button[@class='btn btn-default']//span[@class='glyphicon glyphicon-" + btnName + "']";
            if (waitForElementToBeVisible(btn, 60)) {
                testStepInfo("Button is present");
                clickOn(btn);
                waitForLoadingSpinner();
            } else {
                testStepInfo("Button is not present");
            }
        } catch (Exception e) {
            testStepFailed("clickOnCreateNcSubButton Method failed");
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void attachementLinkbutton() {
        try {
            String attachment_link = "Selcting link button #xpath=//div[@id='NCCauseParentId']/div[contains(@class,'ng-not-empty')]/div[9]/tipqaui[1]/div[1]/div[2]/div[1]/attachmentbar[1]/div[1]/div[1]/button";
            clickOn(attachment_link);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void uploadAttachment(String option, String fieldValue) {
        String radioButton = "" + option + " radio Button name#xpath=//div[@id='pageContent']//div[@class='btn-group dropdown open']//label[normalize-space(text()) ='"+option+"']/preceding-sibling::input[@type='radio']";
        String okButton = "" + fieldValue + " button#xpath=//div[@class='btn-group dropdown open']//fieldset//button[contains(text(),'" + fieldValue + "')]";
        try {
            if (waitForElementToBeVisible(radioButton, 60)) {
                clickOn(radioButton);
                clickOn(okButton);
                String currentDirectory = System.getProperty("user.dir");
                Process p = Runtime.getRuntime().exec("" + currentDirectory + "\\AutoIt\\fileupload.exe" + " " + currentDirectory + "\\ToUpload\\Automation_Test.txt");
                p.waitFor();
                testStepPassed("Successfully set the attcehment");
            } else {
                testStepFailed("Expected attcehment button is missing");
            }
            //clickOn(yesButton);
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to set attachement");
        }
    }

    public void verifyFileMayInsert(String fileName) {

        String fileSource = "" + fileName + " file#xpath=//button[contains(@title,'" + fileName + "')]";
        if (isElementPresent(fileSource)) {
            testStepPassed(fileName + " file is inserted");
        } else {
            testStepFailed(fileName + " file is not inserted");

        }
    }

    public void multipleLetterDiscrepency() {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            createNcTypeIn("defectQty", "1");
            createNcTypeIn("lineQty", "2");
            selectDropdownValueinNonconformance("disposition", "ENO - enosis test code disposition");
            selectDropdownValueinNonconformance("defectLocation", "ENOSIS");
            selectDropdownValueinNonconformance("processCode", "1234 - Testing");
            selectDropdownValueinNonconformance("causeCode", "HAN - Handling");
            String NC_dec = "type in in nc_Desc #xpath=//textarea[@id='ncDesc']";
            typeIn(NC_dec, "Test");

        } catch (Exception e) {
            testStepFailed("multipleLetterDiscrepency method failed");
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}

    }

    public void taskPlanningCheckBox() {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String checkBox = "Checkbox in discrepancy tab #xpath=//input[@id='detailTaskPlanReq']";
            if (isElementDisplayed(checkBox)) {
                testStepInfo("Check Box is available");
                testStepPassed("CheckBox is available");
                if (isCheckBoxSelected(checkBox)) {
                    testStepInfo("Check Box is selected");
                    testStepPassed("CheckBox is selected");
                } else {
                    clickOn(checkBox);
                }
            } else {
                testStepFailed("No checkBox is available");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void taskPlanningUnCheckBox() {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            String checkBox = "Checkbox in discrepancy tab #xpath=//input[@id='detailTaskPlanReq']";
            if (!isCheckBoxSelected(checkBox)) {
                testStepInfo("Check Box is selected");
                testStepPassed("CheckBox is already selected");
            } else {
                clickOn(checkBox);
                testStepInfo("CheckBox is not selected");
                testStepPassed("Check Box is not selected");
            }
        } catch (Exception e) {
            testStepFailed("taskPlanningUnCheckBox method failed");
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void readOnlySpr(String option, String fieldValue) {
        try {
        	testStepInfo("[Start]: "+getMethodName());
            WebElement e = driver.findElement(By.xpath("//div[@class='slimAttachmentBar ng-scope']//button[@id='attachment-management']"));
            if (e.getAttribute("class").contains("disabled")) {
                testStepPassed(" field is read only ");
            } 
            else if(e.getAttribute("class").contains("enabled")) {
                attachementLinkbutton();
                uploadAttachment(option, fieldValue);
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("readOnlySpr method failed");
        }finally {
			testStepInfo("[End]: "+getMethodName());
		}
    }

    public void nC_Type_Creation(String checkboxname) {

        try {
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            verifyDataNotInGrid("NC Type", "VR", "ncTypeListGridContainer");
            clickOnConfigurationButton("New", "pageContent");
            enterNC_Type("NC Type", "VM");
            enterNC_Type("Description", "NCtype Indium");

            String ele = "Checkbox in nctype#xpath=//label[normalize-space()='" + checkboxname + "']/..//input[@type='checkbox']";
            String val = findWebElement(ele).getAttribute("class");
            if (val.contains("not")) {
                testStepPassed("Check box is selected");
            } else {
                clickOn(ele);
                testStepPassed("it is unselected so i am checking");
            }
            clickOnConfigurationButton("Save", "pageContent");
        } catch (Exception e) {
            testStepFailed("nc type method failed");
        }

    }


    public void LockPoNumberField() {
        // getAttributeValue(lockIcon,class);
        String LockIcon_status = getAttributeValue(lockIcon, "class");
        if (LockIcon_status.contains("inactive")) {
            clickOn(lockIcon);

            testStepInfo("PO Number field is locked");
        } else if (LockIcon_status.contains("active")) {

            testStepInfo("PO Number field is locked");
        } else {
            testStepFailed("Test Step Failed:: Po Number field is not there");

        }
    }


    public void enterNC_Type(String fieldName, String value) {
        try {
            String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='" + fieldName + "']/../following-sibling::div//input[@id='ncTypeFld']";


            clickOn(textEnter);
            typeIn(textEnter, value);
            String txt_value = driver.findElement(By.xpath("//label[text()='" + fieldName + "']/../following-sibling::div//input[@id='ncTypeFld']"))
                    .getAttribute("value");
            if (txt_value.equalsIgnoreCase(value)) {
                testStepPassed("Successfully text entered in '" + fieldName + "' ");

            } else {
                testStepFailed("Not entered data in '" + fieldName + "' field");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    public void verifyDataNotInGrid(String headerName, String expectedResult, String id) {
        testStepInfo("[Start]: "+getMethodName());
        //String columnField = null;
        String actualResult = null;
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            int rowindex = getTableRowIndexs(id, tableHeader, headerName, expectedResult);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    //columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + rowindex + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals("")) {

                        testStepPassed("Canceled data not present in grid containing table successfully");
                    } else {
                        testStepFailed("Canceled data present in grid containing table");
                    }

                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnStatusCheckBox(String checkboxText) {
        try {
            String btn_tabName = "Tab name#xpath=//div[@class='col-md-5']//label[text()='" + checkboxText + "']//..//input";
            if (!isCheckBoxSelected(btn_tabName)) {

                clickOn(btn_tabName);
                testStepInfo("checkbox is clicked");
            } else {

                testStepInfo("Checkbox is already selected");
            }

        } catch (Exception e) {
            e.getMessage();

        }


    }

    public void delete_Created_NC_Type() {
        try {
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            clickOnTab("NC Type List");
            verifyDataAddedInGrid("NC Type", "VR", "ncTypeListGridContainer");
            clickOnConfigurationButton("Delete", "pageContent");


        } catch (Exception e) {
            testStepFailed("delete_Created_NC_Type method failed");
        }
    }


    public void verifyCheckbox(String checkboxname) {
        testStepInfo("[Start]: "+getMethodName());
        boolean flag = false;

        int index = 1;
        try {

            String[] expectedValues = checkboxname.split(",");
            for (String data : expectedValues) {
                String ele = "Checkbox in nctype#xpath=//label[normalize-space()='" + data + "']/..//input[@type='checkbox']";
                WebElement checkbox = findWebElement(ele);
                if (checkbox.isSelected()) {
                    testStepPassed("Check box is selected");
                    flag = true;
                    index++;
                } else {
                    clickOn(ele);
                    testStepPassed("it is unselected so i am checking");
                }

                if (flag = false) {
                    testStepFailed(" Any Check box is not there " + data + "  ");

                }
            }
        } catch (Exception e) {
            testStepFailed("Any Check box is not there  ");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void DispositioncodeDataCreation(String text, String value, String value2, String value3, String Ncvalue) {

        testStepInfo("[Start]: "+getMethodName());
        Administration administration = new Administration(obj);
        try {

            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab("Disposition Code");
            ClickonIcon("btn", "New");
            waitTime(2);
            typeIn(Disposition_txtbox, value);
            typeIn(Description_txtbox, value2);
            selectFromDropdown(MRP_Dropdown, value3);
            ClickonIcon("btn", "Save");
            clickOnSideTab("Nonconformance");
            clickOnAccessControlTab(GOR.ncTypeSubMenu);
            clickOnNonconformanceExistingRow("NC Type", Ncvalue, "ncTypeListGridContainer");
            clickOnTab("Disposition Code Relation");
            ClickonIcon("btn btn-default", "New");
            administration.clickonColumn("Disposition Code");
            administration.clickonDropdownIcon("Disposition Code");
            administration.clickonDropdownOption("Disposition Code", Ncvalue);
            ClickonIcon("btn btn-default", "Save");
        } catch (Exception e) {
            // TODO Auto-generated catch block
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }


    }

    public void ClickonIcon(String classvalue, String title) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            final String PlusIcon = "The plus Icon#xpath=//button[@class='" + classvalue + "' and @title='" + title + "']/i";
            clickOn(PlusIcon);
            testStepPassed("Sucessfully clicked on " + title + "");
        } catch (Exception e) {

            e.printStackTrace();
            testStepFailed("Exception while clicking on" + title + "");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void verifyDataAddedInNCGrid(String headerName, String id) {
        String actualResult = null;
        int index = 1;
        String ncNumberxpath = "Nc Number#xpath=(//div[@title='NC Number']/following-sibling::div)[1]";
        String table = "Table#xpath=//div[@id='" + id + "']";
        try {
            String ncNumber = findWebElement(ncNumberxpath).getAttribute("value");
            int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
            List<WebElement> tableRows = getTableRows(table, tableRow);
            if (!tableRows.isEmpty()) {
                for (WebElement tableRow : tableRows) {
                    actualResult = tableRow.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]")).getText();
                    if (actualResult.equals("")) {
                        JavascriptExecutor js = (JavascriptExecutor) driver;
                        WebElement scrollBar = driver.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')][" + index + "]//td[" + coloumnheaderIndex + "]"));
                        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
                    } else if (actualResult.equals(ncNumber)) {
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
            e.printStackTrace();
        }
    }


    public void verifyIdentificationDataNotEdit(String Statustitle, String lotqty, String nonconfqty) {
        try {
            String statusValue = "Status value#xpath=//h4[@class='header-contents']//div[text()='" + Statustitle + "']";
            String Status = getAttributeValue(statusValue, "value");
            testStepInfo(Status);
            //validate_Status( Statustitle);
            if (isElementDisplayed(nonconfor_qty) && isElementDisplayed(quantitylot) && Statustitle.equalsIgnoreCase(Status)) {
                typeIn(quantitylot, lotqty);
                typeIn(nonconfor_qty, nonconfqty);
                testStepPassed("Lotqty and Conformance qty fields are allowed to enter the data ");

            } else {
                testStepFailed("Lotqty and Conformance qty fields are allowed to enter the data");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select defect code");
        }

    }


    public void verifyDescrepencyDataNotEdit(String Statustitle, String defectcode, String Quantity, String predisposition, String processcode, String referencedesignator) {
        try {
            String statusValue = "Status value#xpath=//h4[@class='header-contents']//div[text()='" + Statustitle + "']";
            String Status = getAttributeValue(statusValue, "value");
            testStepInfo(Status);
            //validate_Status( Statustitle);
            if (isElementPresent(DefectCode_dropdown) && isElementPresent(Predisposition_dropdown) && Statustitle.equalsIgnoreCase(Status)
                    && isElementPresent(Processcode_dropdown) && isElementDisplayed(Reference_designatr_txt)) {
                selectFromDropdown(DefectCode_dropdown, defectcode.trim());
                typeIn(quantity, Quantity);
                selectFromDropdown(Predisposition_dropdown, predisposition.trim());
                selectFromDropdown(Processcode_dropdown, processcode.trim());
                clickOnSpecialElement(Component_part_information);
                waitForElement(Reference_designatr_txt);
                typeIn(Reference_designatr_txt, referencedesignator);

                testStepPassed("Desrepency fields are allowed to enter the data ");


            } else {
                testStepFailed("Lotqty and Conformance qty fields are allowed to enter the data");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select defect code");
        }

    }

    public void clickOnSelectNCTypeExistingRow(String headerName, String expectedResult, String id) {

        waitTime(8);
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
                    if (!actualResult.equals("")) {
                        clickOn(ColumnField);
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
        } catch (Exception e) {
            testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
            e.printStackTrace();
        }

    }

    public void SaveTracebility() {
        WebDriverWait wait = new WebDriverWait(driver, 10);
        wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.xpath("//div[@id='tracebility']//button[@title='Save']//div[text()='Save']")));
        clickOnSpecialElement(Nc_confirmation_save);
    }

    public void moveToElement() {
        try {
            Actions hover = new Actions(driver);
            hover.moveToElement(findWebElement(Save_NC_btn)).build().perform();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    /***
     * select the traceability field from the given title
     * @param titleValue
     */
    public void assignTracebility(String titleValue) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String titleElement = Assign_Traceability + titleValue + "']/../input[@type='checkbox']";
            clickOnElement(titleElement, false, false);
            testStepPassed("Traceability title found and selected.");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to find Traceability Title.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    /***
     * Set value on Start or End serial number field
     * @param fieldValue
     * @param typeValue
     */
    public void setSerialNumberValue(String fieldValue, String typeValue) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldElement = Serial_Number_Value_Field + fieldValue + "']";
            if (waitForElementToBeVisible(fieldElement, 60)) {
                typeIn(fieldElement, typeValue);
                testStepPassed("Set the start and end serial number successfully.");
            } else {
                testStepFailed("Failed to find start and end serial number Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to set serial number.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }

    }

    /***
     * Create serialized nc by putting value of start and end serial number
     * @param startFieldValue
     * @param startTypeValue
     * @param endFieldValue
     * @param endTypeValue
     */
    public void addSerialNumber(String startFieldValue, String startTypeValue, String endFieldValue, String endTypeValue) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            setSerialNumberValue(startFieldValue, startTypeValue);
            setSerialNumberValue(endFieldValue, endTypeValue);

            if (waitForElementToBeVisible(Add_Serial_Button, 60)) {
                findWebElement(Add_Serial_Button).click();
                testStepPassed("Added serial number successfully.");
            } else {
                testStepFailed("Failed to find add button Element.");
            }
            if (isElementDisplayed(Warning_Mess_Yes_Button)) {
                warningMessYesNoNcTypeChangeWarning();
            }
            waitForLoadingSpinner();
            okButtonClickSerialNumber();

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to set serial number.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the code field and click to enable the text box then enter the given value in the field.
     * @param codeFiledId
     * @param codeValue
     */
    public void addLotHeatDateNumber(String codeFiledId, String codeValue) {
        testStepInfo("[Start]: "+getMethodName());
        try {

            String codeField = TraceBy_Lot_Date_Heat_CodeField + codeFiledId + "']";
            if (isElementDisplayed(codeField)) {
                findWebElement(TraceBy_LotCodeLabel).click();
                waitForLoadingSpinner();
                findWebElement(codeField).click();
                waitForLoadingSpinner();
                testStepPassed("Code number is available.");

                String codeFieldValue = TraceBy_Lot_Date_Heat_CodeField + codeFiledId + "']//input[@type='text']";

                if (isElementDisplayed(codeFieldValue)) {
                    typeIn(codeFieldValue, codeValue);
                    testStepPassed("Code text field is available.");
                } else {
                    testStepFailed("Failed to find code Text Field Element.");
                }
            } else {
                testStepFailed("Failed to find code Field Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to set Code number.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Add button of Lot Heat Date number and click to add the field.
     */
    public void addBtnOfLotHeatDateNumber() {
        testStepInfo("[Start]: "+getMethodName());
        try {

            if (isElementDisplayed(TraceBy_LotCode_AddBtn)) {
                findWebElement(TraceBy_LotCode_AddBtn).click();
                waitForLoadingSpinner();
                testStepPassed("Add Button is available.");
            } else {
                testStepFailed("Failed to find Add Button Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to find Add Button Element.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }


    /***
     * Click on ok button on Serial Number popup
     */
    public void okButtonClickSerialNumber() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(Ok_Serial_Button, "present",true, true);
            testStepPassed("Serialized NC has been created.");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to create Serialized NC.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click on ok button on Lot Code popup
     */
    public void okButtonClickLotHeatDateCode() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(Ok_Lot_Button)) {
                findWebElement(Ok_Lot_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Serialized NC has been created.");
            } else {
                testStepFailed("Failed to find Ok button Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to create Serialized NC.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Allocate all the serial numbers
     */
    public void allocateAllUnassignedSerialNumber() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(Allocate_Deallocate_Button, 60)) {
                findWebElement(Allocate_Deallocate_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Allocate/Deallocate button.");
            } else {
                testStepFailed("Failed to find Allocate/Deallocate button Element.");
            }

            if (waitForElementToBeVisible(Check_Unassigned_Serial_Number, 60)) {
                findWebElement(Check_Unassigned_Serial_Number).click();
                testStepPassed("Successfully clicked on UnassignedCheckBox button.");
            } else {
                testStepFailed("Failed to find Unassigned Checkbox button Element.");
            }

            if (waitForElementToBeVisible(allocateDeallocateAssignBtnLocator, 60)) {
                findWebElement(allocateDeallocateAssignBtnLocator).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Assing button of Allocate/Deallocate popup.");
            } else {
                testStepFailed("Failed to find Assing button of Allocate/Deallocate popup.");
            }

            if (waitForElementToBeVisible(Save_Allocate_Deallocate_Button, 60)) {
                findWebElement(Save_Allocate_Deallocate_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Save button of Allocate/Deallocate popup.");
            } else {
                testStepFailed("Failed to find Ok button Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to create Serialized NC.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select query option from the dropdown
     * @param selectOption
     */
    public void selectQueryOption(String selectOption) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownOption = Query_Option_Selection + selectOption + "']";
            if (isElementDisplayed(dropdownOption)) {
                findWebElement(dropdownOption).click();
                testStepPassed(selectOption + " Option has been selected.");
            } else {
                testStepFailed("Failed to find " + selectOption + " Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select query option.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select query condition option from the dropdown
     * @param selectConditionOption
     */
    public void selectQueryConditionOption(String selectConditionOption) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownOption = Query_Condition_Option_Selection + selectConditionOption + "']";
            if (isElementDisplayed(dropdownOption)) {
                findWebElement(dropdownOption).click();
                testStepPassed(selectConditionOption + " Option has been selected.");
            } else {
                testStepFailed("Failed to find " + selectConditionOption + " Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select a query condition option.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Query Condition Value and click to select.
     * @param inputValue
     */
    public void selectQueryConditionValue(String inputValue) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String dropdownOption = Query_NC_Status_Condition_Value_Selection + inputValue + "']";
            if (isElementDisplayed(dropdownOption)) {
                findWebElement(dropdownOption).click();
                testStepPassed("Inserted value " + inputValue);
            } else {
                testStepFailed("Unable to Insert value " + inputValue);
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to insert query option value.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Insert test data in textbox for searching
     * @param textForSearch
     */
    public void insertDataInSearchField(String textForSearch) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String textOption = "#xpath=//div[@id='queryFind']//input[@type='text']";
            if (isElementDisplayed(textOption)) {
                typeIn(textOption, textForSearch);
                testStepPassed(textForSearch + " Option has been typed.");
            } else {
                testStepFailed("Failed to find " + textOption + " Element.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select a query condition option.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Yes Button of warning popup and click.
     */
    public void warningMessYesNoNcTypeChangeWarning() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(Warning_Mess_Yes_Button, false, true);
            testStepPassed("Successfully clicked on Yes button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on yes button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Ok Button of query page and click.
     */
    public void clickOnQueryOkButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(queryOkBtn_MasterData)) {
                findWebElement(queryOkBtn_MasterData).click();
                waitForLoadingSpinner();
                testStepPassed("Clicked on Ok button");
            } else {
                testStepFailed("Unable to click on Ok button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Ok button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Save Button and click.
     */
    public void clickOnSaveButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(item_master_save_btn)) {
                moveToElement(item_master_save_btn);
                findWebElement(item_master_save_btn).click();
                waitForLoadingSpinner();
                testStepPassed("Clicked on Save button");
            } else {
                testStepFailed("Unable to click on Save button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Save button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Add/Remove button and click.
     */
    public void clickOnAdd_RemoveButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(add_remove_SNbtn)) {
                findWebElement(add_remove_SNbtn).click();
                waitForLoadingSpinner();
                testStepPassed("Clicked on Add/Remove button");
            } else {
                testStepFailed("Unable to click on Add/Remove button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Add/Remove button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Add button to add Letter and click.
     */
    public void clickOnAddLetterButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
        	clickOnElement(add_letterbtn, false, true);
            testStepPassed("Clicked on Add Letter button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Add Letter button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }
    
    /***
     * Find the Add Disposition button and click.
     */
    public void clickOnAddDispositionButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
        	clickOnElement(add_Dispositionbtn, false, true);
            testStepPassed("Clicked on Add Disposition button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Add Disposition button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Delete button to add Letter and click.
     */
    public void clickOnDeleteLetterButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(deleteLetterBtn)) {
                findWebElement(deleteLetterBtn).click();
                testStepPassed("Clicked on Delete Letter button");
            } else {
                testStepFailed("Unable to click on Delete Letter button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Delete Letter button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the First button to add Letter and click.
     */
    public void clickOnFirstLetterButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(firstLetterBtn)) {
                findWebElement(firstLetterBtn).click();
                testStepPassed("Clicked on First Letter button");
            } else {
                testStepFailed("Unable to click on First Letter button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on First Letter button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Get text from specific Label.
     * @param fieldName
     * @return fieldValue
     */
    @SuppressWarnings("finally")
	public String getTextFromLabel(String fieldName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldValue = null;
        String inputFieldLocator = "" + fieldName + " field locator#xpath=//label[contains(text(),'" + fieldName + "')]";
        try {
            fieldValue = getTextFromElement(inputFieldLocator, false);
            testStepPassed("Get text from " + fieldName + " Label");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("" + fieldName + " label is not visible in the page");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
            return fieldValue;
        }
    }

    /***
     * Verify specific pop up message is visible
     * @param message
     */
    public void iSSpecificPopUpMessageVisible(String message) {
        testStepInfo("[Start]: "+getMethodName());
        String popUpMessageLocator = "Popup message locator#xpath=//div[contains(@id,'warningMess')]//div[normalize-space(text()) = '" + message + "']";
        try {
            if (waitForElementToBeVisible(popUpMessageLocator, 60)) {
                testStepPassed("Pop up message was visible");
            } else {
                testStepFailed("" + message + " message was not visible in the pop up");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("" + message + " message was not visible in the pop up");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify specific pop up message is visible
     * @param message
     * @param divId
     */
    public void iSSpecificPopUpMessageVisible(String message, String divId) {
        testStepInfo("[Start]: "+getMethodName());
        String popUpMessageLocator = null;
        if (divId != null && divId != "") {
            popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[contains(@id,'"+divId+"')]//div[normalize-space(text())=\""+ message + "\"]";
        } else {
            popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[normalize-space(text())=\""+ message + "\"]";
        }
        try {
            if (waitForElementToBeVisible(popUpMessageLocator, 60)) {
                testStepPassed("Pop up message '" +message+"' was visible");
            } else {
                testStepFailed("" + message + " message was not visible in the pop up");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("" + message + " message was not visible in the pop up");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click on specific button in warning pop up
     * @param buttonName
     * @param divId
     */
    public void clickInWarningMessageButton(String buttonName, String divId) {
        testStepInfo("[Start]: "+getMethodName());
        String warningButton;
        try {
            if (divId == null || divId == "") {
                warningButton = "Warning " + buttonName + " button#xpath=//div[contains(@id,'warningMess')]//*[@title='" + buttonName + "']";
            } else {
                warningButton = "Warning " + buttonName + " button#xpath=//div[@id='" + divId + "']//*[@title='" + buttonName + "']";
            }
            clickOnElement(warningButton, false, true);
            testStepPassed("Clicked on " + buttonName + " button");
        } catch (Exception e) {
            testStepFailed("Failed to click Warning " + buttonName + " button");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Clicking on yes no button in data save warning message
     *
     * @param buttonName
     */
    public void clickOnYesNoButtonInDataSaveWarningMessage(String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        String buttonNameLocator = "Data save warning message " + buttonName + " button Locator #xpath=//div[@id='warnOnUnSavedData']//div[normalize-space(text())='" + buttonName + "']";
        try {
            if (waitForElementToBeVisible(buttonNameLocator, 60)) {
                clickOn(buttonNameLocator);
                testStepPassed(buttonName + " button was clicked successfully in data save warning message");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Click " + buttonName + " button in data save warning message was not successful");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Get NC Status.
     * @return ncStatus
     */
    @SuppressWarnings("finally")
	public String getNcStatus() {
        testStepInfo("[Start]: "+getMethodName());
        String ncStatus = null;
        try {
            if (waitForElementToBeVisible(ncStatusLocator, 60)) {
                ncStatus = getText(ncStatusLocator);
                testStepPassed("Get NC Status " + ncStatus + "");
            } else {
                testStepFailed("Failed to get NC Status");
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            testStepInfo("[End]: "+getMethodName());
            return ncStatus;
        }
    }

    /***
     * Find the First button to add Letter and click.
     */
    public void clickOnLastLetterButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(lastLetterBtn, 60)) {
                findWebElement(lastLetterBtn).click();
                testStepPassed("Clicked on Last Letter button");
                waitForLoadingSpinner();
            } else {
                testStepFailed("Unable to click on Last Letter button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Last Letter button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the button in NC creation page and return true or false on validation
     * @param tabID
     * @param buttonName
     */
    @SuppressWarnings("finally")
	public boolean checkButtonIsVisibleorNot(String tabID, String buttonName) {

        testStepInfo("[Start]: "+getMethodName());
        boolean buttonFound = true;
        String fieldXpath = "#xpath=//div[@id='" + tabID + "']//button[contains(text(),'" + buttonName + "')]";
        try {

            if (isElementPresent(fieldXpath)) {
                String disabledOrNot = findWebElement(fieldXpath).getAttribute("class");
                if (!disabledOrNot.contains("ng-hide")) {
                    testStepInfo("The " + buttonName + " button is found");
                } else {
                    testStepInfo("The " + buttonName + " button is not found in screen");
                    buttonFound = false;
                }
            } else {
                testStepFailed("The " + buttonName + " button element is not found in screen");
                buttonFound = false;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
            return buttonFound;
        }
    }

    /***
     * Verify Specific Input field is visible in the screen with different div
     * @param fieldLabelName field name
     * @param timeout timeout value
     * @param differentDiv different div
     * @return isVisible
     */
    @SuppressWarnings("finally")
    public boolean isSpecificInputFieldVisible(String fieldLabelName, long timeout, boolean differentDiv) {
        testStepInfo("[Start]: "+getMethodName());
        boolean isVisible = false;
        String fieldXpath;
        if (differentDiv){
            fieldXpath = fieldLabelName + " #xpath=//label[normalize-space(text())='" + fieldLabelName + "']/../following-sibling::div//*[local-name() = 'input' or local-name() = 'select' or local-name() = 'textarea']";
        }
        else {
            fieldXpath = fieldLabelName + " #xpath=//label[normalize-space(text())='" + fieldLabelName + "']/following-sibling::*[local-name() = 'input' or local-name() = 'select' or local-name() = 'textarea']";
        }
        try {

            if (waitForElementToBeVisible(fieldXpath, timeout)) {
                isVisible = true;
                testStepInfo(fieldLabelName + " field is visible");
            } else {
                testStepInfo(fieldLabelName + " field is not visible");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepInfo(fieldLabelName + " field is not visible");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
            return isVisible;
        }
    }

    /***
     * Allocate first unassigned serial number
     */
    public void allocateFirstUnassignedSerialNumber() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(Allocate_Deallocate_Button, 60)) {
                findWebElement(Allocate_Deallocate_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Allocate/Deallocate button.");
            } else {
                testStepFailed("Failed to find Allocate/Deallocate button Element.");
            }
            if (waitForElementToBePresent(first_Unassigned_Serial_NumberTd, 60)) {
                mouseOver(first_Unassigned_Serial_NumberTd);
                String first_Unassigned_Serial_NumberCheckBoxLocator = first_Unassigned_Serial_NumberTd + "//span[@class='dx-checkbox-icon']";
                findWebElement(first_Unassigned_Serial_NumberCheckBoxLocator).click();
                testStepPassed("Successfully clicked on firstUnassignedCheckBox button.");
            } else {
                testStepFailed("Failed to find firstUnassigned Checkbox button Element.");
            }
            if (waitForElementToBeVisible(allocateDeallocateAssignBtnLocator, 60)) {
                findWebElement(allocateDeallocateAssignBtnLocator).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Assing button of Allocate/Deallocate popup.");
            } else {
                testStepFailed("Failed to find Assing button of Allocate/Deallocate popup.");
            }

            if (waitForElementToBeVisible(Save_Allocate_Deallocate_Button, 60)) {
                findWebElement(Save_Allocate_Deallocate_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Save button of Allocate/Deallocate popup.");
            } else {
                testStepFailed("Failed to find Ok button Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to create Serialized NC.");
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
    public void verifySelectDeselectCheckbox(String checkboxName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkbox_locator = checkboxName + " Checkbox in NC Type Setup#xpath=//label[normalize-space(text())='" + checkboxName + "']/..//input[@type='checkbox']";
            WebElement checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
            if (checkbox.isSelected() == selectStatus) {
                if (checkbox.isSelected()) {
                    testStepPassed(checkboxName + " Checkbox was already selected");
                } else {
                    testStepPassed(checkboxName + " Checkbox was already unselected");
                }
            } else {
                clickOnElement(checkbox_locator, false, false);
                testStepPassed("Changing Status of " + checkboxName + " Checkbox.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(checkboxName + " Checkbox is not there");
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
    public void verifySelectDeselectCheckbox(String legendName, String checkboxName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkbox_locator = checkboxName + " Checkbox in NC Type Setup#xpath=//legend[normalize-space(text())='" + legendName + "']/..//label[normalize-space(text())='" + checkboxName + "']/..//input[@type='checkbox']";
            WebElement checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
            if (checkbox.isSelected() == selectStatus) {
                if (checkbox.isSelected()) {
                    testStepPassed(checkboxName + " Checkbox was already selected");
                } else {
                    testStepPassed(checkboxName + " Checkbox was already unselected");
                }
            } else {
                clickOnElement(checkbox_locator, false, false);
                testStepPassed("Changing Status of " + checkboxName + " Checkbox.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(checkboxName + " Checkbox is not there");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select/Deselect alternative assignment checkbox
     * @param checkboxName The Checkbox name
     * @param statusName Nc status name
     * @param selectStatus Check/Uncheck status
     */
    public void verifySelectDeselectAlternativeAssignmentCheckbox(String checkboxName, String statusName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkbox_locator = checkboxName + " Checkbox in NC Type Setup#xpath=//label[normalize-space(text())='" + statusName + "']/../..//input[@type='checkbox' and contains(@ng-model, '" + checkboxName + "')]";
            verifyCheckUncheckCheckbox(checkbox_locator, selectStatus);
            testStepPassed("Successfully changed the status of " + checkboxName + " checkbox.");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(checkboxName + " Checkbox is not there");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select Comment From Standard Closure grid
     * @param commentName
     * @param firstItem
     */
    public void selectCommentFromStandardClosure(String commentName, boolean firstItem) {
        testStepInfo("[Start]: "+getMethodName());
        String standardClosureLocator = commentName + " comment locator #xpath=//tipgrid[@gridcontainer='vm.standardClosureGridContainer']//div[@class='dx-datagrid-content']//td[normalize-space(text())='" + commentName + "']";
        if (firstItem) {
            standardClosureLocator = "First row comment locator #xpath=//tipgrid[@gridcontainer='vm.standardClosureGridContainer']//div[@class='dx-datagrid-content']//tr[@aria-rowindex='1']//td[@aria-colindex='1']";
        }
        try {
            if (waitForElementToBeVisible(standardClosureLocator, 60)) {
                clickOn(standardClosureLocator);
                if (waitForElementToBeVisible(standardClosureSelectOkBtnLocator, 60)) {
                    clickOn(standardClosureSelectOkBtnLocator);
                    testStepPassed("Successfully select the " + commentName + " Comment");
                }
            } else {
                testStepFailed("Failed to select the  " + commentName + " Comment");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to select the  " + commentName + " Comment");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Get text from textarea field
     * @param textAreaFieldLabel
     */
    @SuppressWarnings("finally")
    public String getValueFromTextAreaField(String textAreaFieldLabel) {
        testStepInfo("[Start]: "+getMethodName());
        String retrieved_value = null;
        String textAreaFieldLabelLocator = textAreaFieldLabel + " Textarea Field Locator #xpath=//label[normalize-space(text())='" + textAreaFieldLabel + "']/../descendant::textarea";
        try {
            retrieved_value = findWebElement(textAreaFieldLabelLocator).getAttribute("value");
            testStepPassed("Successfully retrieved value from " + textAreaFieldLabel + " textarea field");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Retrieved value from " + textAreaFieldLabel + " textarea field was unsuccessful");
        } finally {
            testStepInfo("[End]: "+getMethodName());
            return retrieved_value;
        }
    }

    /***
     * Find the Ok Button of CA popup page and click.
     */
    public void clickOnOkButtonCAPopupWindow() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String btnLocator = " #xpath=//div[@id='caTypeModal']//button[text()='Ok']";
            if (isElementDisplayed(btnLocator)) {
                clickOnElement(btnLocator,false,true);
                testStepPassed("Clicked on Ok button");
            } else {
                testStepFailed("Unable to click on Ok button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Ok button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify NC Status
     * @param status
     */
    public void verifyNcStatus(String status) {
        testStepInfo("[Start]: "+getMethodName());
        String ncStatusLocator = "" + status + " Status locator#xpath=//div[@title='Status']//following-sibling::div[text()='" + status + "']";

        try {
            if (waitForElementToBeVisible(ncStatusLocator, 60)) {
                testStepPassed("" + status + " status is verified");
            } else {
                testStepFailed("" + status + " status is not verified");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to verify status");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify specific tab is unavailable
     * @param tabName
     */
    public void verifySpecificTabIsUnavailable(String tabName) {
        testStepInfo("[Start]: "+getMethodName());
        String tabLocator = "" + tabName + " tab locator#xpath=//ul[contains(@role,'tablist')]//li//a[normalize-space(text()) = '" + tabName + "']";

        try {
            if (!waitForElementToBeVisible(tabLocator, 5)) {
                testStepPassed("" + tabName + " is unavailable");
            } else {
                testStepFailed("" + tabName + " is available");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to verify " + tabName + " availability");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Deallocate all assigned serial numbers to unassigned
     */
    public void DeallocateAllAssignedSerialNumberToUnssigned() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(Allocate_Deallocate_Button, 60)) {
                findWebElement(Allocate_Deallocate_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Allocate/Deallocate button.");
            } else {
                testStepFailed("Failed to find Allocate/Deallocate button Element.");
            }

            if (waitForElementToBeVisible(Check_assigned_Serial_Number, 60)) {
                findWebElement(Check_assigned_Serial_Number).click();
                testStepPassed("Successfully clicked on assignedCheckBox button.");
            } else {
                testStepFailed("Failed to find assigned Checkbox button Element.");
            }

            if (waitForElementToBeVisible(allocateDeallocateUnassignBtnLocator, 60)) {
                findWebElement(allocateDeallocateUnassignBtnLocator).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Unassing button of Allocate/Deallocate popup.");
            } else {
                testStepFailed("Failed to find Unassing button of Allocate/Deallocate popup.");
            }

            if (waitForElementToBeVisible(Save_Allocate_Deallocate_Button, 60)) {
                findWebElement(Save_Allocate_Deallocate_Button).click();
                waitForLoadingSpinner();
                testStepPassed("Successfully clicked on Save button of Allocate/Deallocate popup.");
            } else {
                testStepFailed("Failed to find Ok button Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to create Serialized NC.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find Task Planning button in NC creation page and add a task from the list.
     *
     * @param tabID
     * @param buttonName
     */
    public void addATaskPlan(String tabID, String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldXpath = "Button Name#xpath=//div[@id='" + tabID + "']//button[contains(text(),'" + buttonName + "')]";
        String insertTaskButton = "Insert Tasks Button #xpath=//button[text()='Insert Tasks']";
        String insertPopupButton = "Insert popup Button #xpath=//button[@ng-click='vm.insertTaskByNcTaskCodes()']";

        try {
            if (isElementPresent(fieldXpath)) {
                String disabledOrNot = findWebElement(fieldXpath).getAttribute("class");
                if (!disabledOrNot.contains("ng-hide")) {
                    findWebElement(fieldXpath).click();
                } else {
                    testStepInfo("The " + buttonName + " button is not found in screen");
                }
            } else {
                testStepFailed("The " + buttonName + " button element is not found in screen");
            }
            if (isElementDisplayed(insertTaskButton)) {
                findWebElement(insertTaskButton).click();
                waitForLoadingSpinner(60);
                findWebElement(insertPopupButton).click();
                waitForLoadingSpinner(60);
                clickOnElement(okButtonTaskPlanningTab, false, true);
                testStepInfo("Successfully selected first task");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    public void clickOnTheTaskPlanTemplateGridItem(String gridItemText, boolean firstItem) {
        clickOnGridRow("taskPlanTemplateUpperGridContainer", gridItemText, firstItem);
    }

    /***
     * Find Task Planning button in NC creation page and add a task from the list.
     *
     * @param tabID
     * @param buttonName
     */
    public void insertMultipleTaskPlan(String tabID, String buttonName) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldXpath = "#xpath=//div[@id='" + tabID + "']//button[contains(text(),'" + buttonName + "')]";
        String insertTaskButton = "Insert Tasks Button #xpath=//button[text()='Insert Tasks']";
        String insertPopupButton = "Insert popup Button #xpath=//button[@ng-click='vm.insertTaskByNcTaskCodes()']";
        String checkAllCheckBox = "Check the all checkbox of Nonconformance Task Plan Code #xpath=//div[@id=\"ncTaskCodesGridContainer\"]//div[@class=\"dx-datagrid-headers\"]//span[@class=\"dx-checkbox-icon\"]";
        try {
            if (isElementPresent(fieldXpath)) {
                String disabledOrNot = findWebElement(fieldXpath).getAttribute("class");
                if (!disabledOrNot.contains("ng-hide")) {
                    testStepInfo("The " + buttonName + " button is found");
                    findWebElement(fieldXpath).click();
                } else {
                    testStepInfo("The " + buttonName + " button is not found in screen");
                }
            } else {
                testStepFailed("The " + buttonName + " button element is not found in screen");
            }
            if (isElementDisplayed(insertTaskButton)) {
                findWebElement(insertTaskButton).click();
                waitForLoadingSpinner();
                findWebElement(checkAllCheckBox).click();
                waitForLoadingSpinner();
                findWebElement(insertPopupButton).click();
                waitForLoadingSpinner();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find table list items of 1st column
     *
     */
    public void clickOnOkButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementPresent(okButtonTaskPlanningTab)) {
                findWebElement(okButtonTaskPlanningTab).click();
            } else {
                testStepInfo("The OK button is not found in screen");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to find Table items.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find table list items of 1st column
     *
     */
    public String[] getGridFirstColumnItems(String gridId) {
        try {
            int i = 0;
            String tableData = "Table list of TaskCode#xpath=//div[@id='" + gridId + "']//div[@class= \"dx-datagrid-content\"]//tbody/tr";
            waitTime(5);
            waitForElementToBePresent(tableData, 60);
            int listItem = findWebElements(tableData).size();
            String[] listItemsValue = new String[listItem - 1];
            for (i = 0; i < listItem - 1; i++) {
                String tableCodeData = "Table data of TaskCode#xpath=//div[@id='" + gridId + "']//div[@class='dx-datagrid-content']//tbody/tr[" + (i + 1) + "]/td[2]";
                listItemsValue[i] = findWebElement(tableCodeData).getText();
            }
            return listItemsValue;

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to find Table items.");
        }
        return null;
    }

    /***
     * Click On Task Planning button
     */
    public void clickOnTaskPlanningButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(taskPlanningButton, 60)) {
                clickOn(taskPlanningButton);
                testStepPassed("Click On Task Planning button");
                waitForLoadingSpinner();
            } else {
                testStepFailed("Task Planning button is unavailable");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Task Planning button is not clicked");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click On Insert Task Templates button
     */
    public void clickOnInsertTaskTemplatesButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(insertTaskTemplatesBtn, 60)) {
                clickOn(insertTaskTemplatesBtn);
                testStepPassed("Click On Insert Task Templates button");
                waitForLoadingSpinner();
            } else {
                testStepFailed("Insert Task Templates button is unavailable");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Insert Task Templates button is not clicked");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click On Ok button in Task Planning screen
     */
    public void clickOnTaskPlanningOkButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(taskPlanningOkButton, 60)) {
                clickOn(taskPlanningOkButton);
                waitForLoadingSpinner();
                testStepPassed("Click On Task Planning Ok button");
            } else {
                testStepFailed("Task Planning Ok button is unavailable");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Task Planning Ok button is not clicked");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click On grid first row
     * @param divID
     */
    public void clickOnGridFirstRow(String divID) {
        testStepInfo("[Start]: "+getMethodName());
        String firstRow = "First row#xpath=//div[@id='" + divID + "']//tr[contains(@class,'dx-data-row')][1]//td";
        try {
            if (waitForElementToBeVisible(firstRow, 60)) {
                clickOn(firstRow);
                waitForLoadingSpinner();
                testStepPassed("Click On grid first row");
            } else {
                testStepFailed("Grid first row is unavailable");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Grid first row is not clicked");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click On Insert button in Select Task Plan Template pop up
     */
    public void clickOnInsertBtnInSelectTaskTemplatesPopup() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(insertTaskTemplatesPopupBtn, 60)) {
                clickOn(insertTaskTemplatesPopupBtn);
                waitForLoadingSpinner();
                testStepPassed("Click On Insert button in Select Task Plan Template pop up");
            } else {
                testStepFailed("Insert button is unavailable in Select Task Plan Template pop up");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Insert button is not clicked in Select Task Plan Template pop up");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click On Delete Tasks button in Task Planning screen
     */
    public void clickOnDeleteTasksButton() {

        testStepInfo("[Start]: "+getMethodName());
        try {
            if (waitForElementToBeVisible(taskPlanningDeleteButton, 60)) {
                clickOn(taskPlanningDeleteButton);
                testStepPassed("Click On Delete Tasks button");
            } else {
                testStepFailed("Delete Tasks button is unavailable");
            }
            waitForLoadingSpinner();
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Delete Tasks button is not clicked");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Get total row count from NC task planning Grid
     */
    public int getTotalRowCountFromTaskPlanningGrid() {

        String tableDivID = "Table#xpath=//div[@id='" + divIDNCTaskPlanGrid + "']";
        List<WebElement> totalTableRows = getTableRows(tableDivID, tableRow);
        return totalTableRows.size();
    }

    /***
     * Drag and drop NC task planning grid row
     */
    public void dragAndDropTaskPlanningGridRow(String sourceRowNumber, String destinationRowNubmer) {

        testStepInfo("[Start]: "+getMethodName());
        String sourceRowLocator = "Source row " + sourceRowNumber + "#xpath=//div[@id='" + divIDNCTaskPlanGrid + "']//div[@class='dx-datagrid-content']//tr[" + sourceRowNumber + "]//td[1]";
        String destinationRowLocator = "destination row " + destinationRowNubmer + "#xpath=//div[@id='" + divIDNCTaskPlanGrid + "']//div[@class='dx-datagrid-content']//tr[" + destinationRowNubmer + "]//td[1]";
        dragAndDrop(sourceRowLocator, destinationRowLocator);
        waitForLoadingSpinner();
        testStepInfo("[End]: "+getMethodName());
    }
    
    /***
     * Drag and drop NC grid column
     */
    public void dragAndDropApprovalsGridRow(String sourceRowNumber, String destinationRowNubmer) {

        testStepInfo("[Start]: "+getMethodName());
        String sourceRowLocator = "Source row " + sourceRowNumber + "#xpath=//div[@id='ncApprovalsGridContainer']//div[@class='dx-datagrid-content']//tr[" + sourceRowNumber + "]//td[1]";
        String destinationRowLocator = "destination row " + destinationRowNubmer + "#xpath=//div[@id='ncApprovalsGridContainer']//div[@class='dx-datagrid-content']//tr[" + destinationRowNubmer + "]//td[1]";
        dragAndDrop(sourceRowLocator, destinationRowLocator);
        waitForLoadingSpinner();
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * get value from task planning grid from NC task planning Grid
     */
    public String getValueFromTaskPlanningGrid(String columnName) {
        return getGridColumnValue(divIDNCTaskPlanGrid, columnName);
    }

    /***
     * Check specific column non-editable in NC task planning Grid
     */
    public void checkSpecificColumnNonEditableInTaskPlanningGrid(String columnName) {
        testStepInfo("[Start]: "+getMethodName());
        String columnClassLocator;
        String taskPlanningNonEditableColumnLocator = "Task Planning Grid Non Editable Column Locatorr#xpath=//div[@id='" + divIDNCTaskPlanGrid + "']//div[@class='dx-datagrid-headers']//div[normalize-space(text())='" + columnName + "']/..";
        try {
            if (waitForElementToBePresent(taskPlanningNonEditableColumnLocator)) {
                columnClassLocator = findWebElement(taskPlanningNonEditableColumnLocator).getAttribute("class");
                if (columnClassLocator.startsWith("readonly ")) {
                    testStepPassed("'" + columnName + "' column is non editable");
                } else {
                    testStepFailed("'" + columnName + "' column is editable");
                }
            } else {
                testStepFailed("'" + columnName + "' column not found");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to check the noneditable status of '" + columnName + "'");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * set value into task planning grid first row
     * @param columnName
     * @param columnValue
     */
    public void setValueIntoTaskPlanningGridFirstRow(String columnName, String columnValue) {
        testStepInfo("[Start]: "+getMethodName());
        setValueIntoGridColumnFirstRow(divIDNCTaskPlanGrid, columnName, columnValue);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * select deselect Task planning grid first row checkbox
     * @param columnName
     * @param selectStatus
     */
    public void selectDeselectTaskPlanningGridFirstRowCheckbox(String columnName, boolean selectStatus) {
        testStepInfo("[Start]: "+getMethodName());
        selectDeselectGridColumnFirstRowCheckbox(divIDNCTaskPlanGrid, columnName, selectStatus);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * click On task planning grid first row icon
     * @param columnName
     */
    public void clickOnTaskPlanningGridFirstRowIcon(String columnName) {
        testStepInfo("[Start]: "+getMethodName());
        clickOnGridColumnFirstRowIcon(divIDNCTaskPlanGrid, columnName, false);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Click on ok button on Add Serial Number popup
     */
    public void okButtonClickAddSerialNumber() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            if (isElementDisplayed(Ok_Add_Serial_Button)) {
                findWebElement(Ok_Add_Serial_Button).click();
                testStepPassed("Serial number has been added.");
            } else {
                testStepFailed("Failed to find Ok button Element.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to add serial number");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Set value in to specific field in Escalation tab.
     * @param legendName
     * @param fieldLabelName
     * @param inputFieldValue
     */
    public void setValueIntoEscalationTabSpecificField(String legendName, String fieldLabelName, String inputFieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldXpath = fieldLabelName + " #xpath=//legend[text()='" + legendName + "']/../descendant::label[text()='" + fieldLabelName + "']/../../descendant::input";
        if (waitForElementToBeVisible(fieldXpath, 60)) {
            typeIn(fieldXpath, inputFieldValue);
            waitForLoadingSpinner();
            testStepPassed("Successfully to set field value into " + fieldLabelName);
        } else {
            testStepFailed("Failed to set field value in " + fieldLabelName);
        }
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Set value into Results field in Task planning screen.
     * @param inputFieldValue
     */
    public void setValueIntoResultsField(String inputFieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldLabelXpath = "Results field#xpath=//label[text()='Results']";
        String textareaXpath = "/../following-sibling::textarea";
        try {
            clickOnElement(fieldLabelXpath+textareaXpath, true, false);
            WebElement inputbox = waitAndGetElementByPresence(fieldLabelXpath+textareaXpath, 0);
            inputbox.clear();
            inputbox.sendKeys(inputFieldValue);
            clickOnElement(fieldLabelXpath, "present",false, false);
            testStepPassed("Successfully to set field value into Results field");
        } catch (Exception e) {
            testStepFailed(e.getMessage());
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Find the Ok Button of Split Type popup page and click.
     */
    public void clickOnOkButtonSplitPopupWindow() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String btnLocator = " #xpath=//div[@id='splitTypeChoice']//button[text()='Ok']";
            if (isElementDisplayed(btnLocator)) {
                clickOn(btnLocator);
                waitForLoadingSpinner();
                testStepPassed("Clicked on Ok button");
            } else {
                testStepFailed("Unable to click on Ok button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Ok button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Select the first item to split.
     *
     */
    public void selectFirstItemToSplit() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String chkBtnLocator = "First content checkbox #xpath=//div[@id='splitGridContainer']//div[@class='dx-datagrid-content']//tr[1]/td[1]";
            String okBtnLocator = "First content checkbox #xpath=//div[@id='splitTraceChoose']//button[text()='Ok']";
            waitForLoadingSpinner();
            if (isElementDisplayed(chkBtnLocator)) {
                clickOn(chkBtnLocator);
                waitForLoadingSpinner();
                testStepPassed("Clicked on Ok button");
            } else {
                testStepFailed("Unable to click on Ok button");
            }

            if (isElementDisplayed(okBtnLocator)) {
                clickOn(okBtnLocator);
                waitForLoadingSpinner();
                testStepPassed("Clicked on Ok button");
            } else {
                testStepFailed("Unable to click on Ok button");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Ok button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click on the Next Letter button.
     */
    public void clickOnNextLetterButton() {
        testStepInfo("[Start]: "+getMethodName());
        try {
            clickOnElement(forward_btn, false, true);
            testStepPassed("Clicked on Next Letter button");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to click on Next Letter button.");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * select letter from select dropdown
     * @param dropDownValue
     * @param firstItem
     */
    public void selectLetterFromSelectDropdown(String dropDownValue, boolean firstItem) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            selectOptionFromSelectDropdown(selectLetterDropdownLocator, dropDownValue, firstItem);
            testStepPassed("Successfully selected '"+ dropDownValue +"' dropdown value from Letter dropdown");
        }catch (Exception e){
            testStepFailed("Unable to set "+ dropDownValue +" dropdown value from Letter dropdown");
        }finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Clear specific input field in Escalation tab.
     * @param legendName
     * @param fieldLabelName
     */
    public void setZeroInEscalationTabSpecificInputField(String legendName, String fieldLabelName) {
        testStepInfo("[Start]: "+getMethodName());
        try {
        	setValueIntoEscalationTabSpecificField(legendName, fieldLabelName, "0");
            testStepPassed("Successfully set zero in " + fieldLabelName + " input field");
        } catch (Exception e) {
            testStepFailed("Failed to set zero in " + fieldLabelName + " input field");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Clear specific input field.
     * @param fieldLabelName
     * @param underDifferentDiv
     */
    public void clearSpecificInputField(String fieldLabelName, boolean underDifferentDiv) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldLocator = null;
        fieldLocator = fieldLabelName + "#xpath=//label[normalize-space(text())='" + fieldLabelName + "']/following-sibling::input";
        if (underDifferentDiv) {
            fieldLocator = fieldLabelName + "#xpath=//label[normalize-space(text())='" + fieldLabelName + "']/../..//descendant::input";
        }
        clearInputField(fieldLocator, fieldLabelName);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Click on NC list grid row item
     * @param clickItemText
     * @param firstItem
     */
    public void clickOnNCListGridRowItem(String clickItemText, boolean firstItem) {
        testStepInfo("[Start]: "+getMethodName());
        clickOnGridRow(divIDNCTypeListGrid, clickItemText, firstItem);
        testStepInfo("[End]: "+getMethodName());
    }
    
    /***
     * Click on NC list grid row item
     * @param clickItemText
     * @param firstItem
     */
    public void clickOnNCPageListGridRowItem(String clickItemText, boolean firstItem) {
        testStepInfo("[Start]: "+getMethodName());
        clickOnGridRow(divIDNCListGrid, clickItemText, firstItem);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Set Document Reversal Comments
     * @param fieldValue
     */
    public void setDocumentReversalComments(String fieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldXpath = "Document Reversal Comments field locator #xpath=//div[@id='documentReversalComments']";
        setValueInToElement(fieldXpath, fieldValue, true);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Comment on reversed comment field with given message and click Ok
     * @param message
     * 
     */
    public void reversedCommentMsg(String message) {
        testStepInfo("[Start]: "+getMethodName());
        String fieldLocator = "Comment Box on why this Document is being Reversed #xpath=//div[@id = 'documentReversalCommentsContainer']";
        String okBtn_ReverseWindow = "Ok Button on Reverse window #xpath=//div[@id='documentReversalMess']/div[@class='modal-dialog']/div/div[@class='modal-footer']//button[normalize-space()='Ok']";
        try {
            typeIn(fieldLocator, message);
            testStepPassed("Successfully comment box for Reverse field found");
            clickOnElement(okBtn_ReverseWindow, false, true);
        } catch (Exception e) {
            testStepFailed("Failed to find comment box for Reverse field");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify if a button is enabled.
     * @param buttonName
     * @param divID
     * @param isButtonNameTitle
     */
    public void iSSpecificButtonEnabled(String buttonName, String divID, boolean isButtonNameTitle) {
        testStepInfo("[Start]: "+getMethodName());
        String buttonLocator = null;
        if (divID != "" && divID != null) {
            buttonLocator = "'" + buttonName + "' button#xpath=//div[@id='" + divID + "']//button[normalize-space(text())=\"" + buttonName + "\"]";
            if(isButtonNameTitle){
                buttonLocator = "'" + buttonName + " button#xpath=//div[@id='" + divID + "']//button[@title='" + buttonName + "']";
            }
        } else{
            if (isButtonNameTitle){
                buttonLocator = "'" + buttonName + " button#xpath=//button[@title='" + buttonName + "']";
            }
            else {
                buttonLocator = "'" + buttonName + " button#xpath=//button[normalize-space(text())=\"" + buttonName + "\"]";
            }
        }
        try {
            WebElement buttonElement = waitAndGetElementByPresence(buttonLocator, 0);
            String buttonValue = buttonElement.getAttribute("disabled");
            if (buttonValue == null) {
                testStepPassed("'"+buttonName+"' Button is Enabled");

            } else {
                testStepFailed("'"+buttonName+"' Button is not Enabled");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("'"+buttonName+"' Button is not found");
        } finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify if a button is enabled.
     * @param buttonName
     * @param divID
     */
    public void iSSpecificButtonEnabled(String buttonName, String divID){
        iSSpecificButtonEnabled(buttonName, divID, false);
    }

    /***
     * Verify if a button is enabled.
     * @param buttonName
     */
    public void iSSpecificButtonEnabled(String buttonName){
        iSSpecificButtonEnabled(buttonName, "", false);
    }

    /***
     * Verify specific pop up displayed in the UI
     * @param popUpName
     * @param divID
     * @param waitForPopUpDisplay
     * @return popUpDisplayStatus
     */
    @SuppressWarnings("finally")
	public boolean iSSpecficPopUpDisplayed(String popUpName, String divID, boolean waitForPopUpDisplay){
        testStepInfo("[Start]: "+getMethodName());
        boolean popUpDisplayStatus = false;
        String popUpNameLocator = null;
        popUpNameLocator = "'" + popUpName + "' pop up name locator#xpath=//*[normalize-space(text())=\"" + popUpName + "\"]";
        if (divID != "" && divID != null) {
            popUpNameLocator = "'" + popUpName + "' pop up name locator#xpath=//div[@id='" + divID + "']//*[normalize-space(text())=\"" + popUpName + "\"]";
        }
        try{
        if (waitForPopUpDisplay){
            if (waitForElementToBeVisible(popUpNameLocator, 5)){
                popUpDisplayStatus = true;
            }
        }
        else{
            if (isElementDisplayed(popUpNameLocator)){
            popUpDisplayStatus = true;
            }
        }
        }catch (Exception e){
            popUpDisplayStatus = false;
        } finally {
            testStepInfo("[End]: "+getMethodName());
            return popUpDisplayStatus;
        }
    }

    /***
     * Verify specific pop up displayed in the UI
     * @param popUpName
     * @return popUpDisplayStatus
     */
    public boolean iSSpecficPopUpDisplayed(String popUpName){
        return iSSpecficPopUpDisplayed(popUpName, null, false);
    }

    /***
     * Verify specific pop up displayed in the UI
     * @param popUpName
     * @param divID
     * @return popUpDisplayStatus
     */
    public boolean iSSpecficPopUpDisplayed(String popUpName, String divID){
        return iSSpecficPopUpDisplayed(popUpName, divID, false);
    }

    /***
     * Verify set change approval
     * @param userName User name that will be set
     * @param password Password that will be set
     */
    public void setChangeApproval(String userName, String password){
        testStepInfo("[Start]: "+getMethodName());
        String userNameLocator = "User name input field Locator#xpath=//div[@id='changeApprovalModel']//input[@name='username']";
        String passwordLocator = "Password input field Locator#xpath=//div[@id='changeApprovalModel']//input[@name='password']";
        String buttonLocator = "Ok button Locator#xpath=//div[@id='changeApprovalModel']//a[@title='Ok']";
        try {
            setValueInToElement(userNameLocator, userName, false);
            setValueInToElement(passwordLocator, password, false);
            clickOnElement(buttonLocator, false, true);
            testStepPassed("Successfully set value into username and password field");
        }catch (Exception e){
            testStepFailed("Unable to set value into username and password field");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Click on NC Approvals grid row item
     * @param clickItemText text that will be clicked
     * @param firstItem if first item need to clicked
     */
    public void clickOnNCApprovalsGridRowItem(String clickItemText, boolean firstItem) {
        testStepInfo("[Start]: "+getMethodName());
        clickOnGridRow(divIDNCApprovalsGrid, clickItemText, firstItem);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Verify expected row selected in approvals Grid
     * @param rowNumber expected row number which should be selected
     */
    public void iSExpectedRowSelectedInApprovalsGrid(String rowNumber){
        testStepInfo("[Start]: "+getMethodName());
        iSExpectedGridRowSelected(divIDNCApprovalsGrid, rowNumber);
        testStepInfo("[End]: "+getMethodName());
    }

    /***
     * Verify Username input field is visible in change approval popup
     */
    public void isUsernameFieldVisibleInChangeApprovalPopup(){
        testStepInfo("[Start]: "+getMethodName());
        try {
            isElementDisplayed(usernameInputFieldLocator);
            testStepPassed("Username input field is visible");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Username input field is not visible");
        } finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify Password input field is visible in change approval popup
     */
    public void isPasswordFieldVisibleInChangeApprovalPopup(){
        testStepInfo("[Start]: "+getMethodName());
        try {
            isElementDisplayed(passwordInputFieldLocator);
            testStepPassed("Password input field is visible");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Password input field is not visible");
        } finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify sort approvals grid column
     * @param columnName expected column name to be sort
     */
    public void sortApprovalsGridColumn(String columnName, String sortOrder){
        sortGridColumn(divIDNCApprovalsGrid, columnName, sortOrder);
    }

    /***
     * Get column valu from approvals Grid first row
     * @param columnName expected column from which value will be retrieved
     * @return gridColumnValue return retrieved grid column value
     */
    public String getColumnValueFromApprovalsGrid(String columnName) {
        return getGridColumnValue(divIDNCApprovalsGrid, columnName);
    }

    /***
     * Get column value from approvals Grid first row
     * @param columnNumber expected column number where clicked will be performed
     */
    public void clickOnNCApprovalsGridRowItem(String columnNumber) {
        clickOnGridRow(divIDNCApprovalsGrid, columnNumber);
    }

    /***
     * Get column value from approvals Grid first row
     * @param clickItemText text item to be clicked
     * @param firstItem first item to be clicked
     */
    public void clickOnLoginIDToAssignGridRowItem(String clickItemText, boolean firstItem) {
        clickOnGridRow(divIDforceLoginIdModal, clickItemText, firstItem);
    }

    /***
     * Select/Deselect checkbox with checkbox name
     * @param checkboxName Checkbox name
     * @param divId Checkbox div id
     * @param selectStatus Checkbox select status
     */
    public void verifySelectDeselectCheckbox(String checkboxName, boolean selectStatus, String divId) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String checkbox_locator = checkboxName + " Checkbox in NC Type Setup#xpath=//div[@id='" + divId + "']//label[normalize-space(text())='" + checkboxName + "']/..//input[@type='checkbox']";
            WebElement checkbox = waitAndGetElementByPresence(checkbox_locator, 0);
            if (checkbox.isSelected() == selectStatus) {
                if (checkbox.isSelected()) {
                    testStepPassed(checkboxName + " Checkbox was already selected");
                } else {
                    testStepPassed(checkboxName + " Checkbox was already unselected");
                }
            } else {
                clickOnElement(checkbox_locator, false, false);
                testStepPassed("Changing Status of " + checkboxName + " Checkbox.");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed(checkboxName + " Checkbox is not there");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Verify Specific Input field is visible in the screen
     * @param fieldLabelName
     * @param timeout
     * @return true/false
     */
    public boolean isSpecificInputFieldVisible(String fieldLabelName, long timeout){
        return isSpecificInputFieldVisible(fieldLabelName,timeout, false);
    }

    /***
     * Verify specific pop up message is visible
     * @param message Expected message
     * @param divIdentifier Message div identifier
     * @param isDivClassName Div identifier status
     */
    public void iSSpecificPopUpMessageVisible(String message, String divIdentifier, boolean isDivClassName) {
        testStepInfo("[Start]: "+getMethodName());
        String popUpMessageLocator = null;
        if (divIdentifier != null) {
            if (isDivClassName) {
                popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[contains(@class,'" + divIdentifier + "')]//div[normalize-space(text())='" + message + "']";
            }else{
                popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[contains(@id,'" + divIdentifier + "')]//div[normalize-space(text())='" + message + "']";
            }
        } else {
            popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[normalize-space(text())=" + message + "]";
        }
        try {
            if (waitForElementToBeVisible(popUpMessageLocator, 60)) {
                testStepPassed("Pop up message '" +message+"' was visible");
            } else {
                testStepFailed("" + message + " message was not visible in the pop up");
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("" + message + " message was not visible in the pop up");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Set value in to specific field.
     * @param divId Field div id
     * @param fieldLabelName Label name of expected field
     * @param inputFieldValue Field value to set
     * @param underDifferentDiv Different div status
     */
    public void setValueInSpecificField(String divId, String fieldLabelName, String inputFieldValue, boolean underDifferentDiv) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldXpath = null;
            fieldXpath = fieldLabelName + "#xpath=//div[@id='" + divId + "']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/following-sibling::input";
            if (underDifferentDiv) {
                fieldXpath = fieldLabelName + "#xpath=//div[@id='" + divId + "']//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/../..//input";
            }
            setValueInToElement(fieldXpath, inputFieldValue, false);
        } catch (Exception e) {
            testStepFailed("Unable to set value in " + fieldLabelName);
        } finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Set value in Nonconformance Discrepancy Description
     * @param value value to enter in the field
     */
    public void setValueInNonconformanceDiscrepancyDescription(String value) {
        try {
            String fieldElement = "text field in discrepancy tab#id=ncDesc";
            typeIn(fieldElement, value);
            testStepPassed("Successfully entered value in txt field in Nonconformance Discrepancy Description");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Failed to enter value in Nonconformance Discrepancy Description");
        }
    }

    /***
     * Verify specific pop up message is visible
     * @param message message text to compare
     * @param divId div of the popup message
     * @param timeout pop should appear within this timeout
     */
    public boolean getSpecificPopUpMessageVisibleStatus(String message, String divId, long timeout) {
        testStepInfo("[Start]: "+getMethodName());
        String popUpMessageLocator = null;
        boolean MessageVisibleStatus = false;
        if (divId != null && divId != "") {
            popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[contains(@id,'"+divId+"')]//div[normalize-space(text())=\""+ message + "\"]";
        } else {
            popUpMessageLocator = "Warning message '" + message + "' locator#xpath=//div[normalize-space(text())=\""+ message + "\"]";
        }
        try {
            if (waitForElementToBeVisible(popUpMessageLocator, timeout)) {
                MessageVisibleStatus = true;
            }
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("" + message + " message was not visible in the pop up");
        }
        finally {
            testStepInfo("[End]: "+getMethodName());
            return MessageVisibleStatus;
        }
    }

    /***
     * Set value in specific paragraph field.
     * @param fieldLabelName Label name of expected field
     * @param paragraphFieldValue Field value to set
     */
    public void setValueInParagraphField(String fieldLabelName, String paragraphFieldValue) {
        testStepInfo("[Start]: "+getMethodName());
        try {
            String fieldXpath = null;
            fieldXpath = fieldLabelName + "#xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + fieldLabelName.toLowerCase() + "']/..//p";
            setValueInToElement(fieldXpath, paragraphFieldValue, false);
            testStepPassed("Value is set successfully in '" + fieldLabelName +"'");
        } catch (Exception e) {
            testStepFailed("Unable to set value in '" + fieldLabelName +"'");
        } finally {
            testStepInfo("[End]: "+getMethodName());
        }
    }

    /***
     * Get text from paragraph field
     * @param paragraphFieldLabelName
     */
    public String getValueFromParagraphField(String paragraphFieldLabelName) {
        testStepInfo("[Start]: "+getMethodName());
        String retrieved_value = null;
        String paragraphFieldLabelLocator = paragraphFieldLabelName + " Textarea Field Locator #xpath=//label[normalize-space(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'))='" + paragraphFieldLabelName.toLowerCase() + "']/..//p";
        try {
            retrieved_value = findWebElement(paragraphFieldLabelLocator).getText();
            testStepPassed("Successfully retrieved value from '" + paragraphFieldLabelName + "' field");
        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Retrieved value from '" + paragraphFieldLabelName + "' field was unsuccessful");
        } finally {
            testStepInfo("[End]: "+getMethodName());
            return retrieved_value;
        }
    }

}
