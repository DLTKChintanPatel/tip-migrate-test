package pages;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class Login_Logout extends ApplicationKeywords{

	public Login_Logout(BaseClass obj){
		super(obj);
	}
	
	private static final String txt_username = "This is the username for LoginPage#id=loginid";
	private static final String txt_password = "This is the password for LoginPage#id=pwd";
	private static final String btn_login = "This is the login button for sign page#id=login";
	
	private static final String login_logo="This is the home Page#xpath=//img[@alt='logo']";
	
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
			typeIn(txt_username, username);
			typeIn(txt_password, password);
			clickOn(btn_login);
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
	
	public void logout() {
		try {
			selectFromSettingsDropDown("Logout");
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :"+e.getMessage());
			e.printStackTrace();
		}
		
	}
	
}
