package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQN_1660 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;

	public SM_REQN_1660(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQN_1660() {
		
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		
		String username=retrieve("username1");
		String password= retrieve("password1");
		String NC_Type= retrieve("NC_Type");
		String fieldvalue= retrieve("fieldvalue");
		String id = retrieve("id");
		login(username,password);
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.ncActionButtons("New");
		nonconformance.clickOnNonconformanceExistingRowV2("Ok", NC_Type, fieldvalue, id);
		nonconformance.createNcTypeIn("ncLotQty","1");
		nonconformance.ncActionButtons("Save");
		waitTime(2);
		nonconformance.clickOnPopupSave();
		nonconformance.createNcTypeIn("defectQty", "1");
		nonconformance.createNcTypeIn("lineQty", "2");
		nonconformance.clickOnDropdownBox("disposition");
		nonconformance.selectDropdownValueinNonconformance("disposition", "A - accept");
		nonconformance.clickOnDropdownBox("processCode");
		nonconformance.selectDropdownValueinNonconformance("processCode", "NO AM - ");
		nonconformance.selectDropdownValueinNonconformance("causeCode", "CA - Cause Code");
		nonconformance.clickOnDropdownBox("processCode");
		nonconformance.clickOnDropdownBox("processCode");
		nonconformance.clickOnDropdownBox("processCode");
		nonconformance.clickOnDropdownBox("processCode");
		nonconformance.getTextNc("WD");
		
		clickOnTab("Disposition");
		
		nonconformance.createNcTypeIn("defectQty", "1");
		nonconformance.isEditable("lineQty", "Quantity");
		nonconformance.selectDropdownValueinNonconformance("disposition", "A - accept");
		nonconformance.isEditable("disposition", "Dispostion Code");
		nonconformance.selectDropdownValueinNonconformance("causeCode", "CA - Cause Code");
		nonconformance.isEditable("causeCode", "Cause Code");
		nonconformance.ncActionButtons("Save");
		nonconformance.promptDrawingNumberNc();
		

		
		
		if (obj.testFailure ||accessControl.testFailure || nonconformance.testFailure) {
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
