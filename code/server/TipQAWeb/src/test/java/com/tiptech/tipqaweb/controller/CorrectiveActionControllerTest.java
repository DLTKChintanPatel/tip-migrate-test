package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqadatamodel.dto.caPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.CASortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CASortApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.CaBaseDTO;
import com.tiptech.tipqaservices.dto.CaListRequestDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqaservices.dto.CaStdLinesRequestDTO;
import com.tiptech.tipqaservices.dto.CaStdLinesResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.CaTypesForAmRequestDTO;
import com.tiptech.tipqaservices.dto.CalineCaCoListDTO;
import com.tiptech.tipqaservices.dto.CalineClsListDTO;
import com.tiptech.tipqaservices.dto.CalineDListDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CreateLinkedCAFromAMRequestDTO;
import com.tiptech.tipqaservices.dto.PartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCaRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCaResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpResponseDTO;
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
public class CorrectiveActionControllerTest {

    private String resultValue;
    private final String expValue = "request expects a value for the following";
    private final String expHTTPCode = "500";

    private final String testQueryCAList = "testQueryCAList";
    private final String testGetCAList = "testGetCAList";
    private final String testGetCAApprovalsList = "testGetCAApprovalsList";
    private final String testGetCA = "testGetCA";
    private final String testGetCaTypes = "testGetCaTypes";
    private final String testGetCATypesToGenerateCAFromAM = "testGetCATypesToGenerateCAFromAM";
    private final String testGetCaTaskPlan = "testGetCaTaskPlan";
    private final String testGetCaTaskPlanTemplate = "testGetCaTaskPlanTemplate";
    private final String testGetCaPartNumber = "testGetCaPartNumber";
    private final String testCreateOrUpdate = "testCreateOrUpdate";
    private final String testSaveDiscrepancy = "testSaveDiscrepancy";
    private final String testSaveTaskPlans = "testSaveTaskPlans";
    private final String testSaveCauseCorrectiveAction = "testSaveCauseCorrectiveAction";
    private final String testSaveClosure = "testSaveClosure";
    private final String testProcessToNextCaState = "testProcessToNextCaState";
    private final String testValidateApprovedGrp = "testValidateApprovedGrp";
    private final String testCreateNewCAApproval = "testCreateNewCAApproval";
    private final String testReassignCaRecord = "testReassignCaRecord";
    private final String testReassignCorrectiveAction = "testReassignCorrectiveAction";
    private final String testSaveUpdateApprovalComments = "testSaveUpdateApprovalComments";
    private final String testSortApprovals = "testSortApprovals";
    private final String testUnlockCorrectiveAction = "testUnlockCorrectiveAction";
    private final String testLockCorrectiveAction = "testLockCorrectiveAction";
    private final String testCorrectiveActionCleanup = "testCorrectiveActionCleanup";
    private final String testCreateLinkedCa = "testCreateLinkedCa";
    private final String testGetFactoryCodeList = "testGetFactoryCodeList";
    private final String testDownloadReport = "testDownloadReport";
    private final String testGetPwadmin = "testGetPwadmin";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";

