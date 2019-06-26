package DataCreation.pages;

import java.io.File;
import java.io.FileOutputStream;
import java.util.List;
import java.util.Properties;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;

public class LoginID_Tabs extends ApplicationKeywords{
	BaseClass obj; 
	
	public LoginID_Tabs(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void loginTab_FieldEntry(String label,String labelValue) {
		//id = reporting
		try {
			String field = " "+label+ " #xpath=//div[@id='reporting']//label[text()='"+label+"']/../following-sibling::div[1]/input";
			//div[@id='reporting']//label[text()='Login ID']/../following-sibling::div[contains(@style,'padding-left: 0;')][2]
			//driver.findElement(By.xpath("//div[@id='reporting']//label[text()='"+label+"']/../following-sibling::div[1]")).isDisplayed();
			if(isElementDisplayed(field))
			{
				clickOn(field);
				typeIn(field,labelValue);
			}
			else
			{
				testStepFailed("Element not Found");

			}
		}
		catch (Exception e) {
			// TODO: handle exception
			e.getMessage();
		}
	}

	public void popupEntries(String FieldLabelName,String FieldValue) {
		try {
			String fields =""+FieldLabelName+ " #xpath=//label[text()='"+FieldLabelName+"']/../following-sibling::div[1]/input";
			typeIn(fields, FieldValue);
			testStepPassed("Successfully Entered the Value "+FieldValue+" in the "+FieldLabelName+" Field");
		}catch (Exception e) {
			testStepFailed("Failed to Enter the "+FieldLabelName+" Value");
		}
	}

	public void popupMessageVerification(String messageContent)
	{
		try {
			String msg = "Popup Message #xpath=//div[@id='pageContent']//div[@id='successUpdate']//div[normalize-space()='"+messageContent+"']";
			if(isElementDisplayed(msg))
			{
				testStepPassed("Popup Message is Verified as Excepted "+messageContent);
			}else
			{
				testStepFailed("Popup Message is Mismatched");
			}
		} catch (Exception e) {
			// TODO: handle exception
			testStepFailed("Popup Message Failed");
		}
	}

	public String autoLogin_Generation()
	{
		String time = null;
		try
		{
			AccessControl ac;
			LoginID_Tabs loginTabs;
			SupplierManagement sManagement;

			ac = new AccessControl(obj);
			loginTabs = new LoginID_Tabs(obj);
			sManagement = new SupplierManagement(obj);
			login("admin", "admin");
			clickOnSideTab("Access Control");
			clickOnModalTab("Login ID");
			clickOnConfigurationButton("New", "pageContent");
		    time = timeStampdd_HH_MM();
			time = "u_"+time+"";
			//ac.enterQueryDetails("Login ID", "time");
			loginTabs.loginTab_FieldEntry("Login ID", time);
			loginTabs.loginTab_FieldEntry("Email", "automation@indiumsoft.com");
			loginTabs.checkAllBoxforLoginCreation("Receive Document Assignment Emails from Module");
			//clickOnConfigurationButton("Save", "pageContent");
			clickOnTab("Security Group List");
			clickOnConfigurationButton("New", "reporting");
			clickOnButton("Query");
			sManagement.singleClickOnSuppilerMasterExistingRow("Security Group", "SUPERUSER", "securityGroupFindFormGridContainer");
			ac.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
			clickOnConfigurationButton("Save", "pageContent");
			loginTabs.popupEntries("Enter Your Password", "admin");
			loginTabs.popupEntries("New Password", time);
			loginTabs.popupEntries("Re-enter Password", time);
			// Comment : Ok particular for Security GroupList

			ac.clickOnOkButtonForFindProject("modifyPassword","Ok");
			waitTime(3);
			loginTabs.popupMessageVerification("Password has been successfully changed.");
			ac.clickOnOkButtonForFindProject("successUpdate","Ok");
			
			////
			Properties properties = new Properties();
			File file = new File("./config/AutoLoginCreatedDetails.properties");
			FileOutputStream fileOut = new FileOutputStream(file, true);
			String NewLogin_ID = time;
			properties.setProperty("NewLogin_ID-" +0, NewLogin_ID);
			properties.store(fileOut, "TestData");
			String NewLogin_Value = getLoginfromPropertyFile();
			System.out.println(NewLogin_Value);
			fileOut.close();
			if(loginTabs.testFailure) {
				this.testFailure = true;
			}
			
		}
		catch (Exception e) {
			testStepFailed("Failed to Create a User Login");
		}
		return time;
		
	}
	
	public void checkAllBoxforLoginCreation(String labelName)
	{
		try
		{
		List<WebElement> row = driver.findElements(By.xpath("//div[@id='reporting']//label[text()='"+labelName+"']/../div"));
		int rowSize = row.size();
		for(int i = 1 ; i<=rowSize ; i++)
		{
			List<WebElement> element = driver.findElements(By.xpath("//div[@id='reporting']//label[text()='"+labelName+"']/../div["+i+"]/div/div"));
			int listSize = element.size();
			for(WebElement newelement : element )
			{
				newelement.click();
			}
		}
		}
		catch (Exception e) {
			testStepFailed("Failed to check the CheckBox while Creating the New Login-ID");
		}
		
		
	}
	
	public String autoLogin_MultiGeneration(int newLoginCount,String newLoginKeyName)
	{
		boolean status = false;
		String time = null;
		AccessControl ac;
		LoginID_Tabs loginTabs;
		SupplierManagement sManagement;

		ac = new AccessControl(obj);
		loginTabs = new LoginID_Tabs(obj);
		sManagement = new SupplierManagement(obj);
		
		try
		{		
			for(int i=1;i<=newLoginCount;i++)
			{
				if(i==1 || status==true) {
					login("admin", "admin");
					}
			
			clickOnSideTab("Access Control");
			clickOnModalTab("Login ID");
			clickOnConfigurationButton("New", "pageContent");
		    time = timeStampdd_HH_MM();
			time = "u"+time+"";
			System.out.println(time);
			//ac.enterQueryDetails("Login ID", "time");
			loginTabs.loginTab_FieldEntry("Login ID", time);
			loginTabs.loginTab_FieldEntry("Email", "automation@indiumsoft.com");
			loginTabs.checkAllBoxforLoginCreation("Receive Document Assignment Emails from Module");
			//clickOnConfigurationButton("Save", "pageContent");
			clickOnTab("Security Group List");
			clickOnConfigurationButton("New", "reporting");
			clickOnButton("Query");
			sManagement.singleClickOnSuppilerMasterExistingRow("Security Group", "SUPERUSER", "securityGroupFindFormGridContainer");
			ac.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
			clickOnConfigurationButton("Save", "pageContent");
			loginTabs.popupEntries("Enter Your Password", "admin");
			loginTabs.popupEntries("New Password", time);
			loginTabs.popupEntries("Re-enter Password", time);
			// Comment : Ok particular for Security GroupList

			ac.clickOnOkButtonForFindProject("modifyPassword","Ok");
			waitTime(3);
			loginTabs.popupMessageVerification("Password has been successfully changed.");
			ac.clickOnOkButtonForFindProject("successUpdate","Ok");
			
			////
			Properties properties = new Properties();
			File file = new File("./config/AutoLoginCreatedDetails.properties");
			FileOutputStream fileOut = new FileOutputStream(file,true);
			String NewLogin_ID = time;
			properties.setProperty(newLoginKeyName+i+"", NewLogin_ID);
			properties.store(fileOut, "New Logins");
			properties.put(newLoginKeyName+i+"", NewLogin_ID);
			fileOut.close();
			String NewLogin_Value = properties.getProperty(newLoginKeyName+i+"");
			System.out.println(NewLogin_Value);
			if(i>=1 && i<newLoginCount) {
			logout();
		    status = true;
			}
			}
			if(loginTabs.testFailure) {
				this.testFailure = true;
			}
			
		}
		
		catch (Exception e) {
			testStepFailed("Failed to Create a User Login");
		}
		return time;
		
	}
	
	public String autoLogin_MultiGenerationwithoutEmail(int newLoginCount,String newLoginKeyName)
	{
		boolean status = false;
		String time = null;
		AccessControl ac;
		LoginID_Tabs loginTabs;
		SupplierManagement sManagement;

		ac = new AccessControl(obj);
		loginTabs = new LoginID_Tabs(obj);
		sManagement = new SupplierManagement(obj);
		
		try
		{		
			for(int i=1;i<=newLoginCount;i++)
			{
				if(i==1 || status==true) {
					login("admin", "admin");
					}
			
			clickOnSideTab("Access Control");
			clickOnModalTab("Login ID");
			clickOnConfigurationButton("New", "pageContent");
		    time = timeStampdd_HH_MM();
			time = "u"+time+"";
			System.out.println(time);
			//ac.enterQueryDetails("Login ID", "time");
			loginTabs.loginTab_FieldEntry("Login ID", time);
			//loginTabs.loginTab_FieldEntry("Email", "automation@indiumsoft.com");
			//loginTabs.checkAllBoxforLoginCreation("Receive Document Assignment Emails from Module");
			//clickOnConfigurationButton("Save", "pageContent");
			clickOnTab("Security Group List");
			clickOnConfigurationButton("New", "reporting");
			clickOnButton("Query");
			sManagement.singleClickOnSuppilerMasterExistingRow("Security Group", "SUPERUSER", "securityGroupFindFormGridContainer");
			ac.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
			clickOnConfigurationButton("Save", "pageContent");
			loginTabs.popupEntries("Enter Your Password", "admin");
			loginTabs.popupEntries("New Password", time);
			loginTabs.popupEntries("Re-enter Password", time);
			// Comment : Ok particular for Security GroupList

			ac.clickOnOkButtonForFindProject("modifyPassword","Ok");
			waitTime(3);
			loginTabs.popupMessageVerification("Password has been successfully changed.");
			ac.clickOnOkButtonForFindProject("successUpdate","Ok");
			
			////
			Properties properties = new Properties();
			File file = new File("./config/AutoLoginCreatedDetails.properties");
			FileOutputStream fileOut = new FileOutputStream(file,true);
			String NewLogin_ID = time;
			properties.setProperty(newLoginKeyName+i+"", NewLogin_ID);
			properties.store(fileOut, "New Logins");
			properties.put(newLoginKeyName+i+"", NewLogin_ID);
			fileOut.close();
			String NewLogin_Value = properties.getProperty(newLoginKeyName+i+"");
			System.out.println(NewLogin_Value);
			if(i>=1 && i<newLoginCount) {
			logout();
		    status = true;
			}
			}
			if(loginTabs.testFailure) {
				this.testFailure = true;
			}
			
		}
		
		catch (Exception e) {
			testStepFailed("Failed to Create a User Login without Email");
		}
		return time;
		
	}
	

	
	public String autoLogin_MultiGenerationv2(int newLoginCount,String newLoginKeyName)
	{
		boolean status = false;
		String time = null;
		AccessControl ac;
		LoginID_Tabs loginTabs;
		SupplierManagement sManagement;

		ac = new AccessControl(obj);
		loginTabs = new LoginID_Tabs(obj);
		sManagement = new SupplierManagement(obj);
		
		try
		{		
			for(int i=1;i<=newLoginCount;i++)
			{
				if(status==true) {
					login("admin", "admin");
					}
			
			clickOnSideTab("Access Control");
			clickOnModalTab("Login ID");
			clickOnConfigurationButton("New", "pageContent");
		    time = timeStampdd_HH_MM();
			time = "u"+time+"";
			System.out.println(time);
			//ac.enterQueryDetails("Login ID", "time");
			loginTabs.loginTab_FieldEntry("Login ID", time);
			loginTabs.loginTab_FieldEntry("Email", "automation@indiumsoft.com");
			loginTabs.checkAllBoxforLoginCreation("Receive Document Assignment Emails from Module");
			//clickOnConfigurationButton("Save", "pageContent");
			clickOnTab("Security Group List");
			clickOnConfigurationButton("New", "reporting");
			clickOnButton("Query");
			sManagement.singleClickOnSuppilerMasterExistingRow("Security Group", "SUPERUSER", "securityGroupFindFormGridContainer");
			ac.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
			clickOnConfigurationButton("Save", "pageContent");
			loginTabs.popupEntries("Enter Your Password", "admin");
			loginTabs.popupEntries("New Password", time);
			loginTabs.popupEntries("Re-enter Password", time);
			// Comment : Ok particular for Security GroupList

			ac.clickOnOkButtonForFindProject("modifyPassword","Ok");
			waitTime(3);
			loginTabs.popupMessageVerification("Password has been successfully changed.");
			ac.clickOnOkButtonForFindProject("successUpdate","Ok");
			
			////
			Properties properties = new Properties();
			File file = new File("./config/AutoLoginCreatedDetails.properties");
			FileOutputStream fileOut = new FileOutputStream(file,true);
			String NewLogin_ID = time;
			properties.setProperty(newLoginKeyName+i+"", NewLogin_ID);
			properties.store(fileOut, "New Logins");
			properties.put(newLoginKeyName+i+"", NewLogin_ID);
			fileOut.close();
			String NewLogin_Value = properties.getProperty(newLoginKeyName+i+"");
			System.out.println(NewLogin_Value);
			if(i>=1 && i<newLoginCount) {
			logout();
		    status = true;
			}
			}
			if(loginTabs.testFailure) {
				this.testFailure = true;
			}
			
		}
		
		catch (Exception e) {
			testStepFailed("Failed to Create a User Login");
		}
		return time;
	}
	
	public String autoLogin_MultiGenerationwithoutEmailv2(int newLoginCount,String newLoginKeyName)
	{
		boolean status = false;
		String time = null;
		AccessControl ac;
		LoginID_Tabs loginTabs;
		SupplierManagement sManagement;

		ac = new AccessControl(obj);
		loginTabs = new LoginID_Tabs(obj);
		sManagement = new SupplierManagement(obj);
		
		try
		{		
			for(int i=1;i<=newLoginCount;i++)
			{
				if(i==1 || status==true) {
					login("admin", "admin");
					}
			
			clickOnSideTab("Access Control");
			clickOnModalTab("Login ID");
			clickOnConfigurationButton("New", "pageContent");
		    time = timeStampdd_HH_MM();
			time = "u"+time+"";
			System.out.println(time);
			//ac.enterQueryDetails("Login ID", "time");
			loginTabs.loginTab_FieldEntry("Login ID", time);
			//loginTabs.loginTab_FieldEntry("Email", "automation@indiumsoft.com");
			//loginTabs.checkAllBoxforLoginCreation("Receive Document Assignment Emails from Module");
			//clickOnConfigurationButton("Save", "pageContent");
			clickOnTab("Security Group List");
			clickOnConfigurationButton("New", "reporting");
			clickOnButton("Query");
			sManagement.singleClickOnSuppilerMasterExistingRow("Security Group", "SUPERUSER", "securityGroupFindFormGridContainer");
			ac.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
			clickOnConfigurationButton("Save", "pageContent");
			loginTabs.popupEntries("Enter Your Password", "admin");
			loginTabs.popupEntries("New Password", time);
			loginTabs.popupEntries("Re-enter Password", time);
			// Comment : Ok particular for Security GroupList

			ac.clickOnOkButtonForFindProject("modifyPassword","Ok");
			waitTime(3);
			loginTabs.popupMessageVerification("Password has been successfully changed.");
			ac.clickOnOkButtonForFindProject("successUpdate","Ok");
			
			////
			Properties properties = new Properties();
			File file = new File("./config/AutoLoginCreatedDetails.properties");
			FileOutputStream fileOut = new FileOutputStream(file,true);
			String NewLogin_ID = time;
			properties.setProperty(newLoginKeyName+i+"", NewLogin_ID);
			properties.store(fileOut, "New Logins");
			properties.put(newLoginKeyName+i+"", NewLogin_ID);
			fileOut.close();
			String NewLogin_Value = properties.getProperty(newLoginKeyName+i+"");
			System.out.println(NewLogin_Value);
			if(i>=1 && i<newLoginCount) {
			logout();
		    status = true;
			}
			}
			if(loginTabs.testFailure) {
				this.testFailure = true;
			}
			
		}
		
		catch (Exception e) {
			testStepFailed("Failed to Create a User Login without Email");
		}
		return time;
		
	}
	

	
}
