package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SQM_35371_0505 extends ApplicationKeywords {
	
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	
	public SQM_35371_0505(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	
	public void sQM_35371_0505() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String headerName = retrieve("headerName");
		String expectedResult = retrieve("expectedResult");
		String id = retrieve("id");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		nonconformance.nC_Type_Creation("WA");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");	
		clickOnButton("Find");
		nonconformance.clickOnNonConformanceExistingRow(headerName, expectedResult, id);
		clickOnTab("Approvals");
		
		

		
	}


}
