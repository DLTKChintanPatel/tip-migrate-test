package pages;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.SearchContext;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class CurrentBusinessUnit extends ApplicationKeywords {
	
	private static final String allow_access_current="This is allow_access_to_current_Business_unit#xpath=//div[contains(@ng-model,'allowBuAccessValue')]";
	private static final String change_business_unit="This is the place to chnage the business unit#xpath=//div[@class='col-sm-4 col-md-4']/following-sibling::div/button[@title='Change Business Unit']";
	private static final String title_occupation="This is the title_occupation#xpath=//label[@title='Title / Occupation']/parent::div/following-sibling::div/span[@class='form-control-feedback']/i";
	private static final String revised_by="This is the revised by field#xpath=//input[@ng-model,'vm.domain.currentBusinessUnitDetail.revisedBy']";
	private static final String date_revised="This is the date revised field#xpath=//input[@ng-model,'vm.domain.currentBusinessUnitDetail.dateRevisedText']";
	
	private static final String supervisorid_txt="this is supervisorid#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.supervisor']";
	private static final String departmentnumber_txt="this is the department number#xpath=input[@ng-model='vm.domain.currentBusinessUnitDetail.deptNum']";
	private static final String workshift_txt="this is the work shift#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.workShift']";
	private static final String restrict_access_to_customer="this is restriction to access to customer#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.restrictCustomer']";
	private static final String password_revalidation_time="this is password revalidation time#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.pwRevalidTime']";
	//private static final String description="this is the required description#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.pwRevalidTime']";
	private static final String firstname="this is the required first name#xpath=//input[@ng-model=//input[@ng-model='vm.domain.currentBusinessUnitDetail.supervisroFirstName']";
	private static final String last_name="this is the last name#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.supervisroLastName']";
	private static final String description ="this is description#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.deptNumDescription']";
	private static final String Description="this is description#xpath=//input[@ng-model='vm.domain.currentBusinessUnitDetail.deptNumDescription']";

	private static final String UI_administrator="this is UI_administrator_checkbox_field#xpath=//label[text()='UI Administrator']"; 
	private static final String business_unit_comments="this is business unit comments#xpath=//textarea[contains(@ng-model,'vm.domain.currentBusinessUnitDetail.commentText')]";
	private static final String show_part_cost="this is show part cost label#xpath=//label[text()='Show Part Cost']";
	private static final String check_bx_When_viewing_screen="this is a checkbox field#xpath=//label[text()='When Viewing a Screen']";
	private static final String when_printing_a_report="This is a check box for printing a report#xpath=//label[text()='When Printing a Report']";
	
	private static final String LoginID_lnk = "login Id#xpath=//a[contains(text(),'Login Id')]";
	private static final String btn_access_control = "Access control Button#xpath=//span[contains(text(),'Access Control')]";
	private static final String buttons="this is buttons page#xpath=//span[dx-checkbox-icon]";
	private static final String txt_boxes="this is  textboxes#xpath=//input[@ng-model,vm.domain.currentBusinessUnitDetail.personnelTitle]";
	private static final int count_of_buttons=0;
	private static final int count_of_checkboxes=0;
	private BaseClass obj;
	private List<WebElement> accessControlTableRows;
	private By accessControlTableRow;
	
	public CurrentBusinessUnit(BaseClass obj)
	{
		super(obj);
	
	}
	
	public void ClickAccessControlbtn() {
		clickOn(buttons);
		// clickOn(access_control_page);
	}
	
	public void VerifySupervisortxtfield() {
		
		isElementDisplayed(supervisorid_txt);
		
	}
	
	public void VerifyDepartmentNumbertxtfield() {
		
		isElementDisplayed(departmentnumber_txt);
		
	}
	
	public void VerifyWorkShifttxtfield() {
		
		isElementDisplayed(workshift_txt);
		
	}
	public void ClickLoginIdbtn() {
		clickOn(LoginID_lnk);
		// clickOn(access_control_page);
	} 
	public List<WebElement> getCurrentBusineessUnitdata(String LoginID_lnk,String buttons) {
		return getCurrentBusineessUnitdata(LoginID_lnk, buttons);

	}
	
       
	/**
	 * Entering data in field name
	 * 
	 * @param fieldName
	 * @param inputData
	 */
	public void currentBuinessUnitdata(String fieldName, String inputData) {

		try {
			String fieldXpath = "" + fieldName + " Field Name#xpath=//label[contains(text(),'" + fieldName
					+ "')]/following-sibling::input[@type='text']";
			typeIn(fieldXpath, inputData);
		} catch (Exception e) {
			testStepFailed("Entering data in field name [" + fieldName + "] failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		} 
		
		}

		public int getAccessControlTableColumnIndex(String headerName) {
			return getTableColumnIndex(count_of_buttons+"", count_of_buttons+"", headerName);  //temp fix for compile error
	} 

	

	public void validateBusinessUnitDetails(String headerName, String expectedResult) {
		try {
			List<WebElement> currentbusinessunit = getAccessControlTableRows();
			if (accessControlTableRows.size() != 0) {
				testStepPassed("[" + accessControlTableRows.size() + "] results displayed for the " + headerName + " : "
						+ expectedResult + "");
				int headerIndex = getAccessControlTableColumnIndex(headerName);
				for (WebElement currentbusinessunit1 : accessControlTableRows) {
					String actualResult = accessControlTableRow.findElement((SearchContext) By.xpath(".//td[" + headerIndex + "]"))
							.getText();
					if (actualResult.equalsIgnoreCase(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table ");
						break;
					} else {
						testStepFailed(
								"" + headerName + " : " + expectedResult + " is not displayed in the list table");
					}
				}
			} else {
				testStepFailed("No results displayed for the " + headerName + "");
			}

		} catch (Exception e) {
			testStepFailed("Validating Query Details functionality failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}

	private List<WebElement> getAccessControlTableRows() {
		// TODO Auto-generated method stub
		return null;
	}

	

	

	public void login() {
		// TODO Auto-generated method stub
		
	}
	
	public void ValidatebusinessUnitdetails(String headerName, String expectedResult) {
		try {
			List<WebElement> currentbusinessunit = getAccessControlTableRows();
			if (accessControlTableRows.size() != 0) {
				testStepPassed("[" + accessControlTableRows.size() + "] results displayed for the " + headerName + " : "
						+ expectedResult + "");
				int headerIndex = getAccessControlTableColumnIndex(headerName);
				for (WebElement currentbusinessunit1 : accessControlTableRows) {
					String actualResult = accessControlTableRow.findElement((SearchContext) By.xpath(".//td[" + headerIndex + "]"))
							.getText();
					if (actualResult.equalsIgnoreCase(expectedResult)) {
						testStepPassed("" + headerName + " : " + expectedResult + " is displayed in the list table ");
						break;
					} else {
						testStepFailed(
								"" + headerName + " : " + expectedResult + " is not displayed in the list table");
					}
				}
			} else {
				testStepFailed("No results displayed for the " + headerName + "");
			}

		} catch (Exception e) {
			testStepFailed("Validating Query Details functionality failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}

	}
	


}
