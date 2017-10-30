/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package testing;

import com.paulhammant.ngwebdriver.NgWebDriver;
import config.Constants;
import java.util.concurrent.TimeUnit;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

/**
 *
 * @author benh
 * Testing object functionality
 */
public class ObjectTesting {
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
        
    
        System.setProperty("webdriver.chrome.driver", "C:\\Autotest\\Autotest-Web\\Web Drivers\\chromedriver.exe");
        driver=new ChromeDriver();
        ngdriver = new NgWebDriver((JavascriptExecutor) driver);
            
        //driver.manage().timeouts().pageLoadTimeout(10, TimeUnit.SECONDS);
        driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
        driver.get(Constants.URL);
        driver.manage().window().maximize();
        
        driver.findElement(By.xpath(".//*[@id='name']")).sendKeys("user1");
        driver.findElement(By.xpath(".//*[@id='word']")).sendKeys("user1");
        
        driver.findElement(By.xpath(".//*[@id='login']")).click();
        Thread.sleep(5000);
        
        driver.findElement(By.xpath(".//*[@href='#!/app/sourceinspection/sourcelist']")).click();
        Thread.sleep(5000);
//        
//        driver.findElement(By.cssSelector("[ui-sref='app.sourceinspection.sourceresults']")).click();
//        Thread.sleep(5000);
//        driver.findElement(By.cssSelector("[ui-sref='app.sourceinspection.sourcelist']")).click();
//        Thread.sleep(5000);
//        driver.findElement(By.cssSelector("[ui-sref='app.sourceinspection.sourceidentification']")).click();

        driver.findElement(By.xpath(".//*[@aria-label='Column RISN, Value 13']")).click();
        Thread.sleep(5000);
        driver.findElement(By.xpath(".//*[text()='Cancel']")).click();
    }
}
