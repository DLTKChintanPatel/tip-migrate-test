package scenarios.Nonconformance;

import org.openqa.selenium.By;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_925  extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;

	public SM_REQ_925(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}


	public void sM_REQ_925() {
		obj.driver = driver;
		nonConformance = new Nonconformance(obj);
		String username = retrieve("username");
		String password= retrieve("password");			
		String lotval = retrieve("lotno");
		String drano= retrieve("drawno");			
		String nctype = retrieve("Dropdown1WireFrame");
		String ncval= retrieve("Dropdown2WireFrame");			
		String linequant = retrieve("Line_quantity");
		String defquan= retrieve("defect_quantity");	
		String dropdownval = retrieve("dropdownval");
		String processcode = retrieve("process_code");
		String updatedProcesscode=retrieve("Updatedprocesscode");
		String status=retrieve("value");
		String swpd=retrieve("value1");

		String tabnme1=retrieve("NCTabName1");
		String tabnme2=retrieve("NCTabName2");


		login(username, password);
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow(nctype, ncval, "NcTypeSelect");
		nonConformance.SelectPONumber();
		nonConformance.enterText("Lot",lotval );		
		nonConformance.enterText("Drawing Number", drano);	
		nonConformance.enterText("Drawing Revision", "2");	
		nonConformance.enterText("Reference Document", "2");	
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		waitTime(5);	
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(2);
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(2);				
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);						 
		clickOnConfigurationButton("Save", "ncPageContainer");	
		//nonConformance.VerifyProcessCode("processCode",updatedProcesscode,tabnme1,tabnme2);

		waitTime(5);	
		nonConformance.verifyUserCanEditinWPDStatus("Status",swpd);
		clickOnConfigurationButton("Save", "ncPageContainer");

		clickOnButton("Process");	
		waitTime(7);	
		nonConformance.selectDropdownValueinNonconformance("processCode",processcode);	
		clickOnConfigurationButton("Save", "ncPageContainer");
		waitTime(2);	
		//nonConformance.VerifyProcessCode("processCode",processcode,tabnme1,tabnme2);	
		clickOnButton("Process");
		clickOnButton("Process");
		waitTime(7);	
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);
		clickOnConfigurationButton("Save", "ncPageContainer");
		nonConformance.verifyUserCanEditinWPDStatus("Status",status);
		//nonConformance.VerifyProcessCode("processCode",updatedProcesscode,tabnme1,tabnme2);						    
		if (nonConformance.testFailure || obj.testFailure) {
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
