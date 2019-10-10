package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;

public class TC009_12_DM_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;

	public TC009_12_DM_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void dmTypeRelationTab()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String dropdownOptions = retrieve("DropdownOptions");
		String dmType = retrieve("DM_Type");
		String dmType2 = retrieve("DM_Type2");
		String dmDescription = retrieve("DM_Description");
		String inactiveDMType = retrieve("InactiveDMType");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		clickOnButton("Ok");
		clickOnGridRow(accessControl.divIDacSecurityGroupGridContainer, "", true);
		clickOnTab("DM Type Relation");

		//To delete all existing Rows
		//administration.deleteExistingGridRow("Login ID","tab_secGrpToDmType", "Delete","Delete Record","Yes");

		//WR-V-35484-200.01
		testStepInfo("WR-V-35484-200.01");
		administration.verifyTabMayPresent("DM Type Relation");
		administration.verifyGridMayPresent("gridListContainer");

		//WR-V-35484-200.07
		testStepInfo("WR-V-35484-200.07");
		administration.verifySecurityGroupGridConfigurationButton("New");

		//WR-V-35484-200.08
		testStepInfo("WR-V-35484-200.08");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-200.02
		testStepInfo("WR-V-35484-200.02");
		administration.verifySecurityGroupColumnHeader("DM Type");
		//WR-V-35484-200.03
		testStepInfo("WR-V-35484-200.03");
		administration.verifySecurityGroupColumnHeader("Description");

		//WR-V-35484-200.09
		testStepInfo("WR-V-35484-200.09");
		administration.verifyDataIsAlreadyExist("Description", dmDescription, "tab_secGrpToDmType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton("New","tab_secGrpToDmType");
		administration.verifyNewRowMayInserted("DM Type");

		//WR-V-35484-200.11
		testStepInfo("WR-V-35484-200.11");
		administration.clickonColumn("DM Type");
		administration.clickonDropdownIcon("DM Type");
		administration.clickonDropdownOption("DM Type", dmType);
		clickOnConfigurationButton("Save","tab_secGrpToDmType");
		//verifyRecordIsInserted("DM Type", dmType, "tab_secGrpToDmType");
		clickOnTab("DM Type Relation", false);
		assertEquals(dmType, getGridColumnValue("gridListContainer", "DM Type"),"'"+dmType+"' is not selected in the grid");

		//WR-V-35484-200.12
		testStepInfo("WR-V-35484-200.12");
		administration.verifyFindFormData("gridListContainer","Description",dmDescription);

		//WR-V-35484-200.10
		testStepInfo("WR-V-35484-200.10");
		clickOnConfigurationButton("New","tab_secGrpToDmType");
		administration.clickonColumn("DM Type");
		administration.clickonDropdownIcon("DM Type");
		administration.clickonDropdownOption("DM Type", dmType);
		accessControl.clickonSaveConfigurationButton("tab_secGrpToDmType", "Save","A duplicate DM Type Relation already exists. Please re-enter.","Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToDmType");

		//WR-V-35484-200.04
		testStepInfo("WR-V-35484-200.04");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-200.05
		testStepInfo("WR-V-35484-200.05");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-200.06
		testStepInfo("WR-V-35484-200.06");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To View", "false");

		//WR-V-35484-200.13
		testStepInfo("WR-V-35484-200.13");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-200.14
		testStepInfo("WR-V-35484-200.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-200.15
		testStepInfo("WR-V-35484-200.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-200.16
		testStepInfo("WR-V-35484-200.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-200.17
		testStepInfo("WR-V-35484-200.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-200.18
		testStepInfo("WR-V-35484-200.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//clickOnConfigurationButton("Cancel","tab_secGrpToDmType");

		//WR-V-35484-200.23
		testStepInfo("WR-V-35484-200.23");
		clickOnGridRow("gridListContainer", dmType, false);
		administration.clickonDropdownIcon("DM Type");
		administration.clickonDropdownOption("DM Type", dmType2);
		clickOnConfigurationButton("Save","tab_secGrpToDmType");

		//WR-V-35484-200.19
		testStepInfo("WR-V-35484-200.19");
		clickOnGridRow("gridListContainer", "", true);
		clickOnConfigurationButton("Delete","tab_secGrpToDmType");
		administration.clickonDeletePopupButton("Delete Record?","Yes");

		//WR-V-35484-200.20
		testStepInfo("WR-V-35484-200.20");
		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");
		//WR-V-35484-200.21
		testStepInfo("WR-V-35484-200.21");
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types","tab_secGrpToDmType");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types","tab_secGrpToDmType");

		//WR-V-35484-200.22
		//In this requirement the option will be change on UI.
		//But according to functional the value will not selected.
		//For your reference Inspect the element and change the value and check the "selected" attribute will not change.
		///It can change once we can make  select -> Save -> then swap the tabs then only the changes takes place.
		//Please make as check it.
		testStepInfo("WR-V-35484-200.22");
		administration.validateTypeAccessDropDownOption("Type Access",dropdownOptions );
		selectDropDownValue("Type Access", "A", false);
		assertEquals(getSelectedTextFromDropDown("Type Access"), "A","Type Access value is not selected as 'A'");
		selectDropDownValue("Type Access", "D", false);
		assertEquals(getSelectedTextFromDropDown("Type Access"), "D","Type Access value is not selected as 'D'");

		//WR-V-35484-200.24
		testStepInfo("WR-V-35484-200.24");
		clickOnConfigurationButton("New","tab_secGrpToDmType");
		administration.clickonColumn("DM Type");
		administration.clickonDropdownIcon("DM Type");
		administration.validateDropdownOptionNotPresent("DM Type", inactiveDMType);
		clickOnConfigurationButton("Cancel","tab_secGrpToDmType");

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
