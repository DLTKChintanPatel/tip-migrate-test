package iSAFE;


public class GOR 
{
	public static final String ifm_iFrame = "IFrame#xpath=//iframe[contains(@id,'iframe')]";
	public static final String btn_refreshHomePageTab = "Refresh home page#xpath=//div[@title='Refresh tab']";
	public static final String ifm_iFrameOfAddToFavorites = "IFrame#xpath=//iframe[contains(@id,'floating_iframe')]";
	public static final String txt_addToCartResultsMessage = "Add to cart result message#xpath=//td[@id='tdMessageWindowMessage']";
	public static final String ifm_supplierWebsite = "Grainger iFrame #xpath=//iframe[@name='IFrameControl_Supplier_Website']";
	public static final String lbl_siteHeaderText = "Site Header#classname=SiteHeaderText";
	public static final String ele_messageWindow = "Message window#id=tdMessageWindowMessage";
	public static final String ele_options = "Options#xpath=//ul[@class='dropdown-menu dropdown-menu-default multi-level']//li//a";
	public static final String btn_settings="Settings Button#xpath=//a[@id='dropdownAnchor']";
	//Display View
	public static final String img_DisplaylistView = "Displayed list view icon#xpath=//img[contains(@description,'List Display')]";
	public static final String img_DisplayThumbnailView = "Displayed list view icon#xpath=//img[contains(@description,'Thumbnail Display')]";
	public static final String tableHeader = "Table Header Xpath#xpath=//div[@class='dx-datagrid-headers']//tr//td";
	public static final String loadingSpin="Loading spinner locator#xpath=//div[text()='Loading...']";
	public static final String saveButton = "Save#xpath=//div[@class='div-display-inline']/button[text()='Save']";
	public static final String txt_username = "This is the username for LoginPage#id=loginid";
	public static final String txt_password = "This is the password for LoginPage#id=pwd";
	public static final String btn_login = "This is the login button for sign page#id=login";
	public static final String side_menu_bar_locator = "Side menu bar locator#xpath=//ul[@id='sideBarMenu']/descendant::span[text()='Master Data']";
	public static final String login_logo="This is the home Page#xpath=//img[@alt='logo']";


	// [Start]: Menu Items
	public static final String masterDataMenu = "Master Data";
	public static final String accessControlMenu = "Access Control";
	public static final String auditManagementMenu = "Audit Management";
	public static final String correctiveActionMenu = "Corrective Action";
	public static final String complaintHandlingMenu = "Complaint Handling";
	public static final String documentManagementMenu = "Document Management";
	public static final String gageToolManagementMenu = "Gage/Tool Management";
	public static final String inProcessInspectionMenu = "In-Process Inspection";
	public static final String nonconformanceMenu = "Nonconformance";
	public static final String receivingInspectionMenu = "Receiving Inspection";
	public static final String serializedTestInspectionMenu = "Serialized Test & Inspection";
	public static final String statisticalProcessControl = "Statistical Process Control";
	public static final String supplierManagementMenu = "Supplier Management";
	public static final String trainingManagementMenu = "Training Management";
	public static final String temperatureControlledMaterialMenu = "Temperature Controlled Material";
	public static final String shopFloorExecutionMenu = "Shop Floor Execution";
	// [End]: Menu Items


