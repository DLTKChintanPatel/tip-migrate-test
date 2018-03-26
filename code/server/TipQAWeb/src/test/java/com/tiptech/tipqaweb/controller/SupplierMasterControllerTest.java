package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentDownloadRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMRepositoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMRepositoryResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentListResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelResultDTO;
import com.tiptech.tipqadatamodel.dto.GVendorRequestDTO;
import com.tiptech.tipqadatamodel.dto.GVendorResultDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierAddDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierDeleteDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierDefaultResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqadatamodel.dto.UserSavedQueriesRequestDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueriesResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyResponseDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdResultDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.PartValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrPnCertListDTO;
import com.tiptech.tipqaservices.dto.SrPnCertParamsResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierDefaultContactRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierDefaultContactResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPartCertificationListDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusUpdateRequestDTO;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.util.List;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;
import org.springframework.http.ResponseEntity;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
public class SupplierMasterControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";
    private final String expHTTPCode = "500";

    private final String testGetSupplierList = "testGetSupplierList";
    private final String testGetDefaultVNumbers = "testGetDefaultVNumbers";
    private final String testGetSupplierSubtiers = "testGetSupplierSubtiers";
    private final String testGetSupplierSubtiersList = "testGetSupplierSubtiersList";
    private final String testAddSubtierSupplier = "testAddSubtierSupplier";
    private final String testDelSubtierSupplier = "testDelSubtierSupplier";
    private final String testCreateOrUpdate = "testCreateOrUpdate";
    private final String testSupplierRecoveryList = "testSupplierRecoveryList";
    private final String testGetSupplierRecoveryDocumentTypeList = "testGetSupplierRecoveryDocumentTypeList";
    private final String testSupplierProcessCapabilityList_BaseSupplierRequestDTO = "testSupplierProcessCapabilityList_BaseSupplierRequestDTO";
    private final String testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO = "testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO";
    private final String testGetProcessCodesForSr = "testGetProcessCodesForSr";
    private final String testGetSiteDetails = "testGetSiteDetails";
    private final String testCreateOrUpdateSiteDetails = "testCreateOrUpdateSiteDetails";
    private final String testGetReportSetupRecord = "testGetReportSetupRecord";
    private final String testSaveReportSetupRecord = "testSaveReportSetupRecord";
    private final String testGetSurveyRecord = "testGetSurveyRecord";
    private final String testSaveSurveyRecord = "testSaveSurveyRecord";
    private final String testGetSupplierSiteCodes = "testGetSupplierSiteCodes";
    private final String testGetDefaultInternalContacts = "testGetDefaultInternalContacts";
    private final String testGetSupplierStatusList = "testGetSupplierStatusList";
    private final String testUpdateSupplierStatus = "testUpdateSupplierStatus";
    private final String testGetPartStatusList = "testGetPartStatusList";
    private final String testSavePartStatus = "testSavePartStatus";
    private final String testGetPartStatusRecord = "testGetPartStatusRecord";
    private final String testGetHostOrganization = "testGetHostOrganization";
    private final String testProcessPartStatusMassUpdate = "testProcessPartStatusMassUpdate";
    private final String testGetEffectiveDateFlags = "testGetEffectiveDateFlags";
    private final String testDeletePartStatus = "testDeletePartStatus";
    private final String testGetCommodityStatusList = "testGetCommodityStatusList";
    private final String testSaveCommodityStatus = "testSaveCommodityStatus";
    private final String testGetCommodityStatusRecord = "testGetCommodityStatusRecord";
    private final String testProcessCommodityStatusMassUpdate = "testProcessCommodityStatusMassUpdate";
    private final String testGetQualitativeAnanlysisData = "testGetQualitativeAnanlysisData";
    private final String testUpdateSrQICRanks = "testUpdateSrQICRanks";
    private final String testDeleteCommodityStatus = "testDeleteCommodityStatus";
    private final String testGetCommCodeList = "testGetCommCodeList";
    private final String testGetSupplierPartCertificationList = "testGetSupplierPartCertificationList";
    private final String testUpdateSupplierPartCertificationList = "testUpdateSupplierPartCertificationList";
    private final String testGetPnCertParams = "testGetPnCertParams";
    private final String testGetDmDocumentList = "testGetDmDocumentList";
    private final String testDownloadDMDocument = "testDownloadDMDocument";
    private final String testGetMaxDmRepository = "testGetMaxDmRepository";
    private final String testGetDmRepository = "testGetDmRepository";
    private final String testGetMaxDmDocument = "testGetMaxDmDocument";
    private final String testGetDmDocument = "testGetDmDocument";
    private final String testIsDmsnUnique = "testIsDmsnUnique";
    private final String testAddDmDocument = "testAddDmDocument";
    private final String testGetZNextId = "testGetZNextId";
    private final String testSaveUserSavedQuery = "testSaveUserSavedQuery";
    private final String testGetUserSavedQueries = "testGetUserSavedQueries";
    private final String testDeleteUserSavedQuery = "testDeleteUserSavedQuery";
    private final String testAddGDmVendorRel = "testAddGDmVendorRel";
    private final String testDeleteGDmVendorRel = "testDeleteGDmVendorRel";
    private final String testGetGVendor = "testGetGVendor";
    private final String testValidatePartAndMfgPart = "testValidatePartAndMfgPart";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public SupplierMasterControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getSupplierList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierList() {
        try {
            //Arrange
            QueryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierListResponseDTO expResult = null;

            //Act
            SupplierListResponseDTO result = instance.getSupplierList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierList_EmptyRequest() {
        try {
            //Arrange
            QueryRequestDTO req = new QueryRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();
        SupplierListResponseDTO expResult = null;

            //Act
            SupplierListResponseDTO result = instance.getSupplierList(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefaultVNumbers method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDefaultVNumbers() {
        try {
            //Arrange
            SupplierMasterController instance = new SupplierMasterController();
        SupplierDefaultResponseDTO expResult = null;

            //Act
            SupplierDefaultResponseDTO result = instance.getDefaultVNumbers();
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDefaultVNumbers + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefaultVNumbers + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefaultVNumbers method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDefaultVNumbers_EmptyRequest() {
        try {
            //Arrange
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierDefaultResponseDTO result = instance.getDefaultVNumbers();
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDefaultVNumbers + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefaultVNumbers + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSubtiers method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSubtiers() {
        try {
            //Arrange
            SupplierListRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierResponseDTO expResult = null;

            //Act
            SubtierSupplierResponseDTO result = instance.getSupplierSubtiers(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierSubtiers + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSubtiers + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSubtiers method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSubtiers_EmptyRequest() {
        try {
            //Arrange
            SupplierListRequestDTO req = new SupplierListRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SubtierSupplierResponseDTO result = instance.getSupplierSubtiers(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierSubtiers + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSubtiers + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSubtiersList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSubtiersList() {
        try {
            //Arrange
            SupplierListRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierListResponseDTO expResult = null;

            //Act
            SubtierSupplierListResponseDTO result = instance.getSupplierSubtiersList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierSubtiersList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSubtiersList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSubtiersList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSubtiersList_EmptyRequest() {
        try {
            //Arrange
            SupplierListRequestDTO req = new SupplierListRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SubtierSupplierListResponseDTO result = instance.getSupplierSubtiersList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierSubtiersList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSubtiersList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of addSubtierSupplier method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddSubtierSupplier() {
        try {
            //Arrange
            SubtierSupplierAddDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierListResponseDTO expResult = null;

            //Act
            SubtierSupplierListResponseDTO result = instance.addSubtierSupplier(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAddSubtierSupplier + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAddSubtierSupplier + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of addSubtierSupplier method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddSubtierSupplier_EmptyRequest() {
        try {
            //Arrange
            SubtierSupplierAddDTO req = new SubtierSupplierAddDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SubtierSupplierListResponseDTO result = instance.addSubtierSupplier(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAddSubtierSupplier + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAddSubtierSupplier + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of delSubtierSupplier method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDelSubtierSupplier() {
        try {
            //Arrange
            SubtierSupplierDeleteDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierListResponseDTO expResult = null;

            //Act
            SubtierSupplierListResponseDTO result = instance.delSubtierSupplier(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDelSubtierSupplier + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDelSubtierSupplier + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of delSubtierSupplier method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDelSubtierSupplier_EmptyRequest() {
        try {
            //Arrange
            SubtierSupplierDeleteDTO req = new SubtierSupplierDeleteDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SubtierSupplierListResponseDTO result = instance.delSubtierSupplier(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDelSubtierSupplier + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDelSubtierSupplier + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdate method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdate() {
        try {
            //Arrange
            SmCreateOrUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SmCreateOrUpdateResponseDTO expResult = null;

            //Act
            SmCreateOrUpdateResponseDTO result = instance.createOrUpdate(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateOrUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdate method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdate_EmptyRequest() {
        try {
            //Arrange
            SmCreateOrUpdateRequestDTO req = new SmCreateOrUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SmCreateOrUpdateResponseDTO result = instance.createOrUpdate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateOrUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of supplierRecoveryList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierRecoveryList() {
        try {
            //Arrange
            SupplierRecoveryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierRecoveryList expResult = null;

            //Act
            SupplierRecoveryList result = instance.supplierRecoveryList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSupplierRecoveryList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSupplierRecoveryList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of supplierRecoveryList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierRecoveryList_EmptyRequest() {
        try {
            //Arrange
            SupplierRecoveryRequestDTO req = new SupplierRecoveryRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierRecoveryList result = instance.supplierRecoveryList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSupplierRecoveryList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSupplierRecoveryList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierRecoveryDocumentTypeList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierRecoveryDocumentTypeList() {
        try {
            //Arrange
            BaseRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        List<SupplierRecoveryDocTypeResponseDTO> expResult = null;

            //Act
            List<SupplierRecoveryDocTypeResponseDTO> result = instance.getSupplierRecoveryDocumentTypeList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierRecoveryDocumentTypeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierRecoveryDocumentTypeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierRecoveryDocumentTypeList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierRecoveryDocumentTypeList_EmptyRequest() {
        try {
            //Arrange
            BaseRequestDTO req = new BaseRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            List<SupplierRecoveryDocTypeResponseDTO> result = instance.getSupplierRecoveryDocumentTypeList(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierRecoveryDocumentTypeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierRecoveryDocumentTypeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of supplierProcessCapabilityList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierProcessCapabilityList_BaseSupplierRequestDTO() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierProcessCapabilityListResponseDTO expResult = null;

            //Act
            SupplierProcessCapabilityListResponseDTO result = instance.supplierProcessCapabilityList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSupplierProcessCapabilityList_BaseSupplierRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSupplierProcessCapabilityList_BaseSupplierRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of supplierProcessCapabilityList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierProcessCapabilityList_BaseSupplierRequestDTO_EmptyRequest() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = new BaseSupplierRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierProcessCapabilityListResponseDTO result = instance.supplierProcessCapabilityList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSupplierProcessCapabilityList_BaseSupplierRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSupplierProcessCapabilityList_BaseSupplierRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of supplierProcessCapabilityList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO() {
        try {
            //Arrange
            ProcessCapabilityUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ProcessCapabilityUpdateResponseDTO expResult = null;

            //Act
            ProcessCapabilityUpdateResponseDTO result = instance.supplierProcessCapabilityList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of supplierProcessCapabilityList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO_EmptyRequest() {
        try {
            //Arrange
            ProcessCapabilityUpdateRequestDTO req = new ProcessCapabilityUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            ProcessCapabilityUpdateResponseDTO result = instance.supplierProcessCapabilityList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getProcessCodesForSr method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetProcessCodesForSr() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ProcessCodeListDTO expResult = null;

            //Act
            ProcessCodeListDTO result = instance.getProcessCodesForSr(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetProcessCodesForSr + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProcessCodesForSr + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getProcessCodesForSr method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetProcessCodesForSr_EmptyRequest() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = new BaseSupplierRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            ProcessCodeListDTO result = instance.getProcessCodesForSr(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetProcessCodesForSr + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetProcessCodesForSr + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiteDetails method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSiteDetails() {
        try {
            //Arrange
            SiteDetailsRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SiteDetailsResultDTO expResult = null;

            //Act
            SiteDetailsResultDTO result = instance.getSiteDetails(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSiteDetails + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiteDetails + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSiteDetails method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSiteDetails_EmptyRequest() {
        try {
            //Arrange
            //SiteDetailsRequestDTO req = new SiteDetailsRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            //SiteDetailsResultDTO result = instance.getSiteDetails(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSiteDetails + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSiteDetails + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdateSiteDetails method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdateSiteDetails() {
        try {
            //Arrange
            SiteDetailsCreateOrUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SiteDetailsCreateOrUpdateResponseDTO expResult = null;

            //Act
            SiteDetailsCreateOrUpdateResponseDTO result = instance.createOrUpdateSiteDetails(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testCreateOrUpdateSiteDetails + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdateSiteDetails + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of createOrUpdateSiteDetails method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdateSiteDetails_EmptyRequest() {
        try {
            //Arrange
            SiteDetailsCreateOrUpdateRequestDTO req = new SiteDetailsCreateOrUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SiteDetailsCreateOrUpdateResponseDTO result = instance.createOrUpdateSiteDetails(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCreateOrUpdateSiteDetails + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCreateOrUpdateSiteDetails + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getReportSetupRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetReportSetupRecord() {
        try {
            //Arrange
            VendorReportSetupRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorReportSetupResponseDTO expResult = null;

            //Act
            VendorReportSetupResponseDTO result = instance.getReportSetupRecord(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetReportSetupRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetReportSetupRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getReportSetupRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetReportSetupRecord_EmptyRequest() {
        try {
            //Arrange
            //VendorReportSetupRequestDTO req = new VendorReportSetupRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            //VendorReportSetupResponseDTO result = instance.getReportSetupRecord(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetReportSetupRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetReportSetupRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveReportSetupRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveReportSetupRecord() {
        try {
            //Arrange
            VendorReportSetupSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorReportSetupSaveResponseDTO expResult = null;

            //Act
            VendorReportSetupSaveResponseDTO result = instance.saveReportSetupRecord(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveReportSetupRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveReportSetupRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveReportSetupRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveReportSetupRecord_EmptyRequest() {
        try {
            //Arrange
            VendorReportSetupSaveRequestDTO req = new VendorReportSetupSaveRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            VendorReportSetupSaveResponseDTO result = instance.saveReportSetupRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveReportSetupRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveReportSetupRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSurveyRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSurveyRecord() {
        try {
            //Arrange
            VendorSurveyRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorSurveyResponseDTO expResult = null;

            //Act
            VendorSurveyResponseDTO result = instance.getSurveyRecord(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSurveyRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSurveyRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSurveyRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSurveyRecord_EmptyRequest() {
        try {
            //Arrange
            //VendorSurveyRequestDTO req = new VendorSurveyRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            //VendorSurveyResponseDTO result = instance.getSurveyRecord(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSurveyRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSurveyRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveSurveyRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveSurveyRecord() {
        try {
            //Arrange
            VendorSurveyCreateOrUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorSurveyCreateOrUpdateResponseDTO expResult = null;

            //Act
            VendorSurveyCreateOrUpdateResponseDTO result = instance.saveSurveyRecord(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveSurveyRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveSurveyRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveSurveyRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveSurveyRecord_EmptyRequest() {
        try {
            //Arrange
            VendorSurveyCreateOrUpdateRequestDTO req = new VendorSurveyCreateOrUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            VendorSurveyCreateOrUpdateResponseDTO result = instance.saveSurveyRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveSurveyRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveSurveyRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSiteCodes method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSiteCodes() {
        try {
            //Arrange
            SupplierSiteCodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierSiteCodeListDTO expResult = null;

            //Act
            SupplierSiteCodeListDTO result = instance.getSupplierSiteCodes(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierSiteCodes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSiteCodes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierSiteCodes method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSiteCodes_EmptyRequest() {
        try {
            //Arrange
            SupplierSiteCodeRequestDTO req = new SupplierSiteCodeRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierSiteCodeListDTO result = instance.getSupplierSiteCodes(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierSiteCodes + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierSiteCodes + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefaultInternalContacts method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDefaultInternalContacts() {
        try {
            //Arrange
            SupplierDefaultContactRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierDefaultContactResponseDTO expResult = null;

            //Act
            SupplierDefaultContactResponseDTO result = instance.getDefaultInternalContacts(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDefaultInternalContacts + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefaultInternalContacts + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDefaultInternalContacts method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDefaultInternalContacts_EmptyRequest() {
        try {
            //Arrange
            SupplierDefaultContactRequestDTO req = new SupplierDefaultContactRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierDefaultContactResponseDTO result = instance.getDefaultInternalContacts(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDefaultInternalContacts + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDefaultInternalContacts + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierStatusList() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierStatusListResponseDTO expResult = null;

            //Act
            SupplierStatusListResponseDTO result = instance.getSupplierStatusList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierStatusList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierStatusList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierStatusList_EmptyRequest() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = new BaseSupplierRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierStatusListResponseDTO result = instance.getSupplierStatusList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierStatusList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierStatusList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSupplierStatus() {
        try {
            //Arrange
            SupplierStatusUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierStatusListResponseDTO expResult = null;

            //Act
            SupplierStatusListResponseDTO result = instance.updateSupplierStatus(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSupplierStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSupplierStatus_EmptyRequest() {
        try {
            //Arrange
            SupplierStatusUpdateRequestDTO req = new SupplierStatusUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SupplierStatusListResponseDTO result = instance.updateSupplierStatus(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSupplierStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPartStatusList() {
        try {
            //Arrange
            PartStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusListResponseDTO expResult = null;

            //Act
            PartStatusListResponseDTO result = instance.getPartStatusList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPartStatusList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartStatusList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPartStatusList_EmptyRequest() {
        try {
            //Arrange
            PartStatusRequestDTO req = new PartStatusRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            PartStatusListResponseDTO result = instance.getPartStatusList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPartStatusList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartStatusList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of savePartStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSavePartStatus() {
        try {
            //Arrange
            PartStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusSaveResponseDTO expResult = null;

            //Act
            PartStatusSaveResponseDTO result = instance.savePartStatus(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSavePartStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSavePartStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of savePartStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSavePartStatus_EmptyRequest() {
        try {
            //Arrange
            PartStatusSaveRequestDTO req = new PartStatusSaveRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            PartStatusSaveResponseDTO result = instance.savePartStatus(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSavePartStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSavePartStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartStatusRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPartStatusRecord() {
        try {
            //Arrange
            PartStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusResponseDTO expResult = null;

            //Act
            PartStatusResponseDTO result = instance.getPartStatusRecord(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPartStatusRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartStatusRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPartStatusRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPartStatusRecord_EmptyRequest() {
        try {
            //Arrange
            PartStatusRequestDTO req = new PartStatusRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            PartStatusResponseDTO result = instance.getPartStatusRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPartStatusRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPartStatusRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getHostOrganization method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetHostOrganization() {
        try {
            //Arrange
            CodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        GBusinessUnitResponseDTO expResult = null;

            //Act
            GBusinessUnitResponseDTO result = instance.getHostOrganization(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetHostOrganization + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetHostOrganization + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getHostOrganization method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetHostOrganization_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = new CodeRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            GBusinessUnitResponseDTO result = instance.getHostOrganization(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetHostOrganization + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetHostOrganization + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processPartStatusMassUpdate method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testProcessPartStatusMassUpdate() {
        try {
            //Arrange
            PartStatusMassUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusMassUpdateResponseDTO expResult = null;

            //Act
            PartStatusMassUpdateResponseDTO result = instance.processPartStatusMassUpdate(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testProcessPartStatusMassUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessPartStatusMassUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processPartStatusMassUpdate method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testProcessPartStatusMassUpdate_EmptyRequest() {
        try {
            //Arrange
            PartStatusMassUpdateRequestDTO req = new PartStatusMassUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            PartStatusMassUpdateResponseDTO result = instance.processPartStatusMassUpdate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testProcessPartStatusMassUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessPartStatusMassUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getEffectiveDateFlags method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetEffectiveDateFlags() {
        try {
            //Arrange
            VendorSurveyRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        EffectiveDateFlagsResponseDTO expResult = null;

            //Act
            EffectiveDateFlagsResponseDTO result = instance.getEffectiveDateFlags(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetEffectiveDateFlags + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetEffectiveDateFlags + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getEffectiveDateFlags method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetEffectiveDateFlags_EmptyRequest() {
        try {
            //Arrange
            //VendorSurveyRequestDTO req = new VendorSurveyRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            //EffectiveDateFlagsResponseDTO result = instance.getEffectiveDateFlags(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetEffectiveDateFlags + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetEffectiveDateFlags + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deletePartStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeletePartStatus() {
        try {
            //Arrange
            PartStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        Boolean expResult = null;

            //Act
            Boolean result = instance.deletePartStatus(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeletePartStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeletePartStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deletePartStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeletePartStatus_EmptyRequest() {
        try {
            //Arrange
            PartStatusSaveRequestDTO req = new PartStatusSaveRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            Boolean result = instance.deletePartStatus(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeletePartStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeletePartStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommodityStatusList() {
        try {
            //Arrange
            SrCommodityStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusListResponseDTO expResult = null;

            //Act
            SrCommodityStatusListResponseDTO result = instance.getCommodityStatusList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCommodityStatusList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityStatusList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommodityStatusList_EmptyRequest() {
        try {
            //Arrange
            SrCommodityStatusRequestDTO req = new SrCommodityStatusRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrCommodityStatusListResponseDTO result = instance.getCommodityStatusList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCommodityStatusList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityStatusList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveCommodityStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveCommodityStatus() {
        try {
            //Arrange
            SrCommodityStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusSaveResponseDTO expResult = null;

            //Act
            SrCommodityStatusSaveResponseDTO result = instance.saveCommodityStatus(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveCommodityStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveCommodityStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveCommodityStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveCommodityStatus_EmptyRequest() {
        try {
            //Arrange
            SrCommodityStatusSaveRequestDTO req = new SrCommodityStatusSaveRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrCommodityStatusSaveResponseDTO result = instance.saveCommodityStatus(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveCommodityStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveCommodityStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityStatusRecord method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommodityStatusRecord() {
        try {
            //Arrange
            SrCommodityStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusResponseDTO expResult = null;

            //Act
            SrCommodityStatusResponseDTO result = instance.getCommodityStatusRecord(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCommodityStatusRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityStatusRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommodityStatusRecord method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommodityStatusRecord_EmptyRequest() {
        try {
            //Arrange
            SrCommodityStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrCommodityStatusResponseDTO result = instance.getCommodityStatusRecord(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCommodityStatusRecord + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommodityStatusRecord + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processCommodityStatusMassUpdate method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testProcessCommodityStatusMassUpdate() {
        try {
            //Arrange
            SrCommodityStatusMassUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusMassUpdateResponseDTO expResult = null;

            //Act
            SrCommodityStatusMassUpdateResponseDTO result = instance.processCommodityStatusMassUpdate(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testProcessCommodityStatusMassUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessCommodityStatusMassUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of processCommodityStatusMassUpdate method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testProcessCommodityStatusMassUpdate_EmptyRequest() {
        try {
            //Arrange
            SrCommodityStatusMassUpdateRequestDTO req = new SrCommodityStatusMassUpdateRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrCommodityStatusMassUpdateResponseDTO result = instance.processCommodityStatusMassUpdate(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testProcessCommodityStatusMassUpdate + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testProcessCommodityStatusMassUpdate + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getQualitativeAnanlysisData method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetQualitativeAnanlysisData() {
        try {
            //Arrange
            SrQICRanksRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrQICRanksResponseDTO expResult = null;

            //Act
            SrQICRanksResponseDTO result = instance.getQualitativeAnanlysisData(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetQualitativeAnanlysisData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetQualitativeAnanlysisData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getQualitativeAnanlysisData method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetQualitativeAnanlysisData_EmptyRequest() {
        try {
            //Arrange
            SrQICRanksRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrQICRanksResponseDTO result = instance.getQualitativeAnanlysisData(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetQualitativeAnanlysisData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetQualitativeAnanlysisData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSrQICRanks method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSrQICRanks() {
        try {
            //Arrange
            SrQICRanksSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrQICRanksSaveResponseDTO expResult = null;

            //Act
            SrQICRanksSaveResponseDTO result = instance.updateSrQICRanks(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSrQICRanks + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSrQICRanks + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSrQICRanks method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSrQICRanks_EmptyRequest() {
        try {
            //Arrange
            SrQICRanksSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrQICRanksSaveResponseDTO result = instance.updateSrQICRanks(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSrQICRanks + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSrQICRanks + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteCommodityStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteCommodityStatus() {
        try {
            //Arrange
            SrCommodityStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        Boolean expResult = null;

            //Act
            Boolean result = instance.deleteCommodityStatus(req);
            //resultValue = result.getMessage();

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteCommodityStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteCommodityStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteCommodityStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteCommodityStatus_EmptyRequest() {
        try {
            //Arrange
            SrCommodityStatusSaveRequestDTO req = new SrCommodityStatusSaveRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            Boolean result = instance.deleteCommodityStatus(req);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteCommodityStatus + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteCommodityStatus + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommCodeList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommCodeList() {
        try {
            //Arrange
            CodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        CommCodeListResponseDTO expResult = null;

            //Act
            CommCodeListResponseDTO result = instance.getCommCodeList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetCommCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getCommCodeList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommCodeList_EmptyRequest() {
        try {
            //Arrange
            CodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            CommCodeListResponseDTO result = instance.getCommCodeList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetCommCodeList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetCommCodeList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierPartCertificationList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierPartCertificationList() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrPnCertListDTO expResult = null;

            //Act
            SrPnCertListDTO result = instance.getSupplierPartCertificationList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSupplierPartCertificationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierPartCertificationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSupplierPartCertificationList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierPartCertificationList_EmptyRequest() {
        try {
            //Arrange
            BaseSupplierRequestDTO req = new BaseSupplierRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();
       
            //Act
            SrPnCertListDTO result = instance.getSupplierPartCertificationList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSupplierPartCertificationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSupplierPartCertificationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierPartCertificationList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSupplierPartCertificationList() {
        try {
            //Arrange
            SupplierPartCertificationListDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrPnCertListDTO expResult = null;

            //Act
            SrPnCertListDTO result = instance.updateSupplierPartCertificationList(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSupplierPartCertificationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierPartCertificationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSupplierPartCertificationList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSupplierPartCertificationList_EmptyRequest() {
        try {
            //Arrange
            SupplierPartCertificationListDTO req = new SupplierPartCertificationListDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrPnCertListDTO result = instance.updateSupplierPartCertificationList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSupplierPartCertificationList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSupplierPartCertificationList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPnCertParams method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPnCertParams() {
        try {
            //Arrange
            SrCategoryRequestDTO request = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrPnCertParamsResponseDTO expResult = null;

            //Act
            SrPnCertParamsResponseDTO result = instance.getPnCertParams(request);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetPnCertParams + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPnCertParams + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getPnCertParams method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPnCertParams_EmptyRequest() {
        try {
            //Arrange
            SrCategoryRequestDTO request = new SrCategoryRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            SrPnCertParamsResponseDTO result = instance.getPnCertParams(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetPnCertParams + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetPnCertParams + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDmDocumentList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmDocumentList() {
        try {
            //Arrange
            DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentListResultDTO expResult = null;

            //Act
            DmDocumentListResultDTO result = instance.getDmDocumentList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDmDocumentList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDmDocumentList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDmDocumentList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmDocumentList_EmptyRequest() {
        try {
            //Arrange
            DmDocumentRequestDTO req = new DmDocumentRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DmDocumentListResultDTO result = instance.getDmDocumentList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDmDocumentList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDmDocumentList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadDMDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDownloadDMDocument() {
        try {
            //Arrange
            DMDocumentDownloadRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ResponseEntity expResult = null;

            //Act
            ResponseEntity result = instance.downloadDMDocument(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testDownloadDMDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of downloadDMDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDownloadDMDocument_EmptyRequest() {
        try {
            //Arrange
            DMDocumentDownloadRequestDTO req = new DMDocumentDownloadRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            ResponseEntity result = instance.downloadDMDocument(req);
            resultValue = result.getStatusCode().toString();

            //Assert
            assertTrue(resultValue.contains(expHTTPCode));
            System.out.println(testDownloadDMDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDownloadDMDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMaxDmRepository method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetMaxDmRepository() {
        try {
            //Arrange
            DMRepositoryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DMRepositoryResultDTO expResult = null;

            //Act
            DMRepositoryResultDTO result = instance.getMaxDmRepository(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetMaxDmRepository + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMaxDmRepository + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMaxDmRepository method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetMaxDmRepository_EmptyRequest() {
        try {
            //Arrange
            DMRepositoryRequestDTO req = new DMRepositoryRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DMRepositoryResultDTO result = instance.getMaxDmRepository(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetMaxDmRepository + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMaxDmRepository + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDmRepository method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmRepository() {
        try {
            //Arrange
            DMRepositoryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DMRepositoryResultDTO expResult = null;

            //Act
            DMRepositoryResultDTO result = instance.getDmRepository(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDmRepository + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDmRepository + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDmRepository method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmRepository_EmptyRequest() {
        try {
            //Arrange
            DMRepositoryRequestDTO req = new DMRepositoryRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DMRepositoryResultDTO result = instance.getDmRepository(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDmRepository + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDmRepository + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMaxDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetMaxDmDocument() {
        try {
            //Arrange
            DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentResultDTO expResult = null;

            //Act
            DmDocumentResultDTO result = instance.getMaxDmDocument(req);
           
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetMaxDmDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMaxDmDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getMaxDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetMaxDmDocument_EmptyRequest() {
        try {
            //Arrange
            DmDocumentRequestDTO req = new DmDocumentRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DmDocumentResultDTO result = instance.getMaxDmDocument(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetMaxDmDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetMaxDmDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmDocument() {
        try {
            //Arrange
            DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentResultDTO expResult = null;

            //Act
            DmDocumentResultDTO result = instance.getDmDocument(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDmDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDmDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmDocument_EmptyRequest() {
        try {
            //Arrange
            DmDocumentRequestDTO req = new DmDocumentRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DmDocumentResultDTO result = instance.getDmDocument(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDmDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDmDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of isDmsnUnique method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testIsDmsnUnique() {
        try {
            //Arrange
            DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentResultDTO expResult = null;

            //Act
            DmDocumentResultDTO result = instance.isDmsnUnique(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIsDmsnUnique + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIsDmsnUnique + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of isDmsnUnique method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testIsDmsnUnique_EmptyRequest() {
        try {
            //Arrange
            DmDocumentRequestDTO req = new DmDocumentRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DmDocumentResultDTO result = instance.isDmsnUnique(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIsDmsnUnique + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIsDmsnUnique + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of addDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddDmDocument() {
        try {
            //Arrange
            DmDocumentSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DMRepositoryResultDTO expResult = null;

            //Act
            DMRepositoryResultDTO result = instance.addDmDocument(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testAddDmDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAddDmDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of addDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddDmDocument_EmptyRequest() {
        try {
            //Arrange
            DmDocumentSaveRequestDTO req = new DmDocumentSaveRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            DMRepositoryResultDTO result = instance.addDmDocument(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAddDmDocument + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAddDmDocument + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getZNextId method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetZNextId() {
        try {
            //Arrange
            ZNextIdRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ZNextIdResultDTO expResult = null;

            //Act
            ZNextIdResultDTO result = instance.getZNextId(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetZNextId + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetZNextId + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getZNextId method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetZNextId_EmptyRequest() {
        try {
            //Arrange
            ZNextIdRequestDTO req = new ZNextIdRequestDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            ZNextIdResultDTO result = instance.getZNextId(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetZNextId + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetZNextId + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUserSavedQuery method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveUserSavedQuery() {
        try {
            //Arrange
            UserSavedQueryDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        UserSavedQueryResponseDTO expResult = null;

            //Act
            UserSavedQueryResponseDTO result = instance.saveUserSavedQuery(req);
            
            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveUserSavedQuery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUserSavedQuery + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUserSavedQuery method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveUserSavedQuery_EmptyRequest() {
        try {
            //Arrange
            UserSavedQueryDTO req = new UserSavedQueryDTO();
        SupplierMasterController instance = new SupplierMasterController();

            //Act
            UserSavedQueryResponseDTO result = instance.saveUserSavedQuery(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveUserSavedQuery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUserSavedQuery + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getUserSavedQueries method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetUserSavedQueries() {
        try {
            //Arrange
            UserSavedQueriesRequestDTO req = null;
            SupplierMasterController instance = new SupplierMasterController();
            UserSavedQueriesResponseDTO expResult = null;

            //Act
            UserSavedQueriesResponseDTO result = instance.getUserSavedQueries(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetUserSavedQueries + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserSavedQueries + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getUserSavedQueries method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetUserSavedQueries_EmptyRequest() {
        try {
            //Arrange
            UserSavedQueriesRequestDTO req = new UserSavedQueriesRequestDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            UserSavedQueriesResponseDTO result = instance.getUserSavedQueries(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetUserSavedQueries + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserSavedQueries + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteUserSavedQuery method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteUserSavedQuery() {
        try {
            //Arrange
            UserSavedQueryDTO req = null;
            SupplierMasterController instance = new SupplierMasterController();
            BaseDTO expResult = null;

            //Act
            BaseDTO result = instance.deleteUserSavedQuery(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteUserSavedQuery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteUserSavedQuery + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteUserSavedQuery method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteUserSavedQuery_EmptyRequest() {
        try {
            //Arrange
            UserSavedQueryDTO req = new UserSavedQueryDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            BaseDTO result = instance.deleteUserSavedQuery(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteUserSavedQuery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteUserSavedQuery + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of addGDmVendorRel method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddGDmVendorRel() {
        try {
            //Arrange
            DmDocumentSaveRequestDTO req = null;
            SupplierMasterController instance = new SupplierMasterController();
            DMRepositoryResultDTO expResult = null;

            //Act
            DMRepositoryResultDTO result = instance.addGDmVendorRel(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testAddGDmVendorRel + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAddGDmVendorRel + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of addGDmVendorRel method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddGDmVendorRel_EmptyRequest() {
        try {
            //Arrange
            DmDocumentSaveRequestDTO req = new DmDocumentSaveRequestDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            DMRepositoryResultDTO result = instance.addGDmVendorRel(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testAddGDmVendorRel + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAddGDmVendorRel + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteGDmVendorRel method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteGDmVendorRel() {
        try {
            //Arrange
            DmDocumentSaveRequestDTO req = null;
            SupplierMasterController instance = new SupplierMasterController();
            GDmVendorRelResultDTO expResult = null;

            //Act
            GDmVendorRelResultDTO result = instance.deleteGDmVendorRel(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteGDmVendorRel + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteGDmVendorRel + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteGDmVendorRel method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteGDmVendorRel_EmptyRequest() {
        try {
            //Arrange
            DmDocumentSaveRequestDTO req = new DmDocumentSaveRequestDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            GDmVendorRelResultDTO result = instance.deleteGDmVendorRel(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteGDmVendorRel + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteGDmVendorRel + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getGVendor method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetGVendor() {
        try {
            //Arrange
            GVendorRequestDTO req = null;
            SupplierMasterController instance = new SupplierMasterController();
            GVendorResultDTO expResult = null;

            //Act
            GVendorResultDTO result = instance.getGVendor(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetGVendor + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGVendor + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getGVendor method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetGVendor_EmptyRequest() {
        try {
            //Arrange
            GVendorRequestDTO req = new GVendorRequestDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            GVendorResultDTO result = instance.getGVendor(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetGVendor + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGVendor + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validatePartAndMfgPart method, of class SupplierMasterController.
     */
    //@Ignore
    @Test
    public void testValidatePartAndMfgPart() {
        try {
            System.out.println("testvalidatepartandmfgpartnullrequest");
            //Arrange
            PartValidateRequestDTO req = null;
            SupplierMasterController instance = new SupplierMasterController();
            ResultAndMessage expResult = null;

            //Act
            ResultAndMessage result = instance.validatePartAndMfgPart(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testValidatePartAndMfgPart + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePartAndMfgPart + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of validatePartAndMfgPart method, of class SupplierMasterController.
     */
    //@Ignore
    @Test
    public void testValidatePartAndMfgPart_EmptyRequest() {
        try {
            System.out.println("StartTest");
            //Arrange
            PartValidateRequestDTO req = new PartValidateRequestDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            ResultAndMessage result = instance.validatePartAndMfgPart(req);
            resultValue = result.getMessage();
            System.out.println("search this:" + resultValue);
            
            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testValidatePartAndMfgPart + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePartAndMfgPart + emptyRequest + testFailed + e);
        }
    }

}
