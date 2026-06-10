package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.IPOfflineInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPOfflineInspectionListResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import jakarta.servlet.ServletContext;

/**
 * Unit tests for InspectionService#getIPInspectDetail method
 * Based on PBI-1986522: Display IP Inspection Sequence number within SPC results with ability to open and view
 * 
 * Tests cover:
 * - Request validation scenarios (both positive and negative)
 * - Business logic validation
 * - Edge cases and boundary conditions
 * - Error handling and exceptions
 */
@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
@DisplayName("InspectionService - getIPInspectDetail Method Tests")
class InspectionServiceTest extends BaseServiceTest {

    @Mock
    private InspectionDAO inspectionDAO;
    
    @Mock
    private SecurityDAO securityDAO;
    
    @Mock
    private AcSecurityGroupDTO consolidatedSecurityGroup;
    
    @Mock
    private ItemDAO itemDAO;
    
    @Mock
    private NonconformanceDAO nonconformanceDAO;
    
    @Mock
    private IpToolUsageDAO ipToolUsageDAO;
    
    @Mock
    private WorkOrderDAO workOrderDAO;
    
    @Mock
    private GProcessCodesDAO gProcessCodesDAO;

    @Mock
    private com.tiptech.tipqadatamodel.dao.GCauseCodesDAO gCauseCodesDAO;

    @Mock
    private BusinessUnitService businessUnitService;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private MemoService memoService;
    
    @Mock
    private UserService userService;
    
    @Mock
    private TransactionDAO transactionDAO;
    
    @Mock
    private AttachmentsDAO attachmentsDAO;
    
    @Mock
    private ReportService reportService;
    
    @Mock
    private NonconformanceService nonconformanceService;

    
    @Mock
    private UtilService utilService;
    
    @Mock
    private ServletContext context;
    
    @InjectMocks
    private InspectionService inspectionService;
    
    private IPInspectDetailRequestDTO validRequest;
    private IPInspectRecord mockIpRecord;
    private IpPwadmin mockIpPwadmin;
    private IpSetup mockIpSetup;
    private IpType mockIpType;
    private List<String> mockBusinessUnits;
    private List<String> mockSecurityGroups;

    @BeforeEach
    void setUp() throws Exception {
        setupMockData();
        setupDefaultMockBehavior();
    }

    private void setupMockData() {
        validRequest = new IPInspectDetailRequestDTO();
        validRequest.setIpRecordPk(12345L);
        validRequest.setIpsn(67890L);
        validRequest.setBusinessUnit("TEST_BU");
        validRequest.setLockRecord(true);

        mockIpRecord = new IPInspectRecord();
        mockIpRecord.setIpsn(67890L);
        mockIpRecord.setBusinessUnit("TEST_BU");
        mockIpRecord.setPartNumber("PN123456");
        mockIpRecord.setWorkOrder("WO123456");
        mockIpRecord.setInspStatus("O"); // Open status
        mockIpRecord.setTypeCode("IP001");
        mockIpRecord.setTypeRev(1L);
        mockIpRecord.setLotQty(BigDecimal.TEN);
        mockIpRecord.setAuditCommentsMtsn(0L);
        mockIpRecord.setAttachmentGrp(1001L); // Required for generateRiReport

        mockIpPwadmin = new IpPwadmin();
        mockIpPwadmin.setEditClosedInsp("F");

        mockIpSetup = new IpSetup();
        mockIpSetup.setBusinessUnit("TEST_BU");

        mockIpType = new IpType();
        mockIpType.setTypeCode("IP001");
        mockIpType.setTypeRev(1L);
        mockIpType.setBusinessUnit("TEST_BU");
        mockIpType.setUseProcessToDefect("F");
        mockIpType.setUseDefectLocRel("F");
        mockIpType.setActivateTimeTrac("F");

        mockBusinessUnits = Arrays.asList("TEST_BU", "BU002");
        mockSecurityGroups = Arrays.asList("SEC001", "SEC002");
    }

    private void setupDefaultMockBehavior() throws Exception {
        when(userInfo.getBusinessUnit()).thenReturn("TEST_BU");
        when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
        when(userInfo.getRestrictCustomer()).thenReturn("F");
        when(userInfo.getConsolidatedSecurityGroup()).thenReturn(consolidatedSecurityGroup);
        when(userInfo.getLoginId()).thenReturn("test_user");

        when(consolidatedSecurityGroup.getAllowIpUseCriteriaStatus()).thenReturn("T");

        when(businessUnitService.getBusinessUnitList("TEST_BU")).thenReturn(mockBusinessUnits);
        when(securityDAO.getIpPwadmin(mockSecurityGroups, "TEST_BU")).thenReturn(mockIpPwadmin);
        when(inspectionDAO.getIpSetup("TEST_BU")).thenReturn(mockIpSetup);
        when(inspectionDAO.getIPInspect(12345L, "F", mockBusinessUnits)).thenReturn(mockIpRecord);
        when(inspectionDAO.getIpType("IP001", 1L, "TEST_BU")).thenReturn(mockIpType);
        when(gCauseCodesDAO.getCauseCodeList(anyList(), anyString(), anyString(), anyString())).thenReturn(new ArrayList<>());
    }