    public CorrectiveActionControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of queryCAList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testQueryCAList_NullRequest() {
        try {
            //Arrange
            QueryRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaListResponseDTO expResult = null;

            //Act
            CaListResponseDTO result = instance.queryCAList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testQueryCAList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryCAList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of queryCAList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testQueryCAList_EmptyRequest() {
        try {
            //Arrange
            QueryRequestDTO req = new QueryRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaListResponseDTO result = instance.queryCAList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testQueryCAList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryCAList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCAList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCAList_NullRequest() {
        try {
            //Arrange
            CaListRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaListResponseDTO expResult = null;

            //Act
            CaListResponseDTO result = instance.getCAList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCAList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCAList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCAList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCAList_EmptyRequest() {
        try {
            //Arrange
            CaListRequestDTO req = new CaListRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaListResponseDTO result = instance.getCAList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCAList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCAList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCAApprovalsList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCAApprovalsList_NullRequest() {
        try {
            //Arrange
            CaApprovalsListRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaApprovalsListResponseDTO expResult = null;

            //Act
            CaApprovalsListResponseDTO result = instance.getCAApprovalsList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCAApprovalsList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCAApprovalsList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCAApprovalsList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCAApprovalsList_EmptyRequest() {
        try {
            //Arrange
            CaApprovalsListRequestDTO req = new CaApprovalsListRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaApprovalsListResponseDTO result = instance.getCAApprovalsList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCAApprovalsList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCAApprovalsList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCA method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCA_NullRequest() {
        try {
            //Arrange
            CorrectiveActionRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CorrectiveActionResponseDTO expResult = null;

            //Act
            CorrectiveActionResponseDTO result = instance.getCA(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCA + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCA + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCA method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCA_EmptyRequest() {
        try {
            //Arrange
            CorrectiveActionRequestDTO req = new CorrectiveActionRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CorrectiveActionResponseDTO result = instance.getCA(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCA + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCA + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTypes method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaTypes_NullRequest() {
        try {
            //Arrange
            CaTypesRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaTypesResponseDTO expResult = null;

            //Act
            CaTypesResponseDTO result = instance.getCaTypes(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCaTypes + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaTypes + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTypes method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaTypes_EmptyRequest() {
        try {
            //Arrange
            CaTypesRequestDTO req = new CaTypesRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaTypesResponseDTO result = instance.getCaTypes(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCaTypes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaTypes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCATypesToGenerateCAFromAM method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCATypesToGenerateCAFromAM_NullRequest() {
        try {
            //Arrange
            CaTypesForAmRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaTypesResponseDTO expResult = null;

            //Act
            CaTypesResponseDTO result = instance.getCATypesToGenerateCAFromAM(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCATypesToGenerateCAFromAM + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCATypesToGenerateCAFromAM + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCATypesToGenerateCAFromAM method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCATypesToGenerateCAFromAM_EmptyRequest() {
        try {
            //Arrange
            CaTypesForAmRequestDTO req = new CaTypesForAmRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaTypesResponseDTO result = instance.getCATypesToGenerateCAFromAM(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCATypesToGenerateCAFromAM + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCATypesToGenerateCAFromAM + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTaskPlan method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaTaskPlan_NullRequest() {
        try {
            //Arrange
            CaTaskPlanRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaTaskPlanListDTO expResult = null;

            //Act
            CaTaskPlanListDTO result = instance.getCaTaskPlan(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCaTaskPlan + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaTaskPlan + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTaskPlan method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaTaskPlan_EmptyRequest() {
        try {
            //Arrange
            CaTaskPlanRequestDTO req = new CaTaskPlanRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaTaskPlanListDTO result = instance.getCaTaskPlan(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCaTaskPlan + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaTaskPlan + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTaskPlanTemplate method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaTaskPlanTemplate_NullRequest() {
        try {
            //Arrange
            CaTaskPlanTemplateRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaTaskPlanTemplateDTO expResult = null;

            //Act
            CaTaskPlanTemplateDTO result = instance.getCaTaskPlanTemplate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCaTaskPlanTemplate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaTaskPlanTemplate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaTaskPlanTemplate method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaTaskPlanTemplate_EmptyRequest() {
        try {
            //Arrange
            CaTaskPlanTemplateRequestDTO req = new CaTaskPlanTemplateRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaTaskPlanTemplateDTO result = instance.getCaTaskPlanTemplate(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCaTaskPlanTemplate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaTaskPlanTemplate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaPartNumber method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaPartNumber_NullRequest() {
        try {
            //Arrange
            PartNumberRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            PartNumberResponseDTO expResult = null;

            //Act
            PartNumberResponseDTO result = instance.getCaPartNumber(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCaPartNumber + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaPartNumber + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCaPartNumber method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetCaPartNumber_EmptyRequest() {
        try {
            //Arrange
            PartNumberRequestDTO req = new PartNumberRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            PartNumberResponseDTO result = instance.getCaPartNumber(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCaPartNumber + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCaPartNumber + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdate method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCreateOrUpdate_NullRequest() {
        try {
            //Arrange
            CaCreateOrUpdateRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaCreateOrUpdateResponseDTO expResult = null;

            //Act
            CaCreateOrUpdateResponseDTO result = instance.createOrUpdate(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateOrUpdate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdate method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCreateOrUpdate_EmptyRequest() {
        try {
            //Arrange
            CaCreateOrUpdateRequestDTO req = new CaCreateOrUpdateRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaCreateOrUpdateResponseDTO result = instance.createOrUpdate(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateOrUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveDiscrepancy method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveDiscrepancy_NullRequest() {
        try {
            //Arrange
            CalineDListDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CalineDListDTO expResult = null;

            //Act
            CalineDListDTO result = instance.saveDiscrepancy(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveDiscrepancy + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveDiscrepancy + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveDiscrepancy method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveDiscrepancy_EmptyRequest() {
        try {
            //Arrange
            CalineDListDTO req = new CalineDListDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CalineDListDTO result = instance.saveDiscrepancy(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveDiscrepancy + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveDiscrepancy + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveTaskPlans method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveTaskPlans_NullRequest() {
        try {
            //Arrange
            CaTaskPlanUpdateDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaTaskPlanListDTO expResult = null;

            //Act
            CaTaskPlanListDTO result = instance.saveTaskPlans(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveTaskPlans + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveTaskPlans + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveTaskPlans method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveTaskPlans_EmptyRequest() {
        try {
            //Arrange
            CaTaskPlanUpdateDTO req = new CaTaskPlanUpdateDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaTaskPlanListDTO result = instance.saveTaskPlans(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveTaskPlans + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveTaskPlans + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveCauseCorrectiveAction method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveCauseCorrectiveAction_NullRequest() {
        try {
            //Arrange
            CalineCaCoListDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CalineCaCoListDTO expResult = null;

            //Act
            CalineCaCoListDTO result = instance.saveCauseCorrectiveAction(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveCauseCorrectiveAction + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveCauseCorrectiveAction + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveCauseCorrectiveAction method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveCauseCorrectiveAction_EmptyRequest() {
        try {
            //Arrange
            CalineCaCoListDTO req = new CalineCaCoListDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CalineCaCoListDTO result = instance.saveCauseCorrectiveAction(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveCauseCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveCauseCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveClosure method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveClosure_NullRequest() {
        try {
            //Arrange
            CalineClsListDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CalineClsListDTO expResult = null;

            //Act
            CalineClsListDTO result = instance.saveClosure(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveClosure + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveClosure + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveClosure method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveClosure_EmptyRequest() {
        try {
            //Arrange
            CalineClsListDTO req = new CalineClsListDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CalineClsListDTO result = instance.saveClosure(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveClosure + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveClosure + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processToNextCaState method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testProcessToNextCaState_NullRequest() {
        try {
            //Arrange
            CaProcessRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaProcessResponseDTO expResult = null;

            //Act
            CaProcessResponseDTO result = instance.processToNextCaState(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testProcessToNextCaState + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToNextCaState + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of processToNextCaState method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testProcessToNextCaState_EmptyRequest() {
        try {
            //Arrange
            CaProcessRequestDTO req = new CaProcessRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaProcessResponseDTO result = instance.processToNextCaState(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testProcessToNextCaState + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessToNextCaState + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validateApprovedGrp method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testValidateApprovedGrp_NullRequest() {
        try {
            //Arrange
            ValidateApprovedGrpRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            ValidateApprovedGrpResponseDTO expResult = null;

            //Act
            ValidateApprovedGrpResponseDTO result = instance.validateApprovedGrp(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidateApprovedGrp + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateApprovedGrp + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of validateApprovedGrp method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testValidateApprovedGrp_EmptyRequest() {
        try {
            //Arrange
            ValidateApprovedGrpRequestDTO req = new ValidateApprovedGrpRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            ValidateApprovedGrpResponseDTO result = instance.validateApprovedGrp(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidateApprovedGrp + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidateApprovedGrp + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createNewCAApproval method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCreateNewCAApproval_NullRequest() {
        try {
            //Arrange
            CaProcessRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaProcessResponseDTO expResult = null;

            //Act
            CaProcessResponseDTO result = instance.createNewCAApproval(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateNewCAApproval + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNewCAApproval + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createNewCAApproval method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCreateNewCAApproval_EmptyRequest() {
        try {
            //Arrange
            CaProcessRequestDTO req = new CaProcessRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaProcessResponseDTO result = instance.createNewCAApproval(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateNewCAApproval + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateNewCAApproval + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignCaRecord method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testReassignCaRecord_NullRequest() {
        try {
            //Arrange
            ReassignCaRequestDTO request = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            ReassignCaResponseDTO expResult = null;

            //Act
            ReassignCaResponseDTO result = instance.reassignCaRecord(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReassignCaRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignCaRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignCaRecord method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testReassignCaRecord_EmptyRequest() {
        try {
            //Arrange
            ReassignCaRequestDTO request = new ReassignCaRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            ReassignCaResponseDTO result = instance.reassignCaRecord(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReassignCaRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignCaRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignCorrectiveAction method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testReassignCorrectiveAction_NullRequest() {
        try {
            //Arrange
            CaStdLinesRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaStdLinesResponseDTO expResult = null;

            //Act
            CaStdLinesResponseDTO result = instance.reassignCorrectiveAction(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testReassignCorrectiveAction + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignCorrectiveAction + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignCorrectiveAction method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testReassignCorrectiveAction_EmptyRequest() {
        try {
            //Arrange
            CaStdLinesRequestDTO req = new CaStdLinesRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaStdLinesResponseDTO result = instance.reassignCorrectiveAction(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReassignCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUpdateApprovalComments method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveUpdateApprovalComments_NullRequest() {
        try {
            //Arrange
            CAApprovalCommentsRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CAApprovalCommentsResponseDTO expResult = null;

            //Act
            CAApprovalCommentsResponseDTO result = instance.saveUpdateApprovalComments(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveUpdateApprovalComments + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUpdateApprovalComments + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUpdateApprovalComments method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSaveUpdateApprovalComments_EmptyRequest() {
        try {
            //Arrange
            CAApprovalCommentsRequestDTO req = new CAApprovalCommentsRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CAApprovalCommentsResponseDTO result = instance.saveUpdateApprovalComments(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveUpdateApprovalComments + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUpdateApprovalComments + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sortApprovals method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSortApprovals_NullRequest() {
        try {
            //Arrange
            CASortApprovalRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CASortApprovalResponseDTO expResult = null;

            //Act
            CASortApprovalResponseDTO result = instance.sortApprovals(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSortApprovals + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSortApprovals + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sortApprovals method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testSortApprovals_EmptyRequest() {
        try {
            //Arrange
            CASortApprovalRequestDTO req = new CASortApprovalRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CASortApprovalResponseDTO result = instance.sortApprovals(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSortApprovals + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSortApprovals + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockCorrectiveAction method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testUnlockCorrectiveAction_NullRequest() {
        try {
            //Arrange
            RecordLockingRequestDTO aRequest = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.unlockCorrectiveAction(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnlockCorrectiveAction + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockCorrectiveAction + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockCorrectiveAction method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testUnlockCorrectiveAction_EmptyRequest() {
        try {
            //Arrange
            RecordLockingRequestDTO aRequest = new RecordLockingRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            RecordLockingResponseDTO result = instance.unlockCorrectiveAction(aRequest);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnlockCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of lockCorrectiveAction method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testLockCorrectiveAction_NullRequest() {
        try {
            //Arrange
            RecordLockingRequestDTO aRequest = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            RecordLockingResponseDTO expResult = null;

            //Act
            RecordLockingResponseDTO result = instance.lockCorrectiveAction(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testLockCorrectiveAction + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockCorrectiveAction + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of lockCorrectiveAction method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testLockCorrectiveAction_EmptyRequest() {
        try {
            //Arrange
            RecordLockingRequestDTO aRequest = new RecordLockingRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            RecordLockingResponseDTO result = instance.lockCorrectiveAction(aRequest);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testLockCorrectiveAction + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockCorrectiveAction + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of correctiveActionCleanup method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCorrectiveActionCleanup_NullRequest() {
        try {
            //Arrange
            CorrectiveActionCleanupRequestDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("Test");
            CorrectiveActionController instance = new CorrectiveActionController();
            CaCreateOrUpdateResponseDTO expResult = null;

            //Act
            CaCreateOrUpdateResponseDTO result = instance.correctiveActionCleanup(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCorrectiveActionCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCorrectiveActionCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of correctiveActionCleanup method, of class
     * CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCorrectiveActionCleanup_EmptyRequest() {
        try {
            //Arrange
            CorrectiveActionCleanupRequestDTO aRequest = new CorrectiveActionCleanupRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("Test");
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaCreateOrUpdateResponseDTO result = instance.correctiveActionCleanup(aRequest, request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCorrectiveActionCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCorrectiveActionCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createLinkedCa method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCreateLinkedCa_NullRequest() {
        try {
            //Arrange
            CreateLinkedCAFromAMRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CorrectiveActionResponseDTO expResult = null;

            //Act
            CorrectiveActionResponseDTO result = instance.createLinkedCa(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateLinkedCa + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateLinkedCa + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createLinkedCa method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testCreateLinkedCa_EmptyRequest() {
        try {
            //Arrange
            CreateLinkedCAFromAMRequestDTO req = new CreateLinkedCAFromAMRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CorrectiveActionResponseDTO result = instance.createLinkedCa(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateLinkedCa + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateLinkedCa + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getFactoryCodeList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetFactoryCodeList_NullRequest() {
        try {
            //Arrange
            CaFactoryCodeRequestDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            CaFactoryCodeResponseDTO expResult = null;

            //Act
            CaFactoryCodeResponseDTO result = instance.getFactoryCodeList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetFactoryCodeList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFactoryCodeList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getFactoryCodeList method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetFactoryCodeList_EmptyRequest() {
        try {
            //Arrange
            CaFactoryCodeRequestDTO req = new CaFactoryCodeRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            CaFactoryCodeResponseDTO result = instance.getFactoryCodeList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetFactoryCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetFactoryCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_NullRequest() {
        try {
            //Arrange
            CaBaseDTO req = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            ResponseEntity expResult = null;

            //Act
            ResponseEntity result = instance.downloadReport(req);

            resultValue = result.getStatusCode().toString();
            
            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadReport + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_EmptyRequest() {
        try {
            //Arrange
            CaBaseDTO req = new CaBaseDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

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
     * Test of getPwadmin method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetPwadmin_NullRequest() {
        try {
            //Arrange
            pwAdminRequestDTO request = null;
            CorrectiveActionController instance = new CorrectiveActionController();
            caPwAdminResponseDTO expResult = null;

            //Act
            caPwAdminResponseDTO result = instance.getPwadmin(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPwadmin + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPwadmin + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPwadmin method, of class CorrectiveActionController.
     */
    //@Ignore
    @Test
    public void testGetPwadmin_EmptyRequest() {
        try {
            //Arrange
            pwAdminRequestDTO request = new pwAdminRequestDTO();
            CorrectiveActionController instance = new CorrectiveActionController();

            //Act
            caPwAdminResponseDTO result = instance.getPwadmin(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPwadmin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPwadmin + emptyRequest + testFailed + e);
        }
    }

}
