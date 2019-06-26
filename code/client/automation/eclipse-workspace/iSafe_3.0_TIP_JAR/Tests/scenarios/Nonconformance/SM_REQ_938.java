package scenarios.Nonconformance;

import java.io.File;

import baseClass.BaseClass;
import de.sstoehr.harreader.HarReader;
import de.sstoehr.harreader.HarReaderException;
import de.sstoehr.harreader.model.Har;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_938 extends ApplicationKeywords {
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;

	public SM_REQ_938(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	public void sM_REQ_938() {
		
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
		nonconformance.clickOnNonconformanceExistingRow(NC_Type, fieldvalue, id);
		clickOnTab("Discrepancy");
		nonconformance.createNcTypeIn("defectQty", "1");
		nonconformance.isEditable("defectQty", "Defect Quantity");
		nonconformance.ncActionButtons("Save");
	
		
		
		
		
		
		
		

		
		
		
		
		
		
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
