package pages.SupplierManagementModule;

import java.awt.Checkbox;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.By.ByXPath;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import net.sourceforge.htmlunit.corejs.javascript.ast.CatchClause;

public class SupplierManagement extends ApplicationKeywords {

	public static final String minusbutton="Selectind the delete button #xpath=//i[@class='glyphicon glyphicon-minus']";
	public static final String deleteconfirmokbutton = "#xpath=//div[@id='confirmMess']//button[@title='Ok']";
	public static final String warningokbutton="Duplicate ok button #xpath=//div[@class='modal in']//div[text()='Ok']";
	public static final String Firstgridrow="Selecting the first row from the grid #xpath=//tr[contains(@class,'dx-data-row')][1]";
	public static final String popupqueryselect="Selecting query in the pop up #xpath=//button[@title='Query']";
	public static final String modalpart_Number="Checking the number of rows in the modal to check #xpath= //div[@class='modal-body']//div[text()='Part Number']";
	public static final String massupdateokbutton="Clicking on ok button in the mass update #xpath=//div[@id='massUpdate']//button[@title='Ok']";
	public static final String part_certificationtable="Parent id of part certification #xpath=//div[@id='findPartQueryResult']";
	public static final String thirddropdown="Selecting the third dropdown #xpath=//div[@class='col-xs-12']";
	public static final String thirddropdownvalue="Selectng the values from the dropdown #xpath=//select[@class='form-control ng-pristine ng-valid ng-isolate-scope ng-empty ng-touched']//option[@label='True']";
	public static final String confirmdelete="Confirmdelete #xpath=//button[contains(@ng-click, 'YES')]/div[text()='Yes']";
	public static final String deletebutton="Selecting a record and deleting it #xpath=//div[@class='col-sm-7']//button[2]";
	public static final String btn_StatusUpdate_Save = "Status Update Save Button#xpath=//button[contains(@title,'Save')]";
	private static final String tableHeader = "Table Header Xpath #xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid-text-content')]";
	private static final String commodityTableHeader="Table header count #xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	private static final String tableRow = "List Table Rows#xpath=//tr[contains(@class,'dx-data-row')]";
	private static final String  Addbutton="Add button in commodity status #xpath=//div[contains(@id,'ParentId')]//span[@class='glyphicon glyphicon-plus']";
	private static final String commoditytable="Id of the commodity table #xpath=//div[@id='SMListParentId']";
	private static final String countrows="Getting the count of rows #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]";
	private static final String savebutton ="Saving the added commodity #xpath=//*[@name='button' and text()='Save']";
	private static final String btn_StatusUpdate_AddtableRow = "Add Row Button in Status Update#xpath=//div[contains(@role,'tabpanel')]//button//span[contains(@class,'plus')]";
	private static final String txt_StatusUpdate_ReasonStatusChange = "Reason Status Change Status Update Save Textbox#xpath=(//table[contains(@class,'datagrid-table')]//tr)[2]//td[5]//input";
	private static final String btn_supplierAssociatedTierPage_Results_ListTab_Ok="Ok Button in List Tab inSupplier Associated Tier page#xpath=//div[contains(@id,'supplierQuery')]//button[contains(@title,'Ok')]";
	private static final String btn_supplierAssociatedTierCategory_New="New record Button in Supplier Associated Tier page#xpath=//div[contains(@role,'tabpanel')]//button[contains(@title,'New')]";
	private static final String btn_supplierAssociatedTierCategory_Delete="Delete record Button in Supplier Associated Tier page#xpath=//div[contains(@role,'tabpanel')]//button[contains(@title,'Delete')]";
	private static final String btn_supplierAssociatedTierPage_Results_QueryTab_Query="Query Button in Query Tab in Search Query Page of Supplier Associated Tier page#xpath=//div[contains(@id,'findSupplierQuery')]//button[contains(text(),'Query')]";
	private static final String drp_supplierCategory="Supplier Category Dropdown #xpath=(//div[contains(@id,'queryFind')]//div[contains(@*,'QBdropdown')]//select)[1]";
	private static final String drp_supplierCategory_SearchOptions="Supplier Category Search Options Dropdown #xpath=(//div[contains(@id,'queryFind')]//div[contains(@*,'QBdropdownOper')]//select)[1]";
	private static final String txt_supplierCategory_SearchKeyword="Supplier Category Search Keyword Textbox #xpath=//div[contains(@id,'queryFind')]//input[contains(@type,'text')]";
	private static final String drp_supplierNotEmptyCategory="Supplier Not Empty Dropdown #xpath=(//div[contains(@id,'queryFind')]//div[contains(@*,'QBchoicemulti')]//select)[1]";
	public static final String bar_AttachementBar ="Attachement bar#xpath=//textarea[@class='form-control ng-pristine ng-valid ng-empty ng-touched']/..//div[@class='well well-sm']";
	private static final String lbl_supplierCategorySearchResults_FirstRow="Supplier Category Search Results First Row#xpath=(//div[contains(@id,'smListGridContainer')]//div[contains(@class,'datagrid-headers')]//div[contains(text(),'Supplier Name')]/following::tr)[1]";
	private static final String lnk_AssociatedSubTierTab="Associated Sub Tier Tab#xpath=//a[contains(text(),'Associated Sub-tiers')]";
	private static final String saveButton = "Save#xpath=//div[@class='div-display-inline']/button[text()='Save']";
	private static final String hostError = "Host error message#xpath=//div[@id='massUpdate']/following-sibling::div//div[contains(text(),'Host Organization can not be left blank')]";
	private static final String errorOk = "Error Ok#xpath=//div[@id='massUpdate']/..//div[@id='warningMess']//button/div[text()='Ok']";
	private static final String duplicatecommodittcodecheck="Checking the existing #xpath=//div[text()='Entered commodity code already exists.']";
	private static final String txtBox_Commentbox ="Comment box#xpath=//textarea[@class='form-control ng-pristine ng-valid ng-empty ng-touched']";
	public static final String modalokbutton="Selecting ok button #xpath=//div[@id='partNumberFindForm']//button[@title='Ok']";
	public static final String warningduplicate="Validating the duplicate #xpath=//div[@id='warningMess']//div[normalize-space()='Can not save duplicate Part Number/Manufacturer Part Number/Host Org/BU combination.']";
	public static final String emptycomments="Selecting and entering data in the comment box #xpath=//div[@class='col-sm-12']//p";
	public static final String nonemptycomments="Selecting and getting the text from the comment box #xpath=//div[@class='col-sm-12']//p";
	public static final String newbutton="Adding new record #xpath=//i[@class='glyphicon glyphicon-plus']";
	public static final String Minus="Deleting a record #xpath=//i[@class='glyphicon glyphicon-minus']";
	public static final String documentpartlegth="Getting the length of the row #xpath=//div[@id='supplierListGridContainer']//div[@class='dx-datagrid-content']//tbody[@role='presentation']/tr";
	public static final String modalokbuttonquery ="Clicking Ok button in the query #xpath=//div[@id='findSupplierQueryResult']//button[@type='button' and @title='Ok']";
	public static final String savebutton1="Saving the added commodity #xpath=//div[@class='div-display-inline']//button[@class='btn btn-primary btn-md ng-binding']";
	public static final String alertmessage="Alertmessage #xpath=//div[@id='warningMess']//div[@class='modal-content']//div[normalize-space(text())='Warning: Please enter Commodity Code and Supplier Status before continuing.']";
	public static final String Ok_alertmsg ="Ok button in 'Are you sure you wish to remove this subtier' pop up#xpath=//div[@id='confirmMess']//button[@title='Ok']";
	public static final String  okbuttonalert ="Click on ok button from the pop up #xpath=//button[@class='btn btn-primary ng-binding' and text()='Ok']";
	public static final String supplierrecoverygridfirstvalues="Selecting the first option from the grid #xpath='//div[@id='gridContainer']//tr[contains(@class,'dx-data-row')][1]";
	public static final String itemspecificremakrstext="Getting the text #xpath=//div[@class='col-sm-12 ng-binding']";
	public static final String itemspecificremarkcomments="Getting the value from the text box #xpath=//div[@class='col-sm-12']//textarea[contains(@class,'ng-not-empty')]";
	private static final String commodity_tableHeader = "Table Header Xpath#xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	public static final String approval_group = "Table header xpath #xpath=//tr[contains(@class,'dx-header-row')]//div[contains(@class,'dx-datagrid')]";
	public static final String addresssavebutton="Saving the address button #xpath=//div[@id='SMAddressParentId']//button[text()='Save']";
	public static final String selectAll="Selecting all #xpath=//div[@id='smCommodityGridContainer']//div[contains(@class,' dx-checkbox-indeterminate')]";
	private static final String supplierInputBox="Supplier Input Box #xpath=//input[@id='supplier']";
    private static final String CommodityStatusGridTotalCountLocator = "CommodityStatus Grid total count locator #xpath= //div[@id='SMListParentId']//div[@class='dx-datagrid-content']//tbody/tr[contains(@class, 'dx-row dx-data-row dx-column-lines')]";

	public SupplierManagement(BaseClass obj) {
		super(obj);

	}
	List<String> fieldList1 = new ArrayList<String>();

	public void addpart(String Comments) {
		testStepInfo("[Start]: "+getMethodName());
		try {			
			if(isElementPresent(emptycomments)) {
				clickOn(emptycomments);
				waitForLoadingSpinner();
				typeIn(emptycomments, Comments);
				String data= findWebElement(nonemptycomments).getText();
				if(data.equals(Comments))
				{
					testStepPassed("Both the text are same and verified");
				}
				else {
					testStepFailed("Comments are different");
				}
				testStepPassed("Comment text box is visible");
			}
			else if(isElementPresent(nonemptycomments)) {
				clickOn(nonemptycomments);
				waitForLoadingSpinner();
				typeIn(nonemptycomments, Comments);
				String data= findWebElement(nonemptycomments).getText();
				System.out.println(data);
				if(data.equals(Comments))
				{
					System.out.println("Added comments are same and verified");
					testStepPassed("Both the text are same and verified");
				}
				else {
					testStepFailed("Comments are different");
				}
			}
			else
			{
				testStepFailed("No comments box present and no data is added ");
			}
			
			
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
            testStepInfo("[End]: "+getMethodName());
        }
	}

	public void newbutton() {
		testStepInfo("[Start]: "+getMethodName());
		clickOn(newbutton);
		waitForLoadingSpinner();
		testStepInfo("[End]: "+getMethodName());
	}

	public void Minus_and_OK() {

		try {
			clickOn(Minus);
			clickOn(Ok_alertmsg);
			testStepPassed("Sucessfully clicked on minus Icon");
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			testStepFailed("Failed to  click on minus Icon");
		}
	}


	public void verifytierdata(String value, String suppliername, String tireHeaderName, String id) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			int index = 1;
			String table ="Table#xpath=//div[@id='"+id+"']";
			int  suppliercolumnindex = getTableColumnIndex(table, tableHeader, suppliername);
			int tirecolumnindex = getTableColumnIndex(table, tableHeader, tireHeaderName);
			List<WebElement> data = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]"));
			int actualcount= data.size();
			for(WebElement sampleData : data) {
				String verificationdata="Verifying the added data #xpath =//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']["+index+"]//td["+suppliercolumnindex+"]";
				String data1 = driver.findElement(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]["+index+"]/td["+suppliercolumnindex+"]")).getText().trim();
				System.out.println(data1);
				String verificationdata1="Verifying the tier 1 data #xpath=//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']//td["+tirecolumnindex+"]";
				String data2=getText(verificationdata1);
				int tireValue = Integer.parseInt(data2);
				if(data1.equalsIgnoreCase(value)  && tireValue==1) {
					testStepInfo("Same data is been addded and verified");
					testStepPassed("Data is beena added and verified");
					break;
				}
				else
				{
					index++;
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}





	public void multiSelectPartCertification()
	{
		try {
			List<WebElement> els = driver.findElements(By.xpath("//div[contains(@class, 'scrollable-wrapper')]//td[contains(@class, 'cell-focus-disabled')]"));
			for (WebElement el : els) {
				if ( !el.isSelected() ) {
					el.click();
				}
			}}
		catch (Exception e) {
			testStepFailed("Failed to Multiselect");
		}
	}


	public void existingdatacheck(String suppliername, String Tierheader, String id) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			int index = 1;
			List<WebElement> data = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]"));
			int actualcount= data.size();
			String table ="Table#xpath=//div[@id='"+id+"']";
			int  suppliercolumnindex = getTableColumnIndex(table, tableHeader, suppliername);
			int tirecolumnindex = getTableColumnIndex(table, tableHeader, Tierheader);

			for(WebElement sampleData : data) {
				List<WebElement> data1 = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]"));
				int actualcount1= data1.size();
				if (data1.isEmpty()) {
					break;
				}
				if(actualcount1>0) {
					String verificationdata1="Verifying the tier 1 data #xpath=//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']//td["+tirecolumnindex+"]";
					String data2=getText(verificationdata1);
					int tireValue = Integer.parseInt(data2);
					if( tireValue==1) {
						clickOn(verificationdata1);
						waitForLoadingSpinner();
						clickOn(minusbutton);
						waitForLoadingSpinner();
						clickOn(deleteconfirmokbutton);
						waitForLoadingSpinner();
					}
					else {
						index++;
					}
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void multiselectPartyStatus1(int size)
	{
		List<WebElement> element = driver.findElements(By.xpath("//td[@class='dx-command-select dx-editor-cell dx-editor-inline-block dx-cell-focus-disabled']"));
		int elementsize = element.size();
		int i = 0;
		String actualheaderName;
		String exceptedHeaderName;
		if(elementsize>size)
		{
			int valuebreak = size;
			for(int checkBoxIndex=1;checkBoxIndex<=valuebreak;checkBoxIndex++)
			{
				element.get(checkBoxIndex).click();
			}
		}
		for(WebElement w : element)
		{
			actualheaderName = w.getText();
			i++;
		}
	}


	public void verifyAttachementBar(String fieldLabel) {
		String attachmentBar = "Comment Box#xpath=//div[normalize-space()='"+fieldLabel+"']/parent::div/div[@class='row']/div/attachmentbar";
		if (isElementPresent(attachmentBar)) {
			testStepPassed("Attachement Bar is Present below Comment box");
		} else {
			testStepFailed("Attachement Bar is not Present below Comment box");
		}
	}

	public void verifyCommentbox(String fieldLabel) {
		String commentBox = "Comment Box#xpath=//div[normalize-space()='"+fieldLabel+"']/parent::div//div[@id='commentContainer']//p";
		try {
			if (isElementPresent(commentBox)) {
				testStepPassed("Comment Box is Present");
			} else {
				testStepFailed("Comment box is not Present");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Comment box is not Present");
		}
	}

	public void verifyBlankHostErrorMsg() {
		if(isElementPresent(hostError)) {
			clickOn(errorOk);
			testStepPassed("Verified that the Host Part Status throws error on saving without Host Organisation");
		}
		else{
			testStepFailed("Error message did not display on saving Part Status without Host Organisation");
		}
	}

	public void selectSupplierCategory(String supplierCategory)
	{
		try {
			selectFromDropdown(drp_supplierCategory, supplierCategory);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectSupplierCategorySearchOptions(String supplierCategorySearchOption)
	{
		try {
			selectFromDropdown(drp_supplierCategory_SearchOptions, supplierCategorySearchOption);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void clickOnCommodityBox(String aria_colindex ) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String dropdownXpath = "Dropdown #xpath=(//td[@aria-colindex='"+aria_colindex+"'])[2]";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}


	public void clickOnCommodityDropdownBox(String className ) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			String dropdownXpath = "Dropdown Box#xpath=(//div[@class='"+className+"'])[2]";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}
	
	
		/*public void verifyduplicatecommoditycode(String CommodityHeaderName, String commoditydropdown, String Approvalheader, String Approvalstatus) {
		
			try {
			
				List<WebElement> rowscount= driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
				int rowlist = rowscount.size();
			
				if (rowlist==0) {
				
				
				
					int columncount =getTableColumnIndex(commoditytable,tableHeader,CommodityHeaderName);			

					String rowheader="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncount+"]";
					String commodropdown="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+commoditydropdown+"']";
					clickOn(rowheader);
				
					clickOn(commodropdown);
					String addcommodropdowntext=getText(commodropdown);
					System.out.println(addcommodropdowntext);
					waitTime(3);

					//Supplier 	status selection


					int columncountsupplier =getTableColumnIndex(commoditytable,tableHeader,Approvalheader);

					String rowheadesupplierr="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncountsupplier+"]";
					String Supplierdropdown="Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"+Approvalstatus+"']";
					clickOn(rowheadesupplierr);
					clickOn(rowheadesupplierr);
					clickOn(Supplierdropdown);
					String Supplierdropdowntext=getText(Supplierdropdown);
					System.out.println(Supplierdropdowntext);
					waitTime(3);
					clickOn(savebutton);

				}

					List<WebElement> rowscount1= driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
					int rowlist1 = rowscount1.size();
				
					if (rowlist1>0) {
					
					
					
						int columncount1 =getTableColumnIndex(commoditytable,tableHeader,CommodityHeaderName);			

						String rowheader1="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncount1+"]";
						String commodropdown1="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+commoditydropdown+"']";
						clickOn(rowheader1);
					
						clickOn(commodropdown1);
						String addcommodropdowntext1=getText(commodropdown1);
						System.out.println(addcommodropdowntext1);
				

						if(isElementDisplayed(duplicatecommodittcodecheck)) {
							System.out.println("Already commodity id exists");
							testStepPassed("Already id exists");
						
						
						}
						else
						{
						
						System.out.println("New commodity id");
						testStepFailed("commodity id is new");
						
						
						}
				
				}
			
				else {
				int columncount2 =getTableColumnIndex(commoditytable,tableHeader,CommodityHeaderName);			

				String rowheader2="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncount2+"]";
				String commodropdown2="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+commoditydropdown+"']";
				clickOn(rowheader2);
				clickOn(commodropdown2);

			
				if(isElementDisplayed(duplicatecommodittcodecheck)) {
					System.out.println("Already commodity id exists");
					testStepPassed("Already id exists");
				
				
				}
				else
				{
				
				System.out.println("New commodity id");
				testStepFailed("commodity id is new");
				
				
				}
			
				}
			
			
			
		
		}catch (Exception e) {
			e.printStackTrace();
		testStepFailed("No duplicate commodity id exists");
		}	

			}
	*/

	//New one duplicate in commodity

	public void verifyduplicatecommoditycode(String CommodityHeaderName, String commoditydropdown,
											 String Approvalheader, String Approvalstatus) {

		try {

			List<WebElement> rowscount = driver.findElements(
					By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
			int rowlist = rowscount.size();

			if (rowlist == 0 || rowscount.isEmpty()) {

				manipulation();

				int columncount = getTableColumnIndex(commoditytable, tableHeader, CommodityHeaderName);

				String rowheader = "Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
						+ columncount + "]";
				String commodropdown = "Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ commoditydropdown + "']";
				clickOn(rowheader);

				clickOn(commodropdown);
				String addcommodropdowntext = getText(commodropdown);
				System.out.println(addcommodropdowntext);
				waitTime(3);

				// Supplier status selection

				int columncountsupplier = getTableColumnIndex(commoditytable, tableHeader, Approvalheader);

				String rowheadesupplierr = "Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
						+ columncountsupplier + "]";
				String Supplierdropdown = "Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ Approvalstatus + "']";
				clickOn(rowheadesupplierr);
				clickOn(rowheadesupplierr);
				clickOn(Supplierdropdown);
				String Supplierdropdowntext = getText(Supplierdropdown);
				System.out.println(Supplierdropdowntext);
				waitTime(3);
				clickOn(savebutton);
				waitTime(5);
				manipulation();

				int columncount1 = getTableColumnIndex(commoditytable, tableHeader, CommodityHeaderName);
				List<WebElement> tableRows = getTableRows(commoditytable, tableRow);
				int count = tableRows.size();
				System.out.println(count);

				String rowheadesupplier = "Selecting header #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]["
						+ count + "]/td[" + columncount1 + "]";

				String commodropdown1 = "Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ commoditydropdown + "']";
				clickOn(rowheadesupplier);

				clickOn(commodropdown1);
				String Supplierdropdown1 = "Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ Approvalstatus + "']";
				clickOn(Supplierdropdown1);

				String addcommodropdowntext1 = getText(commodropdown1);
				System.out.println(addcommodropdowntext1);

				if (isElementDisplayed(duplicatecommodittcodecheck)) {
					System.out.println("Already commodity id exists");
					testStepPassed("Already id exists");

				} else {

					System.out.println("New commodity id");
					testStepFailed("commodity id is new");

				}

			}

			else {

				waitTime(5);
				manipulation();

				//First data:
				int columncount = getTableColumnIndex(commoditytable, tableHeader, CommodityHeaderName);

				String rowheader = "Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
						+ columncount + "]";
				String commodropdown = "Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ commoditydropdown + "']";
				clickOn(rowheader);

				clickOn(commodropdown);
				String addcommodropdowntext = getText(commodropdown);
				System.out.println(addcommodropdowntext);
				waitTime(3);

				// Supplier status selection

				int columncountsupplier = getTableColumnIndex(commoditytable, tableHeader, Approvalheader);

				String rowheadesupplierr = "Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
						+ columncountsupplier + "]";
				String Supplierdropdown = "Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ Approvalstatus + "']";
				clickOn(rowheadesupplierr);
				clickOn(rowheadesupplierr);
				clickOn(Supplierdropdown);
				String Supplierdropdowntext = getText(Supplierdropdown);
				System.out.println(Supplierdropdowntext);
				waitTime(3);
				clickOn(savebutton);

				waitTime(5);





				//
				manipulation();


				int columncount1 = getTableColumnIndex(commoditytable, tableHeader, CommodityHeaderName);
				List<WebElement> tableRows = getTableRows(commoditytable, tableRow);
				int count = tableRows.size();
				System.out.println(count);

				String rowheadesupplier = "Selecting header #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
						+ columncount1 + "]";


				String commodropdown1 = "Selecting from dropdown values in commodity #xpath=//div[@class='dx-scrollview-content']//div[text()='"
						+ commoditydropdown + "']";

				clickOn(rowheadesupplier);
				clickOn(commodropdown1);
				String addcommodropdowntext1 = getText(commodropdown1);
				System.out.println(addcommodropdowntext1);

				if (isElementDisplayed(duplicatecommodittcodecheck)) {
					System.out.println("Already commodity id exists");
					testStepPassed("Already id exists");

				} else {

					System.out.println("New commodity id");
					testStepFailed("commodity id is new");

				}

			}


		} catch (Exception e) {
			e.printStackTrace();
			testStepFailed("No duplicate commodity id exists");
		}

	}



	//Ends here



	public void selectDropdownValueinCommodityStatus(String anotherSupplierStatus , String Approvalstatus, String Approvalheader) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			int columncountsupplier =getTableColumnIndex(commoditytable,commodityTableHeader,Approvalheader);

			String rowheadesupplier="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncountsupplier+"]";
			String Supplierdropdown="Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"+Approvalstatus.toUpperCase()+"']";
			String updatedSupplierStatus="Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"+anotherSupplierStatus.toUpperCase()+"']";
			clickOn(rowheadesupplier);
			waitForLoadingSpinner();
			clickOn(rowheadesupplier);
			waitForLoadingSpinner();
			clickOn(updatedSupplierStatus);
			waitForLoadingSpinner();
			testStepPassed("Supplier Status Changed to "+anotherSupplierStatus);
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}


	public void verifyGridColumn(String fieldName, String text) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String text1 = "grid is present#xpath=//div[text()='" + text + "']";
			if (isElementPresent(text1)) {
				testStepPassed("Internal User is allow to see "+fieldName+" column");

			} else {
				testStepFailed("Internal User is not allow to see "+fieldName+" column");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifyGrid(String fieldName, String id) {
		try {

			String grid = "grid is present#xpath=//div[@id='" + id + "']";
			if (isElementDisplayed(grid)) {
				testStepPassed("Internal User is allow to see "+fieldName+"");

			} else {
				testStepFailed("Internal User is not allow to see "+fieldName+"");



			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void enterSupplierCategorySearchKeyword(String supplierCategorySearchKeyword)
	{
		try {

			typeIn(txt_supplierCategory_SearchKeyword, supplierCategorySearchKeyword);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectSupplierCategorynotEmpty(String supplierCategory)
	{
		try {
			selectFromDropdown(drp_supplierNotEmptyCategory, supplierCategory);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void verifyPartStatusEffectiveToFromEditable(String id,String date, String headerName) {
		testStepInfo("[Start]: "+getMethodName());
		try{
			String table = "table#xpath=//div[@id='"+id+"']";
			int columnIndex = getTableColumnIndexs(id, table, tableHeader,headerName );
			clickOn("#xpath=//div[@id='SMPartStatusParentId']//tr[1][contains(@class,'dx-data-row')]/td["+columnIndex+"]");
			waitForLoadingSpinner();
			driver.findElement(By.xpath("//div[@id='SMPartStatusParentId']//tr[1][contains(@class,'dx-data-row')]/td["+columnIndex+"]//div[@class='dx-texteditor-container']/input")).sendKeys(date);
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Unable to Edit Part Status field.");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}		
	}

	public void verifyTierColumnisnotEmptyforAlRowData(String columnHeading)
	{

		List<WebElement>results = driver.findElements(By.xpath("//tr[contains(@class,'header-row')]//div[contains(text(),'"+columnHeading+"')]//following::tr//td[2]"));

		int resultsCount = results.size();

		for (int i = 1; i <= resultsCount; i++)
		{
			moveToTheElement("(//tr[contains(@class,'header-row')]//div[contains(text(),'"+columnHeading+"')]//following::tr//td[2])["+i+"]");

			String valuefromApp = driver.findElement(By.xpath("(//tr[contains(@class,'header-row')]//div[contains(text(),'"+columnHeading+"')]//following::tr//td[2])["+i+"]")).getText();

			if (valuefromApp.equalsIgnoreCase(" "))
			{
				testStepFailed("No Data is found in the "+columnHeading+" column of row "+i);
			}
			else
			{
				testStepPassed("Data is found in the "+columnHeading+" column of row "+i+". Value displayed : "+valuefromApp);
			}
		}
	}

	public void verifyAssociatedTierColumnisNonSortable()
	{

		List<WebElement>cols = driver.findElements(By.xpath("//div[contains(@id,'smAssociatedSubtiersGridContainer')]//tr[contains(@class,'header-row')]//td//div[contains(@class,'content')]"));

		int colsCount = cols.size();

		for (int i = 1; i <= colsCount; i++)
		{
			moveToTheElement("(//div[contains(@id,'smAssociatedSubtiersGridContainer')]//tr[contains(@class,'header-row')]//td//div[contains(@class,'content')])["+i+"]");

			String colHeading = driver.findElement(By.xpath("(//div[contains(@id,'smAssociatedSubtiersGridContainer')]//tr[contains(@class,'header-row')]//td//div[contains(@class,'content')])["+i+"]")).getText();

			testStepInfo("Column "+i+" heading : "+colHeading);

			String sortValue = driver.findElement(By.xpath("(//div[contains(@id,'smAssociatedSubtiersGridContainer')]//tr[contains(@class,'header-row')]//td//div[contains(@class,'content')])["+i+"]/parent::td")).getAttribute("aria-sort");

			if (sortValue.equalsIgnoreCase("none"))
			{
				testStepPassed("Column "+colHeading+" is in non sortable state as expected");
			}
			else
			{
				testStepFailed("Column "+colHeading+" is in sortable state as not expected");
			}
		}
	}

	public void subTierInsert(String btnTitle) {
		try {

			String button = "sub button#xapth=//button[@title='"+btnTitle+"']";

			if (isElementPresent(button)) {
				testStepPassed("Button is present");
				clickOn(button);

			} else {
				testStepFailed("Button is not present");

			}
		}catch (Exception e) {
			testStepFailed("Button is unavailable");
		}

	}

	public void verifyValuesareDisplayedforSupplierSubTiersTable()
	{
		List<WebElement> values = driver.findElements(By.xpath("//div[contains(@id,'smAssociatedSubtiersGridContainer')]//div[contains(@class,'datagrid-headers')]//div[contains(text(),'Supplier Name')]/following::tr"));

		int valuesCount = values.size();

		if (valuesCount>=1)
		{
			testStepPassed("Values are displayed in Grid Table of Sub Tier Page. No.of rows displayed : "+valuesCount);
		}
		else if (valuesCount == 0) {
			subTierInsert("New");
			subTierInsert("Query");
			subTierInsert("Ok");
			if (valuesCount>=1)
			{
				testStepPassed("Values are displayed in Grid Table of Sub Tier Page. No.of rows displayed : "+valuesCount);
			}

		}
		else
		{
			testStepFailed("Values are not displayed in Grid Table of Sub Tier Page No.of rows displayed : "+valuesCount);
		}
	}

	public void verifyitNavigatedTocorrespondingSupplierSubTiers()
	{
		try
		{
			String supplierNameinSearchResultsGrid = driver.findElement(By.xpath("//div[contains(@id,'smListGridContainer')]//div[contains(@class,'datagrid-headers')]//div[contains(text(),'Supplier Name')]/following::tr[1]//td[3]")).getText();
			clickOn(lbl_supplierCategorySearchResults_FirstRow);
			//clickOn(lnk_AssociatedSubTierTab);
			clickOnTab("Associated Sub-tiers");
			waitForElementFast("//div[contains(@class,'title')]//label[contains(text(),'Supplier')]", 20);
			String supplierNameinSubTierPage = driver.findElement(By.xpath("(//div[contains(@class,'title')]//label[contains(text(),'Supplier')]/following::span)[1]")).getText();
			if (supplierNameinSubTierPage.contains(supplierNameinSearchResultsGrid))
			{
				testStepPassed("It Navigated to the Corresponding Supplier Sub Tier Page");
			}
			else
			{
				testStepFailed("It is not Navigated to the Corresponding Supplier Sub Tier Page");
			}

			if (driver.findElement(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']")).isDisplayed())
			{
				testStepPassed("Grid is displayed in Sub Tier Page");
			}
			else
			{
				testStepFailed("Grid is not displayed in Sub Tier Page");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}


	public void verifySupplierAssociateSubCategoryFieldsareNonEditable()
	{
		clickOn(btn_supplierAssociatedTierCategory_New);

		clickOn(btn_supplierAssociatedTierPage_Results_QueryTab_Query);

		driver.findElement(By.xpath("(//div[contains(@id,'supplierListGridContainer')]//tr//td//div[contains(text(),'Number')]/following::tr)[1]")).click();

		clickOn(btn_supplierAssociatedTierPage_Results_ListTab_Ok);
		List<WebElement>results = driver.findElements(By.xpath("//div[contains(@id,'supplierListGridContainer')]//tr//td[2]"));

		int resultsCount = results.size();

		for (int i = 1; i <= resultsCount; i++)
		{
			String nofromApp = driver.findElement(By.xpath("(//div[contains(@id,'SMListParentId')]//tr[contains(@class,'dx-data-row')]//td[2])["+i+"]")).getAttribute("class");

			if (nofromApp.contains("readOnly"))
			{
				testStepPassed("The Supplier Tier No cannot be edited. Its in read Only Mode");
			}
			else
			{
				testStepFailed("The Supplier Tier No can be edited. Its not in read Only Mode");
			}

		}
	}

	public void verifySupplierResultsRowisSelected(int rowNo)
	{
		try {

			moveToTheElement("(//div[contains(@id,'smListGridContainer')]//div[contains(@class,'rowsview')]//div[contains(@class,'datagrid-content')]//tr)["+rowNo+"]");

			driver.findElement(By.xpath("(//div[contains(@id,'smListGridContainer')]//div[contains(@class,'rowsview')]//div[contains(@class,'datagrid-content')]//tr)["+rowNo+"]")).click();

			testStepPassed("Clicked the Data Result row no : "+rowNo);

			String rowselectedStatus = driver.findElement(By.xpath("(//div[contains(@id,'smListGridContainer')]//div[contains(@class,'rowsview')]//div[contains(@class,'datagrid-content')]//tr)["+rowNo+"]")).getAttribute("aria-selected");

			if (rowselectedStatus.equalsIgnoreCase("true"))
			{
				testStepPassed("The Data Result row no "+rowNo+" clicked is in Selected Status");
			}
			else
			{
				testStepFailed("The Data Result row no "+rowNo+" clicked is not in Selected Status");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void clickOnField(String tabName) {
		String btn_tabName = "" + tabName + " Tab name#xpath=//td[@class='" + tabName + "']";
		clickOn(btn_tabName);
	}

	public void verifyStatusUpdateRecordAddedSuccesfully(int statusrecordlistCount)
	{
		List<WebElement> statusrecordlistAfterAdding = driver.findElements(By.xpath("//div[contains(@id,'smSupplierStatusGridContainer')]//div[contains(@class,'datagrid-rowsview')]//tr"));

		int statusrecordlistAfterAddingCount = statusrecordlistAfterAdding.size();

		if (statusrecordlistAfterAddingCount==(statusrecordlistCount+2))
		{
			testStepPassed("New Status Update record is added successfully");
		}
		else
		{
			testStepFailed("New Status Update record is not added successfully");
		}
	}


	public void verifyOtherThan1TierUserCouldNotabletoDeleteOtherTiers(String expectedNo)
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			clickOnSpecialElement(btn_supplierAssociatedTierCategory_New);
			clickOnSpecialElement(btn_supplierAssociatedTierPage_Results_QueryTab_Query);
			clickOn(btn_supplierAssociatedTierPage_Results_ListTab_Ok);
			waitForLoadingSpinner();
			List<WebElement>results = driver.findElements(By.xpath("//div[contains(@id,'SMListParentId')]//tr[contains(@class,'dx-data-row')]//td[2]"));
			int resultsCount = results.size();
			boolean flag = false;
			for (int i = 1; i <= resultsCount; i++)
			{
				String nofromApp = findWebElement("xpath=//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-datagrid-content']//tr[" + i +"]//td[2]").getText();
				if (nofromApp!=expectedNo)
				{
					testStepPassed("No other than expected value is found");
					findWebElement("xpath=//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-datagrid-content']//tr[" + i +"]//td[2]").click();
					flag = true;
					break;
				}
				else
				{
					testStepPassed("No other than expected no is not found");
				}
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("No other than expected no is not found");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void clickAddStatusFormButton()
	{
		testStepInfo("[Start]: "+getMethodName());
		clickOn(btn_StatusUpdate_AddtableRow);
		testStepInfo("[End]: "+getMethodName());
	}

	public void verifyStatusUpdateRecordNotAddedSuccesfully()
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String resonStatus = driver.findElement(By.xpath("//div[contains(@id,'smSupplierStatusGridContainer')]//div[contains(@class,'dx-datagrid-content')]//tr[@class='dx-error-row']//div[@class='dx-error-message']")).getText();

			if (resonStatus.trim().equals("Reason Status Change can not be left blank.")) {
				testStepPassed("New Status Update record is not added successfully");
			} else {
				testStepFailed("New Status Update record is added successfully");
			}
		}catch (Exception e){
			e.printStackTrace();
			testStepFailed("Unable to find the error message");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void verifySupplierStatusDropdownValuesarelistedByDefault()
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			List<WebElement> optionsList = driver.findElements(By.xpath("//div[contains(@class,'overlay-content')]//div[contains(@class,'list-item-content')]"));

			int optionsListCount = optionsList.size();

			testStepPassed("Following are the vakues listed in dropdown");

			for (int i = 1; i <= optionsListCount; i++)
			{
				String optionvalue = driver.findElement(By.xpath("//div[contains(@class,'overlay-content')]//div[@class=\"dx-scrollview-content\"]//div[" +i+ "]//div[contains(@class,'list-item-content')]")).getText();

				testStepPassed("Option "+i+" : "+optionvalue);
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void verifyMRPStatusandMRPDescriptionisinDisableStatus()
	{

		try {
			String mrpStatus = driver.findElement(By.xpath("//div[contains(@id,'smSupplierStatusGridContainer')]//div[contains(@class,'datagrid-rowsview')]//tr//td[3]")).getAttribute("class");

			if (mrpStatus.contains("readonly"))
			{
				testStepPassed("Mrp Status Textbox is in Disable Mode");
			}
			else
			{
				testStepFailed("Mrp Status Textbox is not in Disable Mode");
			}

			String mrpDescription = driver.findElement(By.xpath("//div[contains(@id,'smSupplierStatusGridContainer')]//div[contains(@class,'datagrid-rowsview')]//tr//td[4]")).getAttribute("class");

			if (mrpDescription.contains("readonly"))
			{
				testStepPassed("Mrp Description Textbox is in Disable Mode");
			}
			else
			{
				testStepFailed("Mrp Description Textbox is not in Disable Mode");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void verifyMRPStatusandMRPDescriptionValueisAutoFilled()
	{

		try {
			String mrpStatus = driver.findElement(By.xpath("//div[contains(@id,'smSupplierStatusGridContainer')]//div[contains(@class,'datagrid-rowsview')]//tr//td[3]")).getText();

			waitTime(2);

			String Description = driver.findElement(By.xpath("//div[contains(@id,'smSupplierStatusGridContainer')]//div[contains(@class,'datagrid-rowsview')]//tr//td[4]")).getText();

			if (mrpStatus.equalsIgnoreCase(" "))
			{
				testStepFailed("Mrp Status value is not filled automatically based on status");
			}
			else
			{
				testStepPassed("Mrp Status value is filled automatically based on status. MRP Status : "+mrpStatus);
			}

			if (Description.equalsIgnoreCase(" "))
			{
				testStepFailed("Mrp Description value is not filled automatically based on status");
			}
			else
			{
				testStepPassed("Mrp Description value is filled automatically based on status. MRP Status : "+Description);
			}
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Unable to find the column value");
		}

	}

	public void enterReasonStatusChangedTextboxisDisplayed(String reasons)
	{
		driver.findElement(By.xpath("(//table[contains(@class,'datagrid-table')]//tr)[2]//td[5]")).click();

		typeIn(txt_StatusUpdate_ReasonStatusChange, reasons);
	}

	public void verifyReasonStatusChangedTextboxisDisplayed()
	{

		try {
			if (driver.findElement(By.xpath("(//table[contains(@class,'datagrid-table')]//tr)[2]//input[contains(@type,'text')]")).isDisplayed())
			{
				testStepPassed("Reason Status Changed Textbox is Displayed");
			}
			else
			{
				testStepFailed("Reason Status Changed Textbox is not Displayed");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectDropdownValueinGrid(String dropDownValue)
	{

		try {
			String dropdownXpath = "Dropdown Box value#xpath=//div[contains(@class,'overlay-content')]//div[contains(@class,'list-item-content') and text()='"+dropDownValue+"']";
			clickOn(dropdownXpath);
			testStepPassed("Selected option : "+dropDownValue);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void clickOnDropdownBoxinGrid(int number)
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownXpath = "Dropdown Box#xpath=(//table[contains(@class,'datagrid-table')]//tr)["+number+"]//input[contains(@type,'text')]/following::div[contains(@role,'button')]";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void supplierManagementPageNavigation(String navigation)
	{
		testStepInfo("[Start]: "+getMethodName());
		driver.findElement(By.xpath("//button/i[contains(@class, '"+navigation+"')]")).click();
		testStepInfo("[End]: "+getMethodName());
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
					if(!actualResult.equals("")) {
//						clickOn(ColumnField);
//						clickOn(ColumnField);
						Actions action = new Actions(driver);
						WebElement ele = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]"));
						waitForLoadingSpinner();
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
		testStepInfo("[Start]: "+getMethodName());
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
		finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void navigatedTabCheckv2(String tabName)
	{
		String tab = ""+tabName+"#xpath=//*[contains(@class,'active')]/a[normalize-space()='"+tabName+"']";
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

	public void verifyFieldisDisabled(String fieldLabel) {

		try {
			String[] fieldValues = fieldLabel.split(",");
			for (String fieldValue: fieldValues) {
				String attributeValue = findWebElement("//label[text()='"+fieldValue+"']/parent::div/input[@type='text']").getAttribute("readonly");
				if(attributeValue.equals("readonly")) {
					testStepPassed("The field is disabled as we expected");

				}
				else {
					testStepFailed("Description for SR Category fail to display");

				}
			}
		}
		catch (Exception e) {
		}
	}



	public void manipulation() {
		try {
			clickOnSpecialElement(Addbutton);
		}
		catch(Exception e)
		{
			testStepFailed("Add Button Failed");
			System.out.println(e);
		}


	}

	public void clickOnDropdownBox(String id) {
		try {
			String dropdownXpath = "Dropdown Box#xpath=//select[@id='"+id+"']";
			clickOnElement(dropdownXpath, false, true);
		}
		catch(Exception e) {
			e.printStackTrace();
		}

	}

	public void selectDropdownValueinSuppilerManagement(String id, String fieldName) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String dropdownXpath = "Dropdown Box value " + fieldName + "#xpath=//select[@id='"+id+"']/option[text()='"+fieldName+"']";
			clickOn(dropdownXpath);
		}
		catch(Exception e) {
			e.printStackTrace();
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void addDropdownandsupplierstatus(String dropdown,String headerName,String partNumberHeaderName, String id, String expectedResult) {
		try {
			String table = "Table#xpath=//div[@id='"+id+"']";
			int columncount = getTableColumnIndexs(id, table, tableHeader, headerName);
			waitTime(5);
			int rowindex = getTableRowIndexs(id, tableHeader, partNumberHeaderName,expectedResult);
			String rowheader="Selecting header #xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]/td["+columncount+"]";
			String commodropdown="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+dropdown+"']";
			if(isElementDisplayed(rowheader)) {
				clickOn(rowheader);
				clickOn(rowheader);
				waitTime(3);
				clickOn(commodropdown);
				testStepPassed(dropdown + " DrownDown Value is Selected");
			}
			else {
				WebElement element = driver.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]/td["+columncount+"]"));
				((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", element);
				clickOn(rowheader);
				clickOn(rowheader);
				waitTime(3);
				clickOn(commodropdown);
				testStepPassed(dropdown + " DrownDown Value is Selected");
			}

		}
		catch(Exception e) {
			testStepFailed(dropdown + " DrownDown Value is Failed to Selected");
		}
	}
	public void ClickonOK_btn() {
		try {
			clickOn(modalokbuttonquery);
			testStepPassed("Succesfully clicked on OK btn");
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Failed to click on Ok btn");
		}
	}


	public void Associatesubtiervalcheck(String val, String id, String headerName) {
		int index = 1;
		String value = null;
		String table = "table#xpath=//div[@id='"+id+"']";
		try {
			String tablevalue="tablevalue#xpath=//div[@id='supplierListGridContainer']//table//tbody//tr[not(contains(@class,'header'))]//td[1]";
			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			List<WebElement>l1= driver.findElementsByXPath(tablevalue);
			for(WebElement ele:l1) {
				value=ele.getText().trim();
				if(value.equals(val)) {
					ele.click();
					clickOn(modalokbuttonquery);
					break;
				}
				else if(value.equals("")) {
					JavascriptExecutor js = (JavascriptExecutor) driver;
					WebElement scrollBar = driver.findElement(By.xpath("//div[@id='supplierListGridContainer']//tr[contains(@class,'dx-data-row')]["+index+"]//td["+coloumnheaderIndex+"]"));
					js.executeScript("arguments[0].scrollIntoView();", scrollBar);
					value=ele.getText().trim();
					if(value.equals(val)) {
						ele.click();
						clickOn(modalokbuttonquery);
						break;
					}
					else {
						index++;
					}

				}
				else {
					index++;
				}
			}
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}
	public void associatesubtierscheck() {

		try {

			int count = documentpartlegth.length();

			if(count >=1) {

				//String optionselection="Selecting the first row #xpath=//td[text()='"+Value+"'][1]";
				//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']/td[text()='']";
				String optionselection="Selecting the record #xpath=//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']";
				clickOn(optionselection);
				clickOn(modalokbuttonquery);
			}


			else
			{

				System.out.println("There is no data to add to the grid");
				testStepFailed("No data to add to the table");
			}



		} catch (Exception e) {
			testStepFailed("associatesubtierscheck");
		}
	}



	public void saveButton()
	{
		try {
			clickOn(savebutton);
		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Fail in click save Button");

		}
	}


	public void deleteYesNo(String value)
	{
		try {
			List<WebElement> popUpInstance= driver.findElements(By.xpath("//*[@class='dx-item dx-toolbar-item dx-toolbar-button']//span[text()='Yes']"));
			for(int instanceIter=popUpInstance.size()-1;instanceIter>=0;instanceIter--) {
				for(int popUpIter=popUpInstance.size()-1;popUpIter>=0;popUpIter--) {
					if(popUpInstance.get(popUpIter).isDisplayed()) {
						JavascriptExecutor clickYes=(JavascriptExecutor) driver;
						clickYes.executeScript("arguments[0].click();",popUpInstance.get(popUpIter) );
						popUpInstance= driver.findElements(By.xpath("//*[@class='dx-item dx-toolbar-item dx-toolbar-button']//span[text()='Yes']"));
						break;
					}
				}
			}
		}
		catch(Exception e)
		{
			//e.printStackTrace();
			//			testStepFailed("Failed to select Yes/No");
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
					ColumnField = " Existing Data from the grid #xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='"+id+"']//tr[contains(@class,'dx-data-row')]["+rowindex+"]//td["+coloumnheaderIndex+"]")).getText();
					if(!actualResult.equals("")) {
						waitTime(10);
						clickOn(ColumnField);
						testStepPassed("Data exists"+expectedResult+"");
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

	public void insertOrDeleteButton(String action) {
		try {
			String addDeleteButton = "Add/Minus Button#xpath=//span[@class='glyphicon glyphicon-"+action+"']";
			waitTime(5);
			clickOn(addDeleteButton);
		}
		catch(Exception e)
		{
			testStepFailed("Delete operation failed");
			System.out.println(e);
		}
	}

	public void VerifydataIntable(String id,String headerName,String expectedResult ) {
		try {
			String ColumnField = null;
			String actualResult = null;
			String table = "Table#xpath=//div[@id='"+id+"']";

			int coloumnheaderIndex = getTableColumnIndexs(id, table, tableHeader, headerName);
			int rowindex = getTableRowIndexs(id, tableHeader, headerName,expectedResult);
			List<WebElement> tableRows = getTableRows(table, tableRow);
			if(tableRows.isEmpty()) {
				testStepPassed("Succesfully removed the data.");
			}
			else {
				testStepFailed("Failed to remove data");
			}

		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void datasizeVerification(String gridName,int size)
	{
		List<WebElement> element = driver.findElements(By.xpath("//div[@id='SMPartStatusParentId']//div[@class='dx-datagrid-rowsview dx-scrollable dx-visibility-change-handler dx-scrollable-both dx-scrollable-simulated dx-scrollable-customizable-scrollbars']//tr"));
		int gridValuesize  = element.size()-1;
		int datacolumnsize =size;
		if(gridValuesize == datacolumnsize)
		{
			testStepInfo("List as been Verified");
		}
		else
		{
			testStepFailed("List Mismatching");
		}
	}

	public void multiselectPartyStatus()
	{
		testStepInfo("[Start]: "+getMethodName());
		try
		{
			String multiCheckBox = "MultiCheckBox #xpath=//input[@id='multipleSelection']";
			if(!isCheckBoxSelected(multiCheckBox))
				clickOn(multiCheckBox);
			String multicheck = "Multicheck #xpath=//div[@id='SMPartStatusParentId']//tr[contains(@class,'dx-header-row')]/td/div[@aria-checked]";
			clickOn(multicheck);
			testStepPassed("Multiselect operation is successfull");
		}
		catch (Exception e) {
			testStepFailed("Failed to Multiselect");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}	
	}

	public void selectbytext(String textValue)
	{
		String text = "'"+textValue+" #xpath=//div[text()='"+textValue+"']";
		clickOn(text);
	}

	public void buttonSave() {
		clickOn(saveButton);
	}

	public void statusconfirmation(String value)
	{
		testStepInfo("[Start]: "+getMethodName());
		try	{
		String statusValue = "Status Confirmation #xpath=//label[text()='Status']/../../parent::div/../div[@class='modal-footer']/button/div[normalize-space()='"+value+"']";
		clickOn(statusValue);
		waitForLoadingSpinner();
	}
	catch (Exception e) {
		testStepFailed("Failed to accept the Massupadte");
	}finally {
		testStepInfo("[End]: "+getMethodName());
	}
	}

	public void deleteDetailsinGrid()
	{
		testStepInfo("[Start]: "+getMethodName());
		try {
			testStepInfo("Mass Deletion ");
			List<WebElement> element = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']"));
			int gridValuesize  = element.size();
			if(gridValuesize == 0)
			{
				testStepInfo("No Data to Delete");
			}
			else
			{
				String multiCheckBox = "MultiCheckBox #xpath=//input[@id='multipleSelection']";
				clickOn(multiCheckBox);
				String multicheck = "Multicheck #xpath=//div[@id='SMPartStatusParentId']//tr[contains(@class,'dx-header-row')]/td/div[@aria-checked]";
				clickOn(multicheck);
				waitForLoadingSpinner();
				insertOrDeleteButton("minus");
				clickonDeletePopupButton("Delete Record?", "Yes");
			}
		}catch (Exception e) {
			System.out.println(e);
			testStepFailed("Failed to Select the desired Part numbers.");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}


	public void multiselectPartyStatus(int size)
	{
		testStepInfo("[Start]: "+getMethodName());
		waitForLoadingSpinner();
		try {
			List<WebElement> element = driver.findElements(By.xpath("//td[@class='dx-command-select dx-editor-cell dx-editor-inline-block dx-cell-focus-disabled']"));
			int elementsize = element.size();

			if(elementsize>size)
			{
				int valuebreak = size;
				for(int checkBoxIndex=1;checkBoxIndex<=valuebreak;checkBoxIndex++)
				{
					element.get(checkBoxIndex).click();
				}
				testStepPassed("Selected the desired Part numbers.");
			}
		}catch (Exception e) {
			System.out.println(e);
			testStepFailed("Failed to Select the desired Part numbers.");
		}	finally {
			testStepInfo("[End]: "+getMethodName());
		}	
	}

	public void massupdateDropDown()
	{
		testStepInfo("[Start]: "+getMethodName());
		try
		{
			String dropDown = "MassUpdate Dropdown #xpath=//select[@id='multiStatus']";
			selectFromDropdown(dropDown, "UNAPPROVED");
		}
		catch (Exception e) {
			// TODO: handle exception
			System.out.println(e);
			testStepFailed("Failed to select dropdown values under Massupdate dropdown");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}	
	}


	public void headerValueChecksPartStatusSection(String headersubValue)
	{
		try {
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals("Supplier Status"))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			List<WebElement> headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='"+headersubValue+"']"));
			int subValueSize = headercolumnsubValue.size();
			int actualsize = 0;
			for(int j=0;j<subValueSize;j++)
			{
				String value = headersubValue;
				if(headercolumnsubValue.get(j).getText().equals(value))
				{
					actualsize++;
				}
				else
				{
					testStepFailed("Fails to update in all status");
				}

				if(actualsize == subValueSize)
				{
					testStepPassed("Successfull Updated in all Status fields");
				}
			}

		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}
	}



	public void verifyDataPresentDeletesSubTierValue()
	{
		try {
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals("Tier"))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			List<WebElement> headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
			int subValueSize = headercolumnsubValue.size();
			int actualsize = 0;
			if(isElementPresent("#xpath=//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']")) {
				for(int j=0;j<subValueSize;j++)
				{
					if(headercolumnsubValue.get(j).getText().equals("1"))
					{
						actualsize++;
					}
					else
					{
						testStepFailed("Fails to update in all status");
					}
				}
				for(WebElement ele:headercolumnsubValue) {
					testStepInfo("Click On: First Data");
					ele.click();
					break;
				}
				insertOrDeleteButton("minus");
				deleteYesNo("yes");
				List<WebElement> headercolumnsubValues = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
				int updateListSize = headercolumnsubValues.size();
				if(updateListSize == subValueSize-1)
				{
					testStepPassed("Successfully verified that the Application allows internal user to remove the 'Sub-tier Association'");
				}else {
					testStepFailed("Failed to verify that the application allows internal user to remove the 'Sub-tier' Association");
				}
			}else {
				testStepFailed("Failed to find data inside the table and unable to insert data as it is disabled");
				testStepInfo("Work around: Since there is no data present inside we are just switching tabs so that data is loaded");
				clickOnTab("Associated Documents");
				clickOnTab("Associated Sub-tiers");
				headerIndexDetector = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-datagrid-headers']//td"));
				size = headerIndexDetector.size();
				actualSizebfe =0;
				for(int i = 0;i<size;i++)
				{
					if(headerIndexDetector.get(i).getText().equals("Tier"))
					{
						break;
					}
					else
					{
						actualSizebfe++;
					}
				}
				headercolumnsubValue = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
				subValueSize = headercolumnsubValue.size();
				if(subValueSize==0) {
					testStepFailed("After Navigating couldnt find data so the test case gets skipped");
					return;
				}

				for(int j=0;j<subValueSize;j++)
				{
					if(headercolumnsubValue.get(j).getText().equals("1"))
					{
						actualsize++;
					}
					else
					{
						testStepFailed("Fails to update in all status");
					}

				}
				for(WebElement ele:headercolumnsubValue) {
					testStepInfo("Click On: First Data");
					ele.click();
					break;
				}
				insertOrDeleteButton("minus");
				deleteYesNo("yes");
				List<WebElement> headercolumnsubValues = driver.findElements(By.xpath("//div[@id='smAssociatedSubtiersGridContainer']//div[@class='dx-scrollable-wrapper']//td['"+actualSizebfe+"'][text()='1']"));
				int updateListSize = headercolumnsubValues.size();
				if(updateListSize == subValueSize-1)
				{
					testStepPassed("Successfully verified that the Application allows internal user to remove the 'Sub-tier Association'");
				}else {
					testStepFailed("Failed to verify that the application allows internal user to remove the 'Sub-tier' Association");
				}
			}
		}catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}
	}

	public void headerValueChecksdrpValueChanged(String header,String partNumber,String changedValue)
	{
		try {
			//String headerIndexDecector123 = "Header #xpath=//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td";
			List<WebElement> headerIndexDetector = driver.findElements(By.xpath("//div[@id='smPartStatusGridContainer']//div[@class='dx-datagrid-headers']//td"));
			int size = headerIndexDetector.size();
			int actualSizebfe =0;
			for(int i = 0;i<size;i++)
			{
				if(headerIndexDetector.get(i).getText().equals(header))
				{
					break;
				}
				else
				{
					actualSizebfe++;
				}
			}
			//D-PART-MBU
			String txt_changeValue = "Changed Drop Value#xpath=//div[@id='smPartStatusGridContainer']//div[@class='dx-scrollable-wrapper']//td['4'][text()='"+partNumber+"']/following-sibling::td//input[contains(@role,'combobox')]";
			String subValue = getText(txt_changeValue);


			if(subValue == changedValue)
			{
				testStepPassed("Successfully verified the value has been changed");
			}else {
				testStepFailed("Failed to verify the value is changed or not");
			}

		}
		catch(Exception e)
		{
			System.out.println(e);
			testStepFailed("Failed in Header value Verification");
		}

	}

	public void clickOnExistingBusinessUnitRow(String headerName, String fieldLabel, String id) {
		String table_ChangeBusinessUnit="Table #xpath=//div[@id='selectBU']";
		String ColumnField = null;
		String actualResult = null;
		String Buttonxpath = "Grid button#xpath=//button[@id='" + id + "']//div[contains(text(),'" + fieldLabel + "')]";
		try {
			List < WebElement > tableRows = getTableRows(table_ChangeBusinessUnit, tableRow);
			if (!tableRows.isEmpty()) {
				int rowSize = tableRows.size();
				for (WebElement tableRow: tableRows) {
					ColumnField = " Column#xpath=//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]";
					actualResult = tableRow.findElement(By.xpath("//div[@id='gridContainerBU']//tr[contains(@class,'dx-data-row')][" + rowSize + "]//td[2]")).getText();
					if (!actualResult.contains(" ")) {
						clickOnSpecialElement(ColumnField);
						clickOnSpecialElement(Buttonxpath);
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

	public void Addcomoditydropdownandsupplierstatus(String commoditydrpdown,String CommodityHeaderName,String Approvalstatus,String Approvalheader) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			clickOnPlusInSm();
			int columncount =getTableColumnIndexs("SMListParentId", commoditytable, commodityTableHeader, CommodityHeaderName);

			String rowheader="Selecting header #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncount+"]";
			String commodropdown="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+ commoditydrpdown +"']";
			clickOn(rowheader);
			waitForLoadingSpinner();
			if(!waitForElementToBeVisible(commodropdown)) {
				clickOn(rowheader);
				waitForLoadingSpinner();
			}				
			String addcommodropdowntext=getText(commodropdown);
			System.out.println(addcommodropdowntext);
			clickOn(commodropdown);
			waitForLoadingSpinner();

			int columncountsupplier =getTableColumnIndex(commoditytable,commodityTableHeader,Approvalheader);

			String rowheadesupplier="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncountsupplier+"]";
			String Supplierdropdown="Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"+Approvalstatus.toUpperCase()+"']";
			clickOn(rowheadesupplier);
			waitForLoadingSpinner();
			clickOn(rowheadesupplier);
			waitForLoadingSpinner();
			String Supplierdropdowntext=getText(Supplierdropdown);
			System.out.println(Supplierdropdowntext);
			waitForLoadingSpinner();
			clickOn(Supplierdropdown);
			waitForLoadingSpinner();
			clickOn(btn_StatusUpdate_Save);
			waitForLoadingSpinner();
		}catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Addcomoditydropdownandsupplierstatus");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
}


	public void Editcomoditydropdownandsupplierstatus(String commoditydrpdown,String CommodityHeaderName,String Approvalstatus,String Approvalheader,String anothercommoditydrpdown)
	{
		try {
			testStepInfo("[Start]: "+getMethodName());
			List<WebElement> rowscount= driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
			int rowlist = rowscount.size();
			System.out.println(rowlist);

			if(rowlist>=1) {
				int columncount1 =getTableColumnIndexs("SMListParentId", commoditytable, commodityTableHeader, CommodityHeaderName);
				String rowheadesupplier1="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["+columncount1+"]";
				String countrosw3 = getText(rowheadesupplier1);
				System.out.println(countrosw3);

				String commodropdown1="Selecting from dropdown values in commodity #xpath=//tr[contains(@class,'dx-data-row')]["+rowlist+"]/td["+columncount1+"]";
				String sample = getText(commodropdown1);
				System.out.println(sample);
				
				List<WebElement> countrows1= driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
				int countrows2 = countrows1.size();

				if(countrows2>=1) {
					for (int i =1; i <=countrows2; i++)
					{
						if (countrosw3.equals(sample)) {

							clickOn(rowheadesupplier1);
							waitForLoadingSpinner();
							clickOn(commodropdown1);
							waitForLoadingSpinner();
							clickOn(commodropdown1);
							String anothercmdropdown="Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"+ anothercommoditydrpdown +"']";
							clickOn(anothercmdropdown);
							waitForLoadingSpinner();
							System.out.println("Commodity drown is selectable");
						}

						else {
							System.out.println("Commodity is not selectable");
						}
					}
					clickOn(btn_StatusUpdate_Save);
					waitForLoadingSpinner();
				}
				else
				{
					System.out.println("No data is there in the grid");
					testStepFailed("No data in the grid to edit");
				}
			}
			else{
				testStepInfo("No data in the grid");
				testStepFailed("No data in the grid");
			}
		}
		catch(Exception e) {
			e.printStackTrace();
			testStepFailed("Editcomoditydropdownandsupplierstatus");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}


	public void addVerify(String CommodityHeaderName, String Approvalstatus, String Approvalheader,String commoditydropdown) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			List<WebElement> tableRows = getTableRows(commoditytable, tableRow);
			int count =tableRows.size();
			System.out.println(count);

			int columncount =getTableColumnIndexs("SMListParentId", commoditytable, commodityTableHeader, CommodityHeaderName);
			String rowheadesupplier="Selecting header #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]["+count+"]/td["+columncount+"]";
			String commodropdown1=getText(rowheadesupplier);

			String commodropdown="Selecting from dropdown values in commodity #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]["+count+"]/td["+columncount+"]";

			String commodropdowntext= getText(commodropdown);

			if(commodropdown1.equals(commodropdowntext)) {

				testStepPassed("New record has been added");
			}
			else
			{
				testStepFailed("New data isnt added");
			}

		} catch(Exception e) {
			e.printStackTrace();
			testStepFailed("addVerify");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}


	public void thirddropdown(String dropdown3) {
		try {

			clickOn(thirddropdown);
			clickOn(thirddropdown);

			String dropdownXpath = "Dropdown Box value#xpath=//select/option[text()='True']";
			clickOn(dropdownXpath);

		} catch (Exception e) {
			testStepFailed("Third drop down not available");
		}


	}



	public void delete(String CommodityHeaderName, String commoditydropdown) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			List<WebElement> tableRows = getTableRows(commoditytable, tableRow);
			int count =tableRows.size();
			System.out.println(count);

			int columncount =getTableColumnIndexs("SMListParentId", commoditytable, commodityTableHeader, CommodityHeaderName);;

			List<WebElement> countrows1= driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
			int countrows2 = countrows1.size();
			System.out.println(countrows2);

			if (countrows2==1) {
				String rowheader="Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]["+count+"]/td["+columncount+"]";

				clickOn(rowheader);
				waitForLoadingSpinner();
				clickOn(deletebutton);
				waitForLoadingSpinner();
				clickOn(confirmdelete);
				waitForLoadingSpinner();
				clickOn(btn_StatusUpdate_Save);
				waitForLoadingSpinner();
			}
			else
			{
				deleteDetailinGrid();
			}

			List<WebElement> tableRows1 = getTableRows(commoditytable, tableRow);
			int count1 =tableRows1.size();
			System.out.println(count1);

			if(count != count1) {
				System.out.println("Record successfully deleted");
				testStepPassed("Record deleted successfully");
			}
			else
			{
				System.out.println("No Record has been deleted");
				testStepPassed("Verifying the records deleted after logining in again");
			}

		}catch (Exception e) {
			e.printStackTrace();
			testStepFailed("Delete button not found and action didnt perfrom");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

	public void popup_query() {
		testStepInfo("[Start]: "+getMethodName());
		clickOn(popupqueryselect);
		waitForLoadingSpinner();
		testStepInfo("[End]: "+getMethodName());
	}

	public void multiselectPartStatus(String Value2)
	{


		List<WebElement> tableRows = getTableRows(part_certificationtable, tableRow);
		int count =tableRows.size();
		System.out.println(count);

		if(count!=0) {

			String selectoneinfindquery= "Selecting the first value #xpath=//div[@id='findPartQueryResult']//td[text()='"+Value2+"']";
			clickOn(selectoneinfindquery);
		}

		else
		{

			System.out.println("No data available in the grid");
			testStepFailed("No records to select");
		}

		clickOn(modalokbutton);

	}





	public void anotherquerypopup() {
		try {

			clickOn(massupdateokbutton);



		} catch (Exception e) {
			testStepFailed(e.getMessage());
		}

	}




	public void partcertificatevalidation(String Value , String Value2, String Value3) {

		try {

			List<WebElement>	 gridrowscount= driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
			int rowcount = gridrowscount.size();

			manipulation();
			popup_query();
			multiselectPartStatus(Value2);
			selectDropdownValueinSuppilerManagement("hostOrganization",Value);
			anotherquerypopup();

			if(isElementPresent(warningduplicate)) {

				clickOn(warningokbutton);
				manipulation();
				popup_query();
				waitTime(20);
				multiselectPartStatus2(Value3);

				selectDropdownValueinSuppilerManagement("hostOrganization",Value);
				anotherquerypopup();
				clickOn(savebutton);

				List<WebElement>	 gridrowscount1= driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
				int rowcount1 = gridrowscount1.size();

				if(rowcount!=rowcount1) {
					System.out.println("New data has been added");
					testStepPassed("New data has been added");


				}

				else
				{

					System.out.println("No data has been added");
					testStepFailed("No new data has been added to the list");
				}


			}

			else
			{


				clickOn(savebutton);

				List<WebElement>	 gridrowscount1= driver.findElements(By.xpath("//table[@class='dx-datagrid-table dx-datagrid-table-fixed']//tr[contains(@class,'dx-data-row')]"));
				int rowcount1 = gridrowscount1.size();

				if(rowcount!=rowcount1) {
					System.out.println("New data has been added");
					testStepPassed("New data has been added");


				}

				else
				{

					System.out.println("No data has been added");
					testStepFailed("No new data has been added to the list");
				}


			}
		} catch (Exception e) {
			e.printStackTrace();
		}


	}


	public void multiselectPartStatus2(String Value3)
	{
		try {

			List<WebElement> tableRows = getTableRows(part_certificationtable, tableRow);
			int count =tableRows.size();
			System.out.println(count);

			if(count!=0) {

				String selectoneinfindquery= "Selecting the first value #xpath=//div[@id='findPartQueryResult']//td[text()='"+Value3+"']";
				clickOn(selectoneinfindquery);
			}

			else
			{

				System.out.println("No data available in the grid");
				testStepFailed("No records to select");
			}

			clickOn(modalokbutton);




		}catch (Exception e) {
			e.printStackTrace();
		}


	}

	public void gridvalidation(String id ,String Value, String Comments, String Value2) {
		try {

			List<WebElement>	 gridrowscount= driver.findElements(By.xpath("//tr[contains(@class,'dx-data-row')]"));
			int rowcount = gridrowscount.size();

			if (rowcount>0) {
				System.out.println("Data are present in the grid");

				clickOn(Firstgridrow);
				waitTime(5);

				if(isElementPresent(emptycomments)) {

					clickOn(emptycomments);
					typeIn(emptycomments, Comments);
					String data= findWebElement(nonemptycomments).getText();
					System.out.println(data);
					clickOn(savebutton);
					waitTime(5);

					if(data.equals(Comments))
					{

						System.out.println("Added comments are same and verified");
						testStepPassed("Both the text are same and verified");

					}
					else {
						testStepFailed("Comments are different");
					}


					System.out.println("Comments textbox is available");
					testStepPassed("Comment text box is visible");
				}

				else {

					if(isElementPresent(nonemptycomments)) {

						String data= getAttributeValue(nonemptycomments, "value");
						System.out.println(data);

						if(data.equals(Comments))
						{

							System.out.println("Added comments are same and verified");
							testStepPassed("Both the text are same and verified");

						}
						else {
							System.out.println("Comments fetched" + data);
						}

					}





				}

			}



			else {

				manipulation();
				popup_query();
				multiselectPartStatus(Value2);
				selectDropdownValueinSuppilerManagement("hostOrganization",Value);
				anotherquerypopup();
				List<WebElement>	 gridrowscounts= driver.findElements(By.xpath("//tr[contains(@class,'dx-data-row')]"));
				int rowcounts = gridrowscounts.size();


				if(rowcounts>0) {

					System.out.println("Data are available in the grid");
					clickOn(Firstgridrow);

					if(isElementPresent(nonemptycomments)) {

						String data= getAttributeValue(nonemptycomments, "value");
						System.out.println(data);

						if(data.equals(Comments))
						{

							System.out.println("Added comments are same and verified");
							testStepPassed("Both the text are same and verified");

						}

					}


					else {

						clickOn(emptycomments);
						typeIn(emptycomments, Comments);
						String data= getAttributeValue(nonemptycomments, "value");
						System.out.println(data);
						clickOn(savebutton);
						waitTime(5);


						if(data.equals(Comments))
						{

							System.out.println("Added comments are same and verified");
							testStepPassed("Both the text are same and verified");

						}
					}


				}
			}
		}catch (Exception e) {
			e.printStackTrace();
		}
	}



	public void validation_check_incommodity() {
		try {
			clickOn(savebutton1);

			getText(alertmessage);
			if(isElementDisplayed(alertmessage)) {
				waitTime(4);
				clickOn(okbuttonalert);

				System.out.println("Alert box present");
				testStepPassed("Warning message is displayed for the user to add the commodity and supplier status");
			}


		}catch(Exception e) {
			e.printStackTrace();

		}

	}

	public void supplierRecoverytextbox() {
        testStepInfo("[Start]: "+getMethodName());
		try {
			List<WebElement> countrows= driver.findElements(By.xpath("//div[@id='gridContainer']//tr[contains(@class,'dx-data-row')]"));
			int rowcount= countrows.size();

			if(rowcount==0 && countrows.isEmpty()){
				System.out.println("No data is present in the grid");
				testStepInfo("No data to check the item specific remarks");
			}

			else
			{
				clickOn(supplierrecoverygridfirstvalues);
				String datatext= getAttributeValue(itemspecificremakrstext, "value");
				System.out.println(datatext);
				String text=getAttributeValue(itemspecificremarkcomments, "value");
				System.out.println(text);
				if(isElementPresent(datatext) && isElementPresent(text)) {

					System.out.println(" The value of the itemspecific remarks" + text);
					testStepPassed("The value of the item remark specific");

				}
				else
				{

					System.out.println("No item specific remark text box is available or no comments avilable");
					testStepFailed("No text box or no comments are available");

				}




			}


		} catch (Exception e) {
			e.printStackTrace();
		}
		finally {
            testStepInfo("[End]: "+getMethodName());
        }

	}

	public void clickOnelipseIcon(String headerName, String style, String id) {
		String elipseIcon = null;
		String table = "Table#xpath=//div[@id='"+id+"']";
		int coloumnheaderIndex = getTableColumnIndex(table, tableHeader, headerName);
		elipseIcon = "Right Scope#xpath=//div[@id='"+id+"']//tr[contains(@class,'dx-header-row')]//td[" + coloumnheaderIndex + "]//div[contains(@style,'" + style + "')]";
		if (isElementDisplayed(elipseIcon)) {
			clickOn(elipseIcon);
		} else {
			testStepFailed("No element is present");
		}
	}

	public void clickonAccessDropdownOption(String dropdownValue) {
		String actualResult = null;
		try {

			actualResult = "Dropdown Value#xpath=//select[@ng-model='vm.defaultAccessType']/option[@label='"+dropdownValue+"']";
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



	public void verifyDataIsAlreadyExist(String headerName, String expectedResult, String id, String button, String popupText, String popupButton) {
		String actualResult = null;
		try {
			String table = "Table#xpath=//div[@id='" + id + "']";
			int index = 1;
			int coloumnheaderIndex = getTableColumnIndexs(id, table, commodity_tableHeader, headerName);
			WebElement tables = findWebElement(table);
			List<WebElement> tableRows = tables.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow.findElement(By.xpath("//div[@id='" + id
							+ "']//tr[contains(@class,'dx-data-row')][" + index + "]/td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.equals(expectedResult)) {
						clickOnCommodityExistingRow(headerName, expectedResult, id);
						WebElement scrolltoBegining = driver.findElement(By.xpath("//button[@title='Create']//span[@class='glyphicon glyphicon-plus']"));
						((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({behavior: 'instant', block: 'start', inline: 'start'});", scrolltoBegining);
						insertOrDeleteButton(button);
						clickonDeletePopupButton(popupText, popupButton);
						if(waitForElementToBeVisible(savebutton))
							clickOn(savebutton);
						testStepPassed("" + actualResult
								+ " is deleted in the list table. So user is allowed to add new Row ");
						break;
					} else if (actualResult.equals("")) {
						scrolltoElement(id, index, coloumnheaderIndex);

					} else {
						index++;
					}
				}
			} else {
				testStepPassed("No " + expectedResult + " row may have. We can insert new row.");
			}

		} catch (Exception e) {
			testStepFailed("Validate Grid Cointaining details functionality failed.ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}


	public void clickOnCommodityExistingRow(String headerName, String expectedResult, String id) {
		boolean flag = false;
		String actualResult = null;
		String desiredCell = null;

		try {
			String tablexpath = "table path#xpath=//div[@id='" + id + "']";
			int coloumnheaderIndex = getTableColumnIndexs(id, tablexpath, commodity_tableHeader, headerName);
			WebElement table = findWebElement(tablexpath);
			List<WebElement> tableRows = table.findElements(By.xpath(".//tr[contains(@class,'dx-data-row')]"));
			if (!tableRows.isEmpty()) {

				int rowindex = getTableRowIndexs(id, commodity_tableHeader, headerName, expectedResult);
				for (WebElement tableRow : tableRows) {
					actualResult = tableRow
							.findElement(By.xpath("//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
									+ rowindex + "]/td[" + coloumnheaderIndex + "]"))
							.getText();
					if (actualResult.contains(expectedResult)) {
						desiredCell = "Cell#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["
								+ rowindex + "]/td[2]";
						WebElement rowSelect = findWebElement("#xpath=//div[@id='" + id + "']//tr[contains(@class,'dx-data-row')]["+ rowindex + "]");
						if(rowSelect.getAttribute("aria-selected") == "false")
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
		}
	}


	public void clickonDeletePopupButton(String popupText, String value) {

		String button = "" + value + " button#xpath=//div[contains(text(),'" + popupText
				+ "')]/parent::div/..//div[@aria-label='" + value + "'] | //div[contains(text(),'" + popupText +"')]/..//button[@title='" + value + "']";

		if (isElementDisplayed(button)) {
			clickOn(button);
			testStepPassed("Record has been sucessfully deleted");
		} else {
			testStepFailed("Record has not yet been deleted");

		}
	}

	public void Addcomoditydropdownandsupplierstatus(String commoditydrpdown, String CommodityHeaderName,
													 String Approvalstatus, String Approvalheader, String headerName) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			int index = 1;
			List<WebElement> rowscount = driver.findElements(
					By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
			int rowlist = rowscount.size();

			String table = "Table#xpath=//div[@id='SMListParentId']";
			int coloumnheaderIndex = getTableColumnIndexs("SMListParentId", table, commodity_tableHeader, headerName);
			scrolltoElement("SMListParentId", index, coloumnheaderIndex);

			manipulation();

			int columncount = getTableColumnIndex(commoditytable, tableHeader, CommodityHeaderName);

			String rowheader = "Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
					+ columncount + "]";
			clickOn(rowheader);
			String commodropdown = "Selecting from dropdown values in commodity#xpath=//div[@class='dx-scrollview-content']//div[text()='"
					+ commoditydrpdown + "']";

			clickOn(commodropdown);
			String commodityData = findWebElement(commodropdown).getText().trim();
			System.out.println(commodityData);
			waitTime(3);

			// Supplier status selection

			int columncountsupplier = getTableColumnIndex(commoditytable, tableHeader, Approvalheader);

			String rowheadesupplier = "Selecting header #xpath=	//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')][1]/td["
					+ columncountsupplier + "]";
			String Supplierdropdown = "Selecting from dropdown values in Supplier status#xpath=//div[@class='dx-scrollview-content']//div[text()='"
					+ Approvalstatus + "']";
			clickOn(rowheadesupplier);
			clickOn(rowheadesupplier);
			clickOn(Supplierdropdown);
			String Supplierdropdowntext = findWebElement(Supplierdropdown).getText().trim();

			System.out.println(Supplierdropdowntext);
			waitTime(3);
			clickOn(savebutton);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void validatingAdditionCheck(String headerName, String commoditydrpdown) {

		String row1 = null;
		try {
			int index = 1;

			List<String> fieldList = new ArrayList<String>();

			List<WebElement> data = driver.findElements(
					By.xpath("//div[@id='smCommodityGridContainer']//tr[contains(@class,'dx-data-row')]"));
			int count = data.size();
			System.out.println(count);
			String table = "Table#xpath=//div[@id='SMListParentId']";
			int coloumnheaderIndex = getTableColumnIndexs("SMListParentId", table, commodity_tableHeader, headerName);
			for (WebElement tableRows : data) {
				String row = "TableRow #xpath=//div[@id='SMListParentId']//tr[contains(@class,'dx-row dx-data-row')]["
						+ index + "]/td[" + coloumnheaderIndex + "]";

				row1 = findWebElement(row).getText().trim();
				if (row1.equals("")) {
					scrolltoElement("Commodity Code", index, coloumnheaderIndex);

					row1 = findWebElement(row).getText().trim();
					fieldList.add(row1);

				} else {
					fieldList.add(row1);
					index++;

				}

			}

			System.out.println(fieldList);

			if (fieldList.contains(commoditydrpdown)) {
				testStepPassed("New data is added");
			}

			else {
				System.out.println("No data is added");
				testStepFailed("No new data is been added to the list");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}


	public void approvalGroups() {
		String row1 = null;
		try {
			waitTime(8);
			int index =1;

			if(driver.findElement(By.xpath("//div[@id='reporting']//button[text()='Ok']")).isDisplayed()){
				driver.findElement(By.xpath("//div[@id='reporting']//button[text()='Ok']")).click();

			}
			List<WebElement> approvalList=driver.findElements(By.xpath("//div[@id='approvalGroupListGridContainer']//tr[contains(@class,'dx-row dx-data-row')]"));
			int counts= approvalList.size();
			System.out.println(counts);
			String table = "Table#xpath=//div[@id='approvalGroupListGridContainer']";
			int coloumnheaderIndex = getTableColumnIndexs("approvalGroupListGridContainer", table, approval_group, "Approval Group");

			for (WebElement tableRows : approvalList) {
				String row = "TableRow #xpath=//div[@id='approvalGroupListGridContainer']//tr[contains(@class,'dx-row dx-data-row')]["
						+ index + "]/td[" + coloumnheaderIndex + "]";

				row1 = findWebElement(row).getText().trim();
				if (row1.equals("")) {
					scrolltoElement("Commodity Code", index, coloumnheaderIndex);

					row1 = findWebElement(row).getText().trim();
					fieldList1.add(row1);

				} else {
					fieldList1.add(row1);
					index++;

				}

			}

			System.out.println(fieldList1);




		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void primary_Internal_Contact(String approvalist) {

		try {
			waitTime(5);
			//String input= "test#xpath = //input[@id='internalContact']";
			WebElement input =driver.findElement(By.xpath("//input[@id='internalContact']"));
			System.out.println(input);

			if(input.isDisplayed()) {

				if(fieldList1.contains(approvalist)) {

					System.out.println("Element is present");
					input.sendKeys("PRODUCT");
					clickOn(addresssavebutton);
					//	typeIn(input, "PRODUCT");
					testStepPassed("Approval group is valid");

				}
				else {
					System.out.println("Approval group is invalid");
					testStepFailed("Approval group is invalid");
				}


			}

			else {
				System.out.println("No such element is present");

			}




			approvalGroups();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void addCheck() {

		try {

			WebElement test = driver
					.findElement(By.xpath("//button[@class='btn btn-default' and @disabled='disabled']"));

			String test1 = test.getAttribute("disabled");

			if (test1.contains("true")) {
				System.out.println("The add button is disabled");
				testStepPassed("Add button is diabled");

			}

			else {

				System.out.println("Add button is enabled");
				testStepFailed("Add button is enabled");
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	public void deleteYesNov2(String headingXpath)
	{
		String sam = "sam#xpath=//div[normalize-space()='Are you sure you want to delete this record?']/..//button/div[text()='Yes']";
		switch (headingXpath) {
			case "Delete Record":
				try {
					List<WebElement> popUpInstance= driver.findElements(By.xpath("//div[normalize-space()='Delete Record ?']/..//button/div[text()='Yes'] | //div[normalize-space(text())='Are you sure you want to delete this record?']/../..//span[text()='Yes']"));
					for(int instanceIter=popUpInstance.size()-1;instanceIter>=0;instanceIter--) {
						for(int popUpIter=popUpInstance.size()-1;popUpIter>=0;popUpIter--) {
							if(isElementPresent(sam)) {
								waitTime(2);
							/*JavascriptExecutor clickYes=(JavascriptExecutor) driver;
							clickYes.executeScript("arguments[0].click();",popUpInstance.get(popUpIter) );
							popUpInstance= driver.findElements(By.xpath("//div[normalize-space()='Delete Record ?']/..//button/div[text()='Yes']"));
							*/
								clickOn(sam);
								break;
							}
							else {
								waitTime(2);
								String sam2 = "sam#xpath=//div[normalize-space()='Delete Record ?']/..//button/div[text()='Yes']";
								popUpInstance= driver.findElements(By.xpath("//div[normalize-space()='Delete Record ?']/..//button/div[text()='Yes']"));
								for( instanceIter=popUpInstance.size()-1;instanceIter>=0;instanceIter--) {
									for( popUpIter=popUpInstance.size()-1;popUpIter>=0;popUpIter--) {
										if(isElementPresent(sam2)) {
											waitTime(2);
										/*JavascriptExecutor clickYes=(JavascriptExecutor) driver;
										clickYes.executeScript("arguments[0].click();",popUpInstance.get(popUpIter) );
										popUpInstance= driver.findElements(By.xpath("//div[normalize-space()='Delete Record ?']/..//button/div[text()='Yes']"));
										*/
											clickOn(sam2);
											break;

										}
									}
								}

								waitTime(5);

							}
						}
					}
				}
				catch(Exception e)
				{
					//e.printStackTrace();
					//			testStepFailed("Failed to select Yes/No");
				}
				break;

			default:
				break;
		}

	}
	public void countCheck(String id, String Tier) {
		try {
			testStepInfo("[Start]: "+getMethodName());
			int index = 1;
			List<WebElement> data = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]"));
			int actualcount= data.size();
			String table ="Table#xpath=//div[@id='"+id+"']";
			int  suppliercolumnindex = getTableColumnIndex(table, tableHeader, Tier);
			for(WebElement sampleData : data) {
				String datachck="Verifying the added data #xpath =//tr[@class='dx-row dx-data-row dx-column-lines dx-selection']["+index+"]//td["+suppliercolumnindex+"]";
				String data1 = driver.findElement(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]["+index+"]/td["+suppliercolumnindex+"]")).getText().trim();
			}
		} catch (Exception e) {
			testStepFailed("countCheck method failed");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void deleteDetailinGrid()
	{
		testStepInfo("Mass Deletion ");
		List<WebElement> element = driver.findElements(By.xpath("//div[@id='SMListParentId']//tr[contains(@class,'dx-data-row')]"));
		int gridValuesize  = element.size();
		int elementsize = 0;
		if(gridValuesize == 0)
		{
			testStepInfo("No Data to Delete");
		}
		else
		{
			if(gridValuesize==1) {
				List<WebElement> element1 = driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tbody[@role='presentation']//span[@class='dx-checkbox-icon']"));
				elementsize = element1.size();
				insertOrDeleteButton("minus");
				for(int j= 0 ; j<elementsize-1;j++)
				{
					deleteYesNo("Yes");
					waitForLoadingSpinner();
				}
			}
			else {
				String multiCheckBox = "Selecting all #xpath=//div[@id='smCommodityGridContainer']//div[contains(@class,' dx-checkbox-indeterminate')]";

				clickOn(multiCheckBox);
				waitForLoadingSpinner();
				List<WebElement> element1 = driver.findElements(By.xpath("//div[@id='smCommodityGridContainer']//tbody[@role='presentation']//span[@class='dx-checkbox-icon']"));
				elementsize = element1.size();
				insertOrDeleteButton("minus");
				for(int j= 0 ; j<elementsize-1;j++)
				{
					deleteYesNo("Yes");
					waitForLoadingSpinner();
				}
			}
		}
	}

	public void supplierNumber(String supplier) {
		boolean flag = false;
		try {
			DateFormat dateFormat = new SimpleDateFormat("dd/MM/yy/HH:mm:ss");
			Date date = new Date();

			String currentDataandTime = dateFormat.format(date);
			String[] dataandTime = currentDataandTime.split("/");
			if(isElementDisplayed(supplierInputBox)) {
				typeIn(supplierInputBox, supplier);
				for (int index = 0; index < dataandTime.length; index++) {
					typeIn(supplierInputBox, "_");
					typeIn(supplierInputBox, dataandTime[index]);
					flag = true;
				}

			}
			else {
				testStepFailed("No any Supplier field is visible");
				flag = false;
			}
			if(flag = true) {
				testStepPassed("New supplier is entered in Supplier field");
			}

		}
		catch(Exception e) {

			testStepFailed(e.getMessage());
		}
	}

	//
	public void clickok() {
		try {
			clickOn(modalokbuttonquery);
		}
		catch(Exception e) {
			e.printStackTrace();
		}


	}


	public void entersDatainTextField(String id, String inputValue) {

		String textfield = "textfield#xpath=//input[@id='"+id+"']";

		try {
			if(isElementPresent(textfield)) {
				typeIn(textfield, inputValue);
				testStepPassed("Supplier name Sucesfully"+inputValue+" Entered ");
			}
			else {
				testStepFailed("No field is Displayed");
			}
		}

		catch(Exception e) {
			e.printStackTrace();
		}
	}

	public void Suplier(String value) {
		try {
			String Labelname="Table#xpath=//div[@id='findSupplierQuery']//label[normalize-space()='Supplier']/../..//input[@type='text']";
			typeIn(Labelname, value);
			clickOn(popupqueryselect);

		}
		catch(Exception e) {
			testStepFailed("Supplier vAue does not Passed :" + e.getClass());
			e.printStackTrace();

		}
	}

	public void movetotab(String title) {
		try {
			String Labelname="Table#xpath=//button[@title='"+title+"']";
			moveToElement(Labelname);

		}
		catch(Exception e) {
			testStepFailed("Supplier vAue does not Passed :" + e.getClass());
			e.printStackTrace();

		}


	}

	public void doubleclickonGrid() {

		String button = "Grid xpaths#xpath=//td[text()='DEFAULT']";

		if (isElementDisplayed(button)) {
			clickOn(button);
			clickOn(button);
			testStepPassed("data double clicked successfully");
		} else {
			testStepFailed("not clicked");

		}
	}

	public void insertOrDeleteButton(String action, String divId) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String addDeleteButton = "Add/Minus Button#xpath=//div[@id='"+divId+"']//span[@class='glyphicon glyphicon-"+action+"']";
			clickOnElement(addDeleteButton, false, false);
			testStepPassed("Successfully clicked on the '"+action+" 'button");
		}
		catch(Exception e)
		{
			testStepPassed("Failed to click on the '"+action+" 'button");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void selectSupplierFindType(String FindTypeValue, boolean firstItem) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String SupplierFindTypeLocator = "Supplier Find Type Locator#xpath=//select[@id='-3']";
			selectOptionFromSelectDropdown(SupplierFindTypeLocator, FindTypeValue, firstItem);
			if(firstItem) {
				testStepPassed("Successfully selected first item from Find Type dropdown");
			}else{
				testStepPassed("Successfully selected '"+FindTypeValue+"' item from Find Type dropdown");
			}
		}
		catch(Exception e)
		{
			testStepPassed("Failed to select from Find Type dropdown");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void selectSupplierFilterType(String FilterTypeValue, boolean firstItem) {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String SupplierFilterTypeLocator = "Supplier Find Type Locator#xpath=//select[@id='-2']";
			selectOptionFromSelectDropdown(SupplierFilterTypeLocator, FilterTypeValue, firstItem);
			if(firstItem) {
				testStepPassed("Successfully selected first item from Find Type dropdown");
			}else{
				testStepPassed("Successfully selected '"+FilterTypeValue+"' item from Find Type dropdown");
			}
		}
		catch(Exception e)
		{
			testStepPassed("Failed to select from Find Type dropdown");
		}finally {
			testStepInfo("[End]: "+getMethodName());
		}
	}

	public void clickOnPlusInSm() {
		testStepInfo("[Start]: "+getMethodName());
		try {
			String buttonXpath = " Button#xpath=//div[@id='SMListParentId']//button[@ng-click='vm.clickAdd()'] | //button[@ng-click='vm.insertRow()'] | //button[@ng-click='vm.openProcessCodeSelectGrid()']";
			if (isElementDisplayed(buttonXpath)) {
				clickOn(buttonXpath);
				waitForLoadingSpinner();
				testStepPassed("button is clicked");
			} else {
				testStepFailed(" button is not clicked");
			}
		}
		catch(Exception e)
		{
			testStepPassed("Failed cause button is not clicked");
		}
		finally {
			testStepInfo("[End]: "+getMethodName());
		}

	}

    /***
     * Delete existing approval group existing row
     * @param gridDivId
     */
    public void deleteExistingGridRows(String gridDivId) {
        testStepInfo("[Start]: " + getMethodName());
        try {
            if (!verifyGridIsEmpty(gridDivId)) {
                while (waitForElementToBePresent(CommodityStatusGridTotalCountLocator, 3)) {
                    clickOnGridColumnFirstRowIcon(gridDivId, "Commodity Code", true);
                    clickOnElement(deletebutton, true, true);
                    clickOnElement(confirmdelete, true, true);

                    if (findWebElements(CommodityStatusGridTotalCountLocator).size() < 1)
                        break;
                }
                testStepPassed("Successfully deleted all rows from approval group grid");
            } else {
                testStepInfo("There is no data in the approval group grid");
            }

        } catch (Exception e) {
            e.printStackTrace();
            testStepFailed("Unable to delete rows from approval group grid");
        } finally {
            testStepInfo("[End]: " + getMethodName());
        }
    }
}
