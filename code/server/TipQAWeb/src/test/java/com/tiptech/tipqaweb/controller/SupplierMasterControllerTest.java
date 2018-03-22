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
@Ignore
public class SupplierMasterControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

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
        System.out.println("getSupplierList");
        QueryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierListResponseDTO expResult = null;
        SupplierListResponseDTO result = instance.getSupplierList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDefaultVNumbers method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDefaultVNumbers() {
        System.out.println("getDefaultVNumbers");
        SupplierMasterController instance = new SupplierMasterController();
        SupplierDefaultResponseDTO expResult = null;
        SupplierDefaultResponseDTO result = instance.getDefaultVNumbers();
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSupplierSubtiers method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSubtiers() {
        System.out.println("getSupplierSubtiers");
        SupplierListRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierResponseDTO expResult = null;
        SubtierSupplierResponseDTO result = instance.getSupplierSubtiers(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSupplierSubtiersList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSubtiersList() {
        System.out.println("getSupplierSubtiersList");
        SupplierListRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierListResponseDTO expResult = null;
        SubtierSupplierListResponseDTO result = instance.getSupplierSubtiersList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of addSubtierSupplier method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddSubtierSupplier() {
        System.out.println("addSubtierSupplier");
        SubtierSupplierAddDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierListResponseDTO expResult = null;
        SubtierSupplierListResponseDTO result = instance.addSubtierSupplier(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of delSubtierSupplier method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDelSubtierSupplier() {
        System.out.println("delSubtierSupplier");
        SubtierSupplierDeleteDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SubtierSupplierListResponseDTO expResult = null;
        SubtierSupplierListResponseDTO result = instance.delSubtierSupplier(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of createOrUpdate method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdate() {
        System.out.println("createOrUpdate");
        SmCreateOrUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SmCreateOrUpdateResponseDTO expResult = null;
        SmCreateOrUpdateResponseDTO result = instance.createOrUpdate(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of supplierRecoveryList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierRecoveryList() {
        System.out.println("supplierRecoveryList");
        SupplierRecoveryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierRecoveryList expResult = null;
        SupplierRecoveryList result = instance.supplierRecoveryList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSupplierRecoveryDocumentTypeList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierRecoveryDocumentTypeList() {
        System.out.println("getSupplierRecoveryDocumentTypeList");
        BaseRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        List<SupplierRecoveryDocTypeResponseDTO> expResult = null;
        List<SupplierRecoveryDocTypeResponseDTO> result = instance.getSupplierRecoveryDocumentTypeList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of supplierProcessCapabilityList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierProcessCapabilityList_BaseSupplierRequestDTO() {
        System.out.println("supplierProcessCapabilityList");
        BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierProcessCapabilityListResponseDTO expResult = null;
        SupplierProcessCapabilityListResponseDTO result = instance.supplierProcessCapabilityList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of supplierProcessCapabilityList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSupplierProcessCapabilityList_ProcessCapabilityUpdateRequestDTO() {
        System.out.println("supplierProcessCapabilityList");
        ProcessCapabilityUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ProcessCapabilityUpdateResponseDTO expResult = null;
        ProcessCapabilityUpdateResponseDTO result = instance.supplierProcessCapabilityList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getProcessCodesForSr method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetProcessCodesForSr() {
        System.out.println("getProcessCodesForSr");
        BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ProcessCodeListDTO expResult = null;
        ProcessCodeListDTO result = instance.getProcessCodesForSr(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSiteDetails method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSiteDetails() {
        System.out.println("getSiteDetails");
        SiteDetailsRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SiteDetailsResultDTO expResult = null;
        SiteDetailsResultDTO result = instance.getSiteDetails(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of createOrUpdateSiteDetails method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testCreateOrUpdateSiteDetails() {
        System.out.println("createOrUpdateSiteDetails");
        SiteDetailsCreateOrUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SiteDetailsCreateOrUpdateResponseDTO expResult = null;
        SiteDetailsCreateOrUpdateResponseDTO result = instance.createOrUpdateSiteDetails(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getReportSetupRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetReportSetupRecord() {
        System.out.println("getReportSetupRecord");
        VendorReportSetupRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorReportSetupResponseDTO expResult = null;
        VendorReportSetupResponseDTO result = instance.getReportSetupRecord(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of saveReportSetupRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveReportSetupRecord() {
        System.out.println("saveReportSetupRecord");
        VendorReportSetupSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorReportSetupSaveResponseDTO expResult = null;
        VendorReportSetupSaveResponseDTO result = instance.saveReportSetupRecord(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSurveyRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSurveyRecord() {
        System.out.println("getSurveyRecord");
        VendorSurveyRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorSurveyResponseDTO expResult = null;
        VendorSurveyResponseDTO result = instance.getSurveyRecord(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of saveSurveyRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveSurveyRecord() {
        System.out.println("saveSurveyRecord");
        VendorSurveyCreateOrUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        VendorSurveyCreateOrUpdateResponseDTO expResult = null;
        VendorSurveyCreateOrUpdateResponseDTO result = instance.saveSurveyRecord(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSupplierSiteCodes method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierSiteCodes() {
        System.out.println("getSupplierSiteCodes");
        SupplierSiteCodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierSiteCodeListDTO expResult = null;
        SupplierSiteCodeListDTO result = instance.getSupplierSiteCodes(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDefaultInternalContacts method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDefaultInternalContacts() {
        System.out.println("getDefaultInternalContacts");
        SupplierDefaultContactRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierDefaultContactResponseDTO expResult = null;
        SupplierDefaultContactResponseDTO result = instance.getDefaultInternalContacts(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSupplierStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierStatusList() {
        System.out.println("getSupplierStatusList");
        BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierStatusListResponseDTO expResult = null;
        SupplierStatusListResponseDTO result = instance.getSupplierStatusList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of updateSupplierStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSupplierStatus() {
        System.out.println("updateSupplierStatus");
        SupplierStatusUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SupplierStatusListResponseDTO expResult = null;
        SupplierStatusListResponseDTO result = instance.updateSupplierStatus(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getPartStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPartStatusList() {
        System.out.println("getPartStatusList");
        PartStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusListResponseDTO expResult = null;
        PartStatusListResponseDTO result = instance.getPartStatusList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of savePartStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSavePartStatus() {
        System.out.println("savePartStatus");
        PartStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusSaveResponseDTO expResult = null;
        PartStatusSaveResponseDTO result = instance.savePartStatus(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getPartStatusRecord method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPartStatusRecord() {
        System.out.println("getPartStatusRecord");
        PartStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusResponseDTO expResult = null;
        PartStatusResponseDTO result = instance.getPartStatusRecord(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getHostOrganization method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetHostOrganization() {
        System.out.println("getHostOrganization");
        CodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        GBusinessUnitResponseDTO expResult = null;
        GBusinessUnitResponseDTO result = instance.getHostOrganization(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of processPartStatusMassUpdate method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testProcessPartStatusMassUpdate() {
        System.out.println("processPartStatusMassUpdate");
        PartStatusMassUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        PartStatusMassUpdateResponseDTO expResult = null;
        PartStatusMassUpdateResponseDTO result = instance.processPartStatusMassUpdate(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getEffectiveDateFlags method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetEffectiveDateFlags() {
        System.out.println("getEffectiveDateFlags");
        VendorSurveyRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        EffectiveDateFlagsResponseDTO expResult = null;
        EffectiveDateFlagsResponseDTO result = instance.getEffectiveDateFlags(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of deletePartStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeletePartStatus() {
        System.out.println("deletePartStatus");
        PartStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        Boolean expResult = null;
        Boolean result = instance.deletePartStatus(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getCommodityStatusList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommodityStatusList() {
        System.out.println("getCommodityStatusList");
        SrCommodityStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusListResponseDTO expResult = null;
        SrCommodityStatusListResponseDTO result = instance.getCommodityStatusList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of saveCommodityStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testSaveCommodityStatus() {
        System.out.println("saveCommodityStatus");
        SrCommodityStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusSaveResponseDTO expResult = null;
        SrCommodityStatusSaveResponseDTO result = instance.saveCommodityStatus(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getCommodityStatusRecord method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommodityStatusRecord() {
        System.out.println("getCommodityStatusRecord");
        SrCommodityStatusRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusResponseDTO expResult = null;
        SrCommodityStatusResponseDTO result = instance.getCommodityStatusRecord(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of processCommodityStatusMassUpdate method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testProcessCommodityStatusMassUpdate() {
        System.out.println("processCommodityStatusMassUpdate");
        SrCommodityStatusMassUpdateRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrCommodityStatusMassUpdateResponseDTO expResult = null;
        SrCommodityStatusMassUpdateResponseDTO result = instance.processCommodityStatusMassUpdate(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getQualitativeAnanlysisData method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetQualitativeAnanlysisData() {
        System.out.println("getQualitativeAnanlysisData");
        SrQICRanksRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrQICRanksResponseDTO expResult = null;
        SrQICRanksResponseDTO result = instance.getQualitativeAnanlysisData(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of updateSrQICRanks method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSrQICRanks() {
        System.out.println("updateSrQICRanks");
        SrQICRanksSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrQICRanksSaveResponseDTO expResult = null;
        SrQICRanksSaveResponseDTO result = instance.updateSrQICRanks(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of deleteCommodityStatus method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDeleteCommodityStatus() {
        System.out.println("deleteCommodityStatus");
        SrCommodityStatusSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        Boolean expResult = null;
        Boolean result = instance.deleteCommodityStatus(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getCommCodeList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetCommCodeList() {
        System.out.println("getCommCodeList");
        CodeRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        CommCodeListResponseDTO expResult = null;
        CommCodeListResponseDTO result = instance.getCommCodeList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getSupplierPartCertificationList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetSupplierPartCertificationList() {
        System.out.println("getSupplierPartCertificationList");
        BaseSupplierRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrPnCertListDTO expResult = null;
        SrPnCertListDTO result = instance.getSupplierPartCertificationList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of updateSupplierPartCertificationList method, of class
     * SupplierMasterController.
     */
    @Ignore
    @Test
    public void testUpdateSupplierPartCertificationList() {
        System.out.println("updateSupplierPartCertificationList");
        SupplierPartCertificationListDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrPnCertListDTO expResult = null;
        SrPnCertListDTO result = instance.updateSupplierPartCertificationList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getPnCertParams method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetPnCertParams() {
        System.out.println("getPnCertParams");
        SrCategoryRequestDTO request = null;
        SupplierMasterController instance = new SupplierMasterController();
        SrPnCertParamsResponseDTO expResult = null;
        SrPnCertParamsResponseDTO result = instance.getPnCertParams(request);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDmDocumentList method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmDocumentList() {
        System.out.println("getDmDocumentList");
        DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentListResultDTO expResult = null;
        DmDocumentListResultDTO result = instance.getDmDocumentList(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of downloadDMDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testDownloadDMDocument() {
        System.out.println("downloadDMDocument");
        DMDocumentDownloadRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        ResponseEntity expResult = null;
        ResponseEntity result = instance.downloadDMDocument(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getMaxDmRepository method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetMaxDmRepository() {
        System.out.println("getMaxDmRepository");
        DMRepositoryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DMRepositoryResultDTO expResult = null;
        DMRepositoryResultDTO result = instance.getMaxDmRepository(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDmRepository method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmRepository() {
        System.out.println("getDmRepository");
        DMRepositoryRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DMRepositoryResultDTO expResult = null;
        DMRepositoryResultDTO result = instance.getDmRepository(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getMaxDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetMaxDmDocument() {
        System.out.println("getMaxDmDocument");
        DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentResultDTO expResult = null;
        DmDocumentResultDTO result = instance.getMaxDmDocument(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testGetDmDocument() {
        System.out.println("getDmDocument");
        DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentResultDTO expResult = null;
        DmDocumentResultDTO result = instance.getDmDocument(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of isDmsnUnique method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testIsDmsnUnique() {
        System.out.println("isDmsnUnique");
        DmDocumentRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DmDocumentResultDTO expResult = null;
        DmDocumentResultDTO result = instance.isDmsnUnique(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of addDmDocument method, of class SupplierMasterController.
     */
    @Ignore
    @Test
    public void testAddDmDocument() {
        System.out.println("addDmDocument");
        DmDocumentSaveRequestDTO req = null;
        SupplierMasterController instance = new SupplierMasterController();
        DMRepositoryResultDTO expResult = null;
        DMRepositoryResultDTO result = instance.addDmDocument(req);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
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
            //resultValue = result.getMessage();

            //Assert
            //assertEquals(expResult, result);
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
    @Ignore
    @Test
    public void testValidatePartAndMfgPart() {
        try {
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
    @Ignore
    @Test
    public void testValidatePartAndMfgPart_EmptyRequest() {
        try {
            //Arrange
            PartValidateRequestDTO req = new PartValidateRequestDTO();
            SupplierMasterController instance = new SupplierMasterController();

            //Act
            ResultAndMessage result = instance.validatePartAndMfgPart(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testValidatePartAndMfgPart + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testValidatePartAndMfgPart + emptyRequest + testFailed + e);
        }
    }

}