	// [Start]: Master Data module submenu
	// [Start]: Code Maintenance
	public static final String actionSubMenu = "Action";
	public static final String binLocationSubMenu = "Bin Location";
	public static final String causeCodeSubMenu = "Cause Code";
	public static final String commodityCodeSubMenu = "Commodity Code";
	public static final String complaintCodeSubMenu = "Complaint Code";
	public static final String correctiveActionSubMenu = "Corrective Action";
	public static final String criteriaClassificationSubMenu = "Criteria Classification";
	public static final String criteriaStatusSubMenu = "Criteria Status";
	public static final String defectCodeSubMenu = "Defect Code";
	public static final String defectLocationSubMenu = "Defect Location";
	public static final String designAuthoritySubMenu = "Design Authority";
	public static final String factoryCodeSubMenu = "Factory Code";
	public static final String findingCodeSubMenu = "Finding Code";
	public static final String fracasIdentifierSubMenu = "FRACAS Identifier";
	public static final String locationCodeSubMenu = "Location Code";
	public static final String machineCodeSubMenu = "Machine Code";
	public static final String partCriticalityCodeSubMenu = "Part Criticality Code";
	public static final String partGroupSubMenu = "Part Group";
	public static final String planningApprovalTypeSubMenu = "Planning Approval Type";
	public static final String planningTypeSubMenu = "Planning Type";
	public static final String processCodeSubMenu = "Process Code";
	public static final String productGroupSubMenu = "Product Group";
	public static final String productSubgroupSubMenu = "Product Subgroup";
	public static final String programCodeSubMenu = "Program Code";
	// [End]: Code Maintenance

	// [Start]: Data Relations
	public static final String defectLocationToDefectSubMenu = "Defect Location to Defect";
	// [End]: Data Relations
	// [End]: Master Data module submenu


	// [Start]: Access Control module submenu
	// [Start]: Process
	public static final String loginIDSubMenu="Login Id";
	public static final String menuItemAccessSubMenu="Menu Item Access";
	// [End]: Process

	// [Start]: Code Maintenance
	public static final String securityGroupSubMenu = "Security Group";
	public static final String approvalGroupSubMenu = "Approval Group";
	public static final String countryCodeSubMenu = "Country Code";
	public static final String departmentSubMenu = "Department";
	public static final String exportClassificationSubMenu = "Export Classification";
	public static final String exportLicenseSubMenu = "Export License";
	public static final String acJobCodeSubMenu = "Job Code";
	public static final String acPersonnelClassSubMenu = "Personnel Class";
	public static final String acPersonnelTypeSubMenu = "Personnel Type";
	public static final String subscriptionIdentifierSubMenu = "Subscription Identifier";
	public static final String titleOccupationSubMenu = "Title/Occupation";
	public static final String workShiftSubMenu = "Work Shift";
	// [End]: Code Maintenance
	// [End]: Access Control module submenu


	// [Start]: Audit Management module submenu
	// [Start]: Code Maintenance
	public static final String auditObjectiveCommentsSubMenu = "Audit Objective Comments";
	public static final String passOrFailCodeSubMenu = "Pass or Fail Code";
	// [End]: Code Maintenance
	// [End]: Audit Management module submenu


	// [Start]: Corrective Action module submenu
	// [Start]: Code Maintenance
	public static final String caCategorySubMenu = "Category";
	public static final String humanFactorCategorySubMenu = "Human Factor Category";
	public static final String aiskAssessmentLevelSubMenu = "Risk Assessment Level";
	// [End]: Code Maintenance
	// [End]: Corrective Action module submenu


	// [Start]: Complaint Handling module submenu
	// [Start]: Code Maintenance
	public static final String costWorkTypeSubMenu = "Cost / Work Type";
	public static final String customerTypeSubMenu = "Customer Type";
	public static final String environmentSubMenu = "Environment";
	public static final String eventLocationSubMenu = "Event Location";
	public static final String manufacturerSiteSubMenu = "Manufacturer Site";
	public static final String sourceCodeSubMenu = "Source Code";
	// [End]: Code Maintenance
	// [End]: Complaint Handling module submenu


	// [Start]: Document Management module submenu
	// [Start]: Code Maintenance
	public static final String dMCategorySubMenu = "DM Category";
	public static final String keywordSubMenu = "Keyword";
	public static final String dmtaskCodeSubMenu = "Task Code";
	// [End]: Code Maintenance
	// [End]: Document Management module submenu


