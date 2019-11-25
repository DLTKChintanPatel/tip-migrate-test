package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC009_04_LoginIDListTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;
	MasterData masterData;

	public TC009_04_LoginIDListTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void loginIDListTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		nonConformance = new Nonconformance(obj);
		masterData = new MasterData(obj);

		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String securityGroupLoginId = retrieve("SecurityGroupLoginId");
		String securityGroup2 = retrieve("SecurityGroup2");
		String newSecurityGroup=retrieve("securityGroup");

		String loginIdFieldName1 = retrieve("LoginIdFieldName1");
		String loginId1 = retrieve("LoginId1");
		//String inactiveLoginId = retrieve("InactiveLoginID");
//		clickOnSideTab("Access Control");
//		clickOnAccessControlTab("Login ID");
//		accessControl.enterQueryDetails(loginIdFieldName, loginId);
//		clickOnButton("Ok");


		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		nonConformance.setValueInSpecificField("reporting", "Login Id", loginId1, false);
		clickOnButton("Ok");
		if (verifyGridIsEmpty("accessControlLoginIdListGridContainer")){
			clickOnTab("Query");
			nonConformance.setValueInSpecificField("reporting", "Login Id", loginId1, false);
//			administration.clickOnActiveCheckboxtoMakeInactive("Active");
			masterData.selectDeselectCheckboxInMasterData("reporting","Active", false);
			clickOnButton("Ok");
			if (!verifyGridIsEmpty("accessControlLoginIdListGridContainer")) {
				clickOnButton("Reactivate");
				accessControl.clickonPopupButton("This login id is currently inactive. Would you like to reactivate?", "Yes");
				accessControl.clickonPopupButton("Successfully Done", "Ok");
			}
		}

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		clickOnTab("Login Id List");

		testStepInfo("WR-V-35484-0120.01");
		administration.verifyTabMayPresent("Login Id List");

		testStepInfo("WR-V-35484-0120.03");
//		administration.verifySecurityGroupColumnHeader("Login Id");
		isSpecificColumnPresent("gridListContainer","Login Id");

		testStepInfo("WR-V-35484-0120.06");
//		administration.verifySecurityGroupColumnHeader("Department Number");
		isSpecificColumnPresent("gridListContainer","Department Number");

		testStepInfo("WR-V-35484-0120.04");
//		administration.verifySecurityGroupColumnHeader("First Name");
		isSpecificColumnPresent("gridListContainer","First Name");

		testStepInfo("WR-V-35484-0120.05");
//		administration.verifySecurityGroupColumnHeader("Last Name");
		isSpecificColumnPresent("gridListContainer","Last Name");

		testStepInfo("WR-V-35484-0120.07");
//		administration.verifySecurityGroupColumnHeader("Supervisor");
		isSpecificColumnPresent("gridListContainer","Supervisor");

		testStepInfo("WR-V-35484-0120.08");
//		administration.verifySecurityGroupColumnHeader("Inspection Stamp");
		isSpecificColumnPresent("gridListContainer","Inspection Stamp");

		//TODO:WR-V-35484-0120.09
		testStepInfo("WR-V-35484-0120.09");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName1, loginId1);
		//accessControl.clickOnInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");
//		accessControl.verifyDataAddedInGrid("Login ID", loginId1, "accessControlLoginIdListGridContainer");
		assertEquals(getGridColumnValue("accessControlLoginIdListGridContainer","Login Id"),loginId1,loginId1+" is available in the grid");
		clickOnConfigurationButton("Delete","pageContent");
		accessControl.clickonPopupButton("Do you want to Delete the Record?", "Yes");
		accessControl.clickonPopupButton("Successfully Done", "Ok");
		administration.clickOnTabs("Query");
		accessControl.clickOnActiveCheckboxtoMakeInactive("Active");

		clickOnButton("Ok");
//		accessControl.verifyDataAddedInGrid("Login ID", loginId1, "accessControlLoginIdListGridContainer");
		assertEquals(getGridColumnValue("accessControlLoginIdListGridContainer","Login Id"),loginId1,loginId1+" is available in the grid");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		accessControl.enterText("Security Group", newSecurityGroup);
		//accessControl.enterText("Description","New security group");
		clickOnButton("Ok");
		clickOnTab("Login Id List");
		filterGridColumn("gridListContainer","Login Id",loginId1);
		assertNotEquals(getGridColumnValue("gridListContainer","Login Id"),loginId1,loginId1+" login id should not be available in the grid");
//		accessControl.enterDatainSearchBox("Login ID", loginId1);
//		accessControl.verifyLoginIDisNotPresentInList("Login ID", loginId1);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName1, loginId1);
		accessControl.clickOnActiveCheckboxtoMakeInactive("Active");
		clickOnButton("Ok");
		clickOnButton("Reactivate");
		accessControl.clickonPopupButton("This login id is currently inactive. Would you like to reactivate?", "Yes");
		accessControl.clickonPopupButton("Successfully Done", "Ok");



		//WR-V-35484-0120.02
		testStepInfo("WR-V-35484-0120.02");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
//		administration.enterDatainInputBox("Security Group",securityGroup);
//		//administration.enterDatainInputBox("Description",securityGroupDescription);
//		clickOnButton("Ok");
//		clickOnTab("Login Id List");
//		clickOnTab("Query");
		administration.enterDatainInputBox("Security Group",securityGroup2);
		clickOnButton("Ok");
		clickOnTab("Login Id List");
		filterGridColumn("gridListContainer","Login Id",loginId1);
		assertEquals(verifyGridIsEmpty("gridListContainer"),true,"Grid should be empty after filter");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, securityGroupLoginId);
		clickOnButton("Ok");
		clickOnTab("Security Group List");
//		accessControl.verifyDataIsAlreadyExist("Security Group", securityGroup, "reporting", "Delete");
		filterGridColumn("loginIdSecurityGroupListGridContainer","Security Group",securityGroup);
		clickOnGridRow("loginIdSecurityGroupListGridContainer","1");
		clickOnConfigurationButton("Delete","reporting");
		clickOnConfigurationButton("Save","pageContent");
		clickOnConfigurationButton("New","reporting");
		accessControl.enterQueryDetailsofProjectAccess("Security Group", securityGroup2);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
		clickOnConfigurationButton("Save","pageContent");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		administration.enterDatainInputBox("Security Group",securityGroup2);
		clickOnButton("Ok");
		clickOnTab("Login Id List");
//		accessControl.verifyLoginIDisPresentInList("Login ID", loginId1);
		filterGridColumn("gridListContainer","Login Id",loginId1);
		assertEquals(getGridColumnValue("gridListContainer","Login Id"),loginId1,loginId1+" login id should be available in the grid");

		/* Revert back */
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, securityGroupLoginId);
		clickOnButton("Ok");
		clickOnTab("Security Group List");
//		accessControl.verifyDataIsAlreadyExist("Security Group", securityGroup2, "reporting", "Delete");
		filterGridColumn("loginIdSecurityGroupListGridContainer","Security Group",securityGroup2);
		clickOnGridRow("loginIdSecurityGroupListGridContainer","1");
		clickOnConfigurationButton("Delete","reporting");
		clickOnConfigurationButton("Save","pageContent");

		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, securityGroupLoginId);
		clickOnButton("Ok");
		clickOnTab("Security Group List");
		clickOnConfigurationButton("New","reporting");
		accessControl.enterQueryDetailsofProjectAccess("Security Group", securityGroup);
		clickOnButton("Query");
		accessControl.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
		clickOnConfigurationButton("Save","pageContent");

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