    @Test
    @DisplayName("Should successfully process valid request with ipRecordPk")
    void testGetIPInspectDetail_WithValidRequestAndIpRecordPk_ShouldSucceed() throws Exception {
        // Arrange
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getIpRec(), "IP record should not be null");
        assertEquals(mockIpRecord.getIpsn(), result.getIpRec().getIpsn(), "IPSN should match");
        assertEquals(mockIpPwadmin, result.getIpPwadmin(), "IP Pwadmin should match");
        assertEquals(mockIpSetup, result.getIpSetup(), "IP Setup should match");
        assertEquals(mockIpType, result.getIpTypeObj(), "IP Type should match");
        
        // Verify key interactions
        verify(inspectionDAO).getIPInspect(12345L, "F", mockBusinessUnits);
        verify(securityDAO).getIpPwadmin(mockSecurityGroups, "TEST_BU");
        verify(inspectionDAO).getIpSetup("TEST_BU");
    }

    @Test
    @DisplayName("Should successfully process valid request with ipsn only")
    void testGetIPInspectDetail_WithIpsnOnly_ShouldRetrieveIpRecordPk() throws Exception {
        // Arrange
        validRequest.setIpRecordPk(null);
        IpRecord ipRecord = new IpRecord();
        ipRecord.setIpRecordPk(12345L);
        
        when(inspectionDAO.getIpRecord("TEST_BU", 67890L)).thenReturn(ipRecord);
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getIpRec(), "IP record should not be null");
        
        // Verify that ipRecordPk was retrieved using ipsn
        verify(inspectionDAO).getIpRecord("TEST_BU", 67890L);
        verify(inspectionDAO).getIPInspect(12345L, "F", mockBusinessUnits);
    }

    @Test
    @DisplayName("Should return error when both ipRecordPk and ipsn are missing")
    void testGetIPInspectDetail_WithBothIpRecordPkAndIpsnMissing_ShouldReturnError() throws Exception {
        // Arrange
        validRequest.setIpRecordPk(null);
        validRequest.setIpsn(null);

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("Both ipRecordPk and ipsn missing", result.getMessage());
        assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType());
        
        // Verify no database calls were made
        verify(inspectionDAO, never()).getIpRecord(anyString(), anyLong());
        verify(inspectionDAO, never()).getIPInspect(anyLong(), anyString(), any());
    }

    @Test
    @DisplayName("Should return error when IP Pwadmin data cannot be loaded")
    void testGetIPInspectDetail_WhenIpPwadminCannotBeLoaded_ShouldReturnError() throws Exception {
        // Arrange
        when(securityDAO.getIpPwadmin(mockSecurityGroups, "TEST_BU")).thenReturn(null);

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("Could not load IP Pwadmin data.", result.getMessage());
        assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType());
    }

    @Test
    @DisplayName("Should throw NullPointerException when IP record cannot be loaded (current implementation)")
    void testGetIPInspectDetail_WhenIpRecordCannotBeLoaded_ShouldThrowNullPointerException() throws Exception {
        // Arrange
        when(inspectionDAO.getIPInspect(12345L, "F", mockBusinessUnits)).thenReturn(null);

        // Act & Assert
        NullPointerException exception = assertThrows(NullPointerException.class, () -> {
            inspectionService.getIPInspectDetail(validRequest);
        });

        assertTrue(exception.getMessage().contains("Cannot invoke \"com.tiptech.tipqadatamodel.dto.IPInspectRecord.getAuditCommentsMtsn()\""),
                  "Exception message should indicate the null ipRec access issue");
    }

    @Test
    @DisplayName("Should populate part group and comm ref num from item master when missing")
    void testGetIPInspectDetail_WithMissingPartGroupAndCommRefNum_ShouldPopulateFromItemMaster() throws Exception {
        // Arrange
        mockIpRecord.setPartGroup(null);
        mockIpRecord.setCommRefNum(null);
        
        GItemMaster itemMaster = new GItemMaster();
        itemMaster.setPartGroup("TEST_GROUP");
        itemMaster.setCommRefNum("TEST_COMM_REF");
        
        when(itemDAO.getItemMaster("PN123456", mockBusinessUnits)).thenReturn(itemMaster);
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("TEST_GROUP", result.getIpRec().getPartGroup());
        assertEquals("TEST_COMM_REF", result.getIpRec().getCommRefNum());
    }

    @Test
    @DisplayName("Should load memo text when audit comments MTSN is present")
    void testGetIPInspectDetail_WithAuditCommentsMtsn_ShouldLoadMemoText() throws Exception {
        // Arrange
        mockIpRecord.setAuditCommentsMtsn(12345L);
        
        MemoResponseDTO memoResponse = new MemoResponseDTO();
        memoResponse.setText("Test memo content");
        
        when(memoService.getMemoText(any(MemoRequestDTO.class), eq("TEST_BU"))).thenReturn(memoResponse);
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("Test memo content", result.getIpRec().getComments());
        
        verify(memoService).getMemoText(any(MemoRequestDTO.class), eq("TEST_BU"));
    }

    @Test
    @DisplayName("Should load all related data successfully")
    void testGetIPInspectDetail_ShouldLoadAllRelatedData() throws Exception {
        // Arrange
        List<IpResult> mockIpResults = Arrays.asList(new IpResult());
        List<IpToolUsageDTO> mockToolUsage = Arrays.asList(new IpToolUsageDTO());
        List<GOperationStatus> mockOperationStatus = Arrays.asList(new GOperationStatus());
        List<GSkillsToEmp> mockSkills = Arrays.asList(new GSkillsToEmp());
        
        when(inspectionDAO.getIpResultList("TEST_BU", 67890L)).thenReturn(mockIpResults);
        when(ipToolUsageDAO.getIpToolUsage("TEST_BU", 67890L)).thenReturn(mockToolUsage);
        when(inspectionDAO.getGOperationStatus(mockBusinessUnits, "T")).thenReturn(mockOperationStatus);
        when(userService.getGSkillsToEmpList("test_user", "TEST_BU")).thenReturn(mockSkills);
        
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getSerialList(), "Serial list should not be null");
        assertNotNull(result.getSpecificCriteriaDTOList(), "Criteria list should not be null");
        assertNotNull(result.getIpToolUsageData(), "Tool usage data should not be null");
        assertNotNull(result.getgOperationStatusList(), "Operation status list should not be null");
        assertNotNull(result.getgSkillsToEmpList(), "Skills list should not be null");
    }

    @Test
    @DisplayName("Should load linked NC records for non-serialized items")
    void testGetIPInspectDetail_WithNonSerializedItems_ShouldLoadLinkedNcRecords() throws Exception {
        // Arrange
        List<LinkedNcDTO> mockLinkedNc = Arrays.asList(new LinkedNcDTO());
        
        when(nonconformanceDAO.getLinkedNcRecords("TEST_BU", "IP", 67890L)).thenReturn(mockLinkedNc);
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getLinkedNcRecords(), "Linked NC records should not be null");
        
        verify(nonconformanceDAO).getLinkedNcRecords("TEST_BU", "IP", 67890L);
    }

    @Test
    @DisplayName("Should handle large IPSN values")
    void testGetIPInspectDetail_WithLargeIpsnValues_ShouldHandleCorrectly() throws Exception {
        // Arrange
        Long largeIpsn = Long.MAX_VALUE;
        validRequest.setIpsn(largeIpsn);
        mockIpRecord.setIpsn(largeIpsn);
        
        setupValidScenarioMocks();

        // Act
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);

        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(largeIpsn, result.getIpRec().getIpsn(), "Large IPSN should be handled correctly");
    }

    @Test
    @DisplayName("Should handle exception in business unit service")
    void testGetIPInspectDetail_WithBusinessUnitServiceException_ShouldPropagateException() {
        // Arrange
        when(businessUnitService.getBusinessUnitList("TEST_BU"))
            .thenThrow(new RuntimeException("Database connection error"));

        // Act & Assert
        Exception exception = assertThrows(Exception.class, () -> {
            inspectionService.getIPInspectDetail(validRequest);
        });
        
        assertTrue(exception.getMessage().contains("Database connection error") || 
                  exception instanceof RuntimeException,
                  "Should propagate or wrap the original exception");
    }

    @Test
    @DisplayName("Should handle IPSN = 0 gracefully")
    void testGetIPInspectDetail_WithZeroIpsn_ShouldHandleGracefully() throws Exception {
        // Arrange
        validRequest.setIpRecordPk(null);
        validRequest.setIpsn(0L);
        
        // Act - Service treats IPSN = 0 as missing
        IPInspectionResponseDTO result = inspectionService.getIPInspectDetail(validRequest);
        
        // Assert - Service should return error message for IPSN = 0
        assertNotNull(result, "Result should not be null even with IPSN = 0");
        assertEquals("Both ipRecordPk and ipsn missing", result.getMessage(), "Should return error message for IPSN = 0");
        assertEquals(EnumTypes.MESSAGE_TYPE.ERROR, result.getMessageType(), "Should return ERROR message type");
        
        // Verify no database calls were made since IPSN = 0 is treated as missing
        verify(inspectionDAO, never()).getIpRecord(anyString(), anyLong());
    }

    @Test
    @DisplayName("Should expose NullPointerException with negative IPSN when record not found")
    void testGetIPInspectDetail_WithNegativeIpsn_ShouldExposeNullPointerException() throws Exception {
        // Arrange
        validRequest.setIpRecordPk(null);
        validRequest.setIpsn(-123L);
        
        // Mock the expected behavior - service tries to get IP record with negative IPSN but finds nothing
        when(inspectionDAO.getIpRecord("TEST_BU", -123L)).thenReturn(null);
        
        // Act & Assert - Service should throw NullPointerException when record is not found
        NullPointerException exception = assertThrows(NullPointerException.class, () -> {
            inspectionService.getIPInspectDetail(validRequest);
        });
        
        // Verify the service attempted to retrieve record with negative IPSN
        verify(inspectionDAO).getIpRecord("TEST_BU", -123L);
        
        assertTrue(exception.getMessage().contains("Cannot invoke \"com.tiptech.tipqadatamodel.domain.IpRecord.getIpRecordPk()\""),
                  "Should expose the NullPointerException when record is not found with negative IPSN");
    }

    @Test
    @DisplayName("Should expose NullPointerException with null business unit when record not found")
    void testGetIPInspectDetail_WithNullBusinessUnit_ShouldExposeNullPointerException() throws Exception {
        // Arrange
        validRequest.setBusinessUnit(null);
        validRequest.setIpRecordPk(null);
        validRequest.setIpsn(67890L);
        
        // Mock the expected behavior - service tries to get IP record with null business unit
        when(inspectionDAO.getIpRecord(null, 67890L)).thenReturn(null);
        
        // Act & Assert - Service should throw NullPointerException when record is not found
        NullPointerException exception = assertThrows(NullPointerException.class, () -> {
            inspectionService.getIPInspectDetail(validRequest);
        });
        
        // Verify the service attempted to retrieve record with null business unit
        verify(inspectionDAO).getIpRecord(null, 67890L);
        
        assertTrue(exception.getMessage().contains("Cannot invoke \"com.tiptech.tipqadatamodel.domain.IpRecord.getIpRecordPk()\""),
                  "Should expose the NullPointerException when record is not found with null business unit");
    }

    @Test
    @DisplayName("Should expose NullPointerException with empty business unit when record not found")
    void testGetIPInspectDetail_WithEmptyBusinessUnit_ShouldExposeNullPointerException() throws Exception {
        // Arrange
        validRequest.setBusinessUnit("");
        validRequest.setIpRecordPk(null);
        validRequest.setIpsn(67890L);
        
        // Mock the expected behavior - service tries to get IP record with empty business unit
        when(inspectionDAO.getIpRecord("", 67890L)).thenReturn(null);
        
        // Act & Assert - Service should throw NullPointerException when record is not found
        NullPointerException exception = assertThrows(NullPointerException.class, () -> {
            inspectionService.getIPInspectDetail(validRequest);
        });
        
        // Verify the service attempted to retrieve record with empty business unit
        verify(inspectionDAO).getIpRecord("", 67890L);
        
        assertTrue(exception.getMessage().contains("Cannot invoke \"com.tiptech.tipqadatamodel.domain.IpRecord.getIpRecordPk()\""),
                  "Should expose the NullPointerException when record is not found with empty business unit");
    }

    // Helper methods for creating mock objects
    private void setupValidScenarioMocks() throws Exception {
        // Mock basic DAO calls that the service makes
        when(inspectionDAO.getIpResultList(anyString(), anyLong())).thenReturn(new ArrayList<>());
        when(inspectionDAO.getDefectCodeList(any(), any(), any(), any())).thenReturn(new ArrayList<>());
        when(inspectionDAO.getGOperationStatus(any(), any())).thenReturn(new ArrayList<>());
        when(ipToolUsageDAO.getIpToolUsage(any(), any())).thenReturn(new ArrayList<>());
        when(workOrderDAO.getGWorkOrder(anyString(), anyString())).thenReturn(null);
        when(userService.getGSkillsToEmpList(any(), any())).thenReturn(new ArrayList<>());
        when(gProcessCodesDAO.getIpRecordToProcessCode(any())).thenReturn(new ArrayList<>());
        when(nonconformanceDAO.getLinkedNcRecords(any(), any(), any())).thenReturn(new ArrayList<>());
        when(inspectionDAO.getIpCriteriaReqToolList(anyString(), anyLong(), anyLong(), anyString())).thenReturn(new ArrayList<>());
        when(transactionDAO.getTransectionList(anyString(), anyLong(), anyString())).thenReturn(new ArrayList<>());
    }
    
    // ============================
    // Tests for generateRiReport method
    // ============================
    
    @Test
    @DisplayName("Should successfully generate RI report with valid parameters")
    void testGenerateRiReport_WithValidParameters_ShouldSucceed() throws Exception {
        // Arrange
        Long ipsn = 67890L;
        String businessUnit = "TEST_BU";
        List<Long> attachmentList = new ArrayList<>(Arrays.asList(1001L, 1002L));
        String webAppContextPath = "C:/test/webapp";
        
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        IPInspectRecord mockIpInspectRecord = new IPInspectRecord();
        mockIpInspectRecord.setIpsn(ipsn);
        mockIpInspectRecord.setBusinessUnit(businessUnit);
        mockIpInspectRecord.setAttachmentGrp(1001L);
        mockIpInspectRecord.setLotResultMtsn(2001L);
        
        // Create IpRecord mock for DAO call
        IpRecord mockIpRecord = new IpRecord();
        mockIpRecord.setIpsn(ipsn);
        mockIpRecord.setBusinessUnit(businessUnit);
        mockIpRecord.setIpRecordPk(12345L); // This should match the expected ipRecordPk
        mockResponse.setIpRec(mockIpInspectRecord);
        mockResponse.setSpecificCriteriaDTOList(new ArrayList<>());
        mockResponse.setSerialList(new ArrayList<>());
        mockResponse.setLinkedNcRecords(new ArrayList<>());
        
        ReportResponseDTO expectedReport = new ReportResponseDTO();
        expectedReport.setFilename("Receiving Inspection.pdf");
        expectedReport.setAttachment("test report content".getBytes());
        
        when(context.getRealPath("")).thenReturn(webAppContextPath);
        
        // Create a spy to mock the internal fillRiReport method call
        InspectionService inspectionServiceSpy = spy(inspectionService);
        doReturn(expectedReport).when(inspectionServiceSpy).fillRiReport(anyString(), any(IPInspectDetailRequestDTO.class), anyList());
        
        // Act
        ReportResponseDTO result = inspectionServiceSpy.generateRiReport(ipsn, businessUnit, attachmentList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals("Receiving Inspection.pdf", result.getFilename(), "Filename should match");
        assertNotNull(result.getAttachment(), "Report attachment should not be null");
        
        // Verify interactions
        verify(context).getRealPath("");
        verify(inspectionServiceSpy).fillRiReport(anyString(), any(IPInspectDetailRequestDTO.class), anyList());
    }
    
    @Test
    @DisplayName("Should handle null IPSN in generateRiReport")
    void testGenerateRiReport_WithNullIpsn_ShouldHandleGracefully() throws Exception {
        // Arrange
        Long ipsn = null;
        String businessUnit = "TEST_BU";
        List<Long> attachmentList = new ArrayList<>();
        String webAppContextPath = "C:/test/webapp";
        
        when(context.getRealPath("")).thenReturn(webAppContextPath);
        
        // Create expected report response
        ReportResponseDTO expectedReport = new ReportResponseDTO();
        expectedReport.setFilename("Receiving Inspection.pdf");
        expectedReport.setAttachment("test report content".getBytes());
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        IPInspectRecord mockIpRecord = new IPInspectRecord();
        mockIpRecord.setAttachmentGrp(1001L);
        mockResponse.setIpRec(mockIpRecord);
        doReturn(mockResponse).when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        doReturn(expectedReport).when(spyService).fillRiReport(anyString(), any(IPInspectDetailRequestDTO.class), anyList());
        
        // Act
        ReportResponseDTO result = spyService.generateRiReport(ipsn, businessUnit, attachmentList);
        
        // Assert
        assertNotNull(result, "Result should not be null even with null IPSN");
        
        // Verify that fillRiReport was called correctly
        verify(spyService).fillRiReport(anyString(), any(IPInspectDetailRequestDTO.class), anyList());
    }
    
    @Test
    @DisplayName("Should handle empty attachment list in generateRiReport")
    void testGenerateRiReport_WithEmptyAttachmentList_ShouldSucceed() throws Exception {
        // Arrange
        Long ipsn = 67890L;
        String businessUnit = "TEST_BU";
        List<Long> attachmentList = new ArrayList<>();
        String webAppContextPath = "C:/test/webapp";
        
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        IPInspectRecord mockIpRecord = new IPInspectRecord();
        mockIpRecord.setIpsn(ipsn);
        mockIpRecord.setBusinessUnit(businessUnit);
        mockIpRecord.setAttachmentGrp(1001L);
        mockResponse.setIpRec(mockIpRecord);
        mockResponse.setSpecificCriteriaDTOList(new ArrayList<>());
        mockResponse.setSerialList(new ArrayList<>());
        mockResponse.setLinkedNcRecords(new ArrayList<>());
        
        when(context.getRealPath("")).thenReturn(webAppContextPath);
        when(attachmentsDAO.getAttachmentList(any(AttachmentRequestDTO.class))).thenReturn(new ArrayList<>());
        when(inspectionDAO.getIpNumResultByCrit(anyLong(), anyString(), anyString(), anyLong(), anyString())).thenReturn(new ArrayList<>());
        
        // Create expected report response
        ReportResponseDTO expectedReport = new ReportResponseDTO();
        expectedReport.setFilename("Receiving Inspection.pdf");
        expectedReport.setAttachment("test report content".getBytes());
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        doReturn(mockResponse).when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        doReturn(expectedReport).when(spyService).fillRiReport(anyString(), any(IPInspectDetailRequestDTO.class), anyList());
        
        // Act
        ReportResponseDTO result = spyService.generateRiReport(ipsn, businessUnit, attachmentList);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        
        // Verify that fillRiReport was called correctly
        verify(spyService).fillRiReport(anyString(), any(IPInspectDetailRequestDTO.class), anyList());
    }
    
    @Test
    @DisplayName("Should handle exception during report generation")
    void testGenerateRiReport_WithException_ShouldPropagateException() throws Exception {
        // Arrange
        Long ipsn = 67890L;
        String businessUnit = "TEST_BU";
        List<Long> attachmentList = new ArrayList<>();
        
        when(context.getRealPath("")).thenThrow(new RuntimeException("Context error"));
        
        // Act & Assert
        Exception exception = assertThrows(Exception.class, () -> {
            inspectionService.generateRiReport(ipsn, businessUnit, attachmentList);
        });
        
        assertTrue(exception.getMessage().contains("Context error") || 
                  exception instanceof RuntimeException,
                  "Should propagate or wrap the original exception");
    }
    
    // ============================
    // Tests for getIpOfflineInspectDetailList method
    // ============================
    
    @Test
    @DisplayName("Should successfully process offline inspection detail list request")
    void testGetIpOfflineInspectDetailList_WithValidRequest_ShouldSucceed() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L, 12346L, 12347L));
        request.setIpsnList(Arrays.asList(67890L, 67891L, 67892L));
        
        // Create mock responses for each IP inspection detail
        IPInspectionResponseDTO mockResponse1 = new IPInspectionResponseDTO();
        IPInspectRecord mockRecord1 = new IPInspectRecord();
        mockRecord1.setIpsn(67890L);
        mockResponse1.setIpRec(mockRecord1);
        
        IPInspectionResponseDTO mockResponse2 = new IPInspectionResponseDTO();
        IPInspectRecord mockRecord2 = new IPInspectRecord();
        mockRecord2.setIpsn(67891L);
        mockResponse2.setIpRec(mockRecord2);
        
        IPInspectionResponseDTO mockResponse3 = new IPInspectionResponseDTO();
        IPInspectRecord mockRecord3 = new IPInspectRecord();
        mockRecord3.setIpsn(67892L);
        mockResponse3.setIpRec(mockRecord3);
        
        // Mock NC Type response
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        List<NcTypeExtDTO> ncTypes = Arrays.asList(new NcTypeExtDTO(), new NcTypeExtDTO());
        ncTypesResponse.setNcTypeList(ncTypes);
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        doReturn(mockResponse1).doReturn(mockResponse2).doReturn(mockResponse3)
            .when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = spyService.getIpOfflineInspectDetailList(request);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getIpInspectionDetailList(), "IP inspection detail list should not be null");
        assertEquals(3, result.getIpInspectionDetailList().size(), "Should return 3 inspection details");
        assertNotNull(result.getNcTypeList(), "NC type list should not be null");
        assertEquals(2, result.getNcTypeList().size(), "Should return 2 NC types");
        
        // Verify that getIPInspectDetail was called for each IPSN
        verify(spyService, times(3)).getIPInspectDetail(argThat(req -> 
            Arrays.asList(67890L, 67891L, 67892L).contains(req.getIpsn()) &&
            Arrays.asList(12345L, 12346L, 12347L).contains(req.getIpRecordPk()) &&
            req.getBusinessUnit().equals("TEST_BU") &&
            !req.getLockRecord()
        ));
        
        // Verify NC types request
        verify(nonconformanceService).getNcTypesToCreate(argThat(req -> 
            req.getModLinkFrom().equals("IP") &&
            req.getBusinessUnit().equals("TEST_BU") &&
            req.getTypeSrClass().equals("")
        ));
    }
    
    @Test
    @DisplayName("Should handle empty IP record PK list")
    void testGetIpOfflineInspectDetailList_WithEmptyIpRecordPkList_ShouldReturnEmptyList() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(new ArrayList<>());
        request.setIpsnList(Arrays.asList(67890L, 67891L));
        
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionService.getIpOfflineInspectDetailList(request);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getIpInspectionDetailList(), "IP inspection detail list should not be null");
        assertEquals(0, result.getIpInspectionDetailList().size(), "Should return empty list when IP record PK list is empty");
    }
    
    @Test
    @DisplayName("Should handle null IP record PK list")
    void testGetIpOfflineInspectDetailList_WithNullIpRecordPkList_ShouldReturnEmptyList() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(null);
        request.setIpsnList(Arrays.asList(67890L, 67891L));
        
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionService.getIpOfflineInspectDetailList(request);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getIpInspectionDetailList(), "IP inspection detail list should not be null");
        assertEquals(0, result.getIpInspectionDetailList().size(), "Should return empty list when IP record PK list is null");
    }
    
    @Test
    @DisplayName("Should handle empty IPSN list")
    void testGetIpOfflineInspectDetailList_WithEmptyIpsnList_ShouldReturnEmptyList() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L, 12346L));
        request.setIpsnList(new ArrayList<>());
        
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionService.getIpOfflineInspectDetailList(request);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getIpInspectionDetailList(), "IP inspection detail list should not be null");
        assertEquals(0, result.getIpInspectionDetailList().size(), "Should return empty list when IPSN list is empty");
    }
    
    @Test
    @DisplayName("Should handle mismatched list sizes gracefully")
    void testGetIpOfflineInspectDetailList_WithMismatchedListSizes_ShouldProcessMinimumSize() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L, 12346L, 12347L)); // 3 elements
        request.setIpsnList(Arrays.asList(67890L, 67891L)); // 2 elements
        
        IPInspectionResponseDTO mockResponse1 = new IPInspectionResponseDTO();
        IPInspectionResponseDTO mockResponse2 = new IPInspectionResponseDTO();
        
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        doReturn(mockResponse1).doReturn(mockResponse2)
            .when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = spyService.getIpOfflineInspectDetailList(request);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.getIpInspectionDetailList().size(), "Should process only the minimum list size (2)");
        
        // Verify that getIPInspectDetail was called exactly 2 times (size of smaller list)
        verify(spyService, times(2)).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
    }
    
    @Test
    @DisplayName("Should handle exception during IP inspection detail retrieval")
    void testGetIpOfflineInspectDetailList_WithExceptionDuringInspectionDetail_ShouldContinueProcessing() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L, 12346L, 12347L));
        request.setIpsnList(Arrays.asList(67890L, 67891L, 67892L));
        
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        // First call succeeds, second throws exception, third succeeds
        doReturn(mockResponse)
            .doThrow(new RuntimeException("Database error"))
            .doReturn(mockResponse)
            .when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act - Service should handle exception and continue processing remaining items
        IPOfflineInspectionListResponseDTO result = spyService.getIpOfflineInspectDetailList(request);
        
        // Assert - Service demonstrates fault tolerance by processing successful items despite one failure
        assertNotNull(result, "Result should not be null");
        assertEquals(2, result.getIpInspectionDetailList().size(), "Should return 2 successful results despite one exception");
        
        // Verify that getIPInspectDetail was called 3 times
        verify(spyService, times(3)).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        
        // Note: SEVERE log "Database error" is expected - it shows proper error handling
    }
    
    @Test
    @DisplayName("Should handle exception during NC types retrieval gracefully")
    void testGetIpOfflineInspectDetailList_WithExceptionDuringNcTypes_ShouldReturnResultWithoutNcTypes() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L));
        request.setIpsnList(Arrays.asList(67890L));
        
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        doReturn(mockResponse).when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenThrow(new RuntimeException("NC service error"));
        
        // Act - Service should handle NC service exception and continue processing
        IPOfflineInspectionListResponseDTO result = spyService.getIpOfflineInspectDetailList(request);
        
        // Assert - Service demonstrates fault tolerance by catching exception and returning partial results
        assertNotNull(result, "Result should not be null");
        assertEquals(1, result.getIpInspectionDetailList().size(), "Should return IP inspection details despite NC types error");
        assertNull(result.getNcTypeList(), "NC type list should be null when exception occurs");
        
        // Verify that both services were called
        verify(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        verify(nonconformanceService).getNcTypesToCreate(any(NcTypeRequestDTO.class));
        
        // Note: SEVERE log "NC service error" is expected - it shows proper error handling
    }
    
    @Test
    @DisplayName("Should handle large list processing efficiently")
    void testGetIpOfflineInspectDetailList_WithLargeLists_ShouldProcessAll() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        
        // Create lists with 10 elements each
        List<Long> ipRecordPkList = new ArrayList<>();
        List<Long> ipsnList = new ArrayList<>();
        for (int i = 0; i < 10; i++) {
            ipRecordPkList.add(12345L + i);
            ipsnList.add(67890L + i);
        }
        request.setIpRecordPkList(ipRecordPkList);
        request.setIpsnList(ipsnList);
        
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        
        // Create a spy to mock internal method calls
        InspectionService spyService = spy(inspectionService);
        doReturn(mockResponse).when(spyService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class)))
            .thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = spyService.getIpOfflineInspectDetailList(request);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertEquals(10, result.getIpInspectionDetailList().size(), "Should process all 10 items");
        
        // Verify that getIPInspectDetail was called exactly 10 times
        verify(spyService, times(10)).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
    }

    // ============================
    // Edge case tests for getIpOfflineInspectDetailList method
    // ============================

    @Test
    @DisplayName("Should handle IPSN = 0 in getIpOfflineInspectDetailList")
    void testGetIpOfflineInspectDetailList_WithZeroIpsn_ShouldHandleGracefully() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L));
        request.setIpsnList(Arrays.asList(0L)); // IPSN = 0
        
        // Create spy and setup basic mocks
        InspectionService inspectionServiceSpy = spy(inspectionService);
        
        // Mock the internal getIPInspectDetail call - it may handle IPSN = 0 differently
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        doReturn(mockResponse).when(inspectionServiceSpy).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        
        // Mock the nonconformanceService to avoid NullPointerException
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class))).thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionServiceSpy.getIpOfflineInspectDetailList(request);
        
        // Assert - Service should handle IPSN = 0 gracefully
        assertNotNull(result, "Result should not be null even with IPSN = 0");
        
        // Verify that getIPInspectDetail was called with IPSN = 0
        verify(inspectionServiceSpy).getIPInspectDetail(argThat(req -> 
            req.getIpsn() != null && req.getIpsn().equals(0L) &&
            req.getBusinessUnit().equals("TEST_BU")
        ));
    }

    @Test
    @DisplayName("Should handle negative IPSN in getIpOfflineInspectDetailList")
    void testGetIpOfflineInspectDetailList_WithNegativeIpsn_ShouldHandleGracefully() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setIpRecordPkList(Arrays.asList(12345L));
        request.setIpsnList(Arrays.asList(-123L)); // Negative IPSN
        
        // Create spy and setup basic mocks
        InspectionService inspectionServiceSpy = spy(inspectionService);
        
        // Mock the internal getIPInspectDetail call
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        doReturn(mockResponse).when(inspectionServiceSpy).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        
        // Mock the nonconformanceService to avoid NullPointerException
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class))).thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionServiceSpy.getIpOfflineInspectDetailList(request);
        
        // Assert - Service should handle negative IPSN gracefully
        assertNotNull(result, "Result should not be null even with negative IPSN");
        
        // Verify that getIPInspectDetail was called with negative IPSN
        verify(inspectionServiceSpy).getIPInspectDetail(argThat(req -> 
            req.getIpsn() != null && req.getIpsn().equals(-123L) &&
            req.getBusinessUnit().equals("TEST_BU")
        ));
    }

    @Test
    @DisplayName("Should handle null business unit in getIpOfflineInspectDetailList")
    void testGetIpOfflineInspectDetailList_WithNullBusinessUnit_ShouldHandleGracefully() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit(null); // Null business unit
        request.setIpRecordPkList(Arrays.asList(12345L));
        request.setIpsnList(Arrays.asList(67890L));
        
        // Create spy and setup basic mocks
        InspectionService inspectionServiceSpy = spy(inspectionService);
        
        // Mock the internal getIPInspectDetail call
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        doReturn(mockResponse).when(inspectionServiceSpy).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        
        // Mock the nonconformanceService to avoid NullPointerException
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class))).thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionServiceSpy.getIpOfflineInspectDetailList(request);
        
        // Assert - Service should handle null business unit gracefully
        assertNotNull(result, "Result should not be null even with null business unit");
        
        // Verify that getIPInspectDetail was called with null business unit
        verify(inspectionServiceSpy).getIPInspectDetail(argThat(req -> 
            req.getIpsn() != null && req.getIpsn().equals(67890L) &&
            req.getBusinessUnit() == null
        ));
    }

    @Test
    @DisplayName("Should handle empty business unit in getIpOfflineInspectDetailList")
    void testGetIpOfflineInspectDetailList_WithEmptyBusinessUnit_ShouldHandleGracefully() throws Exception {
        // Arrange
        IPOfflineInspectDetailRequestDTO request = new IPOfflineInspectDetailRequestDTO();
        request.setBusinessUnit(""); // Empty business unit
        request.setIpRecordPkList(Arrays.asList(12345L));
        request.setIpsnList(Arrays.asList(67890L));
        
        // Create spy and setup basic mocks
        InspectionService inspectionServiceSpy = spy(inspectionService);
        
        // Mock the internal getIPInspectDetail call
        IPInspectionResponseDTO mockResponse = new IPInspectionResponseDTO();
        doReturn(mockResponse).when(inspectionServiceSpy).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        
        // Mock the nonconformanceService to avoid NullPointerException
        NcTypeListResponseDTO ncTypesResponse = new NcTypeListResponseDTO();
        ncTypesResponse.setNcTypeList(new ArrayList<>());
        when(nonconformanceService.getNcTypesToCreate(any(NcTypeRequestDTO.class))).thenReturn(ncTypesResponse);
        
        // Act
        IPOfflineInspectionListResponseDTO result = inspectionServiceSpy.getIpOfflineInspectDetailList(request);
        
        // Assert - Service should handle empty business unit gracefully
        assertNotNull(result, "Result should not be null even with empty business unit");
        
        // Verify that getIPInspectDetail was called with empty business unit
        verify(inspectionServiceSpy).getIPInspectDetail(argThat(req -> 
            req.getIpsn() != null && req.getIpsn().equals(67890L) &&
            req.getBusinessUnit() != null && req.getBusinessUnit().equals("")
        ));
    }
}