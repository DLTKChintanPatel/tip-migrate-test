package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;


public class SM_REQN_1634 extends ApplicationKeywords  {

	BaseClass obj;

	Nonconformance nonConformance;
	NC_Type_Setup nc_Type_Setup;
	private static final String forwardarrow="forward arrow#xpath=//span[@class='glyphicon glyphicon-forward ']";
	private static final String backwardarrow="forward arrow#xpath=//span[@class='glyphicon glyphicon-backward ']";
	 
	
	public SM_REQN_1634(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	
	public void sM_REQN_1634() {
		
		obj.driver = driver;
		nonConformance = new Nonconformance(obj);
		nc_Type_Setup = new NC_Type_Setup(obj);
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
		
		String drawingrevision=retrieve("drawingrevision");
		String referencedoc=retrieve("revisiondoc");
		
		String causedef=retrieve("causecode");
		
		String tabnme1=retrieve("NCTabName1");
		String tabnme2=retrieve("NCTabName2");
		String corrective=retrieve("Corrective");
		
		login(username, password);
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow(nctype, ncval, "NcTypeSelect");
		nonConformance.SelectPONumber();
		nonConformance.enterText("Lot",lotval );		
		nonConformance.enterText("Drawing Number", drano);	
		nonConformance.enterText("Drawing Revision", drawingrevision);	
		nonConformance.enterText("Reference Document", referencedoc);	
		clickOnConfigurationButton("Save","ncPageContainer");
		waitTime(5);
		nonConformance.clickOnSaveButton("Save");
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);
		nonConformance.selectDropdownValueinNonconformance("causeCode",causedef);
		
		
		
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);	
		nonConformance.selectDropdownValueinNonconformance("causeCode",causedef);

		clickOnConfigurationButton("Save", "ncPageContainer");	
		
		clickOn(backwardarrow);
		nc_Type_Setup.verifyinputFieldData("Letter", "GeneralView", "A");
	//	nonConformance.VerifyALLFields("lineQty",linequant,"disposition",dropdownval,"processCode",updatedProcesscode,tabnme1,tabnme2);
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		
		nonConformance.verifyUserCanEditinWPDStatus("Status",status);
	//	clickOnConfigurationButton("Save", "ncPageContainer");
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		clickOnButton("Process");
		waitTime(2);
		clickOnButton("Process");
		waitTime(6);
		nonConformance.verifyUserCanEditinWPDStatus("Status","WCA");
		//nonConformance.selectDropdownValueinNonconformance("corrCode",corrective);
		clickOnTab("Discrepancy");
		waitTime(2);
//		nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
	
		
		if (nonConformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}
		
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
}
