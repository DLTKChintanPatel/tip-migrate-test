package scenarios.SupplierManagement;

import org.junit.experimental.theories.PotentialAssignment.CouldNotGenerateValueException;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.QueryPage;
import pages.SupplierManagementModule.RatingHistoryPage;
import pages.SupplierManagementModule.PartCertificationPage;

public class SM_REQ_533 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	QueryPage queryPage;
	RatingHistoryPage ratingHistoryPage;
	PartCertificationPage partCertificationPage;
	
	public SM_REQ_533(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj=obj;
	}
	
	
	public void sM_REQ_533()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		queryPage = new QueryPage(obj);
		ratingHistoryPage= new RatingHistoryPage(obj);
		partCertificationPage=new PartCertificationPage(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		int columnIndex=0;
		
		clickOnSideTab("Access Control");
		clickOnModalTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Supplier Management");
		clickOnModalTab("Supplier Master");
		
		queryPage.clickOnDropdownBox("-3");
		queryPage.selectDropdownValueinSuppilerManagement("-3","Supplier Number");
		waitLoadingSpinExist();
		queryPage.clickOnDropdownBox("-2");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Which is not blank");
		
		clickOnButton("Find");
		waitLoadingSpinExist();
		
		queryPage.getSupplierInSiteNavigationTool();
		queryPage.getSiteInSiteNavigationTool();
		
		clickOnTab("Part Certification");
		navigatedTabCheck("Part Certification");
		
		partCertificationPage.clickAdditionButtonAboveGrid();
		partCertificationPage.clickOnButton("Query");
		waitLoadingSpinExist();
		
		columnIndex=partCertificationPage.retrieveColumnHeaderInPartNumberDialogWindow("Part Number");
		partCertificationPage.clickFirstCheckBoxInPartNumberDialogWindow(columnIndex);
		partCertificationPage.clickOnButton("Ok");
		
		partCertificationPage.displayDropDownListHostOrganization();
		partCertificationPage.clickButtonOnHostPopUpWindow("Cancel");
		
		if (accessControl.testFailure ||  obj.testFailure || partCertificationPage.testFailure || queryPage.testFailure) {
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
