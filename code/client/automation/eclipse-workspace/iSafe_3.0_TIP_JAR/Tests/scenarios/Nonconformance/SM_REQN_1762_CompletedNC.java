package scenarios.Nonconformance;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;


public class SM_REQN_1762_CompletedNC extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonconformance;
	
	public SM_REQN_1762_CompletedNC(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	private static final String btn = "Column Chooser#xpath=//div[@id='ncApprovalsGridContainer']//i[@class='dx-icon dx-icon-column-chooser']";

	public void sM_REQN_1762()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");	
		clickOnButton("Find");
		waitTime(5);
		nonconformance.clickOnNonconformanceExistingRow("Status", "CLS", "ncListGridContainer");
		JavascriptExecutor js = (JavascriptExecutor) driver;
		WebElement scrollBar = driver
				.findElement(By.xpath("//a[@title='Approvals']"));
		js.executeScript("arguments[0].scrollIntoView(false);", scrollBar);
		clickOnTab("Identification");
		//nonconformance.navigatedTabCheck("Identification");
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
		//nonconformance.navigatedTabCheck("Discrepancy");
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
		
		
		clickOnTab("Cause / Corrective Action");
		//nonconformance.navigatedTabCheck("Cause / Corrective Action");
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
		//nonconformance.navigatedTabCheck("Disposition");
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
		//nonconformance.navigatedTabCheck("Closure");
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

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if(login_logout.testFailure) {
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
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}
