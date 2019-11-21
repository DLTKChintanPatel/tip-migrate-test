package scenarios.CodeMaintenance.ApprovalGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import pages.Setup;

import java.util.Arrays;

public class TC010_09_ApprovalGroup_Approval extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonconformance;
	Setup setup;

	public TC010_09_ApprovalGroup_Approval(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void approvalGroup_Approval()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		nonconformance = new Nonconformance(obj);
		setup = new Setup(obj);

		String approvalGroup = retrieve("ApprovalGroup");
		String loginIdForCheckinginGrid = retrieve("LoginIdForCheckinginGrid");
		String firstName = retrieve("FirstName");
		String lastName = retrieve("LastName");
		String titleOccupation = retrieve("Title/Occupation");
		String phoneNumber = retrieve("PhoneNumber");
		String email = retrieve("Email");
		String securityGroup = retrieve("SecurityGroup");
		String businessUnit = retrieve("BusinessUnit");
		String caLoginID = retrieve("CAloginID");
		String ncLoginID = retrieve("NCloginID");
		String[] NCLoginIDS;
		

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		administration.clickOnApprovalGroupTab("Query");
		administration.enterDatainInputBox("Approval Group",approvalGroup,"reporting");
		clickOnButton("Ok");
		administration.clickOnApprovalGroupTab("Approval Group");

        //WR-V-35484-0360.16
        testStepInfo("WR-V-35484-0360.16 ");
        clickOnTab("CA Login ID Relation");
		if(!verifyGridIsEmpty("gridListContainer")){
			NCLoginIDS = getAllGridColumnValue("gridListContainer", "Login Id");
			if(Arrays.stream(NCLoginIDS).anyMatch(caLoginID::equals)){
				clickOnGridRow("gridListContainer", caLoginID, false);
				clickOnConfigurationButton("Delete", "tab_secGrpToNcType");
				administration.clickonDeletePopupButton("Delete Record","Yes");
			}
		}
		clickOnConfigurationButton("Insert Multiple","tab_secGrpToNcType");
		setValueIntoPopUpInputFields("loginIdQuery", "Login Id", caLoginID, true);
		clickOnConfigurationButton("Query","findLoginIdQuery");
		clickOnGridRow("loginIdListGridContainer", caLoginID, false);
		clickOnConfigurationButton("Ok","findLoginIdQueryResult");
		if (nonconformance.getSpecificPopUpMessageVisibleStatus("A duplicate Login ID Relation already exists for this module. Please re-enter.", "ncLoginIdRelationWarningModal", 5)){
			clickOnConfigurationButton("Ok","ncLoginIdRelationWarningModal");
		}
        verifyRecordIsInserted("Login Id", caLoginID, "gridListContainer");
        clickOnTab("Approval Group Relation Overview");
		filterGridColumn("gridListContainer", "Login Id", caLoginID);
        administration.verifyCheckboxFieldValue("tab_secGrpToNcType","Login Id",caLoginID,"Approval Group Relation");

        //WR-V-35484-0360.17
        testStepInfo("WR-V-35484-0360.17");
        administration.verifyCheckboxFieldValue("tab_secGrpToNcType","Login Id",caLoginID,"Applies To CA");
        administration.scrollUp("Save");

        //WR-V-35484-0360.18
        testStepInfo("WR-V-35484-0360.18 ");
        clickOnTab("NC Login ID Relation");
        if(!verifyGridIsEmpty("gridListContainer")){
			NCLoginIDS = getAllGridColumnValue("gridListContainer", "Login Id");
			if(Arrays.stream(NCLoginIDS).anyMatch(ncLoginID::equals)){
				clickOnGridRow("gridListContainer", ncLoginID, false);
				clickOnConfigurationButton("Delete", "tab_secGrpToNcType");
				administration.clickonDeletePopupButton("Delete Record","Yes");
			}
		}

		clickOnConfigurationButton("Insert Multiple","tab_secGrpToNcType");
		setValueIntoPopUpInputFields("loginIdQuery", "Login Id", ncLoginID, true);
		clickOnConfigurationButton("Query","findLoginIdQuery");
		clickOnGridRow("loginIdListGridContainer", ncLoginID, false);
		clickOnConfigurationButton("Ok","findLoginIdQueryResult");
		if (nonconformance.getSpecificPopUpMessageVisibleStatus("A duplicate Login ID Relation already exists for this module. Please re-enter.", "ncLoginIdRelationWarningModal", 5)){
			clickOnConfigurationButton("Ok","ncLoginIdRelationWarningModal");
		}
        verifyRecordIsInserted("Login Id", ncLoginID, "gridListContainer");
        clickOnTab("Approval Group Relation Overview");
		filterGridColumn("gridListContainer", "Login Id", ncLoginID);
        administration.verifyCheckboxFieldValue("tab_secGrpToNcType","Login Id",ncLoginID,"Applies To NC");

		//WR-V-35484-0360.01
		testStepInfo("WR-V-35484-0360.01");
		clickOnTab("NC Login ID Relation");
		if(!verifyGridIsEmpty("gridListContainer")){
			NCLoginIDS = getAllGridColumnValue("gridListContainer", "Login Id");
			if(Arrays.stream(NCLoginIDS).anyMatch(loginIdForCheckinginGrid::equals)){
				clickOnGridRow("gridListContainer", loginIdForCheckinginGrid, false);
				clickOnConfigurationButton("Delete", "tab_secGrpToNcType");
				administration.clickonDeletePopupButton("Delete Record","Yes");
			}
		}

		clickOnConfigurationButton("Insert Multiple","tab_secGrpToNcType");
		setValueIntoPopUpInputFields("loginIdQuery", "Login Id", loginIdForCheckinginGrid, true);
		clickOnConfigurationButton("Query","findLoginIdQuery");
		clickOnGridRow("loginIdListGridContainer", loginIdForCheckinginGrid, false);
		clickOnConfigurationButton("Ok","findLoginIdQueryResult");
		if (nonconformance.getSpecificPopUpMessageVisibleStatus("A duplicate Login ID Relation already exists for this module. Please re-enter.", "ncLoginIdRelationWarningModal", 5)){
			clickOnConfigurationButton("Ok","ncLoginIdRelationWarningModal");
		}
        clickOnTab("Approval Group Relation Overview");
		testStepInfo("WR-V-35484-0360.01");
		administration.verifyGridMayPresent("tab_secGrpToNcType");
		filterGridColumn("gridListContainer", "Login Id", loginIdForCheckinginGrid);

		//WR-V-35484-0360.02
		testStepInfo("WR-V-35484-0360.02");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Login Id",loginIdForCheckinginGrid);

		//WR-V-35484-0360.03
		testStepInfo("WR-V-35484-0360.03");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"First Name",firstName);

		//WR-V-35484-0360.04
		testStepInfo("WR-V-35484-0360.04");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Last Name",lastName);

		//WR-V-35484-0360.05
		testStepInfo("WR-V-35484-0360.05");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Title/Occupation",titleOccupation);

		//WR-V-35484-0360.06
		testStepInfo("WR-V-35484-0360.06");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Phone Number",phoneNumber);

		//WR-V-35484-0360.07
		testStepInfo("WR-V-35484-0360.07");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Email",email);

		//WR-V-35484-0360.09
		testStepInfo("WR-V-35484-0360.09");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Security Group",securityGroup);

		//WR-V-35484-0360.13
		testStepInfo("WR-V-35484-0360.13");
		administration.verifyApprovedGroupRelationGridData("tab_secGrpToNcType","Login Id",loginIdForCheckinginGrid,"Business Unit",businessUnit);

		//WR-V-35484-0360.08
		testStepInfo("WR-V-35484-0360.08");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Security Group Relation");
		//WR-V-35484-0360.10
		testStepInfo("WR-V-35484-0360.10");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Approval Group Relation");
		//WR-V-35484-0360.11
		testStepInfo("WR-V-35484-0360.11");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Applies To CA");
		//WR-V-35484-0360.12
		testStepInfo("WR-V-35484-0360.12");
		administration.verifyGridContainingCheckbox("tab_secGrpToNcType","Applies To NC");
		administration.scrollUp("Save");


		
		//WR-V-35484-0360.14 - On hold due to complexity of accurately testing this requirement.
		//WR-V-35484-0360.15 - On hold due to complexity of accurately testing this requirement.
		
		if(accessControl.testFailure || administration.testFailure || setup.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}
