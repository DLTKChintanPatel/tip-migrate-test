package scenarios.MenuItemAccessTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC008_16_DM extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC008_16_DM(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void menuItemAccess_DM() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String fieldValue = retrieve("FieldValue");
		String tabelColumndata = retrieve("TabelColumndata");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");

		// WR-V-35484-0015.01
		testStepInfo("WR-V-35484-0015.01");
		accessControl.validateDropdownFields(fieldValue);
		accessControl.selectDropdownMenuItemAccessValue("DM");
		clickOnTab("Menu Item Access");

		
		// WR-V-35484-0011.02 Base Script Developed We want to insert Model Name not yet
		// Tested. Developed on 9/1/2019
		testStepInfo("WR-V-35484-0015.02");
		accessControl.verifyDefaultDropdownOption("N");
		accessControl.validateColumnDetailsMenuItemAccess();

		// WR-V-35484-0015.03
		testStepInfo("WR-V-35484-0015.03");
		clickOnButton("Module Setup");
		accessControl.VerifyPage("Document Management Setup");

		// WR-V-35484-0015.04
		testStepInfo("WR-V-35484-0015.04");
		accessControl.verifyPageSubTitle("General DM Setup");

		// WR-V-35484-0015.05
		testStepInfo("WR-V-35484-0015.05");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Maintain Module Specific Message of the Day");

		// WR-V-35484-0015.06
		testStepInfo("WR-V-35484-0015.06");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Creation of New Documents");

		// WR-V-35484-0015.07
		testStepInfo("WR-V-35484-0015.07");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Documents Check In / Out");

		// WR-V-35484-0015.08
		testStepInfo("WR-V-35484-0015.08");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Undo of Check In / Out");

		// WR-V-35484-0015.09
		testStepInfo("WR-V-35484-0015.09");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Documents to be marked Obsolete");

		// WR-V-35484-0015.10
		testStepInfo("WR-V-35484-0015.10");
		accessControl.verifyPageSubTitle("Approvals Tab Sheet Located in Process Menu Item");

		// WR-V-35484-0015.11
		testStepInfo("WR-V-35484-0015.11");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Requirements to be Added");

		// WR-V-35484-0015.12
		testStepInfo("WR-V-35484-0015.12");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Approval Override to Mark as Not Applicable");

		// WR-V-35484-0015.13
		testStepInfo("WR-V-35484-0015.13");
		accessControl.verifyPageSubTitle("Document Management Privilege After Data is Processed");

		// WR-V-35484-0015.14
		testStepInfo("WR-V-35484-0015.14");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Reassign");

		// WR-V-35484-0015.15
		testStepInfo("WR-V-35484-0015.15");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Reverse / Revise for statuses other than Released");

		// WR-V-35484-0015.16
		testStepInfo("WR-V-35484-0015.16");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Reverse / Revise for status of Released");

		// WR-V-35484-0015.17
		testStepInfo("WR-V-35484-0015.17");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup",
				"Allow Clearing of Data When Reversing");

		// WR-V-35484-0015.18
		testStepInfo("WR-V-35484-0015.18");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup",
				"Allow Selection of CC... Email Login ID When Reassigning a Document");

		// WR-V-35484-0015.19
		testStepInfo("WR-V-35484-0015.19");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup", "Allow Edit Without Reversing");

		// WR-V-35484-0015.20
		testStepInfo("WR-V-35484-0015.20");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Process Report to be Printed/Previewed");

		// WR-V-35484-0015.21
		testStepInfo("WR-V-35484-0015.21");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Obsolete / Void Documents to be Printed / Previewed");

		// WR-V-35484-0015.22
		testStepInfo("WR-V-35484-0015.22");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup",
				"Allow Superseded Documents to be Printed / Previewed");

		// WR-V-35484-0015.23
		testStepInfo("WR-V-35484-0015.23");
		accessControl.verifyPageSubTitle("Allow Users to Subscribe to Documents");

		// WR-V-35484-0015.24
		testStepInfo("WR-V-35484-0015.24");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup",
				"Allow Subscription of Documents to Currently Logged In User Only");

		// WR-V-35484-0015.25
		testStepInfo("WR-V-35484-0015.25");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup",
				"Allow Subscription of Documents to Any Login ID");

		// WR-V-35484-0015.26
		testStepInfo("WR-V-35484-0015.26");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Documents to be marked Obsolete");
		accessControl.clickOnCheckbox("Document Management Setup", "Allow Documents to be marked Obsolete","true");
		accessControl.clickOnButton1("Ok","documentManagementModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Document Management Setup");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup", "Allow Documents to be marked Obsolete");

		// WR-V-35484-0015.27
		testStepInfo("WR-V-35484-0015.27");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup", "Allow Documents to be marked Obsolete");
		accessControl.clickOnCheckbox("Document Management Setup", "Allow Documents to be marked Obsolete","false");
		accessControl.clickOnButton1("Cancel","documentManagementModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Document Management Setup");
		accessControl.verifyCheckboxDefaultValueisFalse("Document Management Setup", "Allow Documents to be marked Obsolete");

		testStepInfo("To stablize the application");
		accessControl.clickOnCheckbox("Document Management Setup", "Allow Documents to be marked Obsolete","false");
		accessControl.clickOnButton1("Ok","documentManagementModule");
		clickOnButton("Module Setup");
		accessControl.verifyAccessControlSetupFormisDisplayed("Document Management Setup");
		accessControl.verifyCheckboxDefaultValueisTrue("Document Management Setup", "Allow Documents to be marked Obsolete");
		accessControl.clickOnButton1("Ok","documentManagementModule");

		if (accessControl.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {

		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
