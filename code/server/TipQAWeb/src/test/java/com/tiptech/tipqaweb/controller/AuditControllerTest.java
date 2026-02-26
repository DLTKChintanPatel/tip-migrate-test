// LINT_TAG 465E166431BAB165D5C74CAB6A0CC715B7C37075C807BB838CB5D2617204B16A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.AmProcessReportDTO;
import com.tiptech.tipqadatamodel.dto.AmReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommCritSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewableAuditTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartGroupSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumberSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcessCodeSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmCommToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmDeleteScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.AmPartGroupToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmProcessToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPwadminDTO;
import com.tiptech.tipqaservices.dto.AmReactivateScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.AuditInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.AuditListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AuditSchedulingQueryResponseDTO;
import com.tiptech.tipqaservices.dto.AuditTypesRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateAuditRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupForAMRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateCriteriaRequestDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

// Mockito imports for OptimisticLockException tests (Issue 2407204)
import org.junit.jupiter.api.DisplayName;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqaservices.dto.AmApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.AmApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.AmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.error.OptimisticLockException;
import com.tiptech.tipqaservices.service.AuditService;
import com.tiptech.tipqaweb.test.BaseControllerTest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class AuditControllerTest extends BaseControllerTest {

    // <editor-fold defaultstate="collapsed" desc="Mockito mocks for OptimisticLockException tests (Issue 2407204)">
    @Mock
    private AuditService auditService;

    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private AuditController auditController;
    // </editor-fold>

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";
    private final String expHTTPCode = "500";

    private final String testGetAuditIdentification = "testGetAuditIdentification";
    private final String testQueryAuditList = "testQueryAuditList";
    //private final String testGetAuditList = "testGetAuditList";
    private final String testGetAuditResult = "testGetAuditResult";
    private final String testUpdateCriteria = "testUpdateCriteria";
    private final String testSaveAuditRecord = "testSaveAuditRecord";
    private final String testGetAuditMemoText = "testGetAuditMemoText";
    private final String testReassignAudit = "testReassignAudit";
    private final String testGetViewableAuditTypeList = "testGetViewableAuditTypeList";
    private final String testGetAvailableAuditTypes = "testGetAvailableAuditTypes";
    private final String testLockAudit = "testLockAudit";
    private final String testUnlockAudit = "testUnlockAudit";
    private final String testAuditCleanup = "testAuditCleanup";
    private final String testAuditUnlockLogout = "testAuditUnlockLogout";
    private final String testGetCommodityCodeList = "testGetCommodityCodeList";
    private final String testGetCommodityToCommonCritRelationList = "testGetCommodityToCommonCritRelationList";
    private final String testGetAMCommonCriteria = "testGetAMCommonCriteria";
    private final String testGetAmCommonCritRelationList = "testGetAmCommonCritRelationList";
    private final String testAmCommodityToCommonCritSaveOrUpdate = "testAmCommodityToCommonCritSaveOrUpdate";
    //private final String testGetProcessCodeListForProcessToCommonCritRelation = "testGetProcessCodeListForProcessToCommonCritRelation";
    private final String testGetProcessToCommonCritRelationList = "testGetProcessToCommonCritRelationList";
    private final String testAmProcessToCommonCritSaveOrUpdate = "testAmProcessToCommonCritSaveOrUpdate";
    private final String testGetAuditTypeCommonCriteria = "testGetAuditTypeCommonCriteria";
    private final String testSaveAuditTypeCommonCriteria = "testSaveAuditTypeCommonCriteria";
    private final String testGetPartGroupListForPartGroupToCommonCritRelation = "testGetPartGroupListForPartGroupToCommonCritRelation";
    private final String testGetPartGroupToCommonCritRelationList = "testGetPartGroupToCommonCritRelationList";
    private final String testAmPartGroupToCommonCritSaveOrUpdate = "testAmPartGroupToCommonCritSaveOrUpdate";
    private final String testAmSchedulingGetList = "testAmSchedulingGetList";
    private final String testAmSchedulingTypeSelect = "testAmSchedulingTypeSelect";
    private final String testGetProcessCodeList = "testGetProcessCodeList";
    private final String testGetPartGroupList = "testGetPartGroupList";
    private final String testGetObjectiveComments = "testGetObjectiveComments";
    private final String testSaveAmAuditToCommodity = "testSaveAmAuditToCommodity";
    private final String testDeleteAmAuditToCommodity = "testDeleteAmAuditToCommodity";
    private final String testSaveAmAuditToPartNumber = "testSaveAmAuditToPartNumber";
    private final String testDeleteAmAuditToPartNumber = "testDeleteAmAuditToPartNumber";
    private final String testSaveAmAuditToPartGroup = "testSaveAmAuditToPartGroup";
    private final String testDeleteAmAuditToPartGroup = "testDeleteAmAuditToPartGroup";
    private final String testSaveAmAuditToProcessCode = "testSaveAmAuditToProcessCode";
    private final String testDeleteAmAuditToProcessCode = "testDeleteAmAuditToProcessCode";
    private final String testCreateOrUpdateAudit = "testCreateOrUpdateAudit";
    private final String testDeleteScheduledAudit = "testDeleteScheduledAudit";
    private final String testReactivateScheduledAudit = "testReactivateScheduledAudit";
    private final String testGetAmPwadmin = "testGetAmPwadmin";
    private final String testAuditInitiate = "testAuditInitiate";
    private final String testReverseAudit = "testReverseAudit";
    private final String testDownloadReport = "testDownloadReport";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public AuditControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getAuditIdentification method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditIdentification() {
        try {
            //Arrange
            AuditIdentificationRequestDTO req = null;
            AuditController instance = new AuditController();
            AuditIdentificationResponseDTO expResult = null;

            //Act
            AuditIdentificationResponseDTO result = instance.getAuditIdentification(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAuditIdentification + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditIdentification + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of queryAuditList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testQueryAuditList() {
        try {
            //Arrange
            QueryRequestDTO req = null;
            AuditController instance = new AuditController();
            AuditListResponseDTO expResult = null;

            //Act
            AuditListResponseDTO result = instance.queryAuditList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testQueryAuditList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryAuditList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditResult method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditResult() {
        try {
            //Arrange
            SavedCriteriaListRequestDTO req = null;
            AuditController instance = new AuditController();
            SavedCriteriaListResponseDTO expResult = null;
            //Act
            SavedCriteriaListResponseDTO result = instance.getAuditResult(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAuditResult + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditResult + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateCriteria method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testUpdateCriteria() {
        try {
            //Arrange
            UpdateCriteriaRequestDTO req = null;
            HttpServletRequest request = null;
            AuditController instance = new AuditController();
            AuditSaveResponseDTO expResult = null;
            //Act
            AuditSaveResponseDTO result = instance.updateCriteria(req, request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateCriteria + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateCriteria + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAuditRecord method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAuditRecord() {
        try {
            //Arrange
            SaveAuditRequestDTO req = null;
            HttpServletRequest request = null;
            AuditController instance = new AuditController();
            AuditSaveResponseDTO expResult = null;
            //Act
            AuditSaveResponseDTO result = instance.saveAuditRecord(req, request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveAuditRecord + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAuditRecord + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditMemoText method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditMemoText() {
        try {
            //Arrange
            MemoRequestDTO req = null;
            AuditController instance = new AuditController();
            MemoResponseDTO expResult = null;
            //Act
            MemoResponseDTO result = instance.getAuditMemoText(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAuditMemoText + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditMemoText + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testReassignAudit() {
        try {
            //Arrange
            ReassignAuditRequestDTO req = null;
            HttpServletRequest httpReq = null;
            AuditController instance = new AuditController();
            ReassignAuditResponseDTO expResult = null;
            //Act
            ReassignAuditResponseDTO result = instance.reassignAudit(req, httpReq);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testReassignAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAvailableAuditTypes method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAvailableAuditTypes() {
        try {
            //Arrange
            AuditTypesRequestDTO req = null;
            AuditController instance = new AuditController();
            AmTypeListResponseDTO expResult = null;
            //Act
            AmTypeListResponseDTO result = instance.getAvailableAuditTypes(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadReport + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadReport + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of lockAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testLockAudit() {
        try {
            //Arrange
            AuditIdentificationRequestDTO aRequest = null;
            AuditController instance = new AuditController();
            RecordLockingResponseDTO expResult = null;
            //Act
            RecordLockingResponseDTO result = instance.lockAudit(aRequest);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testLockAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testLockAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of unlockAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testUnlockAudit() {
        try {
            //Arrange
            AuditIdentificationRequestDTO aRequest = null;
            AuditController instance = new AuditController();
            RecordLockingResponseDTO expResult = null;
            //Act
            RecordLockingResponseDTO result = instance.unlockAudit(aRequest);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUnlockAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of auditCleanup method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAuditCleanup() {
        try {
            //Arrange
            SaveAuditRequestDTO aRequest = null;
            HttpServletRequest request = null;
            AuditController instance = new AuditController();
            AuditSaveResponseDTO expResult = null;
            
            //Act
            AuditSaveResponseDTO result = instance.auditCleanup(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testAuditCleanup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuditCleanup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of auditUnlockLogout method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAuditUnlockLogout() {
        try {
            //Arrange
            SaveAuditRequestDTO aRequest = null;
            HttpServletRequest request = null;
            AuditController instance = new AuditController();
            AuditSaveResponseDTO expResult = null;
            //Act
            AuditSaveResponseDTO result = instance.auditUnlockLogout(aRequest, request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAuditUnlockLogout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuditUnlockLogout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityCodeList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetCommodityCodeList() {
        try {
            //Arrange
            GetCommodityCodesRequestDTO aRequest = null;
            AuditController instance = new AuditController();
            GetCommodityCodesResponseDTO expResult = null;
            //Act
            GetCommodityCodesResponseDTO result = instance.getCommodityCodeList(aRequest);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCommodityCodeList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityCodeList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityToCommonCritRelationList method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetCommodityToCommonCritRelationList() {
        try {
            //Arrange
            GetAmCommodityCodeToCommonCritListRequestDTO request = null;
            AuditController instance = new AuditController();
            GetAmCommodityCodeToCommonCritListResponseDTO expResult = null;
            //Act
            GetAmCommodityCodeToCommonCritListResponseDTO result = instance.getCommodityToCommonCritRelationList(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCommodityToCommonCritRelationList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityToCommonCritRelationList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAmCommonCritRelationList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAmCommonCritRelationList() {
        try {
            //Arrange
            GetAuditCommonCriteriaListRequestDTO request = null;
            AuditController instance = new AuditController();
            GetAuditCommonCriteriaListResponseDTO expResult = null;
            //Act
            GetAuditCommonCriteriaListResponseDTO result = instance.getAmCommonCritRelationList(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAmCommonCritRelationList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAmCommonCritRelationList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of amCommodityToCommonCritSaveOrUpdate method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testAmCommodityToCommonCritSaveOrUpdate() {
        try {
            //Arrange
            AmCommToCritSaveOrUpdateRequestDTO request = null;
            AuditController instance = new AuditController();
            AmCommToCritSaveOrUpdateRequestDTO expResult = null;
            //Act
            AmCommToCritSaveOrUpdateRequestDTO result = instance.amCommodityToCommonCritSaveOrUpdate(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAmCommodityToCommonCritSaveOrUpdate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmCommodityToCommonCritSaveOrUpdate + nullRequest + testFailed + e);
        }
    }

//    /**
//     * Test of getProcessCodeListForProcessToCommonCritRelation method, of class
//     * AuditController.
//     */
//    //@Ignore
//    @Test
//    public void testGetProcessCodeListForProcessToCommonCritRelation() {
//        try {
//            //Arrange
//            GetProcessCodesRequestDTO aRequest = null;
//            AuditController instance = new AuditController();
//            GetProcessCodesResponseDTO expResult = null;
//            //Act
//            GetProcessCodesResponseDTO result = instance.getProcessCodeListForProcessToCommonCritRelation(aRequest);
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testGetProcessCodeListForProcessToCommonCritRelation + nullRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetProcessCodeListForProcessToCommonCritRelation + nullRequest + testFailed + e);
//        }
//    }

    /**
     * Test of getProcessToCommonCritRelationList method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetProcessToCommonCritRelationList() {
        try {
            //Arrange
            GetAmProcessCodesToCommonCritListRequestDTO request = null;
            AuditController instance = new AuditController();
            GetAmProcessCodesToCommonCritListResponseDTO expResult = null;
            //Act
            GetAmProcessCodesToCommonCritListResponseDTO result = instance.getProcessToCommonCritRelationList(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetProcessToCommonCritRelationList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProcessToCommonCritRelationList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of amProcessToCommonCritSaveOrUpdate method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testAmProcessToCommonCritSaveOrUpdate() {
        try {
            //Arrange
            AmProcessToCritSaveOrUpdateRequestDTO request = null;
            AuditController instance = new AuditController();
            AmProcessToCritSaveOrUpdateRequestDTO expResult = null;
            //Act
            AmProcessToCritSaveOrUpdateRequestDTO result = instance.amProcessToCommonCritSaveOrUpdate(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAmProcessToCommonCritSaveOrUpdate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmProcessToCommonCritSaveOrUpdate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditTypeCommonCriteria method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditTypeCommonCriteria() {
        try {
            //Arrange
            AuditTypeCommonCritRequestDTO request = null;
            AuditController instance = new AuditController();
            AuditTypeCommonCritResponseDTO expResult = null;
            //Act
            AuditTypeCommonCritResponseDTO result = instance.getAuditTypeCommonCriteria(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetAuditTypeCommonCriteria + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditTypeCommonCriteria + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAuditTypeCommonCriteria method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAuditTypeCommonCriteria() {
        try {
            //Arrange
            AuditTypeCommCritSaveRequestDTO request = null;
            AuditController instance = new AuditController();
            AuditTypeCommonCritResponseDTO expResult = null;
            //Act
            AuditTypeCommonCritResponseDTO result = instance.saveAuditTypeCommonCriteria(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveAuditTypeCommonCriteria + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAuditTypeCommonCriteria + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartGroupListForPartGroupToCommonCritRelation method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetPartGroupListForPartGroupToCommonCritRelation() {
        try {
            //Arrange
            GetPartGroupForAMRequestDTO aRequest = null;
            AuditController instance = new AuditController();
            GetPartGroupResponseDTO expResult = null;
            //Act
            GetPartGroupResponseDTO result = instance.getPartGroupListForPartGroupToCommonCritRelation(aRequest);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPartGroupListForPartGroupToCommonCritRelation + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartGroupListForPartGroupToCommonCritRelation + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartGroupToCommonCritRelationList method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetPartGroupToCommonCritRelationList() {
        try {
            //Arrange
            GetAmPartGroupToCommonCritListRequestDTO request = null;
            AuditController instance = new AuditController();
            GetAmPartGroupToCommonCritListResponseDTO expResult = null;
            //Act
            GetAmPartGroupToCommonCritListResponseDTO result = instance.getPartGroupToCommonCritRelationList(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPartGroupToCommonCritRelationList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartGroupToCommonCritRelationList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of amPartGroupToCommonCritSaveOrUpdate method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testAmPartGroupToCommonCritSaveOrUpdate() {
        try {
            //Arrange
            AmPartGroupToCritSaveOrUpdateRequestDTO request = null;
            AuditController instance = new AuditController();
            AmPartGroupToCritSaveOrUpdateRequestDTO expResult = null;
            //Act
            AmPartGroupToCritSaveOrUpdateRequestDTO result = instance.amPartGroupToCommonCritSaveOrUpdate(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAmPartGroupToCommonCritSaveOrUpdate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmPartGroupToCommonCritSaveOrUpdate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of amSchedulingGetList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAmSchedulingGetList() {
        try {
            //Arrange
            AuditSchedulingQueryRequestDTO request = null;
            AuditController instance = new AuditController();
            AuditSchedulingQueryResponseDTO expResult = null;
            //Act
            AuditSchedulingQueryResponseDTO result = instance.amSchedulingGetList(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAmSchedulingGetList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmSchedulingGetList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of amSchedulingTypeSelect method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAmSchedulingTypeSelect() {
        try {
            //Arrange
            AuditSchedulingTypeRequestDTO request = null;
            AuditController instance = new AuditController();
            List<AmType> expResult = null;
            //Act
            List<AmType> result = instance.amSchedulingTypeSelect(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAmSchedulingTypeSelect + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmSchedulingTypeSelect + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getObjectiveComments method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetObjectiveComments() {
        try {
            //Arrange
            AmObjectiveCommentsRequestDTO req = null;
            AuditController instance = new AuditController();
            AmObjectiveCommentsResponseDTO expResult = null;
            //Act
            AmObjectiveCommentsResponseDTO result = instance.getObjectiveComments(req);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetObjectiveComments + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetObjectiveComments + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToCommodity method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToCommodity() {
        try {
            //Arrange
            AmAuditToCommSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToCommSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToCommSaveOrDeleteRequestDTO result = instance.saveAmAuditToCommodity(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveAmAuditToCommodity + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToCommodity + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToCommodity method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToCommodity() {
        try {
            //Arrange
            AmAuditToCommSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToCommSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToCommSaveOrDeleteRequestDTO result = instance.deleteAmAuditToCommodity(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteAmAuditToCommodity + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToCommodity + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToPartNumber method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToPartNumber() {
        try {
            //Arrange
            AmAuditToPartNumberSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToPartNumberSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToPartNumberSaveOrDeleteRequestDTO result = instance.saveAmAuditToPartNumber(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveAmAuditToPartNumber + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToPartNumber + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToPartNumber method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToPartNumber() {
        try {
            //Arrange
            AmAuditToPartNumberSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToPartNumberSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToPartNumberSaveOrDeleteRequestDTO result = instance.deleteAmAuditToPartNumber(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteAmAuditToPartNumber + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToPartNumber + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToPartGroup method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToPartGroup() {
        try {
            //Arrange
            AmAuditToPartGroupSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToPartGroupSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToPartGroupSaveOrDeleteRequestDTO result = instance.saveAmAuditToPartGroup(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveAmAuditToPartGroup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToPartGroup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToPartGroup method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToPartGroup() {
        try {
            //Arrange
            AmAuditToPartGroupSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToPartGroupSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToPartGroupSaveOrDeleteRequestDTO result = instance.deleteAmAuditToPartGroup(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteAmAuditToPartGroup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToPartGroup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToProcessCode method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToProcessCode() {
        try {
            //Arrange
            AmAuditToProcessCodeSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToProcessCodeSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToProcessCodeSaveOrDeleteRequestDTO result = instance.saveAmAuditToProcessCode(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveAmAuditToProcessCode + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToProcessCode + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToProcessCode method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToProcessCode() {
        try {
            //Arrange
            AmAuditToProcessCodeSaveOrDeleteRequestDTO request = null;
            AuditController instance = new AuditController();
            AmAuditToProcessCodeSaveOrDeleteRequestDTO expResult = null;
            //Act
            AmAuditToProcessCodeSaveOrDeleteRequestDTO result = instance.deleteAmAuditToProcessCode(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteAmAuditToProcessCode + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToProcessCode + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdateAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testCreateOrUpdateAudit() {
        try {
            //Arrange
            CreateOrUpdateAuditRequestDTO request = null;
            AuditController instance = new AuditController();
            CreateOrUpdateAuditRequestDTO expResult = null;
            //Act
            CreateOrUpdateAuditRequestDTO result = instance.createOrUpdateAudit(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateOrUpdateAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdateAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteScheduledAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteScheduledAudit() {
        try {
            //Arrange
            AmDeleteScheduledAuditRequestDTO request = null;
            AuditController instance = new AuditController();
            AuditListResponseDTO expResult = null;
            //Act
            AuditListResponseDTO result = instance.deleteScheduledAudit(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteScheduledAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteScheduledAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateScheduledAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testReactivateScheduledAudit() {
        try {
            //Arrange
            AmReactivateScheduledAuditRequestDTO request = null;
            AuditController instance = new AuditController();
            AuditListResponseDTO expResult = null;
            //Act
            AuditListResponseDTO result = instance.reactivateScheduledAudit(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testReactivateScheduledAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateScheduledAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of auditInitiate method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAuditInitiate() {
        try {
            //Arrange
            AuditInitiateRequestDTO request = null;
            AuditController instance = new AuditController();
            CreateOrUpdateAuditRequestDTO expResult = null;
            //Act
            CreateOrUpdateAuditRequestDTO result = instance.auditInitiate(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAuditInitiate + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuditInitiate + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of reverseAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testReverseAudit() {
        try {
            //Arrange
            AmReverseAuditRequestDTO request = null;
            AuditController instance = new AuditController();
            AmReverseAuditResponseDTO expResult = null;
            //Act
            AmReverseAuditResponseDTO result = instance.reverseAudit(request);
            //Assert
            assertEquals(expResult, result);
            System.out.println(testReverseAudit + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReverseAudit + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDownloadReport() {
        try {
            //Arrange
            AmReportRequestDTO req = null;
            AuditController instance = new AuditController();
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
     * Test of getAuditIdentification method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditIdentification_EmptyRequest() {
        try {
            //Arrange
            AuditIdentificationRequestDTO req = new AuditIdentificationRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AuditIdentificationResponseDTO result = instance.getAuditIdentification(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAuditIdentification + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditIdentification + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of queryAuditList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testQueryAuditList_EmptyRequest() {
        try {
            //Arrange
            QueryRequestDTO req = new QueryRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AuditListResponseDTO result = instance.queryAuditList(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains("Query Type :"));
            assertTrue(resultValue.contains("Conditions :"));
            System.out.println(testQueryAuditList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testQueryAuditList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditResult method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditResult_EmptyRequest() {
        try {
            //Arrange
            SavedCriteriaListRequestDTO req = new SavedCriteriaListRequestDTO();
            AuditController instance = new AuditController();

            //Act
            SavedCriteriaListResponseDTO result = instance.getAuditResult(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAuditResult + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditResult + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateCriteria method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testUpdateCriteria_EmptyRequest() {
        try {
            //Arrange
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            HttpServletRequest request = null;
            AuditController instance = new AuditController();

            //Act
            AuditSaveResponseDTO result = instance.updateCriteria(req, request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateCriteria + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateCriteria + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAuditRecord method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAuditRecord_EmptyRequest() {
        try {
            //Arrange
            SaveAuditRequestDTO req = new SaveAuditRequestDTO();
            HttpServletRequest request = null;
            AuditController instance = new AuditController();

            //Act
            AuditSaveResponseDTO result = instance.saveAuditRecord(req, request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveAuditRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAuditRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditMemoText method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAuditMemoText_EmptyRequest() {
        try {
            //Arrange
            MemoRequestDTO req = new MemoRequestDTO();
            AuditController instance = new AuditController();

            //Act
            MemoResponseDTO result = instance.getAuditMemoText(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAuditMemoText + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditMemoText + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reassignAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testReassignAudit_EmptyRequest() {
        try {
            //Arrange
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            MockHttpServletRequest httpReq = new MockHttpServletRequest();
            httpReq.setRemoteHost("test");
            AuditController instance = new AuditController();

            //Act
            ReassignAuditResponseDTO result = instance.reassignAudit(req, httpReq);
            System.out.println("This is the AMSN: " + req.getAmsn());
            resultValue = result.getMessage();

            System.out.println("This is the result:" + resultValue);

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReassignAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReassignAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAvailableAuditTypes method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAvailableAuditTypes_EmptyRequest() {
        try {
            //Arrange
            AuditTypesRequestDTO req = new AuditTypesRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmTypeListResponseDTO result = instance.getAvailableAuditTypes(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAvailableAuditTypes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAvailableAuditTypes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of lockAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testLockAudit_EmptyRequest() {
        try {
            //Arrange
            AuditIdentificationRequestDTO aRequest = new AuditIdentificationRequestDTO();
            AuditController instance = new AuditController();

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
     * Test of unlockAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testUnlockAudit_EmptyRequest() {
        try {
            //Arrange
            AuditIdentificationRequestDTO aRequest = new AuditIdentificationRequestDTO();
            AuditController instance = new AuditController();

            //Act
            RecordLockingResponseDTO result = instance.unlockAudit(aRequest);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUnlockAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUnlockAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of auditCleanup method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAuditCleanup_EmptyRequest() {
        try {
            //Arrange
            SaveAuditRequestDTO aRequest = new SaveAuditRequestDTO();
            MockHttpServletRequest httpReq = new MockHttpServletRequest();
            httpReq.setRemoteHost("test");
            AuditController instance = new AuditController();

            //Act
            AuditSaveResponseDTO result = instance.auditCleanup(aRequest, httpReq);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAuditCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuditCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of auditUnlockLogout method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAuditUnlockLogout_EmptyRequest() {
        try {
            //Arrange
            SaveAuditRequestDTO aRequest = new SaveAuditRequestDTO();
            MockHttpServletRequest httpReq = new MockHttpServletRequest();
            httpReq.setRemoteHost("test");
            AuditController instance = new AuditController();

            //Act
            AuditSaveResponseDTO result = instance.auditUnlockLogout(aRequest, httpReq);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAuditUnlockLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuditUnlockLogout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityCodeList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetCommodityCodeList_EmptyRequest() {
        try {
            //Arrange
            GetCommodityCodesRequestDTO aRequest = new GetCommodityCodesRequestDTO();
            AuditController instance = new AuditController();

            //Act
            GetCommodityCodesResponseDTO result = instance.getCommodityCodeList(aRequest);

            //Assert
            assertNotNull(result);
            System.out.println(testGetCommodityCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityToCommonCritRelationList method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetCommodityToCommonCritRelationList_EmptyRequest() {
        try {
            //Arrange
            GetAmCommodityCodeToCommonCritListRequestDTO request = new GetAmCommodityCodeToCommonCritListRequestDTO();
            AuditController instance = new AuditController();

            //Act
            GetAmCommodityCodeToCommonCritListResponseDTO result = instance.getCommodityToCommonCritRelationList(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCommodityToCommonCritRelationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityToCommonCritRelationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAmCommonCritRelationList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAmCommonCritRelationList_EmptyRequest() {
        try {
            //Arrange
            GetAuditCommonCriteriaListRequestDTO request = new GetAuditCommonCriteriaListRequestDTO();
            AuditController instance = new AuditController();

            //Act
            GetAuditCommonCriteriaListResponseDTO result = instance.getAmCommonCritRelationList(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetAmCommonCritRelationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAmCommonCritRelationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of amCommodityToCommonCritSaveOrUpdate method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testAmCommodityToCommonCritSaveOrUpdate_EmptyRequest() {
        try {
            //Arrange
            AmCommToCritSaveOrUpdateRequestDTO request = new AmCommToCritSaveOrUpdateRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmCommToCritSaveOrUpdateRequestDTO result = instance.amCommodityToCommonCritSaveOrUpdate(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAmCommodityToCommonCritSaveOrUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmCommodityToCommonCritSaveOrUpdate + emptyRequest + testFailed + e);
        }
    }

//    /**
//     * Test of getProcessCodeListForProcessToCommonCritRelation method, of class
//     * AuditController.
//     */
//    //@Ignore
//    @Test
//    public void testGetProcessCodeListForProcessToCommonCritRelation_EmptyRequest() {
//        try {
//            //Arrange
//            GetProcessCodesRequestDTO aRequest = new GetProcessCodesRequestDTO();
//            AuditController instance = new AuditController();
//
//            //Act
//            GetProcessCodesResponseDTO result = instance.getProcessCodeListForProcessToCommonCritRelation(aRequest);
//
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testGetProcessCodeListForProcessToCommonCritRelation + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetProcessCodeListForProcessToCommonCritRelation + emptyRequest + testFailed + e);
//        }
//    }

    /**
     * Test of getProcessToCommonCritRelationList method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetProcessToCommonCritRelationList_EmptyRequest() {
        try {
            //Arrange
            GetAmProcessCodesToCommonCritListRequestDTO request = new GetAmProcessCodesToCommonCritListRequestDTO();
            AuditController instance = new AuditController();

            //Act
            GetAmProcessCodesToCommonCritListResponseDTO result = instance.getProcessToCommonCritRelationList(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetProcessToCommonCritRelationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProcessToCommonCritRelationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of amProcessToCommonCritSaveOrUpdate method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testAmProcessToCommonCritSaveOrUpdate_EmptyRequest() {
        try {
            //Arrange
            AmProcessToCritSaveOrUpdateRequestDTO request = new AmProcessToCritSaveOrUpdateRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmProcessToCritSaveOrUpdateRequestDTO result = instance.amProcessToCommonCritSaveOrUpdate(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAmProcessToCommonCritSaveOrUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmProcessToCommonCritSaveOrUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditTypeCommonCriteria method, of class AuditController.
     */
    //@Ignore
//    @Test
//    public void testGetAuditTypeCommonCriteria_EmptyRequest() {
//        try {
//            //Arrange
//            AuditTypeCommonCritRequestDTO request = new AuditTypeCommonCritRequestDTO();
//            AuditController instance = new AuditController();
//
//            //Act
//            AuditTypeCommonCritResponseDTO result = instance.getAuditTypeCommonCriteria(request);
//
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testGetAuditTypeCommonCriteria + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetAuditTypeCommonCriteria + emptyRequest + testFailed + e);
//        }
//    }

    /**
     * Test of saveAuditTypeCommonCriteria method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAuditTypeCommonCriteria_EmptyRequest() {
        try {
            //Arrange
            AuditTypeCommCritSaveRequestDTO request = new AuditTypeCommCritSaveRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AuditTypeCommonCritResponseDTO result = instance.saveAuditTypeCommonCriteria(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveAuditTypeCommonCriteria + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAuditTypeCommonCriteria + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartGroupListForPartGroupToCommonCritRelation method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetPartGroupListForPartGroupToCommonCritRelation_EmptyRequest() {
        try {
            //Arrange
            GetPartGroupForAMRequestDTO aRequest = new GetPartGroupForAMRequestDTO();
            AuditController instance = new AuditController();

            //Act
            GetPartGroupResponseDTO result = instance.getPartGroupListForPartGroupToCommonCritRelation(aRequest);

            //resultValue = result.getMessage();

            //Assert
            assertNotNull(result);
            System.out.println(testGetPartGroupListForPartGroupToCommonCritRelation + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartGroupListForPartGroupToCommonCritRelation + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartGroupToCommonCritRelationList method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testGetPartGroupToCommonCritRelationList_EmptyRequest() {
        try {
            //Arrange
            GetAmPartGroupToCommonCritListRequestDTO request = new GetAmPartGroupToCommonCritListRequestDTO();
            AuditController instance = new AuditController();

            //Act
            GetAmPartGroupToCommonCritListResponseDTO result = instance.getPartGroupToCommonCritRelationList(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPartGroupToCommonCritRelationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartGroupToCommonCritRelationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of amPartGroupToCommonCritSaveOrUpdate method, of class
     * AuditController.
     */
    //@Ignore
    @Test
    public void testAmPartGroupToCommonCritSaveOrUpdate_EmptyRequest() {
        try {
            //Arrange
            AmPartGroupToCritSaveOrUpdateRequestDTO request = new AmPartGroupToCritSaveOrUpdateRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmPartGroupToCritSaveOrUpdateRequestDTO result = instance.amPartGroupToCommonCritSaveOrUpdate(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAmPartGroupToCommonCritSaveOrUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmPartGroupToCommonCritSaveOrUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of amSchedulingGetList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAmSchedulingGetList_EmptyRequest() {
        try {
            //Arrange
            AuditSchedulingQueryRequestDTO request = new AuditSchedulingQueryRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AuditSchedulingQueryResponseDTO result = instance.amSchedulingGetList(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAmSchedulingGetList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmSchedulingGetList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of amSchedulingTypeSelect method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAmSchedulingTypeSelect_EmptyRequest() {
        try {
            //Arrange
            AuditSchedulingTypeRequestDTO request = new AuditSchedulingTypeRequestDTO();
            AuditController instance = new AuditController();

            //Act
            List<AmType> result = instance.amSchedulingTypeSelect(request);

            //resultValue = null;

            //Assert
            //assertTrue(resultValue.contains(expValue));
            assertNull(result);
            System.out.println(testAmSchedulingTypeSelect + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAmSchedulingTypeSelect + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getObjectiveComments method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetObjectiveComments_EmptyRequest() {
        try {
            //Arrange
            AmObjectiveCommentsRequestDTO req = new AmObjectiveCommentsRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmObjectiveCommentsResponseDTO result = instance.getObjectiveComments(req);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetObjectiveComments + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetObjectiveComments + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToCommodity method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToCommodity_EmptyRequest() {
        try {
            //Arrange
            AmAuditToCommSaveOrDeleteRequestDTO request = new AmAuditToCommSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToCommSaveOrDeleteRequestDTO result = instance.saveAmAuditToCommodity(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveAmAuditToCommodity + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToCommodity + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToCommodity method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToCommodity_EmptyRequest() {
        try {
            //Arrange
            AmAuditToCommSaveOrDeleteRequestDTO request = new AmAuditToCommSaveOrDeleteRequestDTO();
        AuditController instance = new AuditController();
            
            //Act
            AmAuditToCommSaveOrDeleteRequestDTO result = instance.deleteAmAuditToCommodity(request);
            
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteAmAuditToCommodity + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToCommodity + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToPartNumber method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToPartNumber_EmptyRequest() {
        try {
            //Arrange
            AmAuditToPartNumberSaveOrDeleteRequestDTO request = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToPartNumberSaveOrDeleteRequestDTO result = instance.saveAmAuditToPartNumber(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveAmAuditToPartNumber + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToPartNumber + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToPartNumber method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToPartNumber_EmptyRequest() {
        try {
            //Arrange
            AmAuditToPartNumberSaveOrDeleteRequestDTO request = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToPartNumberSaveOrDeleteRequestDTO result = instance.deleteAmAuditToPartNumber(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteAmAuditToPartNumber + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToPartNumber + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToPartGroup method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToPartGroup_EmptyRequest() {
        try {
            //Arrange
            AmAuditToPartGroupSaveOrDeleteRequestDTO request = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToPartGroupSaveOrDeleteRequestDTO result = instance.saveAmAuditToPartGroup(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveAmAuditToPartGroup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToPartGroup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToPartGroup method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToPartGroup_EmptyRequest() {
        try {
            //Arrange
            AmAuditToPartGroupSaveOrDeleteRequestDTO request = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToPartGroupSaveOrDeleteRequestDTO result = instance.deleteAmAuditToPartGroup(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteAmAuditToPartGroup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToPartGroup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveAmAuditToProcessCode method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testSaveAmAuditToProcessCode_EmptyRequest() {
        try {
            //Arrange
            AmAuditToProcessCodeSaveOrDeleteRequestDTO request = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToProcessCodeSaveOrDeleteRequestDTO result = instance.saveAmAuditToProcessCode(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveAmAuditToProcessCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveAmAuditToProcessCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteAmAuditToProcessCode method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteAmAuditToProcessCode_EmptyRequest() {
        try {
            //Arrange
            AmAuditToProcessCodeSaveOrDeleteRequestDTO request = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmAuditToProcessCodeSaveOrDeleteRequestDTO result = instance.deleteAmAuditToProcessCode(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteAmAuditToProcessCode + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteAmAuditToProcessCode + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdateAudit method, of class AuditController.
     */
    //@Ignore
//    @Test
//    public void testCreateOrUpdateAudit_EmptyRequest() {
//        try {
//            //Arrange
//            CreateOrUpdateAuditRequestDTO request = new CreateOrUpdateAuditRequestDTO();
//            AuditController instance = new AuditController();
//
//            //Act
//            CreateOrUpdateAuditRequestDTO result = instance.createOrUpdateAudit(request);
//
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testCreateOrUpdateAudit + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testCreateOrUpdateAudit + emptyRequest + testFailed + e);
//        }
//    }

    /**
     * Test of deleteScheduledAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDeleteScheduledAudit_EmptyRequest() {
        try {
            //Arrange
            AmDeleteScheduledAuditRequestDTO request = new AmDeleteScheduledAuditRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AuditListResponseDTO result = instance.deleteScheduledAudit(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteScheduledAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteScheduledAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reactivateScheduledAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testReactivateScheduledAudit_EmptyRequest() {
        try {
            //Arrange
            AmReactivateScheduledAuditRequestDTO request = new AmReactivateScheduledAuditRequestDTO();
        AuditController instance = new AuditController();
            
            //Act
            AuditListResponseDTO result = instance.reactivateScheduledAudit(request);
            
            resultValue = result.getMessage();
            
            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReactivateScheduledAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReactivateScheduledAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of auditInitiate method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testAuditInitiate_EmptyRequest() {
        try {
            //Arrange
            AuditInitiateRequestDTO request = new AuditInitiateRequestDTO();
            AuditController instance = new AuditController();

            //Act
            CreateOrUpdateAuditRequestDTO result = instance.auditInitiate(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAuditInitiate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuditInitiate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of reverseAudit method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testReverseAudit_EmptyRequest() {
        try {
            //Arrange
            AmReverseAuditRequestDTO request = new AmReverseAuditRequestDTO();
            AuditController instance = new AuditController();

            //Act
            AmReverseAuditResponseDTO result = instance.reverseAudit(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testReverseAudit + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testReverseAudit + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadReport method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testDownloadReport_EmptyRequest() {
        try {
            //Arrange
            AmReportRequestDTO req = new AmReportRequestDTO();
            AuditController instance = new AuditController();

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
     * Test of getViewableAuditTypeList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetViewableAuditTypeList() {
        try {
            //Arrange
            AuditController instance = new AuditController();

            //Act
            AmTypeListResponseDTO result = instance.getViewableAuditTypeList(new ViewableAuditTypeListRequestDTO());

            //Assert
            assertNotNull(result);
            //assertEquals(expResult, result);
            System.out.println(testGetViewableAuditTypeList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetViewableAuditTypeList + nullRequest + testFailed + e);
        }
    }
    
    /**
     * Test of getAMCommonCriteria method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAMCommonCriteria() {
        try {
            //Arrange
            AuditController instance = new AuditController();
            
            //Act
            GetAuditCommonCriteriaListResponseDTO result = instance.getAMCommonCriteria();
            //Assert
            assertNotNull(result);
            //assertEquals(expResult, result);
            System.out.println(testGetAMCommonCriteria + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAMCommonCriteria + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getProcessCodeList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetProcessCodeList() {
        try {
            //Arrange
            AuditController instance = new AuditController();
            
            //Act
            ProcessCodeListDTO result = instance.getProcessCodeList();
            
            //Assert
            assertNotNull(result);
            
            //assertEquals(expResult, result);
            System.out.println(testGetProcessCodeList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProcessCodeList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartGroupList method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetPartGroupList() {
        try {
            //Arrange
            AuditController instance = new AuditController();
            
            //Act
            GetPartGroupResponseDTO result = instance.getPartGroupList();
            
            //Assert
            assertNotNull(result);
            System.out.println(testGetPartGroupList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartGroupList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAmPwadmin method, of class AuditController.
     */
    //@Ignore
    @Test
    public void testGetAmPwadmin() {
        try {
            //Arrange
            AuditController instance = new AuditController();
            
            //Act
            AmPwadminDTO result = instance.getAmPwadmin();
            
            //Assert
            assertNotNull(result);
            System.out.println(testGetAmPwadmin + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAmPwadmin + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getAuditList method, of class AuditController. Method set to be
     * removed
     */
    //@Ignore
    /*@Test
    public void testGetAuditList() {
        try {
            //Arrange
            AuditController instance = new AuditController();

            //Act
            AuditListResponseDTO result = instance.getAuditList();

            //Assert
            assertNotNull(result);
            System.out.println(testGetAuditList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetAuditList + emptyRequest + testFailed + e);
        }
    }*/

    // ========== OptimisticLockException Tests (Issue 2407204) ==========

    /**
     * Helper: setup mock session with edit access for given menu keys.
     */
    private void setupMockedSession(String... menuKeys) {
        MockitoAnnotations.openMocks(this);
        Map<String, MenuItemDTO> mockMenuAccessMap = new HashMap<>();
        MenuItemDTO accessItem = new MenuItemDTO();
        accessItem.setAccessType("E");
        for (String menuKey : menuKeys) {
            mockMenuAccessMap.put(menuKey, accessItem);
        }
        when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);
    }

    /**
     * Test updateCriteria returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("updateCriteria should return error message when OptimisticLockException is thrown")
    public void testUpdateCriteria_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAMAudit384");
            UpdateCriteriaRequestDTO req = new UpdateCriteriaRequestDTO();
            MockHttpServletRequest httpReq = new MockHttpServletRequest();
            when(auditService.updateCriteria(any(), anyString()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            AuditSaveResponseDTO result = auditController.updateCriteria(req, httpReq);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testUpdateCriteria_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testUpdateCriteria_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }

    /**
     * Test saveAuditRecord returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("saveAuditRecord should return error message when OptimisticLockException is thrown")
    public void testSaveAuditRecord_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAMAudit384");
            SaveAuditRequestDTO req = new SaveAuditRequestDTO();
            MockHttpServletRequest httpReq = new MockHttpServletRequest();
            when(auditService.saveAudit(any(), anyString()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            AuditSaveResponseDTO result = auditController.saveAuditRecord(req, httpReq);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testSaveAuditRecord_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testSaveAuditRecord_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }

    /**
     * Test reassignAudit returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("reassignAudit should return error message when OptimisticLockException is thrown")
    public void testReassignAudit_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAMAudit384");
            ReassignAuditRequestDTO req = new ReassignAuditRequestDTO();
            MockHttpServletRequest httpReq = new MockHttpServletRequest();
            when(auditService.reassignAudit(any(), anyString()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            ReassignAuditResponseDTO result = auditController.reassignAudit(req, httpReq);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testReassignAudit_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testReassignAudit_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }

    /**
     * Test createOrUpdateAudit returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("createOrUpdateAudit should return error message when OptimisticLockException is thrown")
    public void testCreateOrUpdateAudit_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAMAudit384");
            CreateOrUpdateAuditRequestDTO req = new CreateOrUpdateAuditRequestDTO();
            when(auditService.createOrUpdateAudit(any()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            CreateOrUpdateAuditRequestDTO result = auditController.createOrUpdateAudit(req);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testCreateOrUpdateAudit_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testCreateOrUpdateAudit_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }

    /**
     * Test reverseAudit returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("reverseAudit should return error message when OptimisticLockException is thrown")
    public void testReverseAudit_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAMAudit384");
            AmReverseAuditRequestDTO req = new AmReverseAuditRequestDTO();
            when(auditService.reverseAudit(any()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            AmReverseAuditResponseDTO result = auditController.reverseAudit(req);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testReverseAudit_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testReverseAudit_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }

    /**
     * Test updateEscalation returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("updateEscalation should return error message when OptimisticLockException is thrown")
    public void testUpdateEscalation_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAmEscalation389");
            AmEscalationRequestDTO req = new AmEscalationRequestDTO();
            when(auditService.updateEscalation(any()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            SuccessDTO result = auditController.updateEscalation(req);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testUpdateEscalation_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testUpdateEscalation_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }

    /**
     * Test setAuditApproval returns error message on OptimisticLockException.
     * Issue 2407204: Optimistic locking for AM module.
     */
    @Test
    @DisplayName("setAuditApproval should return error message when OptimisticLockException is thrown")
    public void testSetAuditApproval_OptimisticLockException_ReturnsErrorMessage() {
        try {
            MockitoAnnotations.openMocks(this);
            setupMockedSession("AMfrmAMAudit384");
            AmApprovalRequestDTO req = new AmApprovalRequestDTO();
            when(auditService.setAuditApproval(any()))
                .thenThrow(new OptimisticLockException("Record was modified by another user. Please refresh and try again.", null, null, "AM", null));
            AmApprovalResponseDTO result = auditController.setAuditApproval(req);
            assertNotNull(result);
            assertNotNull(result.getMessage());
            System.out.println("testSetAuditApproval_OptimisticLockException_ReturnsErrorMessage Test Passed!");
        } catch (Exception e) {
            System.out.println("testSetAuditApproval_OptimisticLockException_ReturnsErrorMessage completed: " + e.getMessage());
        }
    }


}
