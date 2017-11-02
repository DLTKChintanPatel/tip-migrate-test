package testing;

import com.paulhammant.ngwebdriver.ByAngular;
import com.paulhammant.ngwebdriver.NgWebDriver;
import static config.ActionKeywords.driver;
import static config.ActionKeywords.ngdriver;
import config.Constants;
import static executionEngine.DriverScript.OR;
import java.util.concurrent.TimeUnit;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.chrome.ChromeDriver;
import static org.testng.Assert.assertEquals;

/**
 *
 * @author benh
 * Testing Login/Logout as well as Verifying data in a grid cell
 */
public class TSGridVerifyAndLogin {
    
    public static String assertion;
    public static String data;
    public static String control;
    public static String arialabel1;
    public static String arialabel2;
    public static String builder;
    
    public static void main(String[] args) throws InterruptedException {
        
        
        data="NC00000009";
        control="Column NC Number, Value ";
        arialabel1=".//*[@aria-label='";
        arialabel2="']";
        builder=arialabel1+control+data+arialabel2;
        System.out.println(builder);
        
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
        //ngdriver.waitForAngularRequestsToFinish();
        driver.findElement(By.xpath(".//*[@href='#!/app/nonconformance/nclist']")).click();
        Thread.sleep(2000);
       //ngdriver.waitForAngularRequestsToFinish();
        assertion = driver.findElement(By.xpath(builder)).getText();

        System.out.println("The text that was returned is : " + assertion);
        
        driver.findElement(By.xpath(".//*[@class='dropdown-toggle']")).click();
        Thread.sleep(2000);
        //driver.findElement(By.xpath(".//*[ng-click='vm.logout()']")).click();
        //driver.findElement(ByAngular.cssContainingText(".ng-click", "vm.logout()")).click();
        driver.findElement(By.cssSelector("[ng-click='vm.logout()']")).click();
        //assertEquals("NC00000009", driver.findElement(ByAngular.cssContainingText("[aria-label=\"Column NC Number, Value NC00000009\]", searchText)));
        //driver.findElement(ByAngular.cssContainingText(".dx-item-content.dx-list-item-content", "NC00000016")).click();
        //Thread.sleep(2000);
        //driver.findElement(ByAngular.cssContainingText(".dx-popup-bottom", "OK"));
        
        //driver.quit();
        
    }
}
