//package pages.SupplierManagementModule;
//
//
//
//
//
//import java.util.List;
//
//import org.openqa.selenium.By;
//import org.openqa.selenium.JavascriptExecutor;
//import org.openqa.selenium.WebElement;
//import org.openqa.selenium.interactions.Actions;
//
//import baseClass.BaseClass;
//import iSAFE.ApplicationKeywords;
//
//public class SupplierMaster extends ApplicationKeywords {
//
//	private static final String tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
//	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
//
//	
//	public SupplierMaster(BaseClass obj) {
//		super(obj);
//
//	}
//	
////	public void clickOnCheckBox(String id) {
////		String btn_tabName = "" + tabName + " Tab name#xpath=//input[@id='" + id + "']";
////		clickOn(btn_tabName);
////}
//	
//	
////	public void clickOnOrdinaryButton(String tabName) {
////		String btn_tabName = "" + tabName + " Tab name#xpath=//button[text()='" + tabName + "']";
////		clickOn(btn_tabName);
////}
//	
//	public void clickOnField(String tabName) {
//		String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
//		clickOn(btn_tabName);
//}	
//	
//	 public void clickOnSuppilerMasterExistingRow(String headerName, String expectedResult, String id) {
//			String ColumnField = null;
//			String actualResult = null;
//			String table = "Table#xpath=//div[@id='"+id+"']";
//			try {
//				int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
//				int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
//				List<WebElement> tableRows = getTableRows(table, tableRow);
//				if(!tableRows.isEmpty()) {
//					for (WebElement tableRow : tableRows) {
//						ColumnField = " Column#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
//						actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
//						if(!actualResult.equals("")) 		 {
//							clickOn(ColumnField);
//							clickOn(ColumnField);
//							Actions action = new Actions(driver);
//							 WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
//							 action.doubleClick(ele).build().perform();
//							break;
//						}
//						else
//						{
//							JavascriptExecutor js = (JavascriptExecutor) driver;
//							WebElement scrollBar = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
//					        js.executeScript("arguments[0].scrollIntoView();", scrollBar);
//								}
//					}
//				}
//				else {
//					testStepFailed("No row may be present in grid containing table");
//				}
//			}
//
//			catch (Exception e) {
//				testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
//				e.printStackTrace();
//			}
//
//		}
//	 
//	 
//	 public void navigatedTabCheck(String tabName)
//	 {
//		 String tab = ""+tabName+"#xpath=//li[@class='ng-scope active']/a[normalize-space()='"+tabName+"']";
//		 try
//		 {
//			 if(isElementDisplayed(tab))
//			 {
//				 testStepPassed("Navigated to " + tabName +" tab successfully");
//			 }
//			 else
//			 {
//				 testStepFailed("Not Navigated to " + tabName +" tab");
//			 }
//		 }
//		 catch(Exception e)
//		 {
//			 System.out.println(e);
//			 testStepFailed(tabName +" tab is Missing");
//		 }
//	 }
//
//
//	 public int retrieveColumnPositionInSupplierTable(String columnName) {
//			int columnIndex=0;
//			int iterColumnName=0;
//			try {
//				List<WebElement> listColumnName=driver.findElementsByXPath("//div[@id='smListGridContainer']//tr[contains(@class,'dx-header-row')]/td/div[3]");
//				if(listColumnName.size()==0) {
//					testStepFailed("No column names exist in Supplier table");
//				}
//				for(iterColumnName=0;iterColumnName<listColumnName.size();iterColumnName++) {
////					testStepInfo(listColumnName.get(iterColumnName).getAttribute("innerHTML"));
//					if(columnName.equalsIgnoreCase(listColumnName.get(iterColumnName).getAttribute("innerHTML"))) {
//						columnIndex=iterColumnName+1;
//						testStepInfo("\""+columnName+"\" present in Supplier table");
//						break;
//					}
//					else {
//						if(iterColumnName==(listColumnName.size()-1)) {
//							testStepFailed("\""+columnName+"\" failed to display in Supplier table");
//						}
//					}
//				}
//			}
//			catch (Exception e) {
//				// TODO: handle exception
//				e.printStackTrace();
//			}
//			return columnIndex;
//		} 
//
//	 public void labelsCheck(String Setoflabels)
//	 {
//		 String GeneralLabels[] = Setoflabels.split(";");
//		 int labelsize = GeneralLabels.length;
//		 if(labelsize==0)
//		 {
//			 testStepFailed("Enter the Vaild Data set");
//		 }
//		 else
//		 {
//			 for(int i = 0 ;i<labelsize;i++)
//			 {
//				 String labels = "Label #xpath=//label[text()='"+GeneralLabels[i]+"']";
//				
//				 if(isElementPresent(labels))
//				 {
//					 String labelName = getText(labels);
//					 testStepPassed(labelName+" Label is Present");
//				 }
//				 else 
//				 {
//					 testStepFailed(GeneralLabels[i]+" Label is not  Present");
//				 }
//			 }
//		 }
//	 
//	 }
//	 
//	 
////	public void checkTextBoxOrDropDown()
////	 {
////	        driver.switchTo().frame("contentFrame");
////	        Select rudropdown=new Select(driver.findElement(By.id("DefaultOrganisationDropDown")));
////	        List<WebElement> drop=rudropdown.getOptions();
////	        int e=drop.size();
////	        for(int i=0;i<e;i++)
////	        {
////	            String temp=drop.get(i).getText();
////	            String actual_RU="000139, NEXTRAN CORPORATION - JACKSONVILLE";
////	            boolean flag=false;
////	            if(temp.contains("000139"))
////	            {
////	                flag=true;
////	                rudropdown.selectByValue("actual_RU");
////
////	            }
////
////}
////}
//}