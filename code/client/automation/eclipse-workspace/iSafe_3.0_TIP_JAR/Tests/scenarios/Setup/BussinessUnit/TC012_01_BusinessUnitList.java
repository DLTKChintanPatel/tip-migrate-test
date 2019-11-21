package scenarios.Setup.BussinessUnit;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;

public class TC012_01_BusinessUnitList extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Setup setup;

	public TC012_01_BusinessUnitList(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void businessUnitListTab()
	{		
	obj.driver = driver;
	accessControl = new AccessControl(obj);
	administration = new Administration(obj);
	setup = new Setup(obj);

	String Description = retrieve("Description");
	String masterBusinessUnit = retrieve("MasterBusinessUnit");
	String childBussinessUnit = retrieve("ChildBussinessUnit");
	String bussinessUnitType = retrieve("BussinessUnitType");

//	clickOnSideTab("Access Control");
//	clickOnAccessControlTab("Login Id");
//	accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
//	clickOnButton("Ok");
	clickOnSideTab("Access Control");
	clickOnAccessControlTab("Business Unit");

/*	//WR-V-35484-0460.01
	clickOnAccessControlTab("Menu Item Access");
	accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	accessControl.selectDropdownMenuItemAccessValue("AC");
	clickOnTab("Menu Item Access");
	administration.clickonMenuItemAccessDropdownIcon("Access Type","Business Unit","tab_identification","Form");
	administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
	administration.scrollUpMenuItemAccess();
	administration.clickOnTabs("Menu Item Access");
	clickOnConfigurationButton("Save","tab_identification");
	logout();
	login();
	clickOnSideTab("Access Control");
	administration.verifyACTabMayNotPresent("Business Unit");
	
	
	//WR-V-35484-0460.02
	clickOnAccessControlTab("Menu Item Access");
	accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	accessControl.selectDropdownMenuItemAccessValue("AC");
	clickOnTab("Menu Item Access");
	administration.clickonMenuItemAccessDropdownIcon("Access Type","Business Unit","tab_identification","Form");
	administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
	administration.scrollUpMenuItemAccess();
	administration.clickOnTabs("Menu Item Access");
	clickOnConfigurationButton("Save","tab_identification");
	logout();
	login();
	clickOnSideTab("Access Control");
	administration.verifyACTabMayPresent("Business Unit");
	clickOnAccessControlTab("Business Unit");
	accessControl.verifyButtonisDisabled("New","pageContent");

	//WR-V-35484-0460.03
	clickOnSideTab("Access Control");
	clickOnAccessControlTab("Menu Item Access");
	accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	accessControl.selectDropdownMenuItemAccessValue("AC");
	clickOnTab("Menu Item Access");
	administration.clickonMenuItemAccessDropdownIcon("Access Type","Business Unit","tab_identification","Form");
	administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
	administration.scrollUpMenuItemAccess();
	administration.clickOnTabs("Menu Item Access");
	clickOnConfigurationButton("Save","tab_identification");
	logout();
	login();
	clickOnSideTab("Access Control");
	administration.verifyACTabMayPresent("Security Group");
	clickOnAccessControlTab("Business Unit");*/
	
	//TODO 04 , No id: 03,04
	
/*	//WR-V-35484-0460.04
	accessControl.clickonConfigurationButton("pageContent", "New");
	administration.enterDatainInputBox("Business Unit",newBusinessUnit);	
	accessControl.clickonConfigurationButton("pageContent", "Save");
	administration.verifyqueryMayAlreadyExist("Ok", "Active security group already exist.", "pageContent", "Cancel",newSecurityGroup,"Security Group","QUERY");
	administration.clickOnTabs("List");
	administration.verifyuserMayCreateRecord("acSecurityGroupGridContainer", newSecurityGroup);
	
	//No requirement id:1
	administration.clickOnExistingRow("Security Group", newSecurityGroup, "acSecurityGroupGridContainer");
	accessControl.clickonConfigurationButton("pageContent", "Delete");
	administration.clickonPopupButton("Are you sure you wish to delete the selected record?", "Yes");
	administration.clickOnTabs("QUERY");
	administration.enterDatainInputBox("Security Group",newSecurityGroup);
	administration.clickOnActiveCheckbox("Active");
	clickOnButton("Ok");
	administration.verifyListRecords("InActive","acSecurityGroupGridContainer");

	//No requirement id:2
	administration.clickOnExistingRow("Security Group", newSecurityGroup, "acSecurityGroupGridContainer");
	clickOnButton("Reactivate");
	administration.clickOnTabs("QUERY");
	administration.enterDatainInputBox("Security Group",newSecurityGroup);
	administration.clickOnActiveCheckboxtoActive("Active");
	clickOnButton("Ok");
	administration.verifyListRecords("Active","acSecurityGroupGridContainer");*/
	
	setup.verifyMBUdropdownValue("businessUnitSetupListGridContainer", "Master Business Unit", "Business Unit","pageContent","New","Master Business Unit");
	
	//WR-V-35484-0460.05
	administration.verifyTabMayPresent("Business Unit List");

	//WR-V-35484-0460.06
	administration.verifyGridMayPresent("businessUnitSetupListGridContainer");

	setup.enteredAddBusinessUnit("Business Unit", "vm.addBusinessUnit.businessUnit",masterBusinessUnit,"MASTER");
	administration.clickOnOkButton("Ok","buCreateModal");
	//administration.clickOnOkCreateBusinessUnit();


	administration.clickOnTab("Activation");
	setup.enterDatainDescription("Description", "vm.domain.currentBuRecord.businessUnitDesc", Description);		
	clickOnConfigurationButton("Cancel","pageContent");
	administration.clickOnTab("Business Unit List");

	//WR-V-35484-0460.07
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.businessUnit", "Business Unit",masterBusinessUnit );

	//WR-V-35484-0460.09
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.businessUnitRev", "Revision",masterBusinessUnit );

	//WR-V-35484-0460.10
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.revisedBy", "Revised By",masterBusinessUnit );

	//WR-V-35484-0460.12
	accessControl.verifyConfigurationButtonisPresent("History");

	//WR-V-35484-0460.13
	clickOnConfigurationButton("New","pageContent");
	setup.verifyTextboxCharacterMaxLength("Business Unit", "vm.addBusinessUnit.businessUnit");
	clickOnConfigurationButton("Cancel","buCreateModal");

	//WR-V-35484-0460.14
	setup.clickOnExistingColumn("Business Unit","PRD");
	administration.scrollUp("Save");
	administration.clickOnTab("Activation");
	setup.verifyBusinessUnitListGridValue("vm.domain.currentBuRecord.businessUnitDesc","Description","Business Unit List","PRD");

	//WR-V-35484-0460.15
	administration.scrollUp("Save");
	administration.clickOnTab("Activation");
	setup.verifyBusinessUnitListGridValue("vm.domain.currentBuRecord.administrator","Administrator", "Business Unit List","PRD");


	//WR-V-35484-0460.16
	setup.verifyBusinessUnitListGridValues("Revision","vm.domain.currentBuRecord.businessUnitRev", "PRD");

	//WR-V-35484-0460.17
	setup.verifyBusinessUnitListGridValues("Revised By","vm.domain.currentBuRecord.revisedBy", "PRD");

	//WR-V-35484-0460.18
  	setup.verifyBusinessUnitListGridValues("Date Revised","vm.domain.currentBuRecord.dateRevised", "PRD");

	setup.verifyGridContainingCheckbox("Master Business Unit", "PRD");

	//WR-V-35484-0460.20
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	administration.clickOnTab("Activation");
	setup.verifyBusinessUnitMasterUnitCheckboxisSelected(masterBusinessUnit,"vm.currentBuType","Master Business Unit" ,"Business Unit Type", "Business Unit List", "true");

	//WR-V-35484-0460.22
	setup.verifyLeftMostSideButtonMayDisplayed("Master Business Unit", "Business Unit",masterBusinessUnit , "dx-treelist-empty-space", "true");

	//WR-V-35484-0460.21
	setup.verifyLeftMostSide("Business Unit",masterBusinessUnit , "dx-treelist-empty-space");

	////WR-V-35484-0460.23
	setup.clickonLeftMostSideButton("businessUnitSetupListGridContainer","Business Unit", masterBusinessUnit);
	setup.verifyChildBusinessUnitDisplayed("Business Unit",childBussinessUnit);

	//WR-V-35484-0460.24
	setup.clickonLeftMostSideButton("businessUnitSetupListGridContainer","Business Unit", masterBusinessUnit);
	administration.clickOnTab("Business Unit List");
	setup.verifyChildBusinessUnitNotDisplayed("Business Unit",masterBusinessUnit, "dx-treelist-empty-space");
	

	
	//No requirement id:3
	clickOnConfigurationButton("New","pageContent");
	setup.enteredAddBusinessUnit("Business Unit", "vm.addBusinessUnit.businessUnit",masterBusinessUnit,"MASTER");
	administration.clickOnOkButton("Cancel","buCreateModal");
	//administration.clickOnTab("Business Unit List");
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	
	administration.clickOnTab("Activation");
	clickOnConfigurationButton("Delete","pageContent");
	administration.clickonDeletePopupButton("Delete the Business Unit?","No");
	
	//No requirement id:4
	clickOnConfigurationButton("New","pageContent");
	setup.verifyTextboxCharacterMaxLength("Business Unit", "vm.addBusinessUnit.businessUnit");
	//No requirement id:5
	setup.verifyDropdownMayDisplayed("Business Unit Type");
	
	//No requirement id:6
	setup.validateDropDownOptions("Business Unit Type",bussinessUnitType);
	//No requirement id:7
	setup.enteredAddBusinessUnit("Business Unit", "vm.addBusinessUnit.businessUnit",childBussinessUnit,"CHILD");
	setup.verifyDropdownMayDisplayed("Master Business Unit");
	//No requirement id:8
	setup.verifyButton("buCreateModal", "Ok");
	setup.verifyButton("buCreateModal", "Cancel");
	
	//No requirement id :10//No requirement id :13
	clickOnConfigurationButton("Cancel","buCreateModal");
	administration.clickOnTab("Activation");
	setup.verifychangesaborted();
	
	//No requirement id :11//No requirement id :14
	administration.getReadOnlyText("vm.domain.currentBuRecord.businessUnit");
	setup.verifychangesSaved("vm.domain.currentBuRecord.businessUnit",masterBusinessUnit);
	
	/*		setup.clickOnExistingColumn("Business Unit",bussinessUnit);
		accessControl.clickonConfigurationButton("pageContent", "Delete");
		accessControl.clickonConfigurationButton("menuItemBuWarningYesNoModal","Yes");
	 */

	if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
		this.testFailure = true;
	}

	}
}