package pages.NonconformanceModule.Nonconformance;

import java.util.ArrayList;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;


public class Nonconformance extends ApplicationKeywords {

               private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
               private static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
               public static final String drp_nonConformanceCategory = "NonConformance Category Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdown')]//select)[1]";
               private static final String yesButton = "Button Yes#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'Yes')]";
               private static final String noButton = "Button No#xpath=//div[@id='infoMess']//div[@class='fixed-length ng-binding'][contains(text(),'No')]";
               public static final String drp_nonConformanceCategory_SearchOptions = "NonConformance Category Search Options Dropdown #xpath=(//div[@id='ncListNav']//div[contains(@*,'QBdropdownOper')]//select)[1]";
               private static final String checkBox = "Check Box#xpath=//label[normalize-space()='Allow Creation of NC documents']//span[@class='dx-checkbox-icon']";
               private static final String plusButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='New']/i";
               private static final String nonConformance_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
               private static final String addbutton="NC add button #xpath=//button[@class='btn ng-scope' and @title='New']/i";
               private static final String PopOkbutton="Selecting ok button #xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']";
               private static final String quantitylot="Entering the quantity #xpath=//input[@id='ncLotQty']"; 
               private static final String NC_save="Save button #xpath=//div[@id='ncPageContainer']//div[@class='pull-right']//button[@title='Save']";
               private static final String Nc_confirmation_save="Saving #xpath=//div[@id='tracebility']//button[@title='Save']";
               private static final String dis_process="Id of #xpath=//select[@id='processCode']";
               private static final String defectcode="Id of #xpath=//select[@id='defectCode']";
               private static final String ncnumbertitle="Getting the Nc number #xpath=//div[@title='Status']/preceding-sibling::div[@class='blue-text ng-binding']";
               private static final String listmenu="Clicking on list tab #xpath=//li[@id='ncList']";
               private static final String thirddropdown="Selecitng the third drop down #xpath=//div[@id='queryFind']//input[@type='text']";
               private static final String Nc_summary="Updating summary #xpath=//textarea[@id='ncSummary']";
               private static final String qtylot="Entering the qty #xpath=//input[@id='lineQty']";
               private static final String modalId="checking whether modal box is displayed or not #xpath=//div[@id='tracebility']";
               private static final String PO_number_field_Overflow_in_NonConfirmance= "Overflow button #xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";
               private static final String query="clicking on query #xpath=//div[@id='poNumberQuery']//button[@title='Query']";
               private static final String Firstgridrow="Selecting the first row from the grid #xpath=//tr[contains(@class,'dx-data-row')][1]";
               private static final String queryOkbuton="clicking ok button #xpath=//div[@id='findPoNumberQueryResult']//div[text()='Ok']";
               private static final String sietcode="Getting the value #xpath=//select[@id='siteCode' and @disabled='disabled']";
               private static final String CreateNC_popupOkBtn = "Create NC Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']";
               private static final String saveButton = "Button Save#xpath=//button[@title='Save' and @class='btn']";
               private static final String Nc_Type="NcType in nonconformance#xpath=//table//tbody//tr//td[text()='VR']";
               private static final String PONumber_txt="PO Number Textbox in nonconformance#xpath=//input[@id='ncPo']";
               private static final String POLineNumber_txt="POLine Number Textbox in nonconformance#xpath=//input[@id='ncLn']";
               private static final String LotQty_txt="Lot qty Textbox in nonconformance#xpath=//input[@id='ncLotQty']";
               private static final String Save_Icon="Save Icon in nonconformance#xpath=//button[@title='Save' and @class='btn ng-scope']//i[@class='glyphicon glyphicon-ok noMargin']";
               private static final String Save_btn_popup="Save button in pop up while saving NC in nonconformance#xpath=//button[@title='Save']//div[text()='Save']";
               private static final String Ok_btn_popup="Ok button in invalid po number pop up in nonconformance#xpath=//div[@id='warningMessNcIdent']//button/div[text()='Ok']";
               private static final String POnumberDots_Icon="PO number field dots icon in NonConfirmance#xpath=//label[text()='PO Number']//parent::div[@class='col-sm-12 has-feedback']//span[@style='pointer-events: auto;cursor:pointer;left: calc(100% - 46px)']//i[@class='fa fa-ellipsis-v']";    
               private static final String Ok_btn_Ponum="Ok button while selecting  po number  in nonconformance#xpath=//div[@id='findPoNumberQueryResult']//button/div[text()='Ok']";
               public  static final String nc_Popup_Ok_Button = "Ok button#xpath=//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']/button[text()='Ok']";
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
               public static final String NC_tableHeader="Getting the count of the column #xpath= //tr[@class='dx-row dx-column-lines dx-header-row']//td[@aria-label='Column NC Type']";
               public static final String nodatatext="No data text #xpath=//div[@id='ncApprovalsView']//span[text()='No data']";
               private static final String btn_Query="Query button in nonconformance#xpath=//div[@id='poNumberQuery']//button[@title='Query']";
           	private static final String siteCode = "Site Code Xpath#xpath=//select[@id='siteCode']";
        	private static final String queryOkBtn = "Ok button #xpath=//div[@class='pull-right']//button[@title='Ok']";
