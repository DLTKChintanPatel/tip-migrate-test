package pages.SupplierManagementModule;
import java.util.List;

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
		
}