package pages.SupplierManagementModule;
import java.util.List;
import java.util.Random;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.Select;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class SupplierMaster extends ApplicationKeywords {

	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String validate_ProcessCapabilityTable = "Verify Data exist in table #xpath=//td/div[text()='Process Code']/../../../../../../following-sibling::div//tbody[@role='presentation']/tr[@aria-selected='true']";
	private static final String btn_Save="Save button #xpath=//div[@class='fixed-footer-button']//button[text()='Save']";
	private static final String btn_button="Add Button#xpath=//div/button/span[@class='glyphicon glyphicon-plus']";
	private static final String weight_field="code Field#xpath=//table/tbody/tr/td[@title='Rank']//following::tr[2]/td[3]";
	private static final String btn_MassUpdate = "Mass Update#xpath=//div[text()='Mass Update']";
	private static final String chkBox_MultipleSelection = "Multiple Selection#xpath=//label[normalize-space()='Multiple Selection']/input[@id='multipleSelection']";
	private static final String drpdown_certified ="Ceritified#xpath=//select[@id='routeCode']";
	private static final String popUp_MassUpdate = "PopUp Mass Update#xpath=//div[@id='massUpdate']//div[@class='modal-content']";
	private static final String txtbox_certRevCode ="Cert Rev Code#xpath=//input[@class='input-sm ng-pristine ng-valid ng-empty ng-touched']";
	private static final String chkbox_clearExistingCert = "Clear Existing Cert#xpath=//label[text()='Clear Existing Cert Rev Code']/../following-sibling::div/input[@class='input-sm ng-pristine ng-valid ng-empty ng-touched']";
	
	public SupplierMaster(BaseClass obj) {
		super(obj);

	}
	
//	public void clickOnCheckBox(String id) {
//		String btn_tabName = "" + tabName + " Tab name#xpath=//input[@id='" + id + "']";
//		clickOn(btn_tabName);
//}
	
	
//	public void clickOnOrdinaryButton(String tabName) {
//		String btn_tabName = "" + tabName + " Tab name#xpath=//button[text()='" + tabName + "']";
//		clickOn(btn_tabName);
//}
	
	public void typeInCertRevCode(String certRevCode) {
		typeIn(txtbox_certRevCode, certRevCode);
	}
	
	public void checkboxClearExisting() {
		clickOn(chkbox_clearExistingCert);
	}
	
	public void VerifyClearCertRevCode(String partNumber) {
		String textox ="#xpath=//td[text()='"+partNumber+"']/..//div/../following-sibling::td[@class='dx-editor-cell dx-focused']";
		if (isElementPresent(textox)) {
			testStepPassed("Cert Rev Code is Empty");
		} else {
			testStepFailed("Cert Rev Code is not Empty");
		}
	}
	
	public void verifyModifiedCertRevCodeForMassUpdate(String partNumber,String certRevCode) {

		String textbox = "#xpath=//td[text()='"+partNumber+"']/..//div/../following-sibling::td[@class='dx-focused']";
		String value = getText(textbox);
		if (certRevCode.equals(value)) {
			testStepPassed("Cert Value is Changed");
		} else {
			testStepFailed("Cert Value is not Changed");
		}
	}
	
	public void enterFieldsForMassUpdatePopup(String certified,String certRevCode,String okButton) {	
		try {
			isElementPresent(popUp_MassUpdate);
			selectFromDropdown(drpdown_certified, certified);
			typeIn(txtbox_certRevCode, certRevCode);
			clickOn(chkbox_clearExistingCert);
			clickOnButton(okButton);	

		} catch (Exception e) {
			e.printStackTrace();
		}			
	}
	
	public void verifyMultipleCertifiedColumnCheckbox() {
		List<WebElement> certified = driver.findElements(By.xpath("//td[not(contains(@class,'disabled'))]/following-sibling::td/..//div[contains(@role,'checkbox') and @aria-checked='true']"));
		int count =certified.size();
		if (count>2) {
			testStepPassed("Multiple Certified Checkbox is Checked ");
		} else {
			testStepFailed("Multiple Ceritified Checkbox is not Checked");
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
	
	
public void verifyCertifiedColumnCheckbox(String partValue, String boxValue) {
		
		try {
			String btn_chkBox = "CheckBox #xpath=//td[not(contains(@class,'disabled'))]/following-sibling::td[text()='"+partValue+"']/..//div[contains(@role,'checkbox') and @aria-checked='"+boxValue+"']";
			if(isElementPresent(btn_chkBox)) {
				testStepPassed("Successfully verified the check box is selected or not");
			}else {
				testStepFailed("Failed to verify the checkbox status");
			}
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
		
	}
	
	 public void singleClickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
			String ColumnField = null;
			String actualResult = null;
			String table = "Table#xpath=//div[@id='"+id+"']";
			try {
				int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
				int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
				List<WebElement> tableRows = getTableRows(table, tableRow);
				if(!tableRows.isEmpty()) {
					for (WebElement tableRow : tableRows) {
						ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
						actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
						if(!actualResult.equals("")) 		 {
							clickOn(ColumnField);
						/*	clickOn(ColumnField);
							Actions action = new Actions(driver);
							 WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
							 action.doubleClick(ele).build().perform();
							 action.doubleClick(ele).build().perform();
							 action.doubleClick(ele).build().perform();*/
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
			}

		}
	 
	 public void modifyCertRevCode(String partNumber , String certRevCode,String saveButton) {
			try {
			String textbox = "#xpath=//td[text()='"+partNumber+"']/..//div/../following-sibling::td[@class='dx-focused']";
			clearEditBox(textbox);
			typeIn(textbox, certRevCode);
			clickOnButton(saveButton);
			String value = getText(textbox);
			if (certRevCode.equals(value)) {
				testStepPassed("Cert Rev Code is Changed");
			} else {
				testStepFailed("Cert Rev Code is Not Changed");
			}
		}catch(Exception e) {
			writeToLogFile("INFO", "Exception :"+e);
		}
		}
	 
	 
	 public void verifyNewPartNumberInserted(String headerName, String expectedResult, String id) {
			
			String actualResult = null;
			String table = "Table#xpath=//div[@id='"+id+"']";
		 try {
				int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
				int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
				List<WebElement> tableRows = getTableRows(table, tableRow);
				if(!tableRows.isEmpty()) {
					for (WebElement tableRow : tableRows) {
					//	ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
						actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
						if(actualResult.equalsIgnoreCase(expectedResult)) {
						testStepPassed("Successfully verified that the "+expectedResult+" data is inserted");
						//	clickOn(ColumnField);
						/*	clickOn(ColumnField);
							Actions action = new Actions(driver);
							 WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
							 action.doubleClick(ele).build().perform();
							 action.doubleClick(ele).build().perform();
							 action.doubleClick(ele).build().perform();*/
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
			}
	 }

	 
	public void selectDropdownValueinSuppilerManagement(String id, String fieldName) {

		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}
	
	public String getValueFromQueryList() {
		String txt_value=null;
		try {
			waitTime(20);
		String txt_firstRow = "First Value#xpath=//div[@id='partListGridContainer']//tr[contains(@class,'dx-data-row')][1]/td[2]";
		 txt_value = getText(txt_firstRow);
		
		}catch(Exception e)	{
			writeToLogFile("INFO", "Exception :"+e);
		}
		return txt_value;
	}
	
	public  void selectMultipleSelectionCheckbox() {	
		try {
		clickOn(chkBox_MultipleSelection);			
	}catch(Exception e) {
		writeToLogFile("INFO", "Exception :"+e);
	}
	}

	public void verifySelectAllColumnIsAdded() {			
		String column ="#xpath=//td[@class='dx-command-select dx-cell-focus-disabled dx-editor-cell dx-editor-inline-block']";
		if (isElementPresent(column)) {
			testStepPassed("Multiple Selection Column is Displayed in Table");
		} else {
			testStepFailed("Multiple Selection Column is not Displayed in Table");
		}
	}

public void selectMultipleCheckBox() {
	try {
		List<WebElement> element = driver.findElements(By.xpath("//div[contains(@role,'checkbox') and @aria-checked='true']/ancestor::tr//td[contains(@class,'focus-disabled')]//div[@aria-checked='false']"));
	}catch(Exception e) {
		writeToLogFile("INFO", "Exception :"+e);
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
	
	public void selectMassUpdate() {
		try {
			clickOn(btn_MassUpdate);				
		} catch (Exception e) {
			e.printStackTrace();
		}	
		
}
	public void selectCertifiedDrpDown(String certified) {

		selectFromDropdown(drpdown_certified, certified);
	}
	
	public void clickOnField(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
		clickOn(btn_tabName);
}	
	
	 public void clickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
			String ColumnField = null;
			String actualResult = null;
			String table = "Table#xpath=//div[@id='"+id+"']";
			try {
				int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
				int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
				List<WebElement> tableRows = getTableRows(table, tableRow);
				if(!tableRows.isEmpty()) {
					for (WebElement tableRow : tableRows) {
						ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
						actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
						if(!actualResult.equals("")) 		 {
							clickOn(ColumnField);
							clickOn(ColumnField);
							Actions action = new Actions(driver);
							 WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
							 action.doubleClick(ele).build().perform();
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
			}

		}
	 
	 
	 public void navigatedTabCheck(String tabName)
	 {
		 String tab = ""+tabName+"#xpath=//li[@class='ng-scope active']/a[normalize-space()='"+tabName+"']";
		 try
		 {
			 if(isElementDisplayed(tab))
			 {
				 testStepPassed("Navigated to " + tabName +" tab successfully");
			 }
			 else
			 {
				 testStepFailed("Not Navigated to " + tabName +" tab");
			 }
		 }
		 catch(Exception e)
		 {
			 System.out.println(e);
			 testStepFailed(tabName +" tab is Missing");
		 }
	 }


	 public int retrieveColumnPositionInSupplierTable(String columnName) {
			int columnIndex=0;
			int iterColumnName=0;
			try {
				List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
				if(listColumnName.size()==0) {
					testStepFailed("No column names exist in Supplier table");
				}
				for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
//					testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
					if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
						columnIndex=iterColumnName+1;
						testStepInfo("\""+columnName+"\" present in Supplier table");
						break;
					}
					else {
						if(iterColumnName==(listColumnName.size()-1)) {
							testStepFailed("\""+columnName+"\" failed to display in Supplier table");
						}
					}
				}
			}
			catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			return columnIndex;
		} 

	 public void labelsCheck(String Setoflabels)
	 {
		 String GeneralLabels[] = Setoflabels.split(";");
		 int labelsize = GeneralLabels.length;
		 if(labelsize==0)
		 {
			 testStepFailed("Enter the Vaild Data set");
		 }
		 else
		 {
			 for(int i = 0 ;i<labelsize;i++)
			 {
				 String labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
				
				 if(isElementPresent(labels))
				 {
					 String labelName = getText(labels);
					 testStepPassed(labelName+" Label is Present");
				 }
				 else 
				 {
					 testStepFailed(GeneralLabels[i]+" Label is not  Present");
				 }
			 }
		 }
	 
	 }
	 
	 
	public void checkTextBoxOrDropDown()
	 {
	        driver.switchTo().frame("contentFrame");
	        Select rudropdown=new Select(driver.findElement(By.id("DefaultOrganisationDropDown")));
	        List<WebElement> drop=rudropdown.getOptions();
	        int e=drop.size();
	        for(int i=0;i<e;i++)
	        {
	            String temp=drop.get(i).getText();
	            String actual_RU="000139, NEXTRAN CORPORATION - JACKSONVILLE";
	            boolean flag=false;
	            if(temp.contains("000139"))
	            {
	                flag=true;
	                rudropdown.selectByValue("actual_RU");

	            }

}
}
	
	public int retrieveColumnPositionINTable(String columnName,String id) {
		int columnIndex=0;
		int iterColumnName=0;
		try {
			List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='"+id+"']//tr[contains(@class,'dx-header-row')]/td/div[3]");
			if(listColumnName.size()==0) {
				testStepFailed("No column names exist in the table");
			}
			for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
//				testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
				if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
					columnIndex=iterColumnName+1;
					testStepInfo("\""+columnName+"\" present in table");
					break;
				}
				else {
					if(iterColumnName==(listColumnName.size()-1)) {
						testStepFailed("\""+columnName+"\" failed to display in table");
					}
				}
			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return columnIndex;
	}
	
	 public void enterTextData(String modelName, String inputData) {
			try {
				String fieldXpath = "TextBox#xpath=//input[@ng-model='"+modelName+"']";
				typeIn(fieldXpath, inputData);
			} catch (Exception e) {
				testStepFailed("Entering data in TextBox failed.ERROR :" + e.getMessage());
				e.printStackTrace();
			}
		}
	 
		public void verifyTableExist()
		{
			try {
				
				if(isElementPresent(validate_ProcessCapabilityTable)) {
					testStepPassed("Grid found in the Processor Capability tab :"+driver.findElementsByXPath("//td/div[text()='Process Code']/../../../../../../following-sibling::div//tbody[@role='presentation']/tr").size());
				}
				else {
					testStepFailed("Grid not found in the Processor Capability tab");
				}
			}
			catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
		}
		
		 public void verifyCommentBoxDisplayed(String fieldName, String modelName) {
				

				String commentBox = "grid data is present#xpath=//div/div[contains(text(),'"+fieldName+"')]/../..//textarea[@ng-model='"+modelName+"']";
			
				if (isElementPresent(commentBox)) {
					testStepPassed("Comment box displayed for the selected record successfully");

				} else {
					testStepFailed("Comment box is not displayed for the selected record");


				}
				
		}
		 
		 public void retrieveStatusInTable(String columnName,int columnIndex, String status, String id) {
				try {
					String xpathselectedRowValue="#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-selection')]/td["+columnIndex+"]";
				//	WebElement selectedRowValue=driver.findElementByXPath(xpathselectedRowValue);
					String status1=getAttributeValue(xpathselectedRowValue, "class");

						if(status.equalsIgnoreCase(status1))
						{
						testStepPassed("Value for \""+columnName+"\" with index \""+columnIndex+"\" status is :"+status1);
					}
					else
					{
						testStepFailed("Value for \""+columnName+"\" with index \""+columnIndex+"\" status is not read only");	
						
					}
					
					
				}
				catch (Exception e) {
					// TODO: handle exception
					e.printStackTrace();
				}
			}
		 
			public void chgQualitativeRank(String rank,String headerName, String id) {
				try {


					String table = "Table#xpath=//div[@id='"+id+"']";

					int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
					int rowIndex=getTableRowIndexs(id, tableHeader,"R/D","23");
					String className="dx-texteditor-container";
					String xpath="#xpath=(//div[@class='"+className+"']/input)[2]";
					driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowIndex+"]/td["+columnIndex+"]")).click();
					typeIn(xpath, rank);     

				}
				catch(Exception e) {
					testStepFailed("Exception occured");
					e.printStackTrace();
				}
			}
			
			 public void clickSaveButton()
				{
					try {
						if(isElementPresent(btn_Save)) {
							clickOn(btn_Save);
						}
						else {
							testStepFailed("Save button is fail to display");
						}
						
					}
					catch (Exception e) {
						// TODO: handle exception
						e.printStackTrace();
					}
				}
			 
		public void insertButton() {
					
					clickOn(btn_button);
				
					
					}
		public void verifyWeightDisplayed()
		 {
			 
			 try
			 {
				 if(isElementDisplayed(weight_field))
				 {
					 
					 testStepPassed("QIC Weight column data displayed successfully");
				 }
				 else
				 {
					 testStepFailed("QIC Weight column data not displayed");
				 }
			 }
			 catch(Exception e)
			 {
				 System.out.println(e);
				 testStepFailed("Attachment bar is Missing");
			 }
			 
		 }	
		
		public void verifyWarningPopUp(String popupButtons, String data)
		 {
			 
			 
				 String popupButton = "Popup Ok button#xpath=//div[@id='warningMess']//div[contains(text(),'Please enter Rank in between 1 and 100')]/../div/..//button[@title='" + popupButtons + "']";
					
					String actualResult = null;
					try {

						WebElement popup = driver.findElement(By.xpath("//div[@id='warningMess']//div[contains(text(),'Please enter Rank in between 1 and 100')]"));
						actualResult = popup.getText().trim();
						if (actualResult.equalsIgnoreCase(data)) {
							clickOn(popupButton);
							testStepPassed("Warning message displayed when user enter the rank beyond the range 1-100 successfully ");
						} else {
							testStepPassed("Warning message not displayed");
						} 
			 }
			 catch(Exception e)
			 {
				 System.out.println(e);
				 
			 }
		 }
		 public void verifyAttachmentBarDisplayed()
		 {
			 String attachmentBar = "Attachment Bar#xpath=//attachmentbar[@settings='vm.commentAttachSettings']//button[@id='attachment-management']";
			 try
			 {
				 if(isElementDisplayed(attachmentBar))
				 {
					 
					 testStepPassed("Attachment bar is displayed for the selected record successfully");
				 }
				 else
				 {
					 testStepFailed("Attachment bar is not displayed for the selected record");
				 }
			 }
			 catch(Exception e)
			 {
				 System.out.println(e);
				 testStepFailed("Attachment bar is Missing");
			 }
			 
		 }	
		 
		 public void clickOnProcessCapabilityExistingRow(String headerName, String expectedResult, String id) {
				String ColumnField = null;
				String actualResult = null;
				String table = "Table#xpath=//div[@id='"+id+"']";
				try {
					int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
					int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
					List<WebElement> tableRows = getTableRows(table, tableRow);
					if(!tableRows.isEmpty()) {
						for (WebElement tableRow : tableRows) {
							ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
							actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
							if(!actualResult.equals("")) 		 {
								clickOn(ColumnField);
								clickOn(ColumnField);
								Actions action = new Actions(driver);
								 WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
								 action.doubleClick(ele).build().perform();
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

		catch(Exception e) {
			e.printStackTrace();
		}
	}
		 public void verifyCommentSaved(String fieldName, String text, String modelName) {
			 WebElement value = driver.findElement(By.xpath("//textarea[@ng-model='"+modelName+"']"));
				String commentBoxValue=value.getAttribute("value");
						if (commentBoxValue.equals(text)) {
					testStepPassed("Comment box correctly contains: " + commentBoxValue + "");
				} else {
					testStepFailed("Comment box incorrectly contains: " + commentBoxValue + "");
				}

			}
		 
		 
		 public void verifyFieldLabel(String fieldName1,String fieldName2,String titleName, String id) {
				String textFieldlabel1 = null;
				String textFieldlabel2 = null;
				String textFieldlabel3 = null;
				String textFieldlabel4 = null;
				try {
					textFieldlabel1 = driver.findElement(By.xpath("//label[normalize-space(text())='"+fieldName1+"']/following-sibling::span[@class='blue-text ng-binding']")).getText();
					textFieldlabel2 = driver.findElement(By.xpath("//div[normalize-space(text())='"+fieldName2+"']/span")).getText();


					clickOnConfigurationButton(titleName, id);

					textFieldlabel3 = driver.findElement(By.xpath("//label[normalize-space(text())='"+fieldName1+"']/following-sibling::span[@class='blue-text ng-binding']")).getText();
					textFieldlabel4 = driver.findElement(By.xpath("//div[normalize-space(text())='"+fieldName2+"']/span")).getText();
					if (!textFieldlabel1.equals(textFieldlabel3)) {
						testStepPassed("The element is rollup");

					} else {
						if (!textFieldlabel2.equals(textFieldlabel4)) {
							testStepPassed("The element is rollup");
						}
						else {
							testStepFailed("Not rollup");
						}
					}
				}
				catch (Exception e) {
					e.printStackTrace();			}

			}
		 
		 public void labelsCheck(String Setoflabels,String Section)
			{
				String GeneralLabels[] = Setoflabels.split(";");
				int labelsize = GeneralLabels.length;
				String labels = null;
				if(labelsize==0)
				{
					testStepFailed("Enter the Vaild Data set");
				}
				else
				{
					for(int i = 0 ;i<labelsize;i++)
					{
						switch (Section) {
						case "Part Status":
							labels = "Label #xpath=//div[text()='"+GeneralLabels[i]+"']";
							break;
						case "General Section":
							labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
							break;
						case "Address Section":
							labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
							break;
						case "Report Setup Section":
							labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
							break;
							
						default:
							testStepFailed("Intialize which Section as to be verified");
							break;
						}

						if(isElementPresent(labels))
						{
							String labelName = getText(labels);
							testStepPassed(labelName+" Label is Present");
						}
						else 
						{
							testStepFailed(GeneralLabels[i]+" Label is not  Present");
						}
					}
				}
			}
		 
		 public static String getAlphaNumericString(int n) 
			{ 
				int lowerLimit = 97; 
				int upperLimit = 122;   
				Random random = new Random();         
				StringBuffer r = new StringBuffer(n);   
				for (int i = 0; i < n; i++) {             
					int nextRandomChar = lowerLimit+ (int)(random.nextFloat()* (upperLimit - lowerLimit + 1)); 
					r.append((char)nextRandomChar); 
				} 
				return r.toString(); 
			} 
		 
		 public void clickButton(String button) {
				String buttonClick = button+"#xpath=//*[@name='button' and text()='"+button+"']";
				clickOn(buttonClick);
			}
		 
			public int retrieveColumnPositionINSupplierRecoveryTable(String columnName) {
				int columnIndex=0;
				int iterColumnName=0;
				try {
					List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='gridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
					if(listColumnName.size()==0) {
						testStepFailed("No column names exist in Supplier table");
					}
					for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
//						testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
						if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
							columnIndex=iterColumnName+1;
							testStepInfo("\""+columnName+"\" present in Supplier Recovery table");
							break;
						}
						else {
							if(iterColumnName==(listColumnName.size()-1)) {
								testStepFailed("\""+columnName+"\" failed to display in Supplier Recovery table");
							}
						}
					}
				}
				catch (Exception e) {
					// TODO: handle exception
					e.printStackTrace();
				}
				return columnIndex;
			}
			
			public void clickOnTheSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
				String ColumnField = null;
				String actualResult = null;
				String table = "Table#xpath=//div[@id='"+id+"']";
				try {
					int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
					int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
					List<WebElement> tableRows = getTableRows(table, tableRow);
					if(!tableRows.isEmpty()) {
						for (WebElement tableRow : tableRows) {
							ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
							actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
							if(!actualResult.equals("")) 		 {
								clickOn(ColumnField);
								clickOn(ColumnField);
								Actions action = new Actions(driver);
								WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
								action.doubleClick(ele).build().perform();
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
				}

			}

			public void manipulationAdd(String className)
			{
				String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
				try
				{
					if(isElementDisplayed(tab))
					{
						testStepPassed("Navigated to " + className +" tab successfully");
					}
					else
					{
						testStepFailed("Not Navigated to " + className +" tab");
					}
				}
				catch(Exception e)
				{
					System.out.println(e);
					testStepFailed(className +" tab is Missing");
				}
			}
			
			public void manipulationDelete(String className)
			{
				String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
				try
				{
					if(isElementDisplayed(tab))
					{
						testStepPassed("Navigated to " + className +" tab successfully");
					}
					else
					{
						testStepFailed("Not Navigated to " + className +" tab");
					}
				}
				catch(Exception e)
				{
					System.out.println(e);
					testStepFailed(className +" tab is Missing");
				}
			}
			

			public void manipulationEdit(String className)
			{
				String tab = ""+className+"#xpath=//span[@class='"+ className +"']";
				try
				{
					if(isElementDisplayed(tab))
					{
						testStepPassed("Navigated to " + className +" tab successfully");
					}
					else
					{
						testStepFailed("Not Navigated to " + className +" tab");
					}
				}
				catch(Exception e)
				{
					System.out.println(e);
					testStepFailed(className +" tab is Missing");
				}
			}

	
			
		 public void enterText(String fieldName, String value) {
				try {
					String textEnter = "" + fieldName + " Tab name#xpath=//label[text()='"+fieldName+"']/parent::div/input";
					clickOn(textEnter);
					typeIn(textEnter, value);
					String txt_value =  driver.findElement(By.xpath("//label[text()='"+fieldName+"']/parent::div/input")).getAttribute("value");
					if(txt_value.equalsIgnoreCase(value)) {
						testStepPassed("Successfully verified that the '"+fieldName+"' is editable");

					}else
					{
						testStepFailed("Not able to edit '"+fieldName+"' field");
					}
				}
				catch (Exception e) {
					e.printStackTrace();
				}

			}
		 
		 public void enterIntoCommentBox(String modelName, String inputData) {
				try {
					String fieldXpath = "TextBox#xpath=//textarea[@ng-model='"+modelName+"']";
					
					typeIn(fieldXpath, inputData);
					

					
				} catch (Exception e) {
					testStepFailed("Entering data in TextBox failed.ERROR :" + e.getMessage());
					e.printStackTrace();
				}
			}
		 
		 public void verifyCommentDisplayed(String fieldName, String text, String modelName) {
				//String value = "TextBox#xpath=//textarea[@ng-model='"+modelName+"']";
	
				WebElement value = driver.findElement(By.xpath("//textarea[@ng-model='"+modelName+"']"));
						String commentBoxValue=value.getAttribute("value");
				
			
			if (commentBoxValue.equals(text)) {
					testStepPassed("Comment box correctly contains: " + commentBoxValue + "");
				} else {
					testStepFailed("Comment box incorrectly contains: " + commentBoxValue + "");
				}
		 }
		
		 
		 public void validateCheckBox(String checkboxId) {
				try {
					
				String checkbox = "#xpath=//input[@id='"+checkboxId+"' and contains(@class,'empty')]";
				clickOn(checkbox);
				if(isCheckBoxSelected(checkbox)) {
					testStepPassed("Checkbox is editable");
				}
					else {
						testStepFailed("Checkbox is not editable");
					
				}
				}
				catch(Exception e) {
					e.printStackTrace();
				}
			}
		 
		 public void TabCheck(String tabName) {
				String tab = "" + tabName + "#xpath=//li[@class='active']/a[normalize-space(text())='" + tabName + "']";
				try {
					if (isElementDisplayed(tab)) {
						testStepPassed("Navigated to " + tabName + " tab successfully");
					} else {
						testStepFailed("Not Navigated to " + tabName + " tab");
					}
				} catch (Exception e) {
					System.out.println(e);
					testStepFailed(tabName + " tab is Missing");
				}
			}
		 
			public void getTextVerification(String actual, String expected) {
				try {
					if (actual.contains(expected)) {
						testStepPassed("Got " + actual + " text name");
					} else
						testStepFailed("Failed to get the text name");

				} catch (Exception e) {
					testStepFailed(expected + " text is missing");
				}
			}
			
			public void tableListCheck(String xpath) {

				try {

					List<WebElement> element = driver
							.findElements(By.xpath(xpath));

					if (element.size() > 0) {
						testStepPassed("Table contains value");

					} else {
						testStepFailed("Table value not found");
					}

				} catch (Exception e) {

					testStepFailed("Table is not found");
				}
			}
			
			public void verifyFieldisDisabled(String fieldLabel) {

				try {
					String[] fieldValues = fieldLabel.split(",");
					for (String fieldValue : fieldValues) {
						String attributeValue = driver
								.findElement(By.xpath("//label[text()='" + fieldValue + "']/parent::div/input[@type='text']"))
								.getAttribute("readonly");
						if (attributeValue.equals("true")) {
							testStepPassed("" + fieldValue + " field is disabled as we expected");

						} else {
							testStepFailed("" + fieldValue + " field is not disabled as we expected");

						}
					}
				} catch (Exception e) {
					e.printStackTrace();
				}
			}

			public void tableListCheckStatusUpdate(String xpath, String TableName) {

				try {


					String element = "#xpath="+xpath+"";
					

					if (isElementPresent(element)) {
						testStepPassed(TableName+ " present when status update tab is clicked");

					} else {
						testStepFailed(TableName+ " is not present when status update tab is clicked");
					}

				} catch (Exception e) {

					testStepFailed("Table is not found");
				}
			}
		 
			
			public void tableListCheckStatusUpdate() {

				try {

					List<WebElement> element = driver.findElements(
							By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]"));

					if (element.size() > 0) {
						testStepPassed("Table contains value");
						testStepPassed("Internal user can access Status Update function");

					} else {
						testStepPassed("Table doesn't contain any value");
						testStepFailed("Internal user cannot access Status Update function");
					}

				} catch (Exception e) {

					testStepFailed("Table is not found");
				}
			}
			
			public void elementIsClickable(String id, String headerName) {
				try {
				String table = "Table#xpath=//div[@id='"+id+"']";
				int columnIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
						String listValue = "#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td["+columnIndex+"]";
				String listValueText = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')][1]//td["+columnIndex+"]")).getText().trim();
				
				clickOn(listValue);
				
				String cellValue = "#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-selection')]";
				
					if (cellValue.contains("dx-selection")) {
						testStepPassed(listValueText+ " element is Clickable");
					} else
						testStepFailed(listValueText+ "Element is not clickable");

				} catch (Exception e) {
					e.printStackTrace();
				}
			}
			
			
			public void deleteExistingRow() {
				try {
					List<WebElement> element = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-row dx-data-row dx-column-lines')]"));

					if (element.size() > 0) {
						testStepInfo("Table contains value");	
						waitTime(2);
						
					String minusButton = "#xpath=//button[@title='Delete']/i";
					clickOn(minusButton);
					String popUpOkBtn = "#xpath=//div[@id='confirmMess']//button[@title='Ok']";
					clickOn(popUpOkBtn);
					if (element.size() < 0) {
						testStepPassed("Page is refreshed");

					} else {
						
						testStepFailed("Page is not refreshed");
					}
					}
					else {
						String btnPlus = "Plus Button#xpath=//button[@title='New']";
						clickOn(btnPlus);
						String Querybutton = "Query button#xpath=//button[@title='Query']";
						clickOn(Querybutton);
						waitTime(5);
						String btnOk = "OK Button#xpath=//div[@id='findSupplierQueryResult']//button[@type='button' and @title='Ok']";
						clickOn(btnOk);
						waitTime(3);
						String minusButton = "Minus Button#xpath=//button[@title='Delete']";
						clickOn(minusButton);
						String popUpOkBtn = "Popup OK Button#xpath=//div[@id='confirmMess']//button[@title='Ok']";
						clickOn(popUpOkBtn);
						if (element.size() > 0) {
							testStepFailed("Page is not refreshed");

						} else {
							testStepPassed("Page is refreshed");
						}
						
								
						
					}
				
				} catch (Exception e) {
					// TODO: handle exception
				}
			}
			
		 
}