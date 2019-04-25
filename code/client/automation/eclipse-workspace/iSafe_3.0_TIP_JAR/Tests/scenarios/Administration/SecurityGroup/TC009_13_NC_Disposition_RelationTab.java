package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC009_13_NC_Disposition_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC009_13_NC_Disposition_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void ncDispositionRelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String dropdownOptions = retrieve("DropdownOptions");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String dispositionCode = retrieve("NC_Disposition");
		String dispositionDescription = retrieve("Disposition_Description");
		//String inactiveDispositionCode = retrieve("InactiveDispositionCode");
		String masterBU = retrieve("MasterBU");
		String childBU = retrieve("ChildBU");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		/*administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);*/
		
		clickOnButton("Ok");
		waitTime(5);
		clickOnTab("NC Disposition Relation");

		//WR-V-35484-210.01
		testStepInfo("WR-V-35484-210.01");
		administration.verifyTabMayPresent("NC Disposition Relation");
		administration.verifyGridMayPresent("gridListContainer");
		//WR-V-35484-210.02
		testStepInfo("WR-V-35484-210.02");
		administration.verifySecurityGroupColumnHeader("Disposition Code");
		//WR-V-35484-210.03
		testStepInfo("WR-V-35484-210.03");
		administration.verifySecurityGroupColumnHeader("Description");
		//WR-V-35484-210.04
		testStepInfo("WR-V-35484-210.04");
		administration.verifySecurityGroupColumnHeader("Originating Business Unit");		
		//WR-V-35484-210.05
		testStepInfo("WR-V-35484-210.05");
		administration.verifySecurityGroupGridConfigurationButton("New");
		//WR-V-35484-210.06
		testStepInfo("WR-V-35484-210.06");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-210.07
		testStepInfo("WR-V-35484-210.07");
		clickOnConfigurationButton("New","tab_secGrpToDispCd");
		administration.verifyNewRowMayInserted("Disposition Code");

		//WR-V-35484-210.09 ----------------------------------------------------------------------
		testStepInfo("WR-V-35484-210.09");
		administration.clickonFindFormIcon("Disposition Code");
		administration.verifyFindFormPresent("dispositionCodeQuery");
		clickOnConfigurationButton("Query","dispositionCodeQuery");
		administration.verifyFindFormData("dispositionCodeQuery","Disposition Code",dispositionCode);

		//Below two lines check for master and child business unit; this will change based on the current BU + database combination the user is logged into
	/*	administration.verifyFindFormData("dispositionCodeQuery","Business Unit",masterBU);
		administration.verifyFindFormData("dispositionCodeQuery","Business Unit",childBU);
*/
		administration.clickOnExistingColumn("dispositionCodeQuery","Disposition Code", dispositionCode);
		//administration.clickOnRow("Disposition Code",dispositionCode);
		clickOnConfigurationButton( "Ok","dispositionCodeQuery");
		clickOnConfigurationButton("Save", "tab_secGrpToDispCd");
		//-----------------------------------------------------------------------------------------

		//WR-V-35484-210.10
		testStepInfo("WR-V-35484-210.10");
		administration.verifyFindFormData("tab_secGrpToDispCd","Description",dispositionDescription);

		//WR-V-35484-210.08 ----------------------------------------------------------------------
		testStepInfo("WR-V-35484-210.08");
		clickOnConfigurationButton("New","tab_secGrpToDispCd");
		administration.clickonFindFormIcon("Disposition Code");
		clickOnConfigurationButton("Query","dispositionCodeQuery");

		administration.clickOnExistingColumn("dispositionCodeQuery","Disposition Code", dispositionCode);
		clickOnConfigurationButton("Ok","dispositionCodeQuery");
		accessControl.clickonSaveConfigurationButton("tab_secGrpToDispCd", "Save","A duplicate NC Disposition Relation already exists. Please re-enter.","Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToDispCd");
		//-----------------------------------------------------------------------------------------


		//WR-V-35484-210.11
		testStepInfo("WR-V-35484-210.11");
		administration.clickOnExistingColumn("gridListContainer","Disposition Code",dispositionCode);
		clickOnConfigurationButton("Delete","tab_secGrpToDispCd");
		administration.clickonDeletePopupButton("Delete Record","Yes");

		
		//WR-V-35484-210.15
		testStepInfo("WR-V-35484-210.15");
		String value = administration.verifyInactiveDispositionCode("Disposition Code");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		clickOnButton("Ok");
		waitTime(5);
		clickOnTab("NC Disposition Relation");
		clickOnConfigurationButton("New","tab_secGrpToDispCd");
		administration.clickonFindFormIcon("Disposition Code");
		clickOnConfigurationButton("Query","dispositionCodeQuery");
		administration.verifyFindFormDataNotPresent1(value);
		clickOnConfigurationButton( "Cancel","findDispositionCodeQueryResult");
		clickOnConfigurationButton("Cancel","tab_secGrpToDispCd");

		testStepInfo("WR-V-35484-210.16");
		accessControl.verifyCheckboxDefaultingtoFalse1("Force Disposition Code restriction by Security Group");
		
		//WR-V-35484-210.12
		testStepInfo("WR-V-35484-210.12");
		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-210.13
		testStepInfo("WR-V-35484-210.13");
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types","tab_secGrpToDispCd");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types","tab_secGrpToDispCd");
		
		//WR-V-35484-210.14
		//In this requirement the option will be change on UI. 
		//But according to functional the value will not selected.
		//For your reference Inspect the element and change the value and check the "selected" attribute will not change. 
		///It can change once we can make  select -> Save -> then swap the tabs then only the changes takes place.
		//Please make as check it.
		testStepInfo("WR-V-35484-210.14");
		administration.validateTypeAccessDropDownOption("Type Access",dropdownOptions );
		administration.selectTypeAccessDropdownValue("A");
		administration.validateDropdownDefaultValue("A");
		administration.selectTypeAccessDropdownValue("D");
		administration.validateDropdownDefaultValue("D");



		if(accessControl.testFailure || administration.testFailure) {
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
