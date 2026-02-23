// LINT_TAG 43915A513BF91D442D187B000C80876662407CD8C867C2B3A5F391EA730766F0
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.DispositionCodeResponseDTO;
import com.tiptech.tipqaservices.dto.GDefectCodeFromProcessCodeAndDefLocRequestDTO;
import com.tiptech.tipqaservices.dto.GDefectCodesListDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcReportRequestDTO;
import com.tiptech.tipqaservices.dto.NcSerialClsListDTO;
import com.tiptech.tipqaservices.dto.NcSerialCreateListDTO;
import com.tiptech.tipqaservices.dto.NcSerialDispListDTO;
import com.tiptech.tipqaservices.dto.NcSerialMasterListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRecResponseDTO;
import com.tiptech.tipqaservices.dto.NclineCListDTO;
import com.tiptech.tipqaservices.dto.NclineClsListDTO;
import com.tiptech.tipqaservices.dto.NclineDListDTO;
import com.tiptech.tipqaservices.dto.NclineListDTO;
import com.tiptech.tipqaservices.dto.NonconformanceCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureResponseDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialAllotmentResponseDTO;
import com.tiptech.tipqaservices.dto.ValidationAssignToDataRequestDTO;
import java.util.List;
import org.junit.AfterClass;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;
import org.junit.BeforeClass;
import org.junit.Test;
import org.junit.Ignore;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class NonconformanceControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";
    private final String expHTTPCode = "500";

    private final String testCreateNonconformanceFromLinked = "testCreateNonconformanceFromLinked";
    private final String testCreateNonconformance = "testCreateNonconformance";
    private final String testUpdateNonconformance = "testUpdateNonconformance";
    private final String testCleanup = "testCleanup";
    private final String testUnlockLogout = "testUnlockLogout";
    private final String testGetNonconformance = "testGetNonconformance";
    private final String testLockNonconformance = "testLockNonconformance";
    private final String testUnlockNonconformance = "testUnlockNonconformance";
    private final String testProcessToNextStatus = "testProcessToNextStatus";
    private final String testGetNcType = "testGetNcType";
    private final String testGetDefectCodes = "testGetDefectCodes";
    private final String testGetDispositionCodes = "testGetDispositionCodes";
    private final String testGetDefectLocations = "testGetDefectLocations";
    private final String testGetPortalNonconformances = "testGetPortalNonconformances";
    private final String testReverseNonconformance = "testReverseNonconformance";
    private final String testAppendToNonconformance = "testAppendToNonconformance";
    private final String testGetAvailableNcTypes = "testGetAvailableNcTypes";
    private final String testCreateOrUpdateNc = "testCreateOrUpdateNc";
    private final String testGetNcRecord = "testGetNcRecord";
    private final String testGetNcsTypes = "testGetNcsTypes";
    private final String testGetNcSerialMasterList = "testGetNcSerialMasterList";
    private final String testSaveDescripancyForNc = "testSaveDescripancyForNc";
    private final String testGetDefectCodesFromProcessCode = "testGetDefectCodesFromProcessCode";
    private final String testGetDefectCodeBasedOnDefLocationForNc = "testGetDefectCodeBasedOnDefLocationForNc";
    private final String testValidatePn = "testValidatePn";
    private final String testSaveNcSerialCreate = "testSaveNcSerialCreate";
    private final String testSaveNcSerialDisp = "testSaveNcSerialDisp";
    private final String testSaveNcSerialCls = "testSaveNcSerialCls";
    private final String testDeleteNcSerialCreate = "testDeleteNcSerialCreate";
    private final String testDeleteNcSerialDisp_NcSerialDispListDTO = "testDeleteNcSerialDisp_NcSerialDispListDTO";
    private final String testDeleteNcSerialDisp_NcSerialClsListDTO = "testDeleteNcSerialDisp_NcSerialClsListDTO";
    private final String testGetNcSerialMasterFromNcSerialCreate = "testGetNcSerialMasterFromNcSerialCreate";
    private final String testGetNcSerialMasterFromNcSerialDisp = "testGetNcSerialMasterFromNcSerialDisp";
    private final String testGetNcSerialMasterFromNcSerialCls = "testGetNcSerialMasterFromNcSerialCls";
    private final String testValidateSerialAllotment = "testValidateSerialAllotment";
    private final String testProcessToNextNcState = "testProcessToNextNcState";
    private final String testSaveCaCoForNc = "testSaveCaCoForNc";
    private final String testSaveNclineDForNc = "testSaveNclineDForNc";
    private final String testSaveNclineClsForNc = "testSaveNclineClsForNc";
    private final String testGetStandardClosuresForNc = "testGetStandardClosuresForNc";
    private final String testReassignNc = "testReassignNc";
    private final String testValidateAssignToDataForNc = "testValidateAssignToDataForNc";
    private final String testGetLoginidListForApprovalGroup = "testGetLoginidListForApprovalGroup";
    private final String testNcCleanup = "testNcCleanup";
    private final String testCreateNcForViaCreateForm = "testCreateNcForViaCreateForm";
    private final String testGetNcApprovalsList = "testGetNcApprovalsList";
    private final String testCreateNewNcApproval = "testCreateNewNcApproval";
    private final String testSaveUpdateApprovalComments = "testSaveUpdateApprovalComments";
    private final String testSortApprovals = "testSortApprovals";
    private final String testGetNextStatusAssignTo = "testGetNextStatusAssignTo";
    private final String testDownloadReport = "testDownloadReport";
    private final String testGetPwAdmin = "testGetPwAdmin";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public NonconformanceControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of createNonconformanceFromLinked method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNonconformanceFromLinked() {
        try {
            //Arrange
            NonconformanceLinkedCreateRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.createNonconformanceFromLinked(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateNonconformanceFromLinked + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNonconformanceFromLinked + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createNonconformanceFromLinked method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNonconformanceFromLinked_EmptyRequest() {
        try {
            //Arrange
            NonconformanceLinkedCreateRequestDTO aRequest = new NonconformanceLinkedCreateRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.createNonconformanceFromLinked(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateNonconformanceFromLinked + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNonconformanceFromLinked + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNonconformance() {
        try {
            //Arrange
            NonconformanceDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.createNonconformance(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNonconformance_EmptyRequest() {
        try {
            //Arrange
            NonconformanceDTO aRequest = new NonconformanceDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.createNonconformance(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testUpdateNonconformance() {
        try {
            //Arrange
            NonconformanceDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.updateNonconformance(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testUpdateNonconformance_EmptyRequest() {
        try {
            //Arrange
            NonconformanceDTO aRequest = new NonconformanceDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.updateNonconformance(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of cleanup method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCleanup() {
        try {
            //Arrange
            NonconformanceDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.cleanup(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of cleanup method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCleanup_EmptyRequest() {
        try {
            //Arrange
            NonconformanceDTO aRequest = new NonconformanceDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.cleanup(aRequest, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockLogout method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testUnlockLogout() {
        try {
            //Arrange
            NonconformanceDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.unlockLogout(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnlockLogout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockLogout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockLogout method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testUnlockLogout_EmptyRequest() {
        try {
            //Arrange
            NonconformanceDTO aRequest = new NonconformanceDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.unlockLogout(aRequest, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnlockLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockLogout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNonconformance() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.getNonconformance(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNonconformance_EmptyRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = new NonconformanceGetRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.getNonconformance(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of lockNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testLockNonconformance() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.lockNonconformance(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLockNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of lockNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testLockNonconformance_EmptyRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = new NonconformanceGetRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            RecordLockingResponseDTO result = instance.lockNonconformance(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLockNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testUnlockNonconformance() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.unlockNonconformance(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnlockNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testUnlockNonconformance_EmptyRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = new NonconformanceGetRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            RecordLockingResponseDTO result = instance.unlockNonconformance(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnlockNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processToNextStatus method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testProcessToNextStatus() {
        try {
            //Arrange
            NonconformanceDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.processToNextStatus(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testProcessToNextStatus + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToNextStatus + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of processToNextStatus method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testProcessToNextStatus_EmptyRequest() {
        try {
            //Arrange
            NonconformanceDTO aRequest = new NonconformanceDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.processToNextStatus(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testProcessToNextStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToNextStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcType method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcType() {
        try {
            //Arrange
            NcTypeRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NcTypeExtDTO expResult = null;

            //Act
            NcTypeRecResponseDTO result = instance.getNcType(aRequest);
            System.out.println("NcTypeRecResponseDTO: " + result);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcType + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcType + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcType method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testGetNcType_EmptyRequest() {
        try {
            //Arrange
//            NcTypeRequestDTO aRequest = new NcTypeRequestDTO();
//            NonconformanceController instance = new NonconformanceController();

            //Act
            //NcTypeRecResponseDTO result = instance.getNcType(aRequest);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcType + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcType + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectCodes method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectCodes() {
        try {
            //Arrange
            SimpleCodeRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            List<DefectCodeResponseDTO> expResult = null;

            //Act
            List<DefectCodeResponseDTO> result = instance.getDefectCodes(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDefectCodes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectCodes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectCodes method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testGetDefectCodes_EmptyRequest() {
        try {
            //Arrange
            SimpleCodeRequestDTO aRequest = new SimpleCodeRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            List<DefectCodeResponseDTO> result = instance.getDefectCodes(aRequest);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDefectCodes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectCodes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDispositionCodes method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDispositionCodes() {
        try {
            //Arrange
            SimpleCodeRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            List<DispositionCodeResponseDTO> expResult = null;

            //Act
            List<DispositionCodeResponseDTO> result = instance.getDispositionCodes(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDispositionCodes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDispositionCodes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getDispositionCodes method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testGetDispositionCodes_EmptyRequest() {
        try {
            //Arrange
            SimpleCodeRequestDTO aRequest = new SimpleCodeRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            List<DispositionCodeResponseDTO> result = instance.getDispositionCodes(aRequest);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDispositionCodes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDispositionCodes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectLocations method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectLocations() {
        try {
            //Arrange
            SimpleCodeRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            List<DefectLocationResponseDTO> expResult = null;

            //Act
            List<DefectLocationResponseDTO> result = instance.getDefectLocations(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDefectLocations + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectLocations + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectLocations method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectLocations_EmptyRequest() {
        try {
            //Arrange
            SimpleCodeRequestDTO aRequest = new SimpleCodeRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            List<DefectLocationResponseDTO> result = instance.getDefectLocations(aRequest);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDefectLocations + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectLocations + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPortalNonconformances method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetPortalNonconformances() {
        try {
            //Arrange
            PortalRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            List<PortalNonconformanceResponseDTO> expResult = null;

            //Act
            List<PortalNonconformanceResponseDTO> result = instance.getPortalNonconformances(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPortalNonconformances + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPortalNonconformances + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPortalNonconformances method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetPortalNonconformances_EmptyRequest() {
        try {
            //Arrange
            PortalRequestDTO req = new PortalRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            List<PortalNonconformanceResponseDTO> result = instance.getPortalNonconformances(req);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPortalNonconformances + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPortalNonconformances + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reverseNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testReverseNonconformance() {
        try {
            //Arrange
            NonconformanceGetRequestDTO params = null;
            NonconformanceController instance = new NonconformanceController();
            boolean expResult = false;

            //Act
            boolean result = instance.reverseNonconformance(params);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReverseNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReverseNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reverseNonconformance method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testReverseNonconformance_EmptyRequest() {
        try {
            //Arrange
//            NonconformanceGetRequestDTO params = new NonconformanceGetRequestDTO();
//            NonconformanceController instance = new NonconformanceController();

            //Act
            //boolean result = instance.reverseNonconformance(params);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testReverseNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReverseNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of appendToNonconformance method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testAppendToNonconformance() {
        try {
            //Arrange
            NonconformanceLinkedCreateRequestDTO params = null;
            NonconformanceController instance = new NonconformanceController();
            boolean expResult = false;

            //Act
            boolean result = instance.appendToNonconformance(params);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testAppendToNonconformance + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAppendToNonconformance + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of appendToNonconformance method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testAppendToNonconformance_EmptyRequest() {
        try {
            //Arrange
//            NonconformanceLinkedCreateRequestDTO params = new NonconformanceLinkedCreateRequestDTO();
//            NonconformanceController instance = new NonconformanceController();

            //Act
            //boolean result = instance.appendToNonconformance(params);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testAppendToNonconformance + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAppendToNonconformance + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAvailableNcTypes method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetAvailableNcTypes() {
        try {
            //Arrange
            NcTypeRequestDTO request = null;
            NonconformanceController instance = new NonconformanceController();
            List<NcTypeResponseDTO> expResult = null;

            //Act
            List<NcTypeResponseDTO> result = instance.getAvailableNcTypes(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAvailableNcTypes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAvailableNcTypes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAvailableNcTypes method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetAvailableNcTypes_EmptyRequest() {
        try {
            //Arrange
            NcTypeRequestDTO request = new NcTypeRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            List<NcTypeResponseDTO> result = instance.getAvailableNcTypes(request);
            resultValue = result.get(0).getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAvailableNcTypes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAvailableNcTypes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdateNc method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdateNc() {
        try {
            //Arrange
            NcCreateAndUpdateRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcCreateAndUpdateRequestDTO expResult = null;

            //Act
            // Issue 2407204: createOrUpdateNc now returns ResponseEntity, extract body
            ResponseEntity<NcCreateAndUpdateRequestDTO> responseEntity = instance.createOrUpdateNc(req);
            NcCreateAndUpdateRequestDTO result = responseEntity != null ? responseEntity.getBody() : null;

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateOrUpdateNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdateNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdateNc method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdateNc_EmptyRequest() {
        try {
            //Arrange
            NcCreateAndUpdateRequestDTO req = new NcCreateAndUpdateRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            // Issue 2407204: createOrUpdateNc now returns ResponseEntity, extract body
            ResponseEntity<NcCreateAndUpdateRequestDTO> responseEntity = instance.createOrUpdateNc(req);
            NcCreateAndUpdateRequestDTO result = responseEntity != null ? responseEntity.getBody() : null;
            resultValue = result != null ? result.getMessage() : null;

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateOrUpdateNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdateNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcRecord method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcRecord() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = null;
            NonconformanceController instance = new NonconformanceController();
            NonconformanceDTO expResult = null;

            //Act
            NonconformanceDTO result = instance.getNcRecord(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcRecord method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcRecord_EmptyRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = new NonconformanceGetRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NonconformanceDTO result = instance.getNcRecord(aRequest);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcsTypes method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcsTypes() {
        try {
            //Arrange
            NcTypeRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcTypeListResponseDTO expResult = null;

            //Act
            NcTypeListResponseDTO result = instance.getNcsTypes(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcsTypes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcsTypes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcsTypes method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcsTypes_EmptyRequest() {
        try {
            //Arrange
            NcTypeRequestDTO req = new NcTypeRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcTypeListResponseDTO result = instance.getNcsTypes(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcsTypes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcsTypes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterList method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterList() {
        try {
            //Arrange
            NcBaseDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcSerialMasterListResponseDTO expResult = null;

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcSerialMasterList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterList method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterList_EmptyRequest() {
        try {
            //Arrange
            NcBaseDTO req = new NcBaseDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcSerialMasterList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveDescripancyForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveDescripancyForNc() {
        try {
            //Arrange
            NclineListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NclineListDTO expResult = null;

            //Act
            NclineListDTO result = instance.saveDescripancyForNc(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveDescripancyForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveDescripancyForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveDescripancyForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveDescripancyForNc_EmptyRequest() {
        try {
            //Arrange
            NclineListDTO req = new NclineListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NclineListDTO result = instance.saveDescripancyForNc(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveDescripancyForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveDescripancyForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectCodesFromProcessCode method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectCodesFromProcessCode() {
        try {
            //Arrange
            GDefectCodeFromProcessCodeAndDefLocRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            GDefectCodesListDTO expResult = null;

            //Act
            GDefectCodesListDTO result = instance.getDefectCodesFromProcessCode(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDefectCodesFromProcessCode + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectCodesFromProcessCode + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectCodesFromProcessCode method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectCodesFromProcessCode_EmptyRequest() {
        try {
            //Arrange
            GDefectCodeFromProcessCodeAndDefLocRequestDTO req = new GDefectCodeFromProcessCodeAndDefLocRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            GDefectCodesListDTO result = instance.getDefectCodesFromProcessCode(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDefectCodesFromProcessCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectCodesFromProcessCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectCodeBasedOnDefLocationForNc method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectCodeBasedOnDefLocationForNc() {
        try {
            //Arrange
            GDefectCodeFromProcessCodeAndDefLocRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            GDefectCodesListDTO expResult = null;

            //Act
            GDefectCodesListDTO result = instance.getDefectCodeBasedOnDefLocationForNc(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDefectCodeBasedOnDefLocationForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectCodeBasedOnDefLocationForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefectCodeBasedOnDefLocationForNc method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetDefectCodeBasedOnDefLocationForNc_EmptyRequest() {
        try {
            //Arrange
            GDefectCodeFromProcessCodeAndDefLocRequestDTO req = new GDefectCodeFromProcessCodeAndDefLocRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            GDefectCodesListDTO result = instance.getDefectCodeBasedOnDefLocationForNc(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDefectCodeBasedOnDefLocationForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefectCodeBasedOnDefLocationForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validatePn method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testValidatePn() {
        try {
            //Arrange
            ValidatePartNumberRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            ValidatePartNumberResponseDTO expResult = null;

            //Act
            ValidatePartNumberResponseDTO result = instance.validatePn(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidatePn + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePn + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validatePn method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testValidatePn_EmptyRequest() {
        try {
            //Arrange
            ValidatePartNumberRequestDTO req = new ValidatePartNumberRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            ValidatePartNumberResponseDTO result = instance.validatePn(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidatePn + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePn + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcSerialCreate method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNcSerialCreate() {
        try {
            //Arrange
            NcSerialCreateListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.saveNcSerialCreate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveNcSerialCreate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNcSerialCreate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcSerialCreate method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNcSerialCreate_EmptyRequest() {
        try {
            //Arrange
            NcSerialCreateListDTO req = new NcSerialCreateListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.saveNcSerialCreate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNcSerialCreate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNcSerialCreate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcSerialDisp method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNcSerialDisp() {
        try {
            //Arrange
            NcSerialDispListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.saveNcSerialDisp(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveNcSerialDisp + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNcSerialDisp + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcSerialDisp method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNcSerialDisp_EmptyRequest() {
        try {
            //Arrange
            NcSerialDispListDTO req = new NcSerialDispListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.saveNcSerialDisp(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNcSerialDisp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNcSerialDisp + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcSerialCls method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNcSerialCls() {
        try {
            //Arrange
            NcSerialClsListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.saveNcSerialCls(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveNcSerialCls + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNcSerialCls + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNcSerialCls method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNcSerialCls_EmptyRequest() {
        try {
            //Arrange
            NcSerialClsListDTO req = new NcSerialClsListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.saveNcSerialCls(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNcSerialCls + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNcSerialCls + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteNcSerialCreate method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDeleteNcSerialCreate() {
        try {
            //Arrange
            NcSerialCreateListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.deleteNcSerialCreate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteNcSerialCreate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteNcSerialCreate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteNcSerialCreate method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDeleteNcSerialCreate_EmptyRequest() {
        try {
            //Arrange
            NcSerialCreateListDTO req = new NcSerialCreateListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.deleteNcSerialCreate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteNcSerialCreate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteNcSerialCreate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteNcSerialDisp method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDeleteNcSerialDisp_NcSerialDispListDTO() {
        try {
            //Arrange
            NcSerialDispListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.deleteNcSerialDisp(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteNcSerialDisp_NcSerialDispListDTO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteNcSerialDisp_NcSerialDispListDTO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteNcSerialDisp method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDeleteNcSerialDisp_NcSerialDispListDTO_EmptyRequest() {
        try {
            //Arrange
            NcSerialDispListDTO req = new NcSerialDispListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.deleteNcSerialDisp(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteNcSerialDisp_NcSerialDispListDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteNcSerialDisp_NcSerialDispListDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteNcSerialDisp method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDeleteNcSerialDisp_NcSerialClsListDTO() {
        try {
            //Arrange
            NcSerialClsListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.deleteNcSerialDisp(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteNcSerialDisp_NcSerialClsListDTO + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteNcSerialDisp_NcSerialClsListDTO + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteNcSerialDisp method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDeleteNcSerialDisp_NcSerialClsListDTO_EmptyRequest() {
        try {
            //Arrange
            NcSerialClsListDTO req = new NcSerialClsListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.deleteNcSerialDisp(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteNcSerialDisp_NcSerialClsListDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteNcSerialDisp_NcSerialClsListDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterFromNcSerialCreate method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterFromNcSerialCreate() {
        try {
            //Arrange
            NcSerialCreateDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcSerialMasterListResponseDTO expResult = null;

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterFromNcSerialCreate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcSerialMasterFromNcSerialCreate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterFromNcSerialCreate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterFromNcSerialCreate method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterFromNcSerialCreate_EmptyRequest() {
        try {
            //Arrange
            NcSerialCreateDTO req = new NcSerialCreateDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterFromNcSerialCreate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcSerialMasterFromNcSerialCreate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterFromNcSerialCreate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterFromNcSerialDisp method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterFromNcSerialDisp() {
        try {
            //Arrange
            NcSerialCreateDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcSerialMasterListResponseDTO expResult = null;

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterFromNcSerialDisp(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcSerialMasterFromNcSerialDisp + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterFromNcSerialDisp + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterFromNcSerialDisp method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterFromNcSerialDisp_EmptyRequest() {
        try {
            //Arrange
            NcSerialCreateDTO req = new NcSerialCreateDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterFromNcSerialDisp(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcSerialMasterFromNcSerialDisp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterFromNcSerialDisp + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterFromNcSerialCls method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterFromNcSerialCls() {
        try {
            //Arrange
            NcSerialCreateDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcSerialMasterListResponseDTO expResult = null;

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterFromNcSerialCls(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcSerialMasterFromNcSerialCls + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterFromNcSerialCls + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcSerialMasterFromNcSerialCls method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcSerialMasterFromNcSerialCls_EmptyRequest() {
        try {
            //Arrange
            NcSerialCreateDTO req = new NcSerialCreateDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcSerialMasterListResponseDTO result = instance.getNcSerialMasterFromNcSerialCls(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcSerialMasterFromNcSerialCls + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcSerialMasterFromNcSerialCls + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateSerialAllotment method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testValidateSerialAllotment() {
        try {
            //Arrange
            NcBaseDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            ValidateSerialAllotmentResponseDTO expResult = null;

            //Act
            ValidateSerialAllotmentResponseDTO result = instance.validateSerialAllotment(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateSerialAllotment + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateSerialAllotment + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateSerialAllotment method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testValidateSerialAllotment_EmptyRequest() {
        try {
            //Arrange
            NcBaseDTO req = new NcBaseDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            ValidateSerialAllotmentResponseDTO result = instance.validateSerialAllotment(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateSerialAllotment + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateSerialAllotment + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processToNextNcState method, of class NonconformanceController.
     */
    //#Ignore
    @Test
    public void testProcessToNextNcState() {
        try {
            //Arrange
            NcProcessToNextStatusRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcProcessToNextStatusResponseDTO expResult = null;

            //Act
            NcProcessToNextStatusResponseDTO result = instance.processToNextNcState(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testProcessToNextNcState + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToNextNcState + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of processToNextNcState method, of class NonconformanceController.
     */
    //#Ignore
    @Test
    public void testProcessToNextNcState_EmptyRequest() {
        try {
            //Arrange
            NcProcessToNextStatusRequestDTO req = new NcProcessToNextStatusRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcProcessToNextStatusResponseDTO result = instance.processToNextNcState(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testProcessToNextNcState + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToNextNcState + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveCaCoForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveCaCoForNc() {
        try {
            //Arrange
            NclineCListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NclineCListDTO expResult = null;

            //Act
            NclineCListDTO result = instance.saveCaCoForNc(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveCaCoForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveCaCoForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveCaCoForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveCaCoForNc_EmptyRequest() {
        try {
            //Arrange
            NclineCListDTO req = new NclineCListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NclineCListDTO result = instance.saveCaCoForNc(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveCaCoForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveCaCoForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNclineDForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNclineDForNc() {
        try {
            //Arrange
            NclineDListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NclineDListDTO expResult = null;

            //Act
            NclineDListDTO result = instance.saveNclineDForNc(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveNclineDForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNclineDForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNclineDForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNclineDForNc_EmptyRequest() {
        try {
            //Arrange
            NclineDListDTO req = new NclineDListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NclineDListDTO result = instance.saveNclineDForNc(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNclineDForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNclineDForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNclineClsForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNclineClsForNc() {
        try {
            //Arrange
            NclineClsListDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NclineClsListDTO expResult = null;

            //Act
            NclineClsListDTO result = instance.saveNclineClsForNc(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveNclineClsForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNclineClsForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveNclineClsForNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveNclineClsForNc_EmptyRequest() {
        try {
            //Arrange
            NclineClsListDTO req = new NclineClsListDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NclineClsListDTO result = instance.saveNclineClsForNc(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveNclineClsForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveNclineClsForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getStandardClosuresForNc method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetStandardClosuresForNc() {
        try {
            //Arrange
            StandardClosureRequestDTO request = null;
            NonconformanceController instance = new NonconformanceController();
            StandardClosureResponseDTO expResult = null;

            //Act
            StandardClosureResponseDTO result = instance.getStandardClosuresForNc(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetStandardClosuresForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetStandardClosuresForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getStandardClosuresForNc method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetStandardClosuresForNc_EmptyRequest() {
        try {
            //Arrange
            StandardClosureRequestDTO request = new StandardClosureRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            StandardClosureResponseDTO result = instance.getStandardClosuresForNc(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetStandardClosuresForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetStandardClosuresForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testReassignNc() {
        try {
            //Arrange
            ReassignNcRequestDTO request = null;
            NonconformanceController instance = new NonconformanceController();
            ReassignNcResponseDTO expResult = null;

            //Act
            ReassignNcResponseDTO result = instance.reassignNc(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReassignNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignNc method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testReassignNc_EmptyRequest() {
        try {
            //Arrange
            ReassignNcRequestDTO request = new ReassignNcRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            ReassignNcResponseDTO result = instance.reassignNc(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReassignNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateAssignToDataForNc method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testValidateAssignToDataForNc() {
        try {
            //Arrange
            ValidationAssignToDataRequestDTO request = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.validateAssignToDataForNc(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateAssignToDataForNc + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateAssignToDataForNc + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateAssignToDataForNc method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testValidateAssignToDataForNc_EmptyRequest() {
        try {
            //Arrange
            ValidationAssignToDataRequestDTO request = new ValidationAssignToDataRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.validateAssignToDataForNc(request);

            //Assert
            assertNotNull(result);
            System.out.println(testValidateAssignToDataForNc + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateAssignToDataForNc + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getLoginidListForApprovalGroup method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetLoginidListForApprovalGroup() {
        try {
            //Arrange
            ApprovalGroupRequestDTO request = null;
            NonconformanceController instance = new NonconformanceController();
            ApprovalGroupResponseDTO expResult = null;

            //Act
            ApprovalGroupResponseDTO result = instance.getLoginidListForApprovalGroup(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetLoginidListForApprovalGroup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLoginidListForApprovalGroup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getLoginidListForApprovalGroup method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetLoginidListForApprovalGroup_EmptyRequest() {
        try {
            //Arrange
            ApprovalGroupRequestDTO request = new ApprovalGroupRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            ApprovalGroupResponseDTO result = instance.getLoginidListForApprovalGroup(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetLoginidListForApprovalGroup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetLoginidListForApprovalGroup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ncCleanup method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testNcCleanup() {
        try {
            //Arrange
            NonconformanceCleanupRequestDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.ncCleanup(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testNcCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNcCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ncCleanup method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testNcCleanup_EmptyRequest() {
        try {
            //Arrange
            NonconformanceCleanupRequestDTO aRequest = new NonconformanceCleanupRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.ncCleanup(aRequest, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testNcCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testNcCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createNcForViaCreateForm method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNcForViaCreateForm() {
        try {
            //Arrange
            NcCreateAndUpdateRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcCreateAndUpdateRequestDTO expResult = null;

            //Act
            NcCreateAndUpdateRequestDTO result = instance.createNcForViaCreateForm(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateNcForViaCreateForm + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNcForViaCreateForm + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createNcForViaCreateForm method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNcForViaCreateForm_EmptyRequest() {
        try {
            //Arrange
            NcCreateAndUpdateRequestDTO req = new NcCreateAndUpdateRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcCreateAndUpdateRequestDTO result = instance.createNcForViaCreateForm(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateNcForViaCreateForm + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNcForViaCreateForm + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcApprovalsList method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcApprovalsList() {
        try {
            //Arrange
            NcApprovalsListRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcApprovalsListResponseDTO expResult = null;

            //Act
            NcApprovalsListResponseDTO result = instance.getNcApprovalsList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNcApprovalsList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcApprovalsList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNcApprovalsList method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNcApprovalsList_EmptyRequest() {
        try {
            //Arrange
            NcApprovalsListRequestDTO req = new NcApprovalsListRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcApprovalsListResponseDTO result = instance.getNcApprovalsList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNcApprovalsList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNcApprovalsList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createNewNcApproval method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNewNcApproval() {
        try {
            //Arrange
            NcProcessToNextStatusRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NcProcessToNextStatusResponseDTO expResult = null;

            //Act
            NcProcessToNextStatusResponseDTO result = instance.createNewNcApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateNewNcApproval + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNewNcApproval + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createNewNcApproval method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testCreateNewNcApproval_EmptyRequest() {
        try {
            //Arrange
            NcProcessToNextStatusRequestDTO req = new NcProcessToNextStatusRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NcProcessToNextStatusResponseDTO result = instance.createNewNcApproval(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateNewNcApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNewNcApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUpdateApprovalComments method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveUpdateApprovalComments() {
        try {
            //Arrange
            NCApprovalCommentsRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            NCApprovalCommentsResponseDTO expResult = null;

            //Act
            NCApprovalCommentsResponseDTO result = instance.saveUpdateApprovalComments(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveUpdateApprovalComments + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUpdateApprovalComments + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUpdateApprovalComments method, of class
     * NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSaveUpdateApprovalComments_EmptyRequest() {
        try {
            //Arrange
            NCApprovalCommentsRequestDTO req = new NCApprovalCommentsRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            NCApprovalCommentsResponseDTO result = instance.saveUpdateApprovalComments(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveUpdateApprovalComments + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUpdateApprovalComments + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sortApprovals method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testSortApprovals() {
        try {
            //Arrange
            NcSortApprovalRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.sortApprovals(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSortApprovals + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSortApprovals + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sortApprovals method, of class NonconformanceController.
     */
    @Ignore
    @Test
    public void testSortApprovals_EmptyRequest() {
        try {
            //Arrange
            NcSortApprovalRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();

            //Act
            BaseDTO result = instance.sortApprovals(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSortApprovals + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSortApprovals + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getNextStatusAssignTo method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNextStatusAssignTo() {
        try {
            //Arrange
            NcProcessToNextStatusRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            ApprovalGroupResponseDTO expResult = null;

            //Act
            ApprovalGroupResponseDTO result = instance.getNextStatusAssignTo(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetNextStatusAssignTo + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNextStatusAssignTo + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getNextStatusAssignTo method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetNextStatusAssignTo_EmptyRequest() {
        try {
            //Arrange
            NcProcessToNextStatusRequestDTO req = new NcProcessToNextStatusRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            ApprovalGroupResponseDTO result = instance.getNextStatusAssignTo(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetNextStatusAssignTo + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetNextStatusAssignTo + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDownloadReport() {
        try {
            //Arrange
            NcReportRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            ResponseEntity expResult = null;

            //Act
            ResponseEntity result = instance.downloadReport(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadReport + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_EmptyRequest() {
        try {
            //Arrange
            NcReportRequestDTO req = new NcReportRequestDTO();
            NonconformanceController instance = new NonconformanceController();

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
     * Test of getPwAdmin method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetPwAdmin() {
        try {
            //Arrange
            pwAdminRequestDTO req = null;
            NonconformanceController instance = new NonconformanceController();
            ncPwAdminResponseDTO expResult = null;

            //Act
            ncPwAdminResponseDTO result = instance.getPwAdmin(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPwAdmin + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPwAdmin + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPwAdmin method, of class NonconformanceController.
     */
    //@Ignore
    @Test
    public void testGetPwAdmin_EmptyRequest() {
        try {
            //Arrange
            pwAdminRequestDTO req = new pwAdminRequestDTO();
            NonconformanceController instance = new NonconformanceController();

            //Act
            ncPwAdminResponseDTO result = instance.getPwAdmin(req);
            resultValue = result.getMessage();

            System.out.println("SearchtestGetPwAdmin_EmptyRequestthis: " + resultValue);

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPwAdmin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPwAdmin + nullRequest + testFailed + e);
        }
    }

}
