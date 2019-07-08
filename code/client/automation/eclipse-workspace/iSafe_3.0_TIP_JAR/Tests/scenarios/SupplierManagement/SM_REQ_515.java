
package scenarios.SupplierManagement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;
import pages.SupplierManagementModule.SupplierMaster;
import pages.SupplierManagementModule.SurveyResultsPage;
import pages.SupplierManagementModule.GeneralTabPage;

public class SM_REQ_515 extends ApplicationKeywords{


	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	SupplierManagement supplierManagement;
	GeneralTabPage gt;
	SupplierMaster suppliermaster;
	SurveyResultsPage surveyResults;
	
	public SM_REQ_515(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void sM_REQ_515() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		supplierManagement =new SupplierManagement(obj);
		gt = new GeneralTabPage(obj);
		suppliermaster=new SupplierMaster(obj);
		surveyResults=new SurveyResultsPage(obj);
		
		String txt_Fname= retrieve("Fname");
		String txt_FnameVal= retrieve("Fvalue");
		
		String txt_Lname= retrieve("Lname");
		String txt_LnameVal= retrieve("Lvalue");
		
		String txt_Email= retrieve("Email");
		String txt_Evalue= retrieve("Evalue");
		
		String txt_Delivery=retrieve("Delivery");
		String txt_DelVal= retrieve("Dvalue");
		
		String txt_Quality= retrieve("Quality");
		String txt_QualVal= retrieve("Qvalue");
		
		String txt_Distribution=retrieve("Distribution");
		String txt_DisVal= retrieve("Dvalue");
		
		String txt_LoginID= retrieve("LoginID");
		String txt_Idval= retrieve("IdValue");
		
		String txt_Notification= retrieve("Notification");
		String txt_NotVal= retrieve("Nvalue");
		
		String txt_Alert= retrieve("Alert");
		String txt_AlertVal= retrieve("AlertValue");
		
		clickOnSideTab("Supplier Management");
		clickOnAccessControlTab("Supplier Master");
		clickOnButton("Find");
		clickOnTab("Report Setup");
		suppliermaster.clickOnReportSetupCheckBox("useAlertRating");
		suppliermaster.enterText(txt_Fname, txt_FnameVal);
		suppliermaster.enterText(txt_Lname, txt_LnameVal);
		suppliermaster.enterText(txt_Email, txt_Evalue);
		surveyResults.enterDateinInputBox(txt_Delivery, txt_DelVal);
		//gt.selectDropdownValueinSuppilerManagement(txt_Delivery,txt_DelVal);
		//gt.selectDropdownValueinSuppilerManagement(txt_Quality,txt_QualVal);
		surveyResults.enterDateinInputBox(txt_Quality, txt_QualVal);
		suppliermaster.enterText(txt_Distribution, txt_DisVal);
		suppliermaster.enterText(txt_LoginID, txt_Idval);
		gt.selectDropdownValueinSuppilerManagement(txt_Notification, txt_NotVal);
		
		suppliermaster.enterText(txt_Alert, txt_AlertVal);
		clickOnButton("Save");


		if (accessControl.testFailure || supplierManagement.testFailure || gt.testFailure||suppliermaster.testFailure||surveyResults.testFailure) {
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
