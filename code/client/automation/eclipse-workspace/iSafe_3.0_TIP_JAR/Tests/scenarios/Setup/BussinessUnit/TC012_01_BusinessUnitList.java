package scenarios.Setup.BussinessUnit;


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


	public void businessUnitListTab()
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
	//String newBusinessUnit = retrieve("NewBusinessUnit");
	clickOnSideTab("Access Control");
	clickOnAccessControlTab("Login ID");	
	accessControl.enterQueryDetails(loginIdFieldName, loginId);
	clickOnButton("Ok");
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


	administration.clickOnTabs("Activation");
	setup.enterDatainDescription("Description", "vm.domain.currentBuRecord.businessUnitDesc", Description);		
	clickOnConfigurationButton("Save","pageContent");
	administration.clickOnTabs("Business Unit List");

	//WR-V-35484-0460.07
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.businessUnit", "Business Unit",masterBusinessUnit );

	//WR-V-35484-0460.09
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.businessUnitRev", "Revision",masterBusinessUnit );

	//WR-V-35484-0460.10
	setup.verifyBussinessUnitGroupHeader("vm.domain.currentBuRecord.revisedBy", "Revised By",masterBusinessUnit );

	//WR-V-35484-0460.12
	accessControl.verifyConfigurationButtonisPresent("History");

	//WR-V-35484-0460.11
	setup.clickOnElipse("Revised By");
	setup.verifyElipseData(loginId, "Revised By","OK");

	//WR-V-35484-0460.13
	clickOnConfigurationButton("New","pageContent");
	setup.verifyTextboxCharacterMaxLength("Business Unit", "vm.addBusinessUnit.businessUnit");
	clickOnConfigurationButton("Ok","buCreateModal");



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
	setup.clickonLeftMostSideButton("businessUnitSetupListGridContainer","Business Unit", masterBusinessUnit);
	setup.verifyChildBusinessUnitDisplayed("Business Unit",childBussinessUnit);

	//WR-V-35484-0460.24
	setup.clickonLeftMostSideButton("businessUnitSetupListGridContainer","Business Unit", masterBusinessUnit);
	setup.verifyChildBusinessUnitNotDisplayed("Business Unit",masterBusinessUnit,"collapsed");
	

	
	//No requirement id:3
	clickOnConfigurationButton("New","pageContent");
	setup.enteredAddBusinessUnit("Business Unit", "vm.addBusinessUnit.businessUnit",masterBusinessUnit,"MASTER");
	administration.clickOnOkButton("Ok","buCreateModal");
	//administration.clickOnTabs("Business Unit List");
	setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
	
	administration.clickOnTabs("Activation");
	clickOnConfigurationButton("Delete","pageContent");
	administration.clickonDeletePopupButton("Delete the Business Unit?","Yes");
	
	//No requirement id:4
	clickOnConfigurationButton("New","pageContent");
	setup.verifyTextboxCharacterMaxLength("Business Unit", "vm.addBusinessUnit.businessUnit");
	//No requirement id:5
	setup.verifyDropdownMayDisplayed("Business Unit Type");
	
	clickOnConfigurationButton("Ok","buCreateModal");
	//No requirement id:6
	setup.validateDropDownOptions("Business Unit Type",bussinessUnitType);
	//No requirement id:7
	setup.enteredAddBusinessUnitChild("Business Unit", "vm.addBusinessUnit.businessUnit",childBussinessUnit,"CHILD");
	setup.verifyDropdownMayDisplayed("Master Business Unit");
	//No requirement id:8
	setup.verifyButton("buCreateModal", "Ok");
	setup.verifyButton("buCreateModal", "Cancel");
	
	//No requirement id :10//No requirement id :13
	setup.verifyButton("buCreateModal", "Cancel");
	clickOnButton("Cancel");
	setup.verifychangesaborted();
	
	//No requirement id :11//No requirement id :14
	setup.verifyButton("buCreateModal", "Ok");
	clickOnButton("Ok");
	clickOnButton("Cancel");
	administration.getReadOnlyText("Business Unit");
	setup.verifychangesSaved("vm.domain.currentBuRecord.businessUnit",childBussinessUnit);
	
	
    
	
	
	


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
