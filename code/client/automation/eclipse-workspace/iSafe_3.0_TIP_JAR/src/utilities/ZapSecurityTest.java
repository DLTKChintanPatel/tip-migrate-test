package utilities;

import java.io.File;
import net.continuumsecurity.proxy.ProxyException;
import org.apache.commons.io.FileUtils;
import net.continuumsecurity.proxy.ScanningProxy;
import net.continuumsecurity.proxy.Spider;
import net.continuumsecurity.proxy.ZAProxyScanner;

import static utilities.Common.getConfigProperty;
import static utilities.Common.writeToLogFile;
import automationFramework.GenericKeywords;

public class ZapSecurityTest {
    /*
     * Provide details about ZAP Proxy
     */
    public static final String ZAP_PROXYHOST = getConfigProperty("ZapProxyHost");
    public static final int ZAP_PROXYPORT = Integer.parseInt(getConfigProperty("ZapProxyPort"));
    private static final String BASE_URL = getConfigProperty("BaseURL");
    private static final String ZAP_APIKEY = null;
    private final static String MEDIUM = "MEDIUM";
    private final static String HIGH = "HIGH";
    private static ScanningProxy zapScanner;
    private Spider zapSpider;
    static int alertCount;
    /* Provide scan policy names */
    private final static String[] policyNames =
            {"directory-browsing","cross-site-scripting",
                    "sql-injection","path-traversal","remote-file-inclusion",
                    "server-side-include","script-active-scan-rules",
                    "server-side-code-injection","external-redirect",
                    "crlf-injection"};

    /*
     * Method to configure ZAP scanner, API client and perform User Registration
     */
    public void zapSetUp()
    {
        /* Configure ZAP Scanner */
        zapScanner = new ZAProxyScanner(ZAP_PROXYHOST, ZAP_PROXYPORT, ZAP_APIKEY);
        writeToLogFile("INFO", "Started a new session: Scanner");
        /* Create ZAP API client */
        zapSpider=(Spider) zapScanner;
        writeToLogFile("INFO", "Created client to ZAP API");
    }

    /*
     * Method to Start ZAP new session
     */
    public static void cleanZapScanner(){
        try {
            zapScanner = new ZAProxyScanner(ZAP_PROXYHOST, ZAP_PROXYPORT, ZAP_APIKEY);
            zapScanner.clear();
            writeToLogFile("INFO", "Cleared ZAP session");
        } catch (ProxyException e) {
            e.printStackTrace();
            writeToLogFile("ERROR", "Failed to clear ZAP session");
        }
    }

    /*
     * Method to specify the strength for the ZAP Scanner as High, Medium, or Low
     */
    public void setAlert_AttackStrength()
    {
        for (String ZapPolicyName : policyNames)
        {
            String ids = activateZapPolicy(ZapPolicyName);
            for (String id : ids.split(",")) {
                zapScanner.setScannerAlertThreshold(id,MEDIUM);
                zapScanner.setScannerAttackStrength(id,HIGH);
            }
        }
    }

    /*
     * Method to configure the ZAP Scanner for specified security policies and enable the scanner
     */
    private String activateZapPolicy(String policyName)
    {
        String scannerIds = null;
        /* Compare the security policies and specify scannerIds (these scannerIds are standard) */
        switch (policyName.toLowerCase()) {
            case "directory-browsing":
                scannerIds = "0";
                break;
            case "cross-site-scripting":
                scannerIds = "40012,40014,40016,40017";
                break;
            case "sql-injection":
                scannerIds = "40018";
                break;
            case "path-traversal":
                scannerIds = "6";
                break;
            case "remote-file-inclusion":
                scannerIds = "7";
                break;
            case "server-side-include":
                scannerIds = "40009";
                break;
            case "script-active-scan-rules":
                scannerIds = "50000";
                break;
            case "server-side-code-injection":
                scannerIds = "90019";
                break;
            case "remote-os-command-injection":
                scannerIds = "90020";
                break;
            case "external-redirect":
                scannerIds = "20019";
                break;
            case "crlf-injection":
                scannerIds = "40003";
                break;
            case "source-code-disclosure":
                scannerIds = "42,10045,20017";
                break;
            case "shell-shock":
                scannerIds = "10048";
                break;
            case "remote-code-execution":
                scannerIds = "20018";
                break;
            case "ldap-injection":
                scannerIds = "40015";
                break;
            case "xpath-injection":
                scannerIds = "90021";
                break;
            case "xml-external-entity":
                scannerIds = "90023";
                break;
            case "padding-oracle":
                scannerIds = "90024";
                break;
            case "el-injection":
                scannerIds = "90025";
                break;
            case "insecure-http-methods":
                scannerIds = "90028";
                break;
            case "parameter-pollution":
                scannerIds = "20014";
                break;
            default : throw new RuntimeException("No policy found for: "+policyName);
        }
        zapScanner.setEnableScanners(scannerIds, true);
        return scannerIds;
    }

    /*
     * Method to configure spider settings, execute ZAP spider, log the progress and found URLs
     */
    public void spiderScanWithZap()
    {
        writeToLogFile("INFO", "Spider scan is started");
        /* Configure spider settings */
//        zapSpider.excludeFromSpider("https://accounts.google.com");      //Exclude URL from spider scan
        zapSpider.setThreadCount(5);
        zapSpider.setMaxDepth(5);
        zapSpider.setPostForms(false);
        /* Execute the ZAP spider */
        zapSpider.spider(BASE_URL);

        int currentSpiderID = zapSpider.getLastSpiderScanId();
        int progressPercent  = 0;
        while (progressPercent < 100) {
            progressPercent = zapSpider.getSpiderProgress(currentSpiderID);
            writeToLogFile("INFO", "Spider is " + progressPercent + "% complete.");
            try
            {
                Thread.sleep(1000);
            }
            catch (InterruptedException e)
            {
                e.printStackTrace();
            }
        }
        /* Log the found URLs after spider */
        for (String url : zapSpider.getSpiderResults(currentSpiderID)) {
            writeToLogFile("INFO", "Found URL after spider: "+url);
        }
        writeToLogFile("INFO", "Spider scan is ended");
    }

    /*
     * Method to execute active scan and log the progress
     */
    public void activeScanWithZap()
    {
        writeToLogFile("INFO", "Scanning started");
        /* Execute the ZAP scanner */
        zapScanner.scan(BASE_URL);
        int currentScanId = zapScanner.getLastScannerScanId();
        int progressPercent  = 0;
        while (progressPercent < 100) {
            progressPercent = zapScanner.getScanProgress(currentScanId);
            writeToLogFile("INFO", "Scan is " + progressPercent + "% complete.");
            try
            {
                Thread.sleep(1000);
            }
            catch (InterruptedException e)
            {
                e.printStackTrace();
            }
        }
        writeToLogFile("INFO", "Scanning ended");
    }

    /*
     * Run ZAP Security Test
     */
    public static void runZapSecurityTest(){
        writeToLogFile("INFO", "=============== Started ZAP Security Testing ===============");
        try {
            ZapSecurityTest zapSecurityTest = new ZapSecurityTest();
            zapSecurityTest.zapSetUp();
            zapSecurityTest.spiderScanWithZap();
            zapSecurityTest.setAlert_AttackStrength();
            zapSecurityTest.activeScanWithZap();
            writeToLogFile("INFO", "ZAP Security Testing is Completed");
            /* Generate ZAP Security Test Report */
            alertCount = zapScanner.getAlertsCount();
            writeToLogFile("INFO", "Total Alert Count: "+alertCount);
            FileUtils.writeByteArrayToFile(new File(GenericKeywords.outputDirectory+"/ZAP_Report_"+GenericKeywords.timeStamp+".html"), zapScanner.getHtmlReport());
        } catch (Exception e) {
            e.printStackTrace();
            writeToLogFile("ERROR", "Failed to run ZAP Security Test");
        }
        writeToLogFile("INFO", "=============== Ended ZAP Security Testing ===============");
    }
}
