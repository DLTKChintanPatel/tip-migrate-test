/***
 * [TQ-124][SM_REQN_1610]The Application shall present all data elements based on the associated wireframes and NC Type Parameters fields that are not disabled
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.MasterData;
import iSAFE.GOR;


public class SM_REQN_1610 extends ApplicationKeywords {
	BaseClass obj;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	MasterData masterData;
	
	public SM_REQN_1610(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify fields are enable or disable or not
	 * 
	 */
	public void sM_REQN_1610() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance = new Nonconformance(obj);
		String[] uiConfigCriticalLabelList, uiConfigQuantityLabelList, uiConfigPartLabelList, uiConfigStandardLabelList;
		String[] ncModuleCriticalLabelList, ncModuleQuantityLabelList, ncModulePartLabelList, ncModuleStandardLabelList;
									
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		filterGridColumn("NC Type", "RI");
        nonConformance.clickOnNCListGridRowItem("RI", false);
		clickOnTab("UI Configuration");
		
		uiConfigCriticalLabelList = ncSetup.listOfVisibleLabelsUIConfiguration("CriticalView");
		uiConfigQuantityLabelList = ncSetup.listOfVisibleLabelsUIConfiguration("QuantityView");
		uiConfigPartLabelList = ncSetup.listOfVisibleLabelsUIConfiguration("PartView");
		uiConfigStandardLabelList = ncSetup.listOfVisibleLabelsUIConfiguration("StandardView");
		
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
		nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save", "ncPageContainer");
        nonConformance.clickOnPopupSave();
        
        clickOnTab("Identification");
		
		ncModuleCriticalLabelList = ncSetup.listOfVisibleLabelsNCModule("CriticalView");
		ncModuleQuantityLabelList = ncSetup.listOfVisibleLabelsNCModule("QuantityView");
		ncModulePartLabelList = ncSetup.listOfVisibleLabelsNCModule("PartView");
		ncModuleStandardLabelList = ncSetup.listOfVisibleLabelsNCModule("StandardView");
		
		ncSetup.verifyVisibleListsFromTwoString(uiConfigCriticalLabelList, ncModuleCriticalLabelList);
		ncSetup.verifyVisibleListsFromTwoString(uiConfigQuantityLabelList, ncModuleQuantityLabelList);
		ncSetup.verifyVisibleListsFromTwoString(uiConfigPartLabelList, ncModulePartLabelList);
		ncSetup.verifyVisibleListsFromTwoString(uiConfigStandardLabelList, ncModuleStandardLabelList);
		
		if (nonConformance.testFailure || obj.testFailure || ncSetup.testFailure ) {
			this.testFailure = true;
		}

	}

}