////////////////////////////////

        	private static final String acLoginrowDelete = "Saving #xpath=//div[@class='col-sm-12 col-md-12 text-center']//button[@title='Delete']";
        	private static final String addBtn = "Add button #xpath=//div[@class='col-sm-12 col-md-12 text-center']//button[@title='New']";
        	private static final String field = "Field #xpath=//div[@class='dx-popup-content']//input[@class='dx-texteditor-input']";
        	private static final String filterOkButton="Selecting ok button #xpath=//span[text()='OK']";
        	private static final String table = "Table#xpath=//div[@id='loginIdSupplierAccessGridContainer']";
        	private static final String popupAcLogin = "Ac login Pop up Xpath#xpath=//div[contains(text(),'A duplicate Supplier')]";
        	private static final String popupOkAcLogin = "Ac login Pop up Ok button Xpath#xpath=//button[@class='btn btn-primary ng-scope ng-isolate-scope']";
        	
        	
        	//////////////////
           	String Nc_number;
               String value;
               String Sitecode;



               public Nonconformance(BaseClass obj) {
                              super(obj);
               }

               public void verifyButtonisDisabled(String fieldLabel, String id) {
                              WebElement button = driver
                                                            .findElement(By.xpath("//div[@id='" + id + "']//button[normalize-space()='" + fieldLabel + "']"));
                              if (!button.isEnabled()) {
                                             testStepPassed(fieldLabel + " button is disabled. Application shall allow a user to view only");
                              } else {
                                             testStepFailed(fieldLabel + " button is not disabled. Application shall allow to edit");
                              }
               }

               public void clickOnNonconformanceExistingRow(String headerName, String expectedResult, String id) {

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
                              }

                              catch (Exception e) {
                                             testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
                                             e.printStackTrace();
                              }

               }


               public void SelectPONumber(String POnumber) {
                              clickOn(POnumberDots_Icon);
                              clickOn(btn_Query);
                              String PoNumber_Select="select Po number in nonconformance#xpath=//table//tbody//tr//td[text()='"+POnumber+"']";
                              clickOn(PoNumber_Select);
                              clickOnSpecialElement(Ok_btn_Ponum);
               }

               public void CreateNC(String InvalidPOnumber,String LotQtynumber,String POnumber) {
                              clickOn(plusButton);
                              clickOnSpecialElement(Nc_Type);
                              clickOnSpecialElement(CreateNC_popupOkBtn);
                              typeIn(PONumber_txt,InvalidPOnumber);  

                              //                           typeIn(POLineNumber_txt,POLinenumber);
                              typeIn(LotQty_txt,LotQtynumber);
                              clickOnSpecialElement(Save_Icon);
                              clickOn(Save_btn_popup);

                              clickOn(Ok_btn_popup);



                              //typeIn(PONumber_txt,POnumber);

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

               public void verifyCreateNCDisabled() {
                              try {
                                             WebElement checkBox1 = driver
                                                                           .findElement(By.xpath("//label[normalize-space()='Allow Creation of NC documents']//input"));

                                             String getCheckBox = checkBox1.getAttribute("value");
                                             testStepInfo(getCheckBox);
                                             if (getCheckBox.contains("true")) {
                                                            testStepInfo("Check Box is already selected");
                                                            clickOn(checkBox);
                                                            testStepInfo("Check box is selected");
                                                            JavascriptExecutor js = (JavascriptExecutor) driver;
                                                            WebElement scrollBar = driver
                                                                                          .findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
                                                            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
                                                            scrollBar.click();
                                                            clickOnSideTab("Nonconformance");
                                                            clickOnAccessControlTab("Nonconformance");
                                                            WebElement plus = findWebElement(plusButton);
                                                            String plsBtn = plus.getAttribute("disabled");
                                                            if (plsBtn.contains("true")) {
                                                                           testStepPassed("Button is disabled");

                                                            } else {
                                                                           testStepFailed("Button is enabled");
                                                            }

                                             } else {
                                                            clickOn(checkBox);
                                                            JavascriptExecutor js = (JavascriptExecutor) driver;
                                                            WebElement scrollBar = driver
                                                                                          .findElement(By.xpath("//div[@id='nonConformanceModule']//button[@id='okButton']"));
                                                            js.executeScript("arguments[0].scrollIntoView(true);", scrollBar);
                                                            scrollBar.click();

                                             }
                              } catch (Exception e) {
                                             // TODO: handle exception
                              }
               }


               public void FieldIconValidation(String IconText,String title) {
                              try {
                                             String Icon ="Field Icon#xpath=//label[text()='"+IconText+"']//parent::div[@class='col-sm-12 has-feedback']//div//i[@title='"+title+"']";
                                             String Attributevalue= getAttributeValue(Icon, "class");
                                             if(Attributevalue.contains("inactive")) {
                                                            testStepPassed("Icon status is Inactive");
                                             }
                                             else {
                                                            testStepPassed("Icon status is Active");
                                             }
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }
               }
               public void FieldIconValidation2(String IconText,String title) {
                              try {
                                             String Icon ="Field Icon#xpath=//label[text()='"+IconText+"']//parent::div[@class='col-sm-12 has-feedback']//div//i[@title='"+title+"']";
                                             String Attributevalue= getAttributeValue(Icon, "class");
                                             if(Attributevalue.contains("inactive")) {
                                                            testStepPassed("Icon status is Inactive");
                                                            clickOn(Icon);
                                                            testStepPassed("clicked on'"+title+"'IconText ");
                                             }
                                             else {
                                                            testStepPassed("Icon status is Active");
                                             }
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }
               } 

               public void verifyFieldsDisabled(String id) {
                              try {
                                             String fieldXpath = "Field#xpath=//input[@id='" + id + "']";
                                             String getAttributeField = getAttributeValue(fieldXpath, "readonly");

                                             if (getAttributeField.equals("true") || getAttributeField.equals("readonly")) {
                                                            testStepPassed("The field is disabled");
                                             } else
                                                            testStepFailed("The field is not disabled");

                              } catch (Exception e) {
                                             testStepFailed(e.getMessage());
                              }
               }

               public void verifySelectFieldsDisabled(String id) {
                              try {
                                             String fieldXpath = "Field#xpath=//select[@id='" + id + "']";
                                             String getAttributeDropdown = getAttributeValue(fieldXpath, "disabled");

                                             if (getAttributeDropdown.equals("true") || getAttributeDropdown.equals("readonly")) {
                                                            testStepPassed("The field is disabled");
                                             } else
                                                            testStepFailed("The field is not disabled");

                              } catch (Exception e) {
                                             testStepFailed(e.getMessage());
                              }
               }

               public void verifyTextareaFieldsDisabled(String id) {
                              try {
                                             String fieldXpath = "Field#xpath=//textarea[@id='" + id + "']";
                                             String getAttributeField = getAttributeValue(fieldXpath, "readonly");
                                             testStepInfo(getAttributeField);

                                             if (getAttributeField.equals("true") || getAttributeField.equals("readonly")) {
                                                            testStepPassed("The field is disabled");
                                             } else
                                                            testStepFailed("The field is not disabled");

                              } catch (Exception e) {
                                             testStepFailed(e.getMessage());
                              }
               }

               public void verifyMarkAsApprovePrompt() {

                              try {
                                             String popUpText = "Pop Up Text#xpath=//div[@id='markAsApproval']//div[@class='modal-body ng-binding']";

                                             if (isElementDisplayed(popUpText)) {
                                                            testStepPassed("Text are present");
                                             } else {
                                                            testStepFailed("Text are not present");
                                             }

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void addQueryDetails() {
                              try {
                                             String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//input[@value='apprGroup']";

                                             clickOn(radioButtonXpath);

                                             clickOnButton("Query");
                                             clickOnNonconformanceExistingRow("Appr Grp", "MENG", "findAssigneeQueryResult");
                                             String okButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//div[@id='findAssigneeModel']//div[@class='fixed-length ng-binding'][contains(text(),'Ok')]";
                                             clickOn(okButtonXpath);
                                             testStepPassed("Add requirement to the Approval tab successfully");
                              } catch (Exception e) {
                                             testStepFailed("Add requirement to the Approval tab is failed:" + e.getMessage());
                                             e.printStackTrace();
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
                                             e.printStackTrace();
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
                                             String Nc_type="NcType in nonconformance#xpath=//table//tbody//tr//td[text()='"+Nctype+"']";
                                             if(isElementPresent(Nc_type)) {
                                                            clickOnSpecialElement(Nc_type);
                                                            testStepPassed("Succesfully clicked on NcType");
                                             }
                                             else {
                                                            testStepFailed("Failed to click on NCType");
                                             }
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void clickOnTabname(String tabname) {
                              try {
                                             String Nc_type="Tab in nonconformance#xpath=//a[@title='"+tabname+"']";
                                             if(isElementPresent(Nc_type)) {
                                                            clickOnSpecialElement(Nc_type);
                                                            testStepPassed("Succesfully clicked on NcType");
                                             }
                                             else {
                                                            testStepFailed("Failed to click on NCType");
                                             }
                              }
                              catch(Exception e) {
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
                              String btn_tabName = "" + textName + " Tab name#xpath=//select[@id='defectCode']//option[@label='" + textName
                                                            + "']";
                              clickOn(btn_tabName);
               }

               public void selectDropdownMenu(String fieldName) {

                              String dropdownXpath = "Dropdown Box value " + fieldName
                                                            + "#xpath=//div[@id='pageContent']//select//option[text()='" + fieldName + "']";
                              clickOn(dropdownXpath);
               }

               public void clickOnNonConformanceExistingRow(String headerName, String expectedResult, String id) {
                              String ColumnField = null;
                              String actualResult = null;
                              String table = "Table#xpath=//div[@id='" + id + "']";
                              try {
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

               }

               public void isReadOnly(String id, String field) {
                              try {
                                             WebElement e = driver.findElementByXPath("//input[@id='" + id + "']");
                                             if (e.getAttribute("readOnly").contains("true"))
                                                            // if(!e.isEnabled())
                                                            testStepPassed(field + " field is read only ");
                                             else
                                                            testStepFailed(field + " field is not read only ");

                              } catch (Exception e) {

                                             e.printStackTrace();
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
                                             testStepFailed("Cancel requirement functionality failed:" + e.getMessage());
                                             e.printStackTrace();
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
                                                                           ColumnField = " Column#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                                                                                         + rowindex + "]//td[" + coloumnheaderIndex + "]";
                                                                           actualResult = tableRow
                                                                                                         .findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
                                                                                                                                       + rowindex + "]//td[" + coloumnheaderIndex + "]"))
                                                                                                         .getText();
                                                                           if (!actualResult.equals("")) {
                                                                                          clickOn(ColumnField);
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
                              } catch (Exception e) {
                                             System.out.println(e);

                              }
               }



               public void verifyCommentModelDisplayed() {
                              try {
                                             String popUpText = "CommentPopUp#xpath=//div[@id='approvalCommentsModel']//div[text()='Approval Comments']";

                                             if (isElementDisplayed(popUpText)) {
                                                            testStepPassed("Comment Model pop up present");
                                             } else {
                                                            testStepFailed("Comment Model pop not present");
                                             }
                              } catch (Exception e) {
                                             e.printStackTrace();
                                             testStepFailed("Comment model pop up is not displayed");
                              }
               }

               public void checkFieldMandatory(String fieldName) {
                              String fieldXpath = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'"+fieldName+"')]/parent::div/span[@class='required']";
                              String field = "#xpath=//div[@id='NCIdentificationParentId']//label[contains(text(),'"+fieldName+"')]";
                              try {

                                             if(isElementPresent(fieldXpath)) {
                                                            testStepInfo("The "+fieldName+" field is mandatory");
                                             }
                                             else if(isElementPresent(field)) {
                                                            testStepInfo("The "+fieldName+" field is optional");
                                             }
                                             else if(!isElementPresent(fieldXpath) && !isElementPresent(field)) {

                                                            testStepFailed("No "+fieldName+" field may visible");
                                             }
                              }
                              catch(Exception e) {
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
                                             WebElement scrollBar = driver
                                                                           .findElement(By.xpath("//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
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
                                             WebElement scrollBar = driver
                                                                           .findElement(By.xpath("//div[@id='NcTypeSelect']//h5[text()='Please Select an NC Type']/parent::div/../div[@class='modal-footer']//button[text()='Ok']"));
                                             js.executeScript("arguments[0].scrollIntoView;", scrollBar);
                                             clickOn(CreateNC_popupOkBtn);
                                             checkFieldMandatory("NC Summary");






                              } catch (Exception e) {
                                             // TODO: handle exception
                              }


               }


               //IconName = Eye
               //Label Name = SupplierName
               //Table  = Quantity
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
                              {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        //eye                                                  //active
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



               //Example
               //IconName = Eye
               //Label Name = SupplierName
               //Table  = Quantity
               public void CheckLabelMandatoryandVerifications(String table,String labelName,String iconName)
               {
                              String statusOfIcon = "inactive";
                              boolean labelconfirmation = false;
                              boolean labelMandatoryConfiramation = false;
                              try {

                                             String labelCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']";

                                             if(isElementPresent(labelCheck))
                                             {
                                                            testStepPassed(""+labelName+ " is Present");
                                                            labelconfirmation = true;
                                             }
                                             else
                                             {
                                                            testStepFailed("Label is missing");
                                             }
                                             if(labelconfirmation = true)
                                             {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        //eye                                                  //active
                                                            String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope "+statusOfIcon+"')]";
                                                            if(isElementPresent(labelMandatoryCheck))
                                                            {
                                                                           labelMandatoryConfiramation = true;
                                                                           clickOn(labelMandatoryCheck);
                                                                           testStepPassed("Succesfully clicked the Mandatory Icon");
                                                            }
                                                            else {
                                                                           testStepFailed("Mandatory Icon is not Present");
                                                            }
                                                            if(labelMandatoryConfiramation = false)
                                                            {
                                                                           clickOn(labelMandatoryCheck);
                                                                           testStepPassed("Succesfully clicked the Mandatory Icon");
                                                            }
                                             }
                              }
                              catch (Exception e) {
                                             testStepFailed("Failed to Check the Mandatory Label Icons");
                              }
               }

               public void clickOnSubTab(String tabTitle) {
                              try {
                                             String btn_tabName = "" + tabTitle + " Tab name#xpath=//a[@title='" + tabTitle + "']";
                                             if(isElementPresent(btn_tabName)) {
                                                            clickOn(btn_tabName);
                                             }
                                             else {
                                                            testStepFailed("\""+tabTitle+"\" menu failed to display");
                                             }
                              }
                              catch (Exception e) {
                                             // TODO: handle exception
                                             e.printStackTrace();
                              }

               }

               public void clickOnCheckBoxCodeUsage(String checkboxText) {
                              try {
                                             String btn_tabName = "Tab name#xpath=//div[@class='col-md-12 col-sm-12']//label[text()='"+ checkboxText+"']//..//input";
                                             if(!isCheckBoxSelected(btn_tabName)) {

                                                            clickOn(btn_tabName);

                                             }else {

                                                            testStepInfo("Checkbox is already selected");
                                             }

                              }catch(Exception e) {
                                             e.getMessage();

                              }


               }

               public void clickOnSpecialButton(String btnName) {
                              String saveButton = "Button Save#xpath=//button[@title='"+btnName+"' and @class='btn']";
                              if (isElementPresent(saveButton)) {

                                             clickOn(saveButton);

                              } else {

                                             testStepInfo(btnName +" button not present");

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
                                             clickOnNonconformanceExistingRow("NC Type", "NU", "NcTypeSelect");
                                             //clickOn(CreateNC_popupOkBtn);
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
                              }catch (Exception e) {
                                             e.getMessage();
                              }
               }

               public void clickOnDropdownBox(String id) {
                              try {
                                             String dropdownXpath = "Dropdown Box#xpath=//select[@id='"+id+"']";
                                             clickOn(dropdownXpath);
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }

               }
               public void selectDropdownValueinNonconformance(String id, String fieldName) {

                              try {
                                             String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
                                             clickOn(dropdownXpath);
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }

               }
               public void clickOnDropdownBoxInNC(String option) {
                              try {
                                             String dropdownXpath = "Dropdown Box#xpath=//option[@label='"+option+"']";
                                             clickOn(dropdownXpath);
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void isButtonDisabled(String btn) {
                              try {


                                             String status="true";
                                             WebElement plus = findWebElement(btn);
                                             String plsBtn = plus.getAttribute("disabled");
                                             if(plsBtn!=null || plsBtn.equals(status) ) {
                                                            testStepPassed("Button is disabled");

                                             }
                                             else {
                                                            testStepFailed("Button is not disabled");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }              

               }


               public void addQueryPersonDetails(String fieldName,String loginId) {
                              try {
                                             String radioButtonXpath = "Radio Button#xpath=//ncapprovals[@class='ng-scope ng-isolate-scope']//label[@title='Person']/input";
                                             String btn_ok = "OkButton#xpath=//div[@id='findAssigneeQueryResult']/div/div/button[@title='Ok']";
                                             String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(text()) ='LogIn Id']/../following::div/input[@ng-model='vm.assigneeFindForm.loginId']";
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


               public void verifyDataAddedNotInGrid(String headerName, String expectedResult, String id) {
                              //String columnField = null;
                              String actualResult = null;
                              String table = "Table#xpath=//div[@id='"+id+"']";
                              try {
                                             int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
                                             int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
                                             List<WebElement> tableRows = getTableRows(table, tableRow);
                                             if(!tableRows.isEmpty()) {
                                                            for (WebElement tableRow : tableRows) {
                                                                           //columnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
                                                                           actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
                                                                           if(actualResult.equals("")) {

                                                                                          testStepPassed("Canceled data not present in grid containing table successfully");
                                                                           }
                                                                           else {
                                                                                          testStepFailed("Canceled data present in grid containing table");
                                                                           }

                                                            }
                                             }
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void verifyPopUp(String popupButtons, String data)
               {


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
                              }
                              catch(Exception e)
                              {
                                             System.out.println(e);

                              }
               }


               public void nCAddtionCheckWithLogin(String headerName, String expectedResult , String id ) {

                              try {

                                             waitTime(6);
                                             clickOn(addbutton);
                                             waitTime(3);
                                             clickOnNonconformanceExistingRow(headerName, expectedResult, id);
                                             //            clickOn(PopOkbutton);


                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }




               public void identification() {

                              try {
                                             waitTime(3);


                                             typeIn(quantitylot, "1");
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


                                             /*                          if(isElementDisplayed("#xpath=//label[@title='Not Traceable']")) 
                              {
                                             if(driver.findElement(By.xpath("//div[@class='modal-content']//div[@class='col-sm-12 '][3]/input")).isSelected()) {*/

                                             /*                                         }

                                             else
                                             {
                                                            driver.findElement(By.xpath("//div[@class='modal-content']//div[@class='col-sm-12 '][3]/input")).click();
                                                            clickOn(Nc_confirmation_save);
                                             }


                              }*/

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void disperency() {

                              try {

                                             waitTime(3);


                                             String processcode="id of #xpath=//select[@id='processCode']/option[text()='NO AM - ']";
                                             clickOn(processcode);



                                             String defectcode="id of #xpath=//select[@id='defectCode']/option[text()='SN - ']";
                                             clickOn(defectcode);

                                             typeIn(qtylot, "1");
                                             clickOn(NC_save);
                                             Nc_number=getText(ncnumbertitle);
                                             System.out.println(Nc_number);
                                             clickOn(listmenu);



                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void updationAndVerification(String loginId ) {
                              try {

                                             waitTime(3);

                                             typeIn(Nc_summary, "test12");

                                             String  author= "#xpath=//input[@id='ncInspector' and @readonly='readonly']";
                                             String a=getAttributeValue(author, "value");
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

                                             if(driver.findElement(By.xpath("//input[@id='promptForTraceability']")).isEnabled()) {
                                                            System.out.println("Checkbox is selected");
                                                            testStepPassed("Already selected");

                                             }

                                             else
                                             {
                                                            System.out.println("checkBox is not selected");
                                                            testStepFailed("Checkbox is not selected");
                                             }

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void promptdisable_Check() {
                              try {

                                             if(driver.findElement(By.xpath("//input[@id='promptForTraceability']")).isEnabled()) {
                                                            driver.findElement(By.xpath("//input[@id='promptForTraceability']")).click();
                                                            testStepPassed("not  selected");
                                                            String f= "Save #xpath=//div[@id='pageContent']//div[@class='pull-right']//button[@title='Save']";
                                                            clickOn(f);
                                             }

                                             else
                                             {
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


               public void poNumber(String loginid) {
                              try {

                                             clickOn(PO_number_field_Overflow_in_NonConfirmance);
                                             clickOn(query);

                                             List<WebElement> rowcount =driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
                                             int countrows = rowcount.size();

                                             if(countrows>0) {
                                                            clickOn(Firstgridrow);
                                                            clickOn(queryOkbuton);
                                             }

                                             else
                                             {
                                                            testStepFailed("No data to select");
                                             }


                                             Sitecode= getAttributeValue(sietcode, "value");
                                             System.out.println(Sitecode.substring(Sitecode.length()-(Sitecode.length()-7), Sitecode.length()));

                                             if (Sitecode.substring(Sitecode.length()-(Sitecode.length()-7), Sitecode.length()).equals(value)) {
                                                            System.out.println("Site code is non editable");
                                                            testStepPassed("The loggged in user is same and site code is non editable");

                                             } else {

                                                            System.out.println("Site code is editable");
                                                            testStepFailed("Site code is editable");
                                             }



                                             String number="Getting value #xpath=//input[@id='ncLn']"; 
                                             String Po_Line_number= getAttributeValue(number, "value");
                                             System.out.println(Po_Line_number);
                                             testStepInfo("Po Line number is fetched");


                                             String R_number="Getting value #xpath=//input[@id='releaseNum']"; 
                                             String release_Number= getAttributeValue(R_number, "value");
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

               public void supplierValue() {

                              try {

                                             List<WebElement> rowcount =driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
                                             int countrows = rowcount.size();

                                             if (countrows>0) {
                                                            String first_Selection ="Selecting the row #xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-data-row')]/td[text()='SANTA CLARA-ERS']";
                                                            value= getText(first_Selection);
                                                            System.out.println(value);

                                             } else {
                                                            testStepFailed("There is no data in the grid");

                                             }

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void           CreateNewNC_VerifyNCType(String ExpectedNCType){
                              try {

                                             if(isElementPresent(New_NC_btn)){
                                                            clickOn(New_NC_btn);
                                                            testStepPassed("Click on New NC button is  performed");
                                                            waitForElement(NC_tytpe);
                                                            clickOn(NC_tytpe);
                                                            String NCType = getText(NC_tytpe);

                                                            if(NCType.equals(ExpectedNCType)) {
                                                                           testStepPassed("Sucessfully verified the NCType "+NCType);
                                                            }
                                                            else {
                                                                           testStepFailed("Expected NCType is not displayed "+NCType);
                                                            }

                                                            clickOnSpecialElement(OK_btn);
                                             }

                                             else {
                                                            testStepFailed("Click on New NC button is Failed");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }

               }

               public void typeInSummaryBox(String id, String fieldValue){
                              String summaryBox = "Summary textBox#xpath=//textarea[@id='"+id+"']";
                              try {
                                             typeIn(summaryBox, fieldValue);
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }

               }

               public void clickOnNcPopupOkButton(){

                              try {
                                             clickOn(nc_Popup_Ok_Button);
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }

               }

               public void insertOrDeleteButton(String action) {
                              try {
                                             String btn_deleteYes = "Delete Yes#xpath=//span[text()='Yes']";
                                             String addDeleteButton = "Add Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
                                             clickOn(addDeleteButton);
                                             if(action.equalsIgnoreCase("minus")) {
                                                            clickOn(btn_deleteYes);
                                             }else {
                                                            writeToLogFile("INFO", "Inserted Row");
                                             }
                              }
                              catch (Exception e) {
                                             e.printStackTrace();
                              }                             
               }

               public void NC_clickonTabs(String tab) {
                              try {

                                             String tabname="Tab Text#xpath=//a[@title='"+tab+"']";
                                             if(isElementPresent(tabname)) {
                                                            clickOnSpecialElement(tabname);
                                                            testStepPassed(tabname+"tab is present");
                                             }
                                             else {
                                                            testStepFailed(tabname+"tab is not present");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void DragandDrop() {
                              try {


                                             if(isElementPresent(Processcode)) {
                                                            dragAndDrop(Processcode, droplocation);
                                                            testStepPassed("Drag and drop performed");
                                             }
                                             else {
                                                            testStepFailed("Drag and drop not performed");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void SaveConfigurationButton() {
                              try {


                                             if(isElementPresent(Saveconfiguration_btn)) {
                                                            clickOnSpecialElement(Saveconfiguration_btn);
                                                            //clickOn(Saveconfiguration_btn);
                                                            testStepPassed("Button is present");
                                             }
                                             else {
                                                            testStepFailed("Button is not present");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }

               }

               public void VerifyElement() {
                              try {
                                             if(isElementPresent(Processcode)) {
                                                            testStepFailed("Verification Sucessfull");
                                             }
                                             else {
                                                            testStepFailed("Verification Un-Sucessfull");
                                             }
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }

               }

               public void clickOnNCPopupSaveBtn(){

                              try {
                                             if(isElementPresent(Save_btn)) {
                                                            clickOn(Save_btn);
                                                            testStepPassed("Sucessfully clicked on save btn in pop up");
                                             }
                                             else {
                                                            testStepFailed("Faile dto click on save button in pop up");
                                             }
                              }

                              catch(Exception e) {
                                             e.printStackTrace();
                              }

               }


               public void DragandDropRevert() {
                              try {


                                             if(isElementPresent(Processcode)) {
                                                            dragAndDrop(Processcode, location);
                                                            testStepPassed("Drag and drop performed");
                                             }
                                             else {
                                                            testStepFailed("Drag and drop not performed");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void LockIconstatus() {
                              //            getAttributeValue(lockIcon,class);
                              String LockIcon_status=getAttributeValue(lockIcon,"class");
                              if(LockIcon_status.contains("inactive")) {
                                             testStepInfo("PO Number field Lock icon status is Inactive");
                              }
                              else {
                                             clickOn(lockIcon);
                                             SaveConfigurationButton();
                              }
               }

               public void CreateNewNC() {

                              try {
                                             if(isElementPresent(New_NC_btn)){
                                                            clickOn(New_NC_btn);
                                                            testStepPassed("Click on New NC button is  performed");
                                                            waitForElement(NC_tytpe);
                                                            clickOn(NC_tytpe);
                                                            clickOnSpecialElement(OK_btn);
                                             }
                                             else {
                                                            testStepFailed("Click on New NC button is Failed");
                                             }
                              }catch (Exception e) {
                                             e.printStackTrace();
                              }

               }

               public void SelectPONumber() {
                              clickOn(POnumberField_DotsIcon);
                              clickOn(Query_btn);
                              clickOn(Po_number);
                              clickOn(OK_btn_FindPO);
                              //            clickOn(Save_NC_btn);


               }

               public void ReleaseNumberValidation() {
                              try {


                                             String releasenumber =getAttributeValue(Releasenumber_txt, "value");
                                             int Releasenum=Integer.parseInt(releasenumber);
                                             if(Releasenum==0) {
                                                            testStepPassed("The Default value in release number field is "+Releasenum);
                                             }
                                             else {
                                                            testStepFailed("The Default value in release number field is "+Releasenum);
                                             }
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void LockPoNumberField() {
                              //            getAttributeValue(lockIcon,class);
                              String LockIcon_status=getAttributeValue(lockIcon,"class");
                              if(LockIcon_status.contains("inactive")) {
                                             clickOn(lockIcon);

                                             testStepInfo("PO Number field is locked");
                              }
                              else if(LockIcon_status.contains("active")) {


                                             testStepInfo("PO Number field is locked");
                              }
                              else {
                                             testStepFailed("Test Step Failed:: Po Number field is not there");

                              }
               }


               public void selectDropdownValueinNC(String fieldName, String id) {
                              try {
                                             String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
                                             clickOn(dropdownXpath);
                              }
                              catch(Exception e) {
                                             e.printStackTrace();
                              }


               }


               public void  pullrightmenu(){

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
                                             int index=1;
                                             String sort= "Sorting #xpath = //div[@id='ncTypeListGridContainer']//div[@class='dx-column-indicators']//span[@class='dx-sort dx-sort-down']";
                                             clickOn(sort);
                                             scrolltoElement("ncTypeListGridContainer", 1, 1);
                                             int rowindex = getTableRowIndexs("ncTypeListGridContainer", tableHeader, "NC Type", "11");

                                             String sort1= "Sorting #xpath = //div[@id='ncTypeListGridContainer']//div[@class='dx-column-indicators']//span[@class='dx-sort dx-sort-down']";
                                             clickOn(sort1);
                                             int rowindex1 = getTableRowIndexs("ncTypeListGridContainer", tableHeader, "NC Type", "Z1");


                                             List < String > fieldList = new ArrayList < String > ();
                                             String table ="Table #xpath= //div[@id='NcTypeSelect']";
                                             int coloumnheaderIndex = getTableColumnIndexs("NcTypeSelect", table, NC_tableHeader, "NC Type");
                                             System.out.println(coloumnheaderIndex);

                                             List<WebElement> counts = driver.findElements(By.xpath("//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-row dx-data-row')]"));
                                             int rowcounts = counts.size();
                                             System.out.println(rowcounts);

                                             //java.util.Iterator<WebElement> count =              counts.iterator();
                                             for(WebElement tableRows : counts){
                                                            String row = "TableRow #xpath=//div[@id='ncTypeListGridContainer']//tr[contains(@class,'dx-row dx-data-row')]["+index+"]/td["+coloumnheaderIndex+"]";
                                                            // System.out.println(row.getText());
                                                            row1 = findWebElement(row).getText().trim();
                                                            // row1=row.getText();
                                                            if(row1.equals("")) {
                                                                           scrolltoElement("NcTypeSelect", index, coloumnheaderIndex);

                                                                           row1 = findWebElement(row).getText().trim();
                                                                           fieldList.add(row1);


                                                            }
                                                            else {
                                                                           fieldList.add(row1);
                                                                           index++;

                                                            }

                                             }

                                             System.out.println(fieldList);
                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void ncTypemenus(String value) {
                              try {


                                             String menu_options="selecting the options from the menu #xpath=//div[@class='pull-right']//button[@title="+value+"]";
                                             testStepInfo(menu_options);

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void ncTypeAdditionP(String ncName , String value1, String value2) {
                              try {

                                             String nctype="Entering value in the nc type #xpath=//input[@id='ncTypeFld']";
                                             typeIn(nctype, ncName);

                                             String dropdown="selecting values from the drop down #xpath=//div[@class='col-md-5']//fieldset[@class='scheduler-border']//select/option[@label="+value1+"]";
                                             clickOn(dropdown);
                                             selectFromDropdown(dropdown, value1);
                                             String text=getAttributeValue(dropdown, "value");
                                             System.out.println(text);
                                             String menu_options="selecting the options from the menu #xpath=//div[@class='pull-right']//button[@title="+value2+"]";
                                             testStepInfo(menu_options);



                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }

               public void ncTypeAdditionC(String ncName1 , String value5, String value2) {
                              try {

                                             String nctype="Entering value in the nc type #xpath=//input[@id='ncTypeFld']";
                                             typeIn(nctype, ncName1);

                                             String dropdown="selecting values from the drop down #xpath=//div[@class='col-md-5']//fieldset[@class='scheduler-border']//select/option[@label="+value5+"]";
                                             clickOn(dropdown);
                                             selectFromDropdown(dropdown, value5);
                                             String text=getAttributeValue(dropdown, "value");
                                             System.out.println(text);
                                             String menu_options="selecting the options from the menu #xpath=//div[@class='pull-right']//button[@title="+value2+"]";
                                             testStepInfo(menu_options);



                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void ncTypesDataCheck(String ncName ,String value1, String ncName1 , String value5, String value2,String value) {
                              try { 

                                             waitTime(5);

                                             List<WebElement> rows = driver.findElements(By.xpath("//tr[contains(@class,'dx-data-row')]"));
                                             int rows_count = rows.size();
                                             testStepInfo("List of rows in the grid" + rows_count);

                                             if(rows_count==0 || rows.isEmpty()) {
                                                            testStepInfo("No data in the grid");

                                                            ncTypemenus(value);
                                                            ncTypeAdditionP(ncName1, value1, value2);
                                                            ncTypeAdditionC(ncName1, value5, value2);


                                             }

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void textvalues() {
                              try {

                                             waitTime(5);
                                             String text="getting the xpath of the selected value #xpath=//input[contains(@class,'ng-not-empty')]";
                                             String textvalue=getAttributeValue(text, "value");
                                             System.out.println(textvalue);
                                             testStepInfo(textvalue);
                                             testStepPassed("Nc types id are same and it is selected respectively");

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void clickOnFilter(String filtername) {
                              waitTime(6);

                              String filterBtn = "Filter selection #xpath=//div[@class='dx-datagrid-headers']//tbody/tr/td/div[text()='"+filtername+"']/preceding-sibling::div[2]/span[2]";
                              String appliedfilter="Filtered applied #xpath= //div[@class='dx-column-indicators']//span[@class='dx-header-filter']";
                              if(isElementPresent(filterBtn) || isElementPresent(appliedfilter)) {

                                             if (isElementPresent(filterBtn)) {

                                                            clickOn(filterBtn);

                                             } else {

                                                            clickOn(appliedfilter);

                                             }


                              }else {
                                             testStepInfo("Filter button is not present");
                              }





               }

               public void resultCheck(String filtername, String search, String result) {
                              try {
                                             String field = "Field #xpath=//div[@class='dx-popup-content']//input[@class='dx-texteditor-input']";
                                             String button="Selecting ok button #xpath=//span[text()='"+result+"']";

                                             WebElement checkbox=driver.findElement(By.xpath("//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-checked')]"));
                                             String uncheckcheckbox=" Checkbox #xpath =//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-container')]";
                                             if(checkbox.isEnabled()) {

                                                            checkbox.click();
                                             }

                                             else {

                                                            testStepInfo("Checkbox is notenabled");
                                             } 

                                             typeIn(field, search);
                                             waitTime(5);
                                             clickOnSpecialElement(uncheckcheckbox);
                                             clickOnButton(button);

                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }



               public void uncheckFilter() {
                              try {
                                             String uncheckcheckbox=" Checkbox #xpath =//div[@class='dx-list-select-all']//div[contains(@class,'dx-checkbox-container')]";
                                             clickOn(uncheckcheckbox);


                              } catch (Exception e) {
                                             e.printStackTrace();
                              }
               }


               public void ncrowcount() {

                              try {

                                             List<WebElement> countrows=driver.findElements(By.xpath("//div[@id='ncListGridContainer']//tr[contains(@class,'dx-data-row')]"));
                                             int rowcount= countrows.size();

                                             if(rowcount==0) {

                                                            System.out.println("No data found in the grid");
                                                            testStepFailed("No data in the grid to select the approval tab");

                                             }

                                             else
                                             {

                                                            System.out.println("Data is available in the grid and approval will be clicked in the next steps");
                                             }


                              } catch (Exception e) {

                              }



               }

               public void approvalgrid() {

                              try {

                                             List<WebElement> rowcount = driver.findElements(By.xpath("//div[@id='ncApprovalsGridContainer']//tr[contains(@class,'dx-data-row')]"));
                                             int count = rowcount.size();

                                             if (count==0) {

                                                            if (isElementDisplayed(nodatatext)) {
                                                                           System.out.println("No data text is found");
                                                                           testStepPassed("No data text is found");

                                                            }
                                                            else
                                                            {
                                                                           testStepFailed("No data text is not found");
                                                            }
                                             }
                                             else {

                                                            testStepFailed("Approval data is available");
                                             }


                              } catch (Exception e) {
                              }


               }


               public void selectAlertPopUp(String id, String value) {
                              try {
                                             String chk_popUp = " "+value+"#xpath=//div[@id='"+id+"']//button/div[text()='"+value+"']";
                                             if(isElementPresent(chk_popUp)) {
                                                            clickOn(chk_popUp);
                                             }else {
                                                            testStepFailed("Failed to verify the alert pop up");
                                             }

                              }catch(Exception e) {
                                             writeToLogFile("INFO", "Exception :"+e);
                              }
               }




               public void verifyTextGivenIsPresentInLockedField(String textField, String Value) {
                              try {
                                             String txt_field = "Text Field #xpath=//label[text()='"+textField+"']/following-sibling::input";
                                             String fieldValue = getText(txt_field);
                                             if(fieldValue.equalsIgnoreCase(Value)) {
                                                            testStepPassed("Successfully verified that the field has "+fieldValue+"");
                                             }
                                             else {
                                                            testStepFailed("Failed to verify the value present in "+textField+" field");   
                                             }
                              }catch(Exception e) {

                                             writeToLogFile("INFO", "Exception :"+e);
                              }
               }


              
public void clickOnListTypeOK() {
               try {
                              String btn_ok = "OK #xpath=//div[@id='NcTypeSelect']/div/div/div[@class='modal-footer']//button[text()='Ok']";
                              clickOn(btn_ok);
                              
               }catch(Exception e) {
                              writeToLogFile("INFO", "Exception :"+e);
               }
}

public void acLogin(String expected, String loginIdFieldName, String loginId) {
	

	

	try {
	
	clickOn(addBtn);
	clickOnButton("Query");
	clickOnNonconformanceExistingRow("Site Code", expected, "supplierQuery");
	clickOn(queryOkBtn);
	if(isElementPresent(popupAcLogin)) {
		clickOn(popupOkAcLogin);
	}else {
		System.out.println("No dup found");
	}
	clickOnFilter("Site Code");
	actionsOnFilterPopUpWindow("Select All", "true");
	typeIn(field, expected);
	actionsOnFilterPopUpWindow(expected, "false");
	clickOn(filterOkButton);
	int index = getTableColumnIndexs("loginIdSupplierAccessGridContainer", table, tableHeader, "Default");
	String clickDefault = "Default chechbox#xpath=//div[@id='loginIdSupplierAccessGridContainer']//tr[contains(@class,'dx-row dx-data')]//td["+index+"]";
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
	}catch (Exception e) {
		e.getMessage();
	}
	finally {
		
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

public void actionsOnFilterPopUpWindow(String filterName,String isSelectBoolean) {
	try {
		String xpathFilterValue=filterName+" #xpath=//div[text()='"+filterName+"']/preceding-sibling::div//input[@value='"+isSelectBoolean+"']";
		if(isElementPresent(xpathFilterValue)) {
			clickOnSpecialElement(xpathFilterValue);
		}
		else {
			if(isSelectBoolean=="true") {
				testStepInfo(filterName+ " checkbox is already unchecked");
			}
			else if(isSelectBoolean=="false") {
				testStepInfo(filterName+ " checkbox is already checked");
			}
			else {
				testStepFailed(filterName+" fail to display");
			}
		}
	}
	catch (Exception e) {
		// TODO: handle exception
		e.printStackTrace();
	}
}

public void enterQueryDetails(String fieldName, String inputData) {
	try {
		String fieldXpath = "" + fieldName + " Field Name#xpath=//label[normalize-space(text()) ='" + fieldName + "']/following-sibling::input";
		typeIn(fieldXpath, inputData);
	} catch (Exception e) {
		testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
		e.printStackTrace();
	}
}

public void clickOnPopupSave() {
	try {
	if(isElementPresent(Nc_confirmation_save)) {
		clickOn(Nc_confirmation_save);
	}
	else {
		testStepInfo("Button not present");
	}
		
	}catch (Exception e) {
		e.getMessage();
	}

	
}
public void ncActionButtons(String buttonName) {
	try {
	 String actionButton = "Button Plus#xpath=//button[@class='btn ng-scope' and @title='"+buttonName+"']/i";
	 
	 if (isElementPresent(actionButton)) {
		 clickOn(actionButton);
		
	} else {
		testStepInfo(buttonName +" button not present");
	}
	}catch (Exception e) {
		e.printStackTrace();
	}	

}

public void promptDrawingNumberNc() {
	try {
		String nc_Drawingpromt="Checking prompt is available #xpath=//div[@id='warningMessNcIdent']//div[@class='modal-content']";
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

public void isEditable(String id, String field) {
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

public void deSelectLabelUIConfigurationMIcons(String table,String labelName,String iconName)
{
	try {
	boolean labelconfirmation = false;
	boolean labelMandatoryStatusCheck = false;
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
	if(labelconfirmation == true)
	{ //eye //active
		String labelMandatoryUnCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope inactive')]";
		String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope active')]";
		if(isElementPresent(labelMandatoryUnCheck))
		{
			testStepInfo("Label Mandatory is Already UnClicked");
		}
		else if(isElementPresent(labelMandatoryCheck)) {
			labelMandatoryStatusCheck = true;
		}			else {
			testStepFailed("Label Icon is not Present");
		}
		if(labelMandatoryStatusCheck == true)
		{
			clickOn(labelMandatoryCheck);
		}
	}
	}
	catch (Exception e) {
		testStepFailed("Failed in UnSelecting Mandatory Label Icon");
	}
}

public void getTextNc(String title) {
	String value = "Xpath#xpath=//div[text()='"+title+"']";
	if (isElementPresent(value)) {
		testStepInfo(getText(value));
		
	} else {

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

public void createNcTypeIn(String id,String value) {
	String fieldLot = "#xpath=//input[@id='"+id+"']";
	try {
		if (isElementPresent(fieldLot)) {
			
			typeIn(fieldLot, value);
			
		} else {

		}

	} catch (Exception e) {
		e.getMessage();
	}

}

public void SelectLabelUIConfigurationMIcons(String table,String labelName,String iconName)
{
	try {
	boolean labelconfirmation = false;
	boolean labelMandatoryStatus = false;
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
	if(labelconfirmation == true)
	{ //eye //active
		String labelMandatoryUnCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope inactive')]";
		String labelMandatoryCheck = ""+labelName+"+ check #xpath=//div[@ui-sortable='vm.sortableOptions"+table+"']//following-sibling::label[text()='"+labelName+"']/parent::div/div/i[contains(@class,'"+iconName+"') and contains (@class,'fa fa-"+iconName+" ng-scope active')]";
		if(isElementPresent(labelMandatoryUnCheck))
		{
			labelMandatoryStatus = true;
		}
		else if(isElementPresent(labelMandatoryCheck)) {
			testStepInfo("Label Mandatory is Already Clicked");
		}
		else {
			testStepFailed("Label Icon is not Present");
		}
		if(labelMandatoryStatus == true)
		{
			clickOn(labelMandatoryUnCheck);
		}
	}
	}
	catch (Exception e) {
		testStepFailed("Failed in Selecting Mandatory Label Icon");
	}
}

public void verifyUserCanEditinWPDStatus(String fieldlabel,String fieldValue) {
    boolean flag = false;
try {
String status = "Status#xpath=//div[@title='"+fieldlabel+"']/following-sibling::div[1]"; 
for(int index=1;index<=6;index++) {
String statusValue = findWebElement(status).getText().trim();
if(statusValue.equalsIgnoreCase(fieldValue)) {
testStepPassed("Status is in "+fieldValue+"");
flag = true;
break;

  }
	else {
    clickOnButton("Process");

	waitTime(4);
	flag = false;
	}

}
	if(!flag) {
	testStepFailed("No any "+fieldValue+" is displayed in "+fieldlabel+" ");
	}
 }
	catch(Exception e) {
	e.printStackTrace();
}
}



public void verifyEditfielddata(String filedid,String fieldValue) {
 boolean status =false;
  try{
	   
	   WebElement textbox = driver.findElement(By.xpath("//textarea[@id='"+filedid+"']"));
		   String ActualValue = textbox.getAttribute("value");
		   if(ActualValue.equals(fieldValue)) {
			   status=true;
		   }
		   else {
			   status=false;
		   }		   
}
  catch(Exception e) {
	   e.printStackTrace();
	   
  }
}

public void enterDatainTextField(String id, String inputValue) {
	String textarea = "Textarea#xpath=//textarea[@id='"+id+"']";
	String textfield = "textfield#xpath=//input[@id='"+id+"']";

	try {
		if(isElementPresent(textarea)) {
		
		typeIn(textarea, inputValue);
		}
		else if(isElementPresent(textfield)) {
			typeIn(textfield, inputValue);
		}
		else {
			testStepFailed("No field is Displayed");
		}
	}
	
	catch(Exception e) {
		e.printStackTrace();
	}
}




}
               
