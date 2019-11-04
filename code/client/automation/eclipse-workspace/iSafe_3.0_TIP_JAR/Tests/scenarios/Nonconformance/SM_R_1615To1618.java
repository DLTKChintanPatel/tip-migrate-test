/***
 * [TQ-352][SM_REQN_1615] The Application shall require the portal user to enter serial numbers if the traceability method includes Serial Numbers prior to recording any other traceability method.
 * [TQ-353][SM_REQN_1616] The Application shall require the portal user to enter Lot, Date, Heat Code data by serial number if the traceability method requires both serial numbers and codes.
 * [TQ-354][SM_REQN_1617] The Application shall require the portal user to enter Lot, Date, Heat code data including the qty of each if more than one value exists for the NC and serial numbers are not required.
 * [TQ-355][SM_REQN_1618] The Application shall not allow the portal user to create a NC letter if the required traceability has not been entered on the identification tab functions.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.MasterData;


public class SM_R_1615To1618 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	MasterData masterData;
	
	public SM_R_1615To1618(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify Create/update a Part Number by enabling the Trace By options for Serial Number, Lot, Date and Heat Code checkbox and Check
	 * whether they are automatically checked or not while creating NC
	 * Verify When the traceability method requires both Serial Numbers and codes, confirm that the Portal user would be required to enter the Lot, Date, Heat Code data by Serial number.
	 * Verify the Portal user would not be required to enter serial numbers when the Item Master Traceability method for Serial numbers is not enabled
	 */
	public void sM_R_1615To1618() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		masterData = new MasterData(obj);
		
		// ------ Requirement of SM_REQN_1615------
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Item Master");
		clickOnTab("Query");
		masterData.typePartNumber("TESTING001");
		nonConformance.clickOnQueryOkButton();
		waitForLoadingSpinner();
		clickOnTab("Part Number");
		masterData.selectTraceByCheckBox("SerialNumber");
		masterData.deselectTraceByCheckBox("LotCode");
		masterData.deselectTraceByCheckBox("DateCode");
		masterData.deselectTraceByCheckBox("HeatCode");
		nonConformance.clickOnSaveButton();


		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "5");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "5");
		ncSetup.typeInputLabel("Part Number", "PartView", "TESTING001");

		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "5");
		
		// ------ Requirement of SM_REQN_1616 ------
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Item Master");
		clickOnTab("Query");
		masterData.typePartNumber("TESTING001");
		nonConformance.clickOnQueryOkButton();
		waitForLoadingSpinner();
		clickOnTab("Part Number");
		masterData.selectTraceByCheckBox("SerialNumber");
		masterData.selectTraceByCheckBox("LotCode");
		masterData.selectTraceByCheckBox("DateCode");
		masterData.selectTraceByCheckBox("HeatCode");
		nonConformance.clickOnSaveButton();
		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "2");
		ncSetup.typeInputLabel("Nonconforming", "QuantityView", "2");
		ncSetup.typeInputLabel("Part Number", "PartView", "TESTING001");
		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();

		// ------ [TQ-353][SM_REQN_1616] ------
		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "1");
		nonConformance.okButtonClickAddSerialNumber();
		nonConformance.addLotHeatDateNumber("2", "1");
		nonConformance.addLotHeatDateNumber("3", "1");
		nonConformance.addLotHeatDateNumber("4", "1");			
		nonConformance.okButtonClickLotHeatDateCode();	
		
		// ------ Requirement of SM_REQN_1618 ------
		clickOnTab("Identification");
		nonConformance.clickOnAdd_RemoveButton();
		nonConformance.addSerialNumber("startSerialNum", "1", "endSerialNum", "1");
		nonConformance.okButtonClickLotHeatDateCode();
		
		clickOnTab("Discrepancy");
		nonConformance.clickOnAddLetterButton();
		nonConformance.clickOnSaveButton();
		
		// ------ Requirement of SM_REQN_1617 and [TQ-354][SM_REQN_1617] ------
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Item Master");
		clickOnTab("Query");
		masterData.typePartNumber("TESTING001");
		nonConformance.clickOnQueryOkButton();
		waitForLoadingSpinner();
		clickOnTab("Part Number");
		masterData.deselectTraceByCheckBox("SerialNumber");
		masterData.selectTraceByCheckBox("LotCode");
		masterData.selectTraceByCheckBox("DateCode");
		masterData.selectTraceByCheckBox("HeatCode");
		nonConformance.clickOnSaveButton();
		
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(" Nonconformance ");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		ncSetup.typeInputLabel("Lot", "QuantityView", "1");
		ncSetup.typeInputLabel("Part Number", "PartView", "TESTING001");
		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
					
		nonConformance.addBtnOfLotHeatDateNumber();
		nonConformance.addLotHeatDateNumber("1", "1");
		nonConformance.addLotHeatDateNumber("2", "1");
		nonConformance.addLotHeatDateNumber("3", "1");
				
		nonConformance.okButtonClickLotHeatDateCode();

		//Revert back
		reLogin();
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Item Master");
		clickOnTab("Query");
		masterData.typePartNumber("TESTING001");
		nonConformance.clickOnQueryOkButton();
		waitForLoadingSpinner();
		clickOnTab("Part Number");
		masterData.deselectTraceByCheckBox("SerialNumber");
		masterData.deselectTraceByCheckBox("LotCode");
		masterData.deselectTraceByCheckBox("DateCode");
		masterData.deselectTraceByCheckBox("HeatCode");
		nonConformance.clickOnSaveButton();

		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
