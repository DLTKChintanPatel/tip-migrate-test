package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.MasterData;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC010_01_General extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

	public TC010_01_General(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void approvalGroupGeneral()
	{
		obj.driver = driver;
		nonConformance = new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		MasterData masterData = new MasterData(obj);
		
		String[] securityGroupList;
		String approvalGroup = retrieve("ApprovalGroup");
		String approvalGroupDescription = retrieve("Description");
		String newApprovalGroup = retrieve("CreatingNewApprovalGroup");
		String newApprovalGroupDescription = retrieve("CreatingNewApprovalGroupDescription");
		
		/* Start: Login Id Submenu*/
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login Id");
        nonConformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
        nonConformance.clickOnAccessControlButton("Ok","reporting");
        isSpecificColumnPresent("accessControlLoginIdListGridContainer","Login Id");
        clickOnTab("Security Group List");
        isSpecificColumnPresent("loginIdSecurityGroupListGridContainer","Security Group");
        securityGroupList = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");
        /* End: Login Id Submenu*/

		//WR-V-35484-0300.01
		testStepInfo("WR-V-35484-0300.01");
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "AC", false, true);
        for (String securityGroup : securityGroupList) {
			clickOnTab("Menu Item Access");
			clickOnTab("Security Group List");
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
            administration.clickonMenuItemAccessDropdownIcon("Access Type", "Approval Group", "tab_identification", "Form");
            administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
            clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save", "tab_identification");
            clickOnTab("Security Group List");
        }
        
        reLogin();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Approval Group");		
		
		//WR-V-35484-0300.02
		testStepInfo("WR-V-35484-0300.02");
		clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "AC", false, true);
        for (String securityGroup : securityGroupList) {
			clickOnTab("Menu Item Access");
			clickOnTab("Security Group List");
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
    		administration.clickonMenuItemAccessDropdownIcon("Access Type","Approval Group","tab_identification","Form");
    		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save","tab_identification");
            clickOnTab("Security Group List");
        }
        
		reLogin();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Approval Group");
		clickOnAccessControlTab("Approval Group");
		accessControl.verifyButtonisDisabled("New","pageContent");
		
		//WR-V-35484-0300.03
		testStepInfo("WR-V-35484-0300.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "AC", false, true);
        for (String securityGroup : securityGroupList) {
			clickOnTab("Menu Item Access");
			clickOnTab("Security Group List");
            filterGridColumn("Security Group", securityGroup);
            accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
            clickOnTab("Menu Item Access");
            administration.clickonMenuItemAccessDropdownIcon("Access Type","Approval Group","tab_identification","Form");
    		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
			clickOnTab("Menu Item Access", false);
            clickOnAccessControlButton("Save","tab_identification");
            clickOnTab("Security Group List");
        }
        
		reLogin();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Approval Group");
		clickOnAccessControlTab("Approval Group");
		masterData.selectDeselectCheckboxInMasterData("Active", true);
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		clickOnButton("Ok");
		clickOnTab("List");
		if (verifyGridIsEmpty("approvalGroupListGridContainer")){
			clickOnTab("Query");
			administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
			masterData.selectDeselectCheckboxInMasterData("Active", false);
			clickOnButton("Ok");
			if (!verifyGridIsEmpty("approvalGroupListGridContainer")) {
				clickOnButton("Reactivate");
			}
		}

		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		masterData.selectDeselectCheckboxInMasterData("Active", true);
		clickOnButton("Ok");
		clickOnTab("List");
		assertEquals(getGridColumnValue("approvalGroupListGridContainer","Approval Group"), approvalGroup, "Both value should be same but they are not same");
		
		//WR-V-35484-0300.12
		testStepInfo("WR-V-35484-0300.12");
		clickOnTab("List");
		clickOnConfigurationButton("New","pageContent");
		administration.enterDatainInputBox("Approval Group",newApprovalGroup,"reporting");
		administration.enterDatainInputBox("Description",newApprovalGroupDescription,"reporting");
		clickOnConfigurationButton("Save","pageContent");
		clickOnTab("List");
		administration.verifyuserMayCreateRecord("tab_identification", newApprovalGroup, "Approval Group");
		
		//WR-V-35484-0300.15
		testStepInfo("WR-V-35484-0300.15");
		administration.verifyTabisDisplayed("tab_identification", "Approval Group");
				
		//WR-V-35484-0300.13
		testStepInfo("WR-V-35484-0300.13");
		administration.clickOnExistingRow("Approval Group", newApprovalGroup, "tab_identification");
		clickOnConfigurationButton("Delete","pageContent");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record?", "Yes");
		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group",newApprovalGroup,"reporting");
		masterData.selectDeselectCheckboxInMasterData("Active", false);
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","tab_identification");

		//WR-V-35484-0300.14
		testStepInfo("WR-V-35484-0300.14");
		administration.clickOnExistingRow("Approval Group", newApprovalGroup, "tab_identification");
		clickOnButton("Reactivate");
		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group",newApprovalGroup,"reporting");
		administration.clickOnInActiveCheckboxtoMakeActive("Active");
		clickOnButton("Ok");
		administration.verifyListRecords("Active","tab_identification");
		clickOnTab("Query");
		
		
		
		//WR-V-35484-0300.04
		testStepInfo("WR-V-35484-0300.04");
		administration.verifyTabMayPresent("Query");
		
		//WR-V-35484-0300.08
		testStepInfo("WR-V-35484-0300.08");
		administration.verifyCheckboxisIntermediate("Force Login ID to be used when reassigning to this Approval Group", "mixed");

		//WR-V-35484-0300.09
		testStepInfo("WR-V-35484-0300.09");
		administration.verifyCheckboxisIntermediate("When not performing Escalations, send a reminder to the Last Action by user", "mixed");

		//WR-V-35484-0300.05
		testStepInfo("WR-V-35484-0300.05");
		administration.verifyQueryTabByDefault("Query", "Approval Group");

		//WR-V-35484-0300.06
		testStepInfo("WR-V-35484-0300.06");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		clickOnButton("Ok");
		assertEquals(getGridColumnValue("approvalGroupListGridContainer","Approval Group"), approvalGroup, "Both value should be same but they are not same");
		
		
		//WR-V-35484-0300.07
		testStepInfo("WR-V-35484-0300.07");
		clickOnTab("Query");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		assertEquals(getGridColumnValue("approvalGroupListGridContainer","Description"), approvalGroupDescription, "Both value should be same but they are not same");
		
		//WR-V-35484-0300.16
		testStepInfo("WR-V-35484-0300.16");
		administration.verifyListTabisDisplayed("tab_identification","Approval Group");
		
		//WR-V-35484-0300.17
		testStepInfo("WR-V-35484-0300.17");
		administration.verifyGridMayPresent("approvalGroupListGridContainer");

		//WR-V-35484-0300.11 MBU can be only checked. But no any LBU data may have 
		testStepInfo("WR-V-35484-0300.11");
		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group", newApprovalGroup,"reporting");
		administration.enterDatainInputBox("Description", newApprovalGroupDescription,"reporting");
		clickOnButton("Ok");
		assertEquals(getGridColumnValue("approvalGroupListGridContainer","Business Unit"), "PRD", "Both value should be same but they are not same");


		//WR-V-35484-0300.23
		testStepInfo("WR-V-35484-0300.23");
		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		administration.verifyScreenHeaderData("col-md-10", approvalGroup);
		
		//WR-V-35484-0300.24
		testStepInfo("WR-V-35484-0300.24");
		administration.verifyApprovalGroupLabel("Approval Group");
		administration.verifyScreenHeaderData("col-md-10", approvalGroup);


		//WR-V-35484-0300.25
		testStepInfo("WR-V-35484-0300.25");
		administration.verifyBussinessUnitScreenHeader("Business Unit","col-md-3");
		
		//WR-V-35484-0300.18
		testStepInfo("WR-V-35484-0300.18");
		administration.verifyApprovalGroupListColumnHeader("Approval Group","tab_identification");
		//WR-V-35484-0300.19
		testStepInfo("WR-V-35484-0300.19");
		administration.verifyApprovalGroupListColumnHeader("Description","tab_identification");
		//WR-V-35484-0300.20
		testStepInfo("WR-V-35484-0300.20");
		administration.verifyApprovalGroupListColumnHeader("Force Login ID to be used when reassigning to this Approval Group","tab_identification");
		//WR-V-35484-0300.21
		testStepInfo("WR-V-35484-0300.21");
		administration.verifyApprovalGroupListColumnHeader("When not performing Escalations, send a reminder to the Last Action by user","tab_identification");
		//WR-V-35484-0300.22
		testStepInfo("WR-V-35484-0300.22");
		administration.verifyApprovalGroupListColumnHeader("Business Unit","tab_identification");


		//WR-V-35484-0300.10
		testStepInfo("WR-V-35484-0300.10");
		clickOnTab("List");
		clickOnConfigurationButton("New","pageContent");
		administration.enterDatainInputBox("Approval Group", "TestForInActive","reporting");
		administration.enterDatainInputBox("Description", "TestForInActiveDescription","reporting");
		clickOnConfigurationButton("Save","pageContent");
		clickOnConfigurationButton("Delete","pageContent");
		administration.clickonDeletePopupButtoninApprovalGroup("Delete Record?", "Yes");
		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group","","reporting");
		administration.enterDatainInputBox("Description","","reporting");
		masterData.selectDeselectCheckboxInMasterData("Active", false);
		clickOnButton("Ok");
		administration.verifyListRecords("InActive","tab_identification");

		if(accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}

	}
}
