package scenarios.Setup.BussinessUnit;

import com.gargoylesoftware.htmlunit.javascript.host.Set;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC012_01_BusinessUnitList extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC012_01_BusinessUnitList(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void BusinessUnitListTab()
	{		
	obj.driver = driver;
	accessControl = new AccessControl(obj);
	administration = new Administration(obj);
	setup = new Setup(obj);
	String loginIdFieldName = retrieve("LoginIdFieldName");
	String loginId = retrieve("LoginId");
	String Description = retrieve("Description");
	String masterBusinessUnit = retrieve("MasterBusinessUnit");
	String childBussinessUnit = retrieve("ChildBussinessUnit");
	String bussinessUnitType = retrieve("BussinessUnitType");
	clickOnSideTab("Access Control");
	clickOnTab("Login ID");	
	accessControl.enterQueryDetails(loginIdFieldName, loginId);
	clickOnButton("Ok");
	clickOnSideTab("Access Control");
	administration.clickOnTab("Business Unit");

	//WR-V-35484-0460.05
	//administration.verifyTabMayPresent("Business Unit List");

	//WR-V-35484-0460.06
	/*administration.verifyGridMayPresent("businessUnitSetupListGridContainer");

	setup.enteredAddBusinessUnit("Business Unit", "vm.addBusinessUnit.businessUnit",masterBusinessUnit,"MASTER");
	administration.clickOnOkButton("Ok","buCreateModal");


	administration.clickOnTabs("Activation");
	setup.enterDatainDescription("Description", "vm.domain.currentBuRecord.businessUnitDesc", Description);		
	accessControl.clickonConfigurationButton("pageContent", "Save");
	administration.clickOnTabs("Business Unit List");

	//WR-V-35484-0460.07
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.businessUnit", "Business Unit",masterBusinessUnit );

	//WR-V-35484-0460.09
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.businessUnitRev", "Revision",masterBusinessUnit );

	//WR-V-35484-0460.10
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.revisedBy", "Revised By",masterBusinessUnit );

	//WR-V-35484-0460.12
	accessControl.verifyConfigurationButtons("History");

	//WR-V-35484-0460.11
	setup.clickOnElipse("Revised By");
	setup.verifyElipseData(loginId, "Revised By","OK");

	//WR-V-35484-0460.13
	accessControl.clickonConfigurationButton("pageContent", "New");
	setup.verifyTextboxCharacterMaxLength("Business Unit", "vm.addBusinessUnit.businessUnit");
	accessControl.clickonConfigurationButton("buCreateModal", "Ok");



	//WR-V-35484-0460.14
	setup.clickOnExistingColumn("Business Unit","EX4");
	administration.scrollUp("Save");
	administration.clickOnTabs("Activation");
	setup.verifyBusinessUnitListGridValue("vm.domain.currentBuRecord.businessUnitDesc","Description","Business Unit List","EX4");


	//WR-V-35484-0460.15
	administration.scrollUp("Save");
	administration.clickOnTabs("Activation");
	setup.verifyBusinessUnitListGridValue("vm.domain.currentBuRecord.administrator","Administrator", "Business Unit List","EX4");


	//WR-V-35484-0460.16
	setup.verifyBusinessUnitListGridValues("Revision","vm.domain.currentBuRecord.businessUnitRev", "EX4");

	//WR-V-35484-0460.17
	setup.verifyBusinessUnitListGridValues("Revised By","vm.domain.currentBuRecord.revisedBy", "EX4");

	//WR-V-35484-0460.18
	setup.verifyBusinessUnitListGridValues("Date Revised","vm.domain.currentBuRecord.dateRevised", "EX4");

	setup.verifyGridContainingCheckbox("Set this Business Unit as the Master Business Unit", "EX4");

	//WR-V-35484-0460.20
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	administration.clickOnTabs("Activation");
	setup.verifyBusinessUnitMasterUnitCheckboxisSelected(masterBusinessUnit,"vm.currentBuType","Set this Business Unit as the Master Business Unit" ,"Business Unit Type", "Business Unit List", "true");

	//WR-V-35484-0460.22
	setup.verifyLeftMostSideButtonMayDisplayed("Set this Business Unit as the Master Business Unit", "Business Unit",masterBusinessUnit , "dx-treelist-empty-space dx-treelist", "true");

	//WR-V-35484-0460.21
	setup.verifyLeftMostSide("Business Unit",masterBusinessUnit , "collapsed");

	////WR-V-35484-0460.23
	setup.clickonLeftMostSideButton("Business Unit", masterBusinessUnit);
	setup.verifyChildBusinessUnitDisplayed("Business Unit",childBussinessUnit);

	//WR-V-35484-0460.24
	setup.clickonLeftMostSideButton("Business Unit", masterBusinessUnit);
	setup.verifyChildBusinessUnitNotDisplayed("Business Unit",masterBusinessUnit,"collapsed");*/
	
	//No requirement id:1
	//No requirement id:2
	clickOnSideTab("Access Control");
	administration.verifyACTabMayPresent("Business Unit");
	administration.clickOnTab("Business Unit");
	
	//No requirement id:3
	accessControl.clickonConfigurationButton("pageContent", "New");
	setup.enteredAddBusinessUnit("Business Unit", "vm.addBusinessUnit.businessUnit",masterBusinessUnit,"MASTER");
	administration.clickOnOkButton("Ok","buCreateModal");
	//administration.clickOnTabs("Business Unit List");
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	
	administration.clickOnTabs("Activation");
	accessControl.clickonConfigurationButton("pageContent", "Delete");
	administration.clickonDeletePopupButton("Delete the Business Unit?","Yes");
	
	//No requirement id:4
	accessControl.clickonConfigurationButton("pageContent", "New");
	setup.verifyTextboxCharacterMaxLength("Business Unit", "vm.addBusinessUnit.businessUnit");
	//No requirement id:5
	setup.verifyDropdownMayDisplayed("Business Unit Type");
	
	accessControl.clickonConfigurationButton("buCreateModal", "Ok");
	//No requirement id:6
	setup.validateDropDownOptions("Business Unit Type",bussinessUnitType);
	//No requirement id:7
	setup.enteredAddBusinessUnitChild("Business Unit", "vm.addBusinessUnit.businessUnit",childBussinessUnit,"CHILD");
	setup.verifyDropdownMayDisplayed("Master Business Unit");
	//No requirement id:8
	setup.verifyButton("buCreateModal", "Ok");
	setup.verifyButton("buCreateModal", "Cancel");
	
	
	
    
	
	
	


	/*		setup.clickOnExistingColumn("Business Unit",bussinessUnit);
		accessControl.clickonConfigurationButton("pageContent", "Delete");
		accessControl.clickonConfigurationButton("menuItemBuWarningYesNoModal","Yes");
	 */






	if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
		this.testFailure = true;
	}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
