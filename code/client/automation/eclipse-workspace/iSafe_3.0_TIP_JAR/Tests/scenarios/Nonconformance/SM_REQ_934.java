package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class SM_REQ_934 extends ApplicationKeywords {
	
	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup nc_Type_Setup;
	
	//private static final String forwardarrow="forward arrow#xpath=//span[@class='glyphicon glyphicon-forward ']";
	
	
	public SM_REQ_934(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}
	
	
	
	public void sM_REQ_934() {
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

		//String tabnme1=retrieve("NCTabName1");
		//String tabnme2=retrieve("NCTabName2");


		login(username, password);
		clickOnSideTab("Nonconformance");
		clickOnTab("Nonconformance");
		clickOnConfigurationButton("New", "ncPageContainer");
		nonConformance.clickOnNonconformanceExistingRow(nctype, ncval, "NcTypeSelect");
	//	nonConformance.SelectPONumber();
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
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);
		nonConformance.selectDropdownValueinNonconformance("defectCode","CRACKS - cracks");
		nonConformance.selectDropdownValueinNonconformance("defectLocation","MBU DEFECT LOCATION");
		nonConformance.selectDropdownValueinNonconformance("causeCode","ARL - air leak");
		nonConformance.enterDatainTextField("ncDesc", "Testing");
		clickOnConfigurationButton("Save", "ncPageContainer");
		
	
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);		
		nonConformance.selectDropdownValueinNonconformance("defectCode","CRACKS - cracks");
		nonConformance.selectDropdownValueinNonconformance("defectLocation","MBU DEFECT LOCATION");
		nonConformance.selectDropdownValueinNonconformance("causeCode","ARL - air leak");
		nonConformance.enterDatainTextField("ncDesc", "Testing");

		clickOnConfigurationButton("Save", "ncPageContainer");	
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		
		
		
		nonConformance.insertOrDeleteButton("plus");
		nonConformance.enterDatainTextField("lineQty", linequant);
		nonConformance.enterDatainTextField("defectQty",defquan);
		nonConformance.selectDropdownValueinNonconformance("disposition",dropdownval);
		nonConformance.selectDropdownValueinNonconformance("processCode",updatedProcesscode);	
		nonConformance.selectDropdownValueinNonconformance("defectCode","CRACKS - cracks");
		nonConformance.selectDropdownValueinNonconformance("defectLocation","MBU DEFECT LOCATION");
		nonConformance.selectDropdownValueinNonconformance("causeCode","ARL - air leak");
		nonConformance.enterDatainTextField("ncDesc", "Testing");

		clickOnConfigurationButton("Save", "ncPageContainer");	
		nonConformance.insertOrDeleteButton("backward ");
		//clickOn(forwardarrow);		
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		//clickOn(forwardarrow);		
		nonConformance.insertOrDeleteButton("backward ");
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");

		
		
		nonConformance.verifyUserCanEditinWPDStatus("Status",status);
		clickOnConfigurationButton("Save", "ncPageContainer");
		//nonConformance.VerifyreviseddateandUser("presup1","loginid","ndate");
		clickOnButton("Process");
		//clickOn(forwardarrow);
		nonConformance.insertOrDeleteButton("forward ");
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		//clickOn(forwardarrow);	
		nonConformance.insertOrDeleteButton("forward ");
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
	
		clickOnButton("Process");	
		clickOnButton("Process");	
		waitTime(5);
		nonConformance.verifyUserCanEditinWPDStatus("Status",swpd);
		//clickOn(forwardarrow);	
		nonConformance.insertOrDeleteButton("backward ");
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
		//clickOn(forwardarrow);		
		nonConformance.insertOrDeleteButton("backward ");
		//nonConformance.VerifyreviseddateandUser(username,"loginid","ndate");
	
		
		if (nonConformance.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}


  	          }

	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
		

