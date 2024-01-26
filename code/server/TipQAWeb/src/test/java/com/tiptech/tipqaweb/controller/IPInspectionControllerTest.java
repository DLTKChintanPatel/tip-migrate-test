// LINT_TAG FDBBDC25154526FF32B4244C6E99870264475393E13488DDB803E2D3CA12A2DF
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqaservices.dto.DeleteInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListResponseDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionResponseDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageSaveResponseDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

import org.junit.Ignore;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class IPInspectionControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testIpInspection = "testIpInspection";
    private final String testIpInspectionMemoText = "testIpInspectionMemoText";
    private final String testIpInspectionInstructionsList = "testIpInspectionInstructionsList";
    private final String testIpInspectionDelete = "testIpInspectionDelete";
    private final String testIpInspectionSave = "testIpInspectionSave";
    private final String testIpInspectionCleanup = "testIpInspectionCleanup";
    private final String testUnlockInspection = "testUnlockInspection";
    private final String testIpInspectionInsertCommonCriteria = "testIpInspectionInsertCommonCriteria";
    private final String testIpSaveTool = "testIpSaveTool";
    private final String testIpDeleteTool = "testIpDeleteTool";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>


    public IPInspectionControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of ipInspection method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspection() {
        try {
            //Arrange
            InspectionListingRequestDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            InspectionResponseDTO expResult = null;

            //Act
            InspectionResponseDTO result = instance.ipInspection(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspection + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspection + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspection method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspection_EmptyRequest() {
        try {
            //Arrange
            InspectionListingRequestDTO req = new InspectionListingRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            InspectionResponseDTO result = instance.ipInspection(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspection + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspection + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionMemoText method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionMemoText() {
        try {
            //Arrange
            InspectionMemoRequestDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            MemoResponseDTO expResult = null;

            //Act
            MemoResponseDTO result = instance.ipInspectionMemoText(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionMemoText + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionMemoText + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionMemoText method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionMemoText_EmptyRequest() {
        try {
            //Arrange
            InspectionMemoRequestDTO req = new InspectionMemoRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            MemoResponseDTO result = instance.ipInspectionMemoText(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionMemoText + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionMemoText + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionInstructionsList method, of class
     * IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionInstructionsList() {
        try {
            //Arrange
            IPInstructionsListRequestDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            IPInstructionsListResponseDTO expResult = null;

            //Act
            IPInstructionsListResponseDTO result = instance.ipInspectionInstructionsList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionInstructionsList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionInstructionsList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionInstructionsList method, of class
     * IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionInstructionsList_EmptyRequest() {
        try {
            //Arrange
            IPInstructionsListRequestDTO req = new IPInstructionsListRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            IPInstructionsListResponseDTO result = instance.ipInspectionInstructionsList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionInstructionsList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionInstructionsList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionDelete method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionDelete() {
        try {
            //Arrange
            DeleteInspectionRowRequestDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            DeleteInspectionRowRequestDTO expResult = null;

            //Act
            DeleteInspectionRowRequestDTO result = instance.ipInspectionDelete(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionDelete + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionDelete + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionDelete method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionDelete_EmptyRequest() {
        try {
            //Arrange
            DeleteInspectionRowRequestDTO req = new DeleteInspectionRowRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            DeleteInspectionRowRequestDTO result = instance.ipInspectionDelete(req);
            //resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionDelete + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionDelete + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionSave method, of class IPInspectionController.
     */
    @Ignore
    @Test
    public void testIpInspectionSave() {
        try {
            //Arrange
            SaveInspectionRowRequestDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            SaveInspectionRowRequestDTO expResult = null;

            //Act
            SaveInspectionRowRequestDTO result = instance.ipInspectionSave(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionSave + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionSave + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionSave method, of class IPInspectionController.
     */
    @Ignore
    @Test
    public void testIpInspectionSave_EmptyRequest() {
        try {
            //Arrange
            SaveInspectionRowRequestDTO req = new SaveInspectionRowRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            SaveInspectionRowRequestDTO result = instance.ipInspectionSave(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionSave + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionSave + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionCleanup method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionCleanup() {
        try {
            //Arrange
            SaveInspectionRowRequestDTO req = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            IPInspectionController instance = new IPInspectionController();
            SaveInspectionRowRequestDTO expResult = null;

            //Act
            SaveInspectionRowRequestDTO result = instance.ipInspectionCleanup(req, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionCleanup method, of class IPInspectionController.
     */
    @Ignore
    @Test
    public void testIpInspectionCleanup_EmptyRequest() {
        try {
            //Arrange
            SaveInspectionRowRequestDTO req = new SaveInspectionRowRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            IPInspectionController instance = new IPInspectionController();

            //Act
            SaveInspectionRowRequestDTO result = instance.ipInspectionCleanup(req, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockInspection method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testUnlockInspection() {
        try {
            //Arrange
            SaveInspectionRowRequestDTO aRequest = null;
            IPInspectionController instance = new IPInspectionController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.unlockInspection(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnlockInspection + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockInspection + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockInspection method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testUnlockInspection_EmptyRequest() {
        try {
            //Arrange
            SaveInspectionRowRequestDTO aRequest = new SaveInspectionRowRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            RecordLockingResponseDTO result = instance.unlockInspection(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnlockInspection + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockInspection + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionInsertCommonCriteria method, of class
     * IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionInsertCommonCriteria() {
        try {
            //Arrange
            InsertCommonCriteriaRequestDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            InsertCommonCriteriaResponseDTO expResult = null;

            //Act
            InsertCommonCriteriaResponseDTO result = instance.ipInspectionInsertCommonCriteria(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpInspectionInsertCommonCriteria + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionInsertCommonCriteria + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipInspectionInsertCommonCriteria method, of class
     * IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpInspectionInsertCommonCriteria_EmptyRequest() {
        try {
            //Arrange
            InsertCommonCriteriaRequestDTO req = new InsertCommonCriteriaRequestDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            InsertCommonCriteriaResponseDTO result = instance.ipInspectionInsertCommonCriteria(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpInspectionInsertCommonCriteria + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpInspectionInsertCommonCriteria + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipSaveTool method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpSaveTool() {
        try {
            //Arrange
            IpToolUsageDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            IpToolUsageSaveResponseDTO expResult = null;

            //Act
            IpToolUsageSaveResponseDTO result = instance.ipSaveTool(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpSaveTool + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpSaveTool + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipSaveTool method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpSaveTool_EmptyRequest() {
        try {
            //Arrange
            IpToolUsageDTO req = new IpToolUsageDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            IpToolUsageSaveResponseDTO result = instance.ipSaveTool(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpSaveTool + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpSaveTool + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ipDeleteTool method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpDeleteTool() {
        try {
            //Arrange
            IpToolUsageDTO req = null;
            IPInspectionController instance = new IPInspectionController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.ipDeleteTool(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testIpDeleteTool + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpDeleteTool + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ipDeleteTool method, of class IPInspectionController.
     */
    //@Ignore
    @Test
    public void testIpDeleteTool_EmptyRequest() {
        try {
            //Arrange
            IpToolUsageDTO req = new IpToolUsageDTO();
            IPInspectionController instance = new IPInspectionController();

            //Act
            BaseDTO result = instance.ipDeleteTool(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIpDeleteTool + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIpDeleteTool + emptyRequest + testFailed + e);
        }
    }

}
