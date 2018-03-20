package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignSiRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignSiResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.SiInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.SiInitiateResponseDTO;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.SiStdLinesRequestDTO;
import com.tiptech.tipqaservices.dto.SiStdLinesResponseDTO;
import javax.servlet.http.HttpServletRequest;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class SourceInspectionControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";
    private final String expHTTPCode = "500";
    
    private final String testQuerySiList = "testQuerySiList";
    private final String testGetSiList = "testGetSiList";
    private final String testGetSiconfig = "testGetSiconfig";
    private final String testSiCreate = "testSiCreate";
    private final String testGetSIRecord = "testGetSIRecord";
    private final String testGetInspectionRecord = "testGetInspectionRecord";
    private final String testGetSiInitiationParam = "testGetSiInitiationParam";
    private final String testIpInspectionSave = "testIpInspectionSave";
    private final String testReassignSi = "testReassignSi";
    private final String testReassignCorrectiveAction = "testReassignCorrectiveAction";
    private final String testIpInspectionCleanup = "testIpInspectionCleanup";
    private final String testLockAudit = "testLockAudit";
    private final String testUnlockSiInspection = "testUnlockSiInspection";
    private final String testSiInspectionUnlockLogout = "testSiInspectionUnlockLogout";
    private final String testDownloadReport = "testDownloadReport";
    private final String testGetPwAdmin = "testGetPwAdmin";
    
    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";
    
    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>
    
    public SourceInspectionControllerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of querySiList method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testQuerySiList_NullRequest() {
        try {
            //Arrange
            QueryRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiListResponseDTO expResult = null;

            //Act
            SiListResponseDTO result = instance.querySiList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testQuerySiList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQuerySiList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of querySiList method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testQuerySiList_EmptyRequest() {
        try {
            //Arrange
            QueryRequestDTO req = new QueryRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiListResponseDTO result = instance.querySiList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testQuerySiList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQuerySiList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiList method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSiList_NullRequest() {
        try {
            //Arrange
             SiListRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiListResponseDTO expResult = null;

            //Act
            SiListResponseDTO result = instance.getSiList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSiList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiList method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSiList_EmptyRequest() {
        try {
            //Arrange
            SiListRequestDTO req = new SiListRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiListResponseDTO result = instance.getSiList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSiList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiconfig method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSiconfig_NullRequest() {
        try {
            //Arrange
            SiCreateBeginRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiCreateBeginResponseDTO expResult = null;

            //Act
            SiCreateBeginResponseDTO result = instance.getSiconfig(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSiconfig + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiconfig + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiconfig method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSiconfig_EmptyRequest() {
        try {
            //Arrange
            SiCreateBeginRequestDTO req = new SiCreateBeginRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiCreateBeginResponseDTO result = instance.getSiconfig(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSiconfig + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiconfig + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of siCreate method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testSiCreate_NullRequest() {
        try {
            //Arrange
            SiCreateRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiCreateResponseDTO expResult = null;

            //Act
            SiCreateResponseDTO result = instance.siCreate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSiCreate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSiCreate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of siCreate method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testSiCreate_EmptyRequest() {
        try {
            //Arrange
            SiCreateRequestDTO req = new SiCreateRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiCreateResponseDTO result = instance.siCreate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSiCreate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSiCreate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSIRecord method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSIRecord_NullRequest() {
        try {
            //Arrange
            SiRecordsRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiRecordsResponseDTO expResult = null;

            //Act
            SiRecordsResponseDTO result = instance.getSIRecord(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSIRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSIRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSIRecord method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSIRecord_EmptyRequest() {
        try {
            //Arrange
            SiRecordsRequestDTO req = new SiRecordsRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiRecordsResponseDTO result = instance.getSIRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSIRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSIRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getInspectionRecord method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetInspectionRecord_NullRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiIdentificationResponseDTO expResult = null;

            //Act
            SiIdentificationResponseDTO result = instance.getInspectionRecord(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetInspectionRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetInspectionRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getInspectionRecord method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetInspectionRecord_EmptyRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO req = new SiIdentificationRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiIdentificationResponseDTO result = instance.getInspectionRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetInspectionRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetInspectionRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiInitiationParam method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSiInitiationParam_NullRequest() {
        try {
            //Arrange
            SiInitiateRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiInitiateResponseDTO expResult = null;

            //Act
            SiInitiateResponseDTO result = instance.getSiInitiationParam(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSiInitiationParam + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiInitiationParam + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiInitiationParam method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetSiInitiationParam_EmptyRequest() {
        try {
            //Arrange
            SiInitiateRequestDTO req = new SiInitiateRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiInitiateResponseDTO result = instance.getSiInitiationParam(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSiInitiationParam + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiInitiationParam + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionSave method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionSave_NullRequest() {
        try {
            //Arrange
            SaveSourceInspectionRowRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SaveSourceInspectionRowResponseDTO expResult = null;

            //Act
            SaveSourceInspectionRowResponseDTO result = instance.ipInspectionSave(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionSave + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionSave + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionSave method, of class SourceInspectionController.
     */
    @Ignore
    @Test
    public void testIpInspectionSave_EmptyRequest() {
        try {
            //Arrange
            SaveSourceInspectionRowRequestDTO req = new SaveSourceInspectionRowRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SaveSourceInspectionRowResponseDTO result = instance.ipInspectionSave(req);
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionSave + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionSave + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignSi method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testReassignSi_NullRequest() {
        try {
            //Arrange
            ReassignSiRequestDTO request = null;
        SourceInspectionController instance = new SourceInspectionController();
        ReassignSiResponseDTO expResult = null;

            //Act
            ReassignSiResponseDTO result = instance.reassignSi(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReassignSi + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignSi + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignSi method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testReassignSi_EmptyRequest() {
        try {
            //Arrange
            ReassignSiRequestDTO request = new ReassignSiRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            ReassignSiResponseDTO result = instance.reassignSi(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReassignSi + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignSi + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignCorrectiveAction method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testReassignCorrectiveAction_NullRequest() {
        try {
            //Arrange
            SiStdLinesRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiStdLinesResponseDTO expResult = null;

            //Act
            SiStdLinesResponseDTO result = instance.reassignCorrectiveAction(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReassignCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignCorrectiveAction method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testReassignCorrectiveAction_EmptyRequest() {
        try {
            //Arrange
            SiStdLinesRequestDTO req = new SiStdLinesRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiStdLinesResponseDTO result = instance.reassignCorrectiveAction(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReassignCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionCleanup method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionCleanup_NullRequest() {
        try {
            //Arrange
            SaveSourceInspectionRowRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
        SourceInspectionController instance = new SourceInspectionController();
        SaveSourceInspectionRowRequestDTO expResult = null;

            //Act
            SaveSourceInspectionRowRequestDTO result = instance.ipInspectionCleanup(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionCleanup method, of class SourceInspectionController.
     */
    @Ignore
    @Test
    public void testIpInspectionCleanup_EmptyRequest() {
        try {
            //Arrange
            SaveSourceInspectionRowRequestDTO req = new SaveSourceInspectionRowRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SaveSourceInspectionRowRequestDTO result = instance.ipInspectionCleanup(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of lockAudit method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testLockAudit_NullRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO aRequest = null;
        SourceInspectionController instance = new SourceInspectionController();
        RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.lockAudit(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLockAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of lockAudit method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testLockAudit_EmptyRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO aRequest = new SiIdentificationRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            RecordLockingResponseDTO result = instance.lockAudit(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLockAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockSiInspection method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testUnlockSiInspection_NullRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO aRequest = null;
        SourceInspectionController instance = new SourceInspectionController();
        RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.unlockSiInspection(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnlockSiInspection + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockSiInspection + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockSiInspection method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testUnlockSiInspection_EmptyRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO aRequest = new SiIdentificationRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            RecordLockingResponseDTO result = instance.unlockSiInspection(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnlockSiInspection + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockSiInspection + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of siInspectionUnlockLogout method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testSiInspectionUnlockLogout_NullRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
        SourceInspectionController instance = new SourceInspectionController();
        RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.siInspectionUnlockLogout(aRequest, request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSiInspectionUnlockLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSiInspectionUnlockLogout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of siInspectionUnlockLogout method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testSiInspectionUnlockLogout_EmptyRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO aRequest = new SiIdentificationRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            SourceInspectionController instance = new SourceInspectionController();

            //Act
            RecordLockingResponseDTO result = instance.siInspectionUnlockLogout(aRequest, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSiInspectionUnlockLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSiInspectionUnlockLogout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_NullRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        ResponseEntity expResult = null;

            //Act
            ResponseEntity result = instance.downloadReport(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadReport + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_EmptyRequest() {
        try {
            //Arrange
            SiIdentificationRequestDTO req = new SiIdentificationRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            ResponseEntity result = instance.downloadReport(req);
            resultValue = result.getStatusCode().toString();

            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadReport + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPwAdmin method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetPwAdmin_NullRequest() {
        try {
            //Arrange
            pwAdminRequestDTO req = null;
        SourceInspectionController instance = new SourceInspectionController();
        SiPwAdminResponseDTO expResult = null;

            //Act
            SiPwAdminResponseDTO result = instance.getPwAdmin(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPwAdmin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPwAdmin + emptyRequest + testFailed + e);
        }
    }
    
    /**
     * Test of getPwAdmin method, of class SourceInspectionController.
     */
    //@Ignore
    @Test
    public void testGetPwAdmin_EmptyRequest() {
        try {
            //Arrange
            pwAdminRequestDTO req = new pwAdminRequestDTO();
        SourceInspectionController instance = new SourceInspectionController();

            //Act
            SiPwAdminResponseDTO result = instance.getPwAdmin(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPwAdmin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPwAdmin + emptyRequest + testFailed + e);
        }
    }
    
}
