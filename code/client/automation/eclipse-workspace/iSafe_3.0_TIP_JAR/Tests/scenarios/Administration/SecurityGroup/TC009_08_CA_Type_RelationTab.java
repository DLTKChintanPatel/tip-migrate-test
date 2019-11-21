
package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;

public class TC009_08_CA_Type_RelationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;

	public TC009_08_CA_Type_RelationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}

	public void caTypeRelationTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);

		String dropdownOptions = retrieve("DropdownOptions");
		String caType = retrieve("CA_Type");
		String caType2 = retrieve("CA_Type2");
		String caDescription = retrieve("CA_Description");
		String inactiveCAType = retrieve("InactiveCAType");


		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		clickOnButton("Ok");
		clickOnGridRow(accessControl.divIDacSecurityGroupGridContainer, "", true);
		clickOnTab("CA Type Relation");

		//To delete all existing Rows	
		//administration.deleteExistingGridRow("Login ID","tab_secGrpToCaType", "Delete","Delete Record","Yes");

		//WR-V-35484-0160.01
		testStepInfo("WR-V-35484-0160.01");
		administration.verifyTabMayPresent("CA Type Relation");
		administration.verifyGridMayPresent("gridListContainer");
		//WR-V-35484-0160.08
		testStepInfo("WR-V-35484-0160.08");
		administration.verifySecurityGroupGridConfigurationButton("New");
		
		//WR-V-35484-0160.09
		testStepInfo("WR-V-35484-0160.09");
		administration.verifySecurityGroupGridConfigurationButton("Delete");

		//WR-V-35484-0160.23
		testStepInfo("WR-V-35484-0160.23");
		administration.validateDropdownDefaultValue("D");
		administration.validateDropdownValues("A");
		administration.validateDropdownValues("D");

		//WR-V-35484-0160.02
		testStepInfo("WR-V-35484-0160.02");
		administration.verifySecurityGroupColumnHeader("CA Type");
		//WR-V-35484-0160.03
		testStepInfo("WR-V-35484-0160.03");
		administration.verifySecurityGroupColumnHeader("Description");

		//WR-V-35484-0160.10
		testStepInfo("WR-V-35484-0160.10");
		administration.verifyDataIsAlreadyExist("Description", caDescription, "tab_secGrpToCaType", "Delete", "Delete Record","Yes");
		clickOnConfigurationButton( "New","tab_secGrpToCaType");
		administration.verifyNewRowMayInserted("CA Type");

		//WR-V-35484-0160.12
		//Select dropdown item 
		testStepInfo("WR-V-35484-0160.12");
		administration.clickonColumn("CA Type");
		administration.clickonDropdownIcon("CA Type");
		administration.clickonDropdownOption("CA Type", caType);
		clickOnConfigurationButton( "Save","tab_secGrpToCaType");
		clickOnTab("CA Type Relation", false);
		assertEquals(caType, getGridColumnValue("gridListContainer", "CA Type"),"'"+caType+"' is not selected in the grid");

		//..WR-V-35484-0160.13
		testStepInfo("WR-V-35484-0160.13");
		administration.verifyFindFormData("tab_secGrpToCaType","Description",caDescription);

		//TODO: WR-V-35484-0160.11
		testStepInfo("WR-V-35484-0160.11");
		clickOnConfigurationButton( "New","tab_secGrpToCaType");
		administration.clickonColumn("CA Type");
		administration.clickonDropdownIcon("CA Type");
		administration.clickonDropdownOption("CA Type", caType);
		accessControl.clickonSaveConfigurationButton("tab_secGrpToCaType", "Save","A duplicate CA Type Relation already exists. Please re-enter.","Ok");
		clickOnConfigurationButton("Cancel","tab_secGrpToCaType");

		//WR-V-35484-0160.04
		testStepInfo("WR-V-35484-0160.04");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Create", "false");
		//WR-V-35484-0160.05
		testStepInfo("WR-V-35484-0160.05");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Edit", "false");
		//WR-V-35484-0160.06
		testStepInfo("WR-V-35484-0160.06");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To View", "false");
		//WR-V-35484-0160.07
		testStepInfo("WR-V-35484-0160.07");
		administration.verifyGridContainingCheckboxDefaultValue("Allow Ability To Close", "false");

		//WR-V-35484-0160.14
		testStepInfo("WR-V-35484-0160.14");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0160.15
		testStepInfo("WR-V-35484-0160.15");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Create");
		//WR-V-35484-0160.16
		testStepInfo("WR-V-35484-0160.16");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0160.17
		testStepInfo("WR-V-35484-0160.17");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Edit");
		//WR-V-35484-0160.18
		testStepInfo("WR-V-35484-0160.18");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0160.19
		testStepInfo("WR-V-35484-0160.19");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To View");
		//WR-V-35484-0160.20
		testStepInfo("WR-V-35484-0160.20");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");
		//WR-V-35484-0160.21
		testStepInfo("WR-V-35484-0160.21");
		administration.verifyUserMaytoChangeGridCheckboxValue("Allow Ability To Close");


		//WR-V-35484-0160.26
		testStepInfo("WR-V-35484-0160.26");
		administration.clickOnExistingColumn("gridListContainer","CA Type",caType);
		administration.clickonDropdownIcon("CA Type");
		administration.clickonDropdownOption("CA Type", caType2);
		clickOnConfigurationButton("Save","tab_secGrpToCaType");

		//WR-V-35484-0160.27
		testStepInfo("WR-V-35484-0160.27");
		clickOnConfigurationButton( "New","tab_secGrpToCaType");
		administration.clickonColumn("CA Type");
		administration.clickonDropdownIcon("CA Type");
		administration.validateDropdownOptionNotPresent("CA Type", inactiveCAType);
		clickOnConfigurationButton( "Cancel","tab_secGrpToCaType");


		//WR-V-35484-0160.22
		testStepInfo("WR-V-35484-0160.22");
		administration.clickOnExistingColumn("gridListContainer","CA Type",caType2);
		clickOnConfigurationButton("Delete","tab_secGrpToCaType");
		administration.clickonDeletePopupButton("Delete Record","Yes");


		//WR-V-35484-0160.24
		testStepInfo("WR-V-35484-0160.24");
		administration.SecurityGroupdropdownvalueAbbrevation("A = Allow Access to Only These Document Types","tab_secGrpToCaType");
		administration.SecurityGroupdropdownvalueAbbrevation("D = Deny Access to These Document Types","tab_secGrpToCaType");

		//WR-V-35484-0160.25
		testStepInfo("WR-V-35484-0160.25");
		administration.validateTypeAccessDropDownOption("Type Access",dropdownOptions );

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}