	// [Start]: Gage/Tool Management module submenu
	// [Start]: Code Maintenance
	public static final String assetCategorySubMenu = "Asset Category";
	public static final String assetClassificationSubMenu = "Asset Classification";
	public static final String assetCriticalityCodeSubMenu = "Asset Criticality Code";
	public static final String assetLimitationSubMenu = "Asset Limitation";
	public static final String assetStatusSubMenu = "Asset Status";
	public static final String federalSupplyClassificationSubMenu = "Federal Supply Classification";
	public static final String federalSupplyCodeSubMenu = "Federal Supply Code";
	public static final String industrialSecurityClassificationSubMenu = "Industrial Security Classification";
	public static final String intervalTypeSubMenu = "Interval Type";
	public static final String procedureCodeSubMenu = "Procedure Code";
	public static final String repairSubMenu = "Repair";
	public static final String stockRoomSubMenu = "Stock Room";
	public static final String stockRoomLocationSubMenu = "Stock Room Location";
	// [End]: Code Maintenance
	// [End]: Gage/Tool Management module submenu


	// [Start]: In-Process Inspection module submenu
	// [End]: In-Process Inspection module submenu


	// [Start]: Nonconformance module submenu
	// [Start]: Code Maintenance
	public static final String ncTypeSubMenu = "NC Type";
	public static final String dispositionCodeSubMenu = "Disposition Code";
	public static final String standardClosureSubMenu = "Standard Closure";
	public static final String standardDispositionSubMenu = "Standard Disposition";
	public static final String ncTaskCodeSubMenu = "Task Code";
	// [End]: Code Maintenance
	// [End]: Nonconformance module submenu


	// [Start]: Receiving Inspection module submenu
	// [Start]: Process
	public static final String receivingInspectionSubMenu = "Receiving Inspection";
	// [End]: Process

	// [Start]: Code Maintenance
	public static final String clauseSubMenu = "Clause";
	// [Start]: Code Maintenance
	// [End]: Receiving Inspection module submenu


	// [Start]: Serialized Test & Inspection module submenu
	// [Start]: Code Maintenance
	public static final String specificInstructionsSubMenu = "Specific Instructions";
	// [End]: Code Maintenance
	// [End]: Serialized Test & Inspection module submenu


	// [Start]: Statistical Process Control module submenu
	// [End]: Statistical Process Control module submenu


	// [Start]: Supplier Management module submenu
	// [Start]: Code Maintenance
	public static final String capabilityCodeSubMenu = "Capability Code";
	public static final String qualitativeIndicatorSubMenu = "Qualitative Indicator";
	public static final String supplierTypeSubMenu = "Supplier Type";
	public static final String supplierStatusSubMenu = "Supplier Status";
	public static final String surveyApprovalClassSubMenu = "Survey Approval Class";
	// [End]: Code Maintenance
	// [End]: Supplier Management module submenu


	//[Start]: Training Management module submenu
	public static final String jobCodeSubMenu = "Job Code";
	public static final String personnelClassSubMenu = "Personnel Class";
	public static final String personnelTypeSubMenu = "Personnel Type";
	public static final String skillClassificationSubMenu = "Skill Classification";
	public static final String surveyFollowupFrequencySubMenu = "Survey Follow-up Frequency";
	public static final String trainingMethodSubMenu = "Training Method";
	public static final String trainingRoomSetupSubMenu = "Training Room Setup";
	public static final String trainingTypeSubMenu = "Training Type";
	//[End]: Training Management module submenu


	// [Start]: Temperature Controlled Material module submenu
	// [Start]: Code Maintenance
	public static final String allocationStatusSubMenu = "Allocation Status";
	public static final String inventoryStatusSubMenu = "Inventory Status";
	// [End]: Code Maintenance
	// [End]: Temperature Controlled Material submenu

	// [Start]: Shop Floor Execution module submenu
	// [Start]: Code Maintenance
	public static final String operationCodeSubMenu = "Operation Code";
	public static final String sfe_specificInstructionsSubMenu = "Specific Instructions";
	public static final String sfeWorkOrderPrioritySubMenu = "SFE Work Order Priority";
	// [End]: Code Maintenance
	// [End]: Shop Floor Execution submenu

}
