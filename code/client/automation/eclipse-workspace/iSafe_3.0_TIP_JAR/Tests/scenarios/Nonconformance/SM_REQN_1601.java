/***
 * [TQ-117][SM_REQN_1601] The Application shall populate the Part Number, Part Revision, Commodity Code, End Use Part/Model Number, Part Criticality, Moisture Sensitivity, manufacturer, buyer fields associated to the PO Number/Line Number/release number combination populated
 * as read only fields
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1601 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	boolean isVisible;
	
	public SM_REQN_1601(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify Date field is a read only field for NC creation.
	 * 
	 */
	public void sM_REQN_1601() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		String ncType = "RI";

		//Lock 'Part Revision' field from 'NC Type Setup'
		testStepInfo("===[Start] Lock 'Part Revision' field from 'NC Type Setup'===");
		clickOnSideTab(GOR.nonconformanceMenu);
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		clickOnGridRow(NC_Type_Setup.divIDncTypeListGridContainer,ncType,false); //Clickable item is not first item in the grid
		clickOnTab(NC_Type_Setup.UIConfigurationTab);
		ncSetup.SelectLabelUIConfigurationMIcons(NC_Type_Setup.partRevisionField,NC_Type_Setup.lockIcon);
		clickOnConfigurationButton(NC_Type_Setup.saveButton,NC_Type_Setup.divIDPageContent);
		testStepInfo("===[End] Lock 'Part Revision' field from 'NC Type Setup'===");
							
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		
		//Part Number is enabled so provide value
		ncSetup.typeInputLabel("Part Number","PartView", "SKG001");
		clickOnConfigurationButton("Save","ncPageContainer");
		ncSetup.warningkOk();
		
		//Part Revision is read only field get value
		nonConformance.isReadOnly("ncPnRev", "Part Revision");
		ncSetup.existingFieldValue("Part Revision", "PartView");
		
		//Commodity Code is enabled so provide value
		ncSetup.typeInputLabel("Commodity Code","PartView", "456");
		
		//End Use Part/Model Number is enabled so provide value
		ncSetup.typeInputLabel("End Use Part/Model Number","PartView", "789");

		isVisible = nonConformance.isSpecificInputFieldVisible("Part Criticality", 5);
		assertEquals(isVisible, true, "Part Criticality dropdown field should visible");

		//Moisture Sensitivity is read only field get value
		nonConformance.isReadOnly("mslLevel", "Moisture Sensitivity");
		ncSetup.existingFieldValue("Moisture Sensitivity", "PartView");
		
		//Manufacturer is enabled so provide value
		ncSetup.typeInputLabel("Manufacturer","StandardView", "1");
		
		//Buyer is enabled so provide value
		ncSetup.typeInputLabel("Buyer","StandardView", "1");
		
		//PO Number/Line Number/release number is enabled so provide value
		ncSetup.typeInputLabel("PO Number","CriticalView", 	"1");
		
		
		ncSetup.typeInputLabel("Lot","QuantityView", "1");		
		clickOnConfigurationButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		
		//Revert back of Lock 'Part Revision' field from 'NC Type Setup'
		testStepInfo("===[Start] Unlock 'Part Revision' field from 'NC Type Setup'===");
		reLogin();
		clickOnSideTab(GOR.nonconformanceMenu);
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		clickOnGridRow(NC_Type_Setup.divIDncTypeListGridContainer,ncType,false); //Clickable item is not first item in the grid
		clickOnTab(NC_Type_Setup.UIConfigurationTab);
		ncSetup.deSelectLabelUIConfigurationMIcons(NC_Type_Setup.partRevisionField,NC_Type_Setup.lockIcon);
		clickOnConfigurationButton(NC_Type_Setup.saveButton,NC_Type_Setup.divIDPageContent);
		testStepInfo("===[End] Unlock 'Part Revision' field from 'NC Type Setup'===");

		if (nonConformance.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}
	}
}
