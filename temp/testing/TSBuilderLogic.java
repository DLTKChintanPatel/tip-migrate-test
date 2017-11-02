package testing;

import com.paulhammant.ngwebdriver.NgWebDriver;
import java.util.concurrent.TimeUnit;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

/**
 *
 * @author benh
 * Testing builder logic to be implemented into action scripts
 */
public class TSBuilderLogic {
    
    public static String assertion;
    public static String data;
    public static String control;
    public static String arialabel1;
    public static String arialabel2;
    public static String builder;
    public static String xpathcontrol;
    public static String logoutcontrol;
    public static WebDriver driver;
    public static NgWebDriver ngdriver;
    public static boolean stringcontainsarialabel;
    public static boolean stringcontainsngclick;
    
    public static void main(String[] args) throws InterruptedException {
        
        data="NC00000009"; //this value will be present for the data in the xlsx
        control="Column NC Number, Value "; //This value will be present for the control in the xlsx
        arialabel1=".//*[@aria-label='";
        arialabel2="']";
        builder=arialabel1+control+data+arialabel2;
        System.out.println(builder);
        
        xpathcontrol=".//*[@class='dropdown-toggle']";
        logoutcontrol="[ng-click='vm.logout()']";
        
        System.setProperty("webdriver.chrome.driver", "C:\\Autotest\\Autotest-Web\\Web Drivers\\chromedriver.exe");
        driver=new ChromeDriver();
        ngdriver = new NgWebDriver((JavascriptExecutor) driver);
            
        //driver.manage().timeouts().pageLoadTimeout(10, TimeUnit.SECONDS);
        driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
        driver.get("http://10.0.1.245:8080/TipQAWeb/sqm/");
        driver.manage().window().maximize();
        
        driver.findElement(By.xpath(".//*[@id='name']")).sendKeys("sup");
        driver.findElement(By.xpath(".//*[@id='word']")).sendKeys("sup");
        
        driver.findElement(By.xpath(".//*[@id='login']")).click();
        Thread.sleep(5000);
        
        driver.findElement(By.xpath(".//*[@href='#!/app/nonconformance/nclist']")).click();
        Thread.sleep(2000);
        
        stringcontainsarialabel = arialabel1.contains("aria-label");
        stringcontainsngclick = arialabel1.contains("ng-click");
        
        if (stringcontainsarialabel) {
            builder=arialabel1+control+data+arialabel2;
            
            driver.findElement(By.xpath(builder)).click();
        } else if (stringcontainsngclick) {
            driver.findElement(By.cssSelector(logoutcontrol)).click();
        } else {
            driver.findElement(By.xpath(xpathcontrol)).click();
        }
        
        Thread.sleep(2000);
        
        stringcontainsarialabel = xpathcontrol.contains("aria-label");
        stringcontainsngclick = xpathcontrol.contains("ng-click");
        
        if (stringcontainsarialabel) {
            builder=arialabel1+control+data+arialabel2;
            
            driver.findElement(By.xpath(builder)).click();
        } else if (stringcontainsngclick) {
            driver.findElement(By.cssSelector(logoutcontrol)).click();
        } else {
            driver.findElement(By.xpath(xpathcontrol)).click();
        }
        
        Thread.sleep(2000);
        
        stringcontainsarialabel = logoutcontrol.contains("aria-label");
        stringcontainsngclick = logoutcontrol.contains("ng-click");
        
        if (stringcontainsarialabel) {
            builder=arialabel1+control+data+arialabel2;
            
            driver.findElement(By.xpath(builder)).click();
        } else if (stringcontainsngclick) {
            driver.findElement(By.cssSelector(logoutcontrol)).click();
        } else {
            driver.findElement(By.xpath(xpathcontrol)).click();
        }
    }
}
