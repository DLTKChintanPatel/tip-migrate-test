package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC011_02_List extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC011_02_List(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void exportLicense_List()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String exportLicense = retrieve("ExportLicense");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		
		//WR-V-35484-0410.01
		testStepInfo("WR-V-35484-0410.01");
		administration.verifyTabMayPresent("List");
		
		//WR-V-35484-0410.02
		testStepInfo("WR-V-35484-0410.02");
		administration.enterDatainInputBox("Export License",exportLicense,"reporting");
		clickOnButton("Ok");
		administration.verifyListTabisDisplayed("gridListContainer","Export License");
		
		//WR-V-35484-0410.03
		testStepInfo("WR-V-35484-0410.03");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Export License");
		
		//WR-V-35484-0410.04
		testStepInfo("WR-V-35484-0410.04");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Description");

		//WR-V-35484-0410.05
		testStepInfo("WR-V-35484-0410.05");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Issuing Agency");

		//WR-V-35484-0410.06
		testStepInfo("WR-V-35484-0410.06");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Destination Country");

		//WR-V-35484-0410.07
		testStepInfo("WR-V-35484-0410.07");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Date Prepared");

		//WR-V-35484-0410.08
		testStepInfo("WR-V-35484-0410.08");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","License Valid Until");
		
		//WR-V-35484-0410.09
		testStepInfo("WR-V-35484-0410.09");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","License Type");

		//WR-V-35484-0410.10
		testStepInfo("WR-V-35484-0410.10");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","PM/DDTC Applicant/Registrant Code");
		//administration.scrollSide("Business Unit");

		//WR-V-35484-0410.11
		testStepInfo("WR-V-35484-0410.11");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Revision");

		//WR-V-35484-0410.12
		testStepInfo("WR-V-35484-0410.12");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Date Revised");

		//WR-V-35484-0410.13
		testStepInfo("WR-V-35484-0410.13");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Revised By");

		//WR-V-35484-0410.14
		testStepInfo("WR-V-35484-0410.14");
		administration.verifyExportlicenseListColumnHeader("gridListContainer","Business Unit");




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
