package config;

import com.paulhammant.ngwebdriver.ByAngular;
import com.paulhammant.ngwebdriver.NgWebDriver;
import java.util.concurrent.TimeUnit;

import static executionEngine.DriverScript.OR;
import config.ObjectMap;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.ie.InternetExplorerDriver;

import executionEngine.DriverScript;
import java.util.List;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.testng.Assert;

//import utility.Log;

/**
 * ActionKeywords is a public class used to execute Selenium Actions
 * 
 * @author Ben Holewinski
 */
public class ActionKeywords {
	
    /**
     *
     */
    public static WebDriver driver;
    public static NgWebDriver ngdriver;
    public static ObjectMap objmap;
    
			
    /**
     * Looks at Data Parameter and makes a determination of which Web Browser
     * to launch.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws java.lang.Exception
     */
    public static void openBrowser(String object,String data) throws Exception{		
            //Log.info("Opening Browser");
        try{				
            switch (data) {
                case "Mozilla":
                    System.setProperty("webdriver.gecko.driver", "C:\\Autotest\\Autotest-Web\\Web Drivers\\geckodriver.exe");
                    driver=new FirefoxDriver();
                    ngdriver = new NgWebDriver((JavascriptExecutor) driver);
                    //Log.info("Mozilla browser started");				
                    break;
                case "IE":
                    System.setProperty("webdriver.ie.driver", "C:\\Autotest\\Autotest-Web\\Web Drivers\\IEDriverServer.exe");
                    driver=new InternetExplorerDriver();
                    ngdriver = new NgWebDriver((JavascriptExecutor) driver);
                    //Log.info("IE browser started");
                    break;
                case "Chrome":
                    System.setProperty("webdriver.chrome.driver", "C:\\Autotest\\Autotest-Web\\Web Drivers\\chromedriver.exe");
                    driver=new ChromeDriver();
                    //ngdriver = new NgWebDriver((JavascriptExecutor) driver);
                    //Log.info("Chrome browser started");
                    break;
                case "Edge":
                    //System.setProperty edge driver
                    //driver=new EdgeDriver();
                    //Log.info("Edge browser started");
                    break;
                default:
                    break;
            }

            int implicitWaitTime=(10);
            driver.manage().timeouts().implicitlyWait(implicitWaitTime, TimeUnit.SECONDS);
        }catch (Exception e){
            //Log.info("Not able to open the Browser --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }
	
    /**
     * Launches the Web Application from the Constants.URL located in the
     * config package and maximizes the web page.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws java.lang.Exception
     */
    public static void navigate(String object, String data)throws Exception{
        try{
            //Log.info("Navigating to URL");
            driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
            driver.get(Constants.URL);
            driver.manage().window().maximize();
        }catch(Exception e){
            //Log.info("Not able to navigate --- " + e.getMessage());
            DriverScript.bResult = false;
            }
        }

    /**
     * Grabs the object from the Object Repository (OR) and executes
     * a Selenium click command
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws java.lang.Exception
     */
    public static void click(String object, String data) throws Exception{
        try{
            //Log.info("Clicking on Webelement "+ object);
            WebElement we;
            objmap = new ObjectMap();
            we = driver.findElement(objmap.getLocator(object, data));

            we.click();

            //driver.findElement(By.xpath(OR.getProperty(object))).click();
         }catch(Exception e){
            //Log.error("Not able to click --- " + e.getMessage());
            System.out.println(e);
            DriverScript.bResult = false;
        }
    }

    /**
     * Grabs the object from the Object Repository (OR) and executes
     * a Selenium sendKeys command using the String Data
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws java.lang.Exception
     */
    public static void input(String object, String data) throws Exception{
        try{
            //Log.info("Entering the text in " + object);
            WebElement we;
            objmap = new ObjectMap();
            we = driver.findElement(objmap.getLocator(object, data));

            we.sendKeys(data);

            //driver.findElement(By.xpath(OR.getProperty(object))).sendKeys(data);
         }catch(Exception e){
            //Log.error("Not able to Enter UserName --- " + e.getMessage());
            System.out.println(e);
            DriverScript.bResult = false;
        }
    }

    /**
     * Executes an Assert to ensure a text value is correct.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void assertText(String object, String data) throws Exception{
        try{
            //Log.info("Checking text");

            WebElement we;
            objmap = new ObjectMap();
            we = driver.findElement(objmap.getLocator(object, data));

            String actualtext = we.getText();
            //String actualtext = we.getAttribute("value");
            //String control = we.toString();
            //System.out.println("The control is: " + control + " the value is: " + actualtext);
            //Log.info("Checking text of "+ object + " " + ascertain);
            //System.out.println("The String Equals: " + actualtext);
            Assert.assertEquals(actualtext, data);
         }catch(Exception e){
            //Log.error("Exception failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }catch(AssertionError e) {
            //Log.error("Assert failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }

    /**
     * Executes an Assert to ensure a text value is correct.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void assertElementNotPresent(String object, String data) throws Exception{
        try{
            //Log.info("Checking text");

            objmap = new ObjectMap();
            List<WebElement> we = driver.findElements(objmap.getLocator(object, data));
            Assert.assertEquals(we.size(), 0);
            //Assert.assertEquals(0, elements.size());

            //Assert.assertEquals(actualtext, data);
         }catch(Exception e){
            //Log.error("Exception failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }catch(AssertionError e) {
            //Log.error("Assert failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }

    /**
     * Executes an Assert to ensure a text value is correct.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void assertElementPresent(String object, String data) throws Exception{
        try{
            //Log.info("Assert Element Present");

            WebElement we;
            objmap = new ObjectMap();
            we = driver.findElement(objmap.getLocator(object, data));

            Assert.assertEquals(true, we.isDisplayed());
         }catch(Exception e){
            //Log.error("Exception failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }catch(AssertionError e) {
            //Log.error("Assert failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }

    /**
     * Executes a 5 second wait command
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void waitLong(String object, String data) throws Exception{
        try{
            //Log.info("Wait for 5 seconds");
            Thread.sleep(5000);
         }catch(Exception e){
            //Log.error("Not able to Wait --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }

    /**
     * Executes a 2 second wait command
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void waitShort(String object, String data) throws Exception{
        try{
            //Log.info("Wait for 5 seconds");
            Thread.sleep(2000);
         }catch(Exception e){
            //Log.error("Not able to Wait --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }

    /**
     * Executes a Selenium quit command.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void closeBrowser(String object, String data) throws Exception{
        try{
            //Log.info("Closing the browser");
            driver.quit();
         }catch(Exception e){
            //Log.error("Not able to Close the Browser --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }


    /**
     * Executes an Assert to ensure a text value is correct.
     * 
     * @param object is a Page Object pulled from Test Steps
     * @param data is a Data String pulled from Test Steps
     * @throws Exception 
     */
    public static void assertGrid(String object, String data) throws Exception{
        try{
            //Log.info("Checking Grid Text");
            String[] split = data.split(",");

            //for (int i=0; i<split.length; i++) {
            //    System.out.println(split[i] + " is the value");
            //}

            String sRow = split[0];
            String sCol = split[1];
            String assertvalue = split[2];

            String actualtext = driver.findElement(By.xpath(OR.getProperty(object) + "/table/tbody/tr[" + sRow + "]/td[" + sCol + "]")).getText();

            System.out.println("The String Equals: " + actualtext);
            Assert.assertEquals(actualtext, assertvalue);

            driver.findElement(ByAngular.model("string")).click();
         }catch(Exception e){
            //Log.error("Assert failed --- " + e.getMessage());
            DriverScript.bResult = false;
        }
    }

}