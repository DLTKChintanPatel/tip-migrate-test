package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import java.util.Arrays;

public class TC010_02_ApprovalGroup extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

	public TC010_02_ApprovalGroup(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void approvalGroup_ApprovalGroup()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		nonConformance = new Nonconformance(obj);
        String[] securityGroups, approvalGroupRelations;
        String approvalGroupname, approvalGroupDescription;
		
		//Setup Testing Environment Before Verification
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Login Id");
        nonConformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
        nonConformance.clickOnAccessControlButton("Ok","reporting");
        clickOnTab("Security Group List");
        securityGroups = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Approval Group");
        clickOnTab("Query");
        clickOnButton("Ok");
        clickOnTab("List");
        approvalGroupname = getGridColumnValue(accessControl.arrovalGroupID, "Approval Group");
		approvalGroupDescription = getGridColumnValue(accessControl.arrovalGroupID, "Description");

        for(String specificSecurityGroup : securityGroups) {
            clickOnSideTab("Access Control");
            clickOnAccessControlTab("Security Group");
            nonConformance.setValueInSpecificField("Security Group", specificSecurityGroup, false);
            clickOnConfigurationButton("Ok", "pageContent");
            clickOnTab("List", false);
            clickOnGridRow(accessControl.divIDacSecurityGroupGridContainer, specificSecurityGroup, false);
            clickOnTab("Approval Group Relation", false);
            if(verifyGridIsEmpty("gridListContainer")){
                clickOnConfigurationButton("New", "tab_secGrpToApproval");
				sortGridColumn("gridListContainer", "Approval Group", "descending");
                setValueIntoGridColumnFirstRow("gridListContainer", "Approval Group", approvalGroupname);
                clickOnConfigurationButton("Save", "tab_secGrpToApproval");
            }else{
                approvalGroupRelations = getAllGridColumnValue("gridListContainer", "Approval Group");
                if(Arrays.stream(approvalGroupRelations).noneMatch(approvalGroupname::equals)){
                    clickOnConfigurationButton("New", "tab_secGrpToApproval");
					sortGridColumn("gridListContainer", "Approval Group", "descending");
                    setValueIntoGridColumnFirstRow("gridListContainer", "Approval Group", approvalGroupname);
                    clickOnConfigurationButton("Save", "tab_secGrpToApproval");
                }
            }
        }

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		clickOnTab("Query");
		clickOnButton("Ok");
		clickOnTab("Approval Group");
		administration.moveToFirstApprovalGroup("Beginning");
		nonConformance.verifySelectDeselectCheckbox("Force Login ID to be used when reassigning to this Approval Group", true, "reporting");
		clickOnConfigurationButton("Save","pageContent");
		administration.moveToNextApprovalGroup("Forward");
		nonConformance.verifySelectDeselectCheckbox("Force Login ID to be used when reassigning to this Approval Group", false, "reporting");
		nonConformance.verifySelectDeselectCheckbox("When not performing Escalations, send a reminder to the Last Action by user", false, "reporting");
		clickOnConfigurationButton("Save","pageContent");
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		
		//WR-V-35484-0310.01
		testStepInfo("WR-V-35484-0310.01");
		administration.verifyCodeMaintainanceTabMayPresent("Approval Group","print-view-container");
		administration.enterDatainInputBox("Approval Group",approvalGroupname,"reporting");
		administration.enterDatainInputBox("Description",approvalGroupDescription,"reporting");
		clickOnButton("Ok");
		
		//WR-V-35484-0310.02
		testStepInfo("WR-V-35484-0310.02");
		administration.clickOnApprovalGroupTab("Approval Group");
		administration.verifyApprovalGroupHeader(approvalGroupname, "col-md-4 col-sm-6");
		//WR-V-35484-0310.03
		testStepInfo("WR-V-35484-0310.03");
		administration.verifyApprovalGroupHeader(approvalGroupDescription, "col-md-6 col-sm-6");
		//WR-V-35484-0310.04
		testStepInfo("WR-V-35484-0310.04");
		administration.verifyApprovalGroupBussinessHeader("col-md-3", "col-md-2 col-sm-6");

		//WR-V-35484-0310.05
		testStepInfo("WR-V-35484-0310.05");
		clickOnTab("Query");
		administration.enterDatainInputBox("Approval Group","","reporting");
		administration.enterDatainInputBox("Description","","reporting");
		clickOnButton("Ok");
		clickOnTab("Approval Group");
		administration.moveToFirstApprovalGroup("Beginning");
		administration.verifyCheckboxDefaultingtoTrue("Force Login ID to be used when reassigning to this Approval Group");
		administration.moveToNextApprovalGroup("Forward");
		administration.verifyCheckboxDefaultingtoFalse("Force Login ID to be used when reassigning to this Approval Group");

		//WR-V-35484-0310.06
		testStepInfo("WR-V-35484-0310.06");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Force Login ID to be used when reassigning to this Approval Group");
		//WR-V-35484-0310.07
		testStepInfo("WR-V-35484-0310.07");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Force Login ID to be used when reassigning to this Approval Group");

		//WR-V-35484-0310.08
		testStepInfo("WR-V-35484-0310.08");
		administration.verifyCheckboxDefaultingtoFalse("When not performing Escalations, send a reminder to the Last Action by user");
		//WR-V-35484-0310.09
		testStepInfo("WR-V-35484-0310.09");
		administration.verifyUserMayAllowtoChangeCheckboxOption("When not performing Escalations, send a reminder to the Last Action by user");
		//WR-V-35484-0310.10
		testStepInfo("WR-V-35484-0310.10");
		administration.verifyUserMayAllowtoChangeCheckboxOption("When not performing Escalations, send a reminder to the Last Action by user");
		
		//WR-V-35484-0310.11
		testStepInfo("WR-V-35484-0310.11");
		administration.verifyTabMayPresent("AM Login ID Relation");
		//WR-V-35484-0310.12
		testStepInfo("WR-V-35484-0310.12");
		administration.verifyTabMayPresent("CA Login ID Relation");
		//WR-V-35484-0310.13
		testStepInfo("WR-V-35484-0310.13");
		administration.verifyTabMayPresent("CH Login ID Relation");
		//WR-V-35484-0310.14
		testStepInfo("WR-V-35484-0310.14");
		administration.verifyTabMayPresent("DM Login ID Relation");
		//WR-V-35484-0310.15
		testStepInfo("WR-V-35484-0310.15");
		administration.verifyTabMayPresent("NC Login ID Relation");
		//WR-V-35484-0310.16
		testStepInfo("WR-V-35484-0310.16");
		administration.verifyTabMayPresent("TM Login ID Relation");
		//WR-V-35484-0310.17
		testStepInfo("WR-V-35484-0310.17");
		administration.verifyTabMayPresent("Approval Group Relation Overview");
		
		//Revert
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		clickOnTab("Query");
		clickOnButton("Ok");
		clickOnTab("Approval Group");
		administration.moveToFirstApprovalGroup("Beginning");
		nonConformance.verifySelectDeselectCheckbox("Force Login ID to be used when reassigning to this Approval Group", false, "reporting");
		clickOnConfigurationButton("Save","pageContent");

		if(accessControl.testFailure || administration.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}

	}
}
