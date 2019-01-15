package scenarios.QueryTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC002_03 extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;

	public TC002_03(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void fillAndValidateQueryDetails() {
		try {
			accessControl = new AccessControl(obj);

			//String input = retrieve("InputData");

			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Login Id");

		} catch (Exception e) {
			testStepFailed("Verify active status query results case failed. ERROR :" + e.getClass());
			e.printStackTrace();
		}
		if (login_logout.testFailure || accessControl.testFailure) {
			this.testFailure = true;
		}

	}

}
