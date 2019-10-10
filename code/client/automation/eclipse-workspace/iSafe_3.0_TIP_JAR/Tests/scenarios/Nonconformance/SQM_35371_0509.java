package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.Administration;

public class SQM_35371_0509 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	Administration administration;
	public SQM_35371_0509(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String btn_Comment = "Comments Button#xpath=//button[text()='Comments']";
	private static final String btn_CommentOk ="Comment_Ok#xpath=//div[@id='approvalCommentsModel']//a[@title='Ok']";
	private static final String btn_CommentOk1 ="Comment_Ok#xpath=//div[@id='approvalCommentsModel']//../following-sibling::span/button[@ng-click='okMaintenanceMenu()']";
	private static final String secondRow ="firstRow#xpath=//div[@id='ncListGridContainer']//tr[3]";
	public void sQM_35371_0509()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		administration=new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String comment=retrieve("comment");
		String comment1=retrieve("comment1");
		String id1="approvalCommentsModel";
		String gridPageId="ncApprovalsView";
		String commentBoxId="approvalsContainer";
	
		//String id="ncApprovalsGridContainer";
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Approvals","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");
		clickOnSideTab("Nonconformance");
		clickOnModalTab("Nonconformance");
		nonconformance.clickOnDropdownBox("-3");
		nonconformance.selectDropdownValueinNonconformance("-3","NC Status");
		nonconformance.clickOnDropdownBoxInNC("Waiting Approval");
		clickOnButton("Find");
		waitLoadingSpinExist();
		clickOn(secondRow);
		//nonconformance.clickOnNCApprovalsExistingRow("NC Number","WW00001761", "ncListGridContainer");
		waitTime(2);
		clickOnTab("Approvals");
		nonconformance.isButtonPresent(btn_Comment);
		clickOnButton("Comments");
		waitTime(2);
		nonconformance.verifyCommentModelDisplayed();
		nonconformance.addComment(comment);
		nonconformance.clickonAttachmentButton("attachment-management");
		nonconformance.clickOnAddOrRemoveAttachmentRadioButton("Insert File","insert");
		clickOn(btn_CommentOk1);
		nonconformance.uploadAttachment("Insert File", "Ok", "Yes");
		nonconformance.verifyFirstTimeAttachmentModel();
		nonconformance.verifyFileInsert(id1,"Automation.txt");
		clickOn(btn_CommentOk);
		nonconformance.verifyCommentUpdatedInGrid(gridPageId,comment);
		nonconformance.verifyFileInsert(gridPageId,"Automation.txt");
		waitTime(2);
		clickOnButton("Comments");
		waitTime(2);
		nonconformance.verifyCommentModelDisplayed();
		nonconformance.addComment(comment1);
		nonconformance.clickonAttachmentButton("attachment-management");
		nonconformance.clickOnAddOrRemoveAttachmentRadioButton("Insert File","insert");
		clickOn(btn_CommentOk1);
		nonconformance.uploadAttachment1("Insert File", "Ok", "Yes");
		nonconformance.verifyFirstTimeAttachmentModel();
		nonconformance.verifyFileInsert(id1,"Automation1.txt");
		clickOn(btn_CommentOk);
		nonconformance.verifyCommentUpdatedInGrid(gridPageId,comment1);
		nonconformance.verifyFileInsert(gridPageId,"Automation.txt");
		nonconformance.verifyFileInsert(gridPageId,"Automation1.txt");
		if(accessControl.testFailure||nonconformance.testFailure||administration.testFailure) {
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
