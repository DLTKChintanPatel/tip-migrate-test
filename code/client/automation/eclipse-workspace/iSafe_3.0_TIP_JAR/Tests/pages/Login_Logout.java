package pages;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

import DataCreation.pages.LoginID_Tabs;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Login_Logout extends ApplicationKeywords{
	BaseClass obj;

	public Login_Logout(BaseClass obj){
		super(obj);
		this.obj = obj;
	}

	private static final String txt_username = "This is the username for LoginPage#id=loginid";
	private static final String txt_password = "This is the password for LoginPage#id=pwd";
	private static final String btn_login = "This is the login button for sign page#id=login";

	private static final String login_logo="This is the home Page#xpath=//img[@alt='logo']";
	private static final String side_menu_bar_locator = "Side menu bar locator#xpath=//ul[@id='sideBarMenu']/descendant::span[text()='Master Data']";

	public void enterUsername(String username){

		typeIn(txt_username, username);
	}

	public void enterPassword(String password){
		typeIn(txt_password, password);
	}

	public void clickOnLogin(){
		clickOn(btn_login);
	}

	public void Login(String username, String password) {
		try {
			testStepInfo("Login");
			typeIn(txt_username, username);
			typeIn(txt_password, password);
			clickOn(btn_login);
			waitForElementToBeVisible(side_menu_bar_locator, 180);
			if(isElementPresent(login_logo)) {
				testStepPassed("Login Sucessful");
			}
			else {
				testStepFailed("Login Failed");
			}
		}
		catch(Exception e) {
			testStepFailed("Login functionality failed.ERRROR :"+e.getMessage());

		}

	}


	public void UpdatedLogin(String username, String password,int numberofLogintoCreate) {
		try {
			LoginID_Tabs loginID_Tabs = new LoginID_Tabs(obj);
			typeIn(txt_username, username);
			typeIn(txt_password, password);
			clickOn(btn_login);
			if(isElementPresent(login_logo)) {
				testStepPassed("Login Sucessful");
				loginID_Tabs.autoLogin_MultiGenerationv2(numberofLogintoCreate,"NewLogin");
			}
			else {
				testStepInfo("Login Failed , Creating a new User Login");
				loginID_Tabs.autoLogin_MultiGeneration(numberofLogintoCreate,"NewLogin");
			}
		}
		catch(Exception e) {
			testStepFailed("Login functionality failed.ERRROR :"+e.getMessage());

		}

	}

	public void UpdatedwithoutemailLogin(String username, String password,int numberofLogintoCreate) {
		try {
			LoginID_Tabs loginID_Tabs = new LoginID_Tabs(obj);
			typeIn(txt_username, username);
			typeIn(txt_password, password);
			clickOn(btn_login);
			if(isElementPresent(login_logo)) {
				testStepPassed("Login Sucessful");
				loginID_Tabs.autoLogin_MultiGenerationwithoutEmailv2(numberofLogintoCreate,"NewLoginwithoutMailID");
			}
			else {
				testStepInfo("Login Failed , Creating a new User Login");
				loginID_Tabs.autoLogin_MultiGenerationwithoutEmail(numberofLogintoCreate,"NewLoginwithoutMailID");
			}
		}
		catch(Exception e) {
			testStepFailed("Login functionality failed.ERRROR :"+e.getMessage());

		}

	}

	public void logout() {
		try {
			testStepInfo("Logout");
			selectFromSettingsDropDown("Logout");
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :"+e.getMessage());
			e.printStackTrace();
		}

	}

}
