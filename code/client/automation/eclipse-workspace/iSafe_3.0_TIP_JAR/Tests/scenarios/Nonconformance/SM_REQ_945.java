package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

import pages.NonconformanceModule.Nonconformance.Nonconformance;



public class SM_REQ_945 extends ApplicationKeywords {
	
	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonConformance;
	public SM_REQ_945(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	public void sM_REQ_945() {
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
		String dropdownval = retrieve("dropdownVal");
		String processcode = retrieve("Process_code");
		String updatedProcesscode=retrieve("UpdatedProcesscode");
		String status=retrieve("value");
		String swpd=retrieve("value1");
		String causecode=retrieve("causecode");
		String nonconftext=retrieve("Nonconformancetext");
		String drawingrev=retrieve("drawingrevision");
		String revisiondoc=retrieve("revisiondoc");
		//String tabnme1=retrieve("NCTabName1");
		//String tabnme2=retrieve("NCTabName2");
		String wca =retrieve("Wcastatus");


		login(username, password);
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow(nctype, ncval, "NcTypeSelect");
		nonConformance.SelectPONumber();
		nonConformance.enterText("Lot",lotval );		
		nonConformance.enterText("Drawing Number", drano);	
		nonConformance.enterText("Drawing Revision", drawingrev);	
		nonConformance.enterText("Reference Document",revisiondoc);	
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		
		nonConformance.clickOnSaveButton("Save");
		waitTime(5);	
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);
		nonConformance.selectDropdownValueinNonconformance("causeCode",causecode);
		nonConformance.enterDatainTextField("ncDesc", nonconftext);
	
		clickOnConfigurationButton("Save", "ncPageContainer");
	
		clickOnButton("Process");
		waitTime(5);
		nonConformance.disableCheckbox("detailTaskPlanReq");		
		clickOnButton("Process");
		waitTime(5);
		nonConformance.verifyUserCanEditinWPDStatus("Status",wca);
		//nonConformance.VerifyProcessCode("caCode",causecode);
		
		
		

		if (nonConformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
		
		}

	
	}


