package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.QueryPage;


public class SM_REQN_1762_CompletedNC extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;
	QueryPage queryPage;
	
	public SM_REQN_1762_CompletedNC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	
	public void sM_REQN_1762()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		queryPage = new QueryPage(obj);

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails("LogIn Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");	
		queryPage.selectDropdownValueinSuppilerManagement("-3","NC Status");
		queryPage.selectDropdownValueinSuppilerManagement("-2","Contained in List");
		queryPage.selectDescriptionDropDownForSRCategory("CLS");
		clickOnButton("Find");
		clickOnGridRow(Nonconformance.divIDNCListGrid, Nonconformance.clsStatus, true);
		clickOnTab("Identification");
		testStepInfo("Identification Tab Fields");
		nonconformance.verifyTextareaFieldsDisabled("ncSummary");
		nonconformance.verifyFieldsDisabled("workOrder");
		nonconformance.verifyFieldsDisabled("ncPo");
		nonconformance.verifyFieldsDisabled("ncLn");
		nonconformance.verifyFieldsDisabled("releaseNum");
		nonconformance.verifyFieldsDisabled("ncSupplier");
		nonconformance.verifyFieldsDisabled("workSupervisor");
		nonconformance.verifyFieldsDisabled("ncSupPn");
		nonconformance.verifyFieldsDisabled("mfgPartNumber");
		nonconformance.verifyFieldsDisabled("operationCode");
		nonconformance.verifyFieldsDisabled("stepOrder");
		nonconformance.verifyFieldsDisabled("stepOrderSub");
		nonconformance.verifyFieldsDisabled("workCenter");
		nonconformance.verifyFieldsDisabled("ncInspector");
		nonconformance.verifyFieldsDisabled("ncDateCreat");
		nonconformance.verifyFieldsDisabled("dueDate");
		nonconformance.verifySelectFieldsDisabled("ncDocumentPriority");
		nonconformance.verifySelectFieldsDisabled("siteCode");
		nonconformance.verifyFieldsDisabled("ncLotQty");
		nonconformance.verifyFieldsDisabled("ncQtyInsp");
		nonconformance.verifyFieldsDisabled("ncQtyNc");
		nonconformance.verifyFieldsDisabled("ncPn");
		nonconformance.verifyFieldsDisabled("ncPnDesc");
		nonconformance.verifyFieldsDisabled("ncPnRev");
		nonconformance.verifyFieldsDisabled("ncCommodity");
		nonconformance.verifyFieldsDisabled("ncModelNumber");
		nonconformance.verifySelectFieldsDisabled("ncPartCriticality");
		nonconformance.verifyFieldsDisabled("partFamily");
		nonconformance.verifyFieldsDisabled("mslLevel");
		nonconformance.verifyFieldsDisabled("unitOfMeasure");
		nonconformance.verifyFieldsDisabled("productGroup");
		nonconformance.verifyFieldsDisabled("productSubgroup");
		nonconformance.verifyFieldsDisabled("ncEndItemSn");
		nonconformance.verifyFieldsDisabled("customerNcnumber");
		nonconformance.verifyFieldsDisabled("ncReferenceDoc");
		nonconformance.verifyFieldsDisabled("manufacturer");
		nonconformance.verifyFieldsDisabled("ncContract");
		nonconformance.verifyFieldsDisabled("ncProject");
		nonconformance.verifyFieldsDisabled("ncPriority");
		nonconformance.verifyFieldsDisabled("salesOrderNumber");
		nonconformance.verifyFieldsDisabled("salesOrderLineNumber");
		nonconformance.verifySelectFieldsDisabled("fracasIdentifier");
		nonconformance.verifyFieldsDisabled("ncFactoryCode");
		nonconformance.verifyFieldsDisabled("gtCommRefNum");
		nonconformance.verifyFieldsDisabled("binLocationCode");
		nonconformance.verifyFieldsDisabled("ncFailChain");
		nonconformance.verifyFieldsDisabled("ncFailChainLvl");
		nonconformance.verifyFieldsDisabled("modLinkFrom");
		nonconformance.verifyFieldsDisabled("modLinkSn");
		nonconformance.verifyFieldsDisabled("dmDocRev");
		nonconformance.verifyFieldsDisabled("originatingWorkOrder");
		
		clickOnTab("Discrepancy");
		testStepInfo("Discrepancy Tab Fields");
		nonconformance.verifyFieldsDisabled("ncLetter");
		nonconformance.verifyFieldsDisabled("letterHighest");
		nonconformance.verifySelectFieldsDisabled("defectCode");
		nonconformance.verifyFieldsDisabled("lineQty");
		nonconformance.verifyFieldsDisabled("defectQty");
		nonconformance.verifySelectFieldsDisabled("disposition");
		nonconformance.verifySelectFieldsDisabled("defectLocation");
		nonconformance.verifySelectFieldsDisabled("causeCode");
		nonconformance.verifySelectFieldsDisabled("processCode");
		nonconformance.verifyFieldsDisabled("canumber");
		nonconformance.verifyFieldsDisabled("loginid");
		nonconformance.verifyFieldsDisabled("ndate");
		nonconformance.verifyTextareaFieldsDisabled("ncDesc");
		nonconformance.verifyTextareaFieldsDisabled("ncInvestigation");
		
		clickOnTab("Cause/Corrective Action");
		testStepInfo("Cause / Corrective Action Tab Fields");
		nonconformance.verifyFieldsDisabled("ncLetter");
		nonconformance.verifyFieldsDisabled("letterHighest");
		nonconformance.verifyFieldsDisabled("loginId");
		nonconformance.verifyFieldsDisabled("ndate");
		nonconformance.verifySelectFieldsDisabled("caCode");
		nonconformance.verifySelectFieldsDisabled("corrCode");
		nonconformance.verifySelectFieldsDisabled("subtierSupplier");
		nonconformance.verifyTextareaFieldsDisabled("causeDescription");
		nonconformance.verifyTextareaFieldsDisabled("correctiveActionDescription");
		
		clickOnTab("Disposition");
		testStepInfo("Disposition Tab Fields");
		nonconformance.verifyFieldsDisabled("letterAndLine");
		nonconformance.verifyFieldsDisabled("letterHighest");
		nonconformance.verifyFieldsDisabled("loginId");
		nonconformance.verifyFieldsDisabled("ndate");
		nonconformance.verifyFieldsDisabled("lineQty");
		nonconformance.verifyFieldsDisabled("costOfQuality");
		nonconformance.verifySelectFieldsDisabled("subtierSupplier");
		nonconformance.verifySelectFieldsDisabled("disposition");
		nonconformance.verifySelectFieldsDisabled("causeCode");
		nonconformance.verifyFieldsDisabled("dispPn");
		nonconformance.verifyFieldsDisabled("dispPnSn");
		nonconformance.verifyFieldsDisabled("referenceDesignator");
		nonconformance.verifyTextareaFieldsDisabled("dispDescription");
		nonconformance.verifyTextareaFieldsDisabled("ncInvestigation");
				
		clickOnTab("Closure");
		testStepInfo("Closure Tab Fields");
		nonconformance.verifyFieldsDisabled("letterAndLine");
		nonconformance.verifyFieldsDisabled("letterHighest");
		nonconformance.verifyFieldsDisabled("loginId");
		nonconformance.verifyFieldsDisabled("ndate");
		nonconformance.verifyFieldsDisabled("lineQty");
		nonconformance.verifyFieldsDisabled("physicalQty");
		nonconformance.verifyTextareaFieldsDisabled("clsCommentsText");
		
		if(accessControl.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}
