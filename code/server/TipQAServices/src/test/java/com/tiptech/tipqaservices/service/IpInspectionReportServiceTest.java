package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.argThat;

import java.awt.image.BufferedImage;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import jakarta.servlet.ServletContext;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperFillManager;

/**
 * Unit tests for IpInspectionReportService#generateIpReportFormUI method
 * Based on PBI-1986522: Display IP Inspection Sequence number within SPC results with ability to open and view
 * 
 * Tests cover:
 * - IP report generation from UI requests
 * - Data source population and parameter setup via private fillDataSourceAndParametersForIpReport method
 * - IP record detail processing with time zone conversion
 * - Attachment processing and file management
 * - Memo text processing for headers, footers, and remarks
 * - Criteria processing with instructions and results
 * - Measurement detail processing
 * - Tool usage list processing
 * - Image and logo handling
 * - JasperReports integration and PDF generation
 * - Edge cases and error handling
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("IpInspectionReportService - generateIpReportFormUI Method Tests")
class IpInspectionReportServiceTest {

    @Mock
    private AttachmentsDAO attachmentsDAO;
    
    @Mock
    private InspectionDAO inspectionDAO;
    
    @Mock
    private InspectionService inspectionService;
    
    @Mock
    private MemoService memoService;
    
    @Mock
    private ReportService reportService;
    
    @Mock
    private ServletContext context;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private TimeZoneConvertService timeZoneConvertService;
    
    @Mock
    private DateUtils dateUtils;
    
    @InjectMocks
    private IpInspectionReportService ipInspectionReportService;
    
    private IpReportRequestDTO validRequest;
    private List<IPInspectRecord> ipRecordDataSource;
    private Map<String, Object> parameters;
    private AttachmentManager attachmentManager;
    private IPInspectionResponseDTO mockInspectionResponse;
    private IPInspectRecord mockIpRecord;
    private IpType mockIpType;
    private Date testDate;
    private String testTimeZoneId;

    @BeforeEach
    void setUp() throws Exception {
        setupMockData();
        setupDefaultMockBehavior();
    }

    private void setupMockData() {
        // Setup request
        validRequest = new IpReportRequestDTO();
        validRequest.setIpsn(67890L);
        validRequest.setBusinessUnit("TEST_BU");
        validRequest.setPrintAttachment(true);
        validRequest.setIncludeGraphicImage(true);
        validRequest.setIncludeToolNumberList(true);
        
        // Setup data containers
        ipRecordDataSource = new ArrayList<>();
        parameters = new HashMap<>();
        attachmentManager = mock(AttachmentManager.class);
        
        // Setup test date and timezone
        testDate = new Date();
        testTimeZoneId = "America/New_York";
        
        // Setup mock IP record
        mockIpRecord = new IPInspectRecord();
        mockIpRecord.setIpsn(67890L);
        mockIpRecord.setBusinessUnit("TEST_BU");
        mockIpRecord.setTypeCode("IP001");
        mockIpRecord.setTypeRev(1L);
        mockIpRecord.setAttachmentGrp(1001L);
        mockIpRecord.setLotResultMtsn(2001L);
        mockIpRecord.setDateCompleted(testDate);
        mockIpRecord.setDateInsp(testDate);
        mockIpRecord.setDateModified(testDate);
        mockIpRecord.setLotQty(BigDecimal.valueOf(100));
        mockIpRecord.setQtyAccepted(BigDecimal.valueOf(95));
        mockIpRecord.setQtyScrap(BigDecimal.valueOf(3));
        mockIpRecord.setQtyMrb(BigDecimal.valueOf(2));
        mockIpRecord.setInspBy("TEST_INSPECTOR");
        mockIpRecord.setCountry("USA");
        mockIpRecord.setAdditionalChanges("Additional changes text");
        
        // Setup mock inspection response
        mockInspectionResponse = new IPInspectionResponseDTO();
        mockInspectionResponse.setIpRec(mockIpRecord);
        mockInspectionResponse.setSpecificCriteriaDTOList(new ArrayList<>());
        mockInspectionResponse.setSerialList(new ArrayList<>());
        mockInspectionResponse.setLinkedNcRecords(new ArrayList<>());
        
        // Setup mock IP type
        mockIpType = new IpType();
        mockIpType.setTypeCode("IP001");
        mockIpType.setTypeRev(1L);
        mockIpType.setBusinessUnit("TEST_BU");
        mockIpType.setAddPageHeader("T");
        mockIpType.setAddPageFooter("T");
        mockIpType.setPageHeaderMtsn(3001L);
        mockIpType.setPageFooterMtsn(3002L);
    }

    private void setupDefaultMockBehavior() throws Exception {
        when(timeZoneConvertService.getBusinessUnitTimeZoneID()).thenReturn(testTimeZoneId);
        when(inspectionService.getIPInspectDetail(any(IPInspectDetailRequestDTO.class))).thenReturn(mockInspectionResponse);
        when(inspectionDAO.retrieveLatestIpTypeRevision("IP001", "TEST_BU")).thenReturn(mockIpType);
        when(dateUtils.convertToBuTimeZone(any(Date.class), eq(testTimeZoneId))).thenReturn(testDate);
        when(reportService.getAttachmentList(any(), any(), anyBoolean())).thenReturn(new ArrayList<>());
        when(memoService.getMemoText(any(MemoRequestDTO.class), anyString(), anyBoolean())).thenReturn(new MemoResponseDTO());
        when(inspectionDAO.getIpNumResultByCrit(any(), any(), any(), any(), any())).thenReturn(new ArrayList<>());
        when(inspectionDAO.getIpResultToolUsageList(any(), any())).thenReturn(new ArrayList<>());
        when(userInfo.getReportHeaderImage()).thenReturn("test image".getBytes());
        
        // Mock for JasperReports and file system
        String webAppPath = "C:/test/webapp";
        when(context.getRealPath("")).thenReturn(webAppPath);
        when(context.getRealPath(anyString())).thenReturn(webAppPath + "/reports");
        when(inspectionDAO.getIpInspectionReportSql()).thenReturn("SELECT * FROM IP_INSPECTION");
        
        // Mock report service for PDF export  
        doAnswer(invocation -> {
            ReportResponseDTO response = invocation.getArgument(1);
            response.setFilename("IP Inspection Report For All IP.pdf");
            response.setAttachment("mock pdf content".getBytes());
            return null;
        }).when(reportService).exportToPdf(any(JasperPrint.class), any(ReportResponseDTO.class), anyString());
    }

    @Test
    @DisplayName("Should successfully generate IP report with complete data")
    void testGenerateIpReportFormUI_WithCompleteIpRecord_ShouldSucceed() throws Exception {
        // Arrange
        setupCompleteInspectionCriteria();
        List<String> attachmentFileNames = Arrays.asList("attachment1.pdf", "attachment2.jpg");
        MemoResponseDTO headerMemo = new MemoResponseDTO();
        headerMemo.setText("Header text content");
        MemoResponseDTO footerMemo = new MemoResponseDTO();
        footerMemo.setText("Footer text content");
        MemoResponseDTO remarksMemo = new MemoResponseDTO();
        remarksMemo.setText("Inspector remarks content");
        
        when(reportService.getAttachmentList(any(), any(), anyBoolean())).thenReturn(attachmentFileNames);
        when(memoService.getMemoText(argThat(req -> req.getMtsn() == 3001L), eq("TEST_BU"), eq(false))).thenReturn(headerMemo);
        when(memoService.getMemoText(argThat(req -> req.getMtsn() == 3002L), eq("TEST_BU"), eq(false))).thenReturn(footerMemo);
        when(memoService.getMemoText(argThat(req -> req.getMtsn() == 2001L), eq("TEST_BU"), eq(false))).thenReturn(remarksMemo);
        
        // Setup for single IPSN processing
        validRequest.setIpsnList(Arrays.asList(67890L));
        validRequest.setReportLayout("standardReport");
        
        // Act
        ReportResponseDTO result = ipInspectionReportService.generateIpReportFormUI(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getFilename(), "Filename should be set");
        assertNotNull(result.getAttachment(), "PDF attachment should be generated");
        assertEquals("IP Inspection Report For All IP.pdf", result.getFilename(), "Filename should match expected");
        
        // Verify key service interactions that indicate the private method was called
        verify(timeZoneConvertService).getBusinessUnitTimeZoneID();
        verify(inspectionService).getIPInspectDetail(argThat(req -> 
            req.getIpsn() == 67890L && 
            req.getBusinessUnit().equals("TEST_BU") && 
            !req.getLockRecord()
        ));
        verify(inspectionDAO).retrieveLatestIpTypeRevision("IP001", "TEST_BU");
        verify(reportService).exportToPdf(any(JasperPrint.class), any(ReportResponseDTO.class), anyString());
    }

    @Test
    @DisplayName("Should handle null inspection response gracefully")
    void testGenerateIpReportFormUI_WithNullInspectionResponse_ShouldGenerateEmptyReport() throws Exception {
        // Arrange
        when(inspectionService.getIPInspectDetail(any(IPInspectDetailRequestDTO.class))).thenReturn(null);
        validRequest.setIpsnList(Arrays.asList(67890L));
        validRequest.setReportLayout("standardReport");
        
        // Act
        ReportResponseDTO result = ipInspectionReportService.generateIpReportFormUI(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null even with null inspection response");
        assertNotNull(result.getFilename(), "Filename should still be set");
        
        // Verify that services were still called but no IP type processing occurred
        verify(timeZoneConvertService).getBusinessUnitTimeZoneID();
        verify(inspectionService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
        verify(inspectionDAO, never()).retrieveLatestIpTypeRevision(any(), any());
    }

    @Test  
    @DisplayName("Should handle inspection criteria processing")
    void testGenerateIpReportFormUI_WithInspectionCriteria_ShouldProcessCorrectly() throws Exception {
        // Arrange
        setupCompleteInspectionCriteria();
        validRequest.setIpsnList(Arrays.asList(67890L));
        validRequest.setReportLayout("standardReport");
        validRequest.setIncludeCriteria(true);
        validRequest.setIncludeMeasurement(true);
        
        List<IpNumResult> numResults = createMockNumResults();
        when(inspectionDAO.getIpNumResultByCrit(any(), any(), any(), any(), any())).thenReturn(numResults);
        
        // Act
        ReportResponseDTO result = ipInspectionReportService.generateIpReportFormUI(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getFilename(), "Filename should be set");
        
        // Verify criteria processing was called
        verify(inspectionDAO).getIpNumResultByCrit(67890L, "TEST_BU", "CRIT001", 1L, "N");
        verify(inspectionService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
    }

    @Test
    @DisplayName("Should handle tool number list processing when enabled")
    void testGenerateIpReportFormUI_WithToolNumberListEnabled_ShouldProcessToolUsage() throws Exception {
        // Arrange
        validRequest.setIpsnList(Arrays.asList(67890L));
        validRequest.setReportLayout("standardReport");
        validRequest.setIncludeToolNumberList(true);
        
        List<IpResultToolUsageDTO> toolUsageList = Arrays.asList(
            createMockToolUsage("TOOL001", "Measurement Tool 1"),
            createMockToolUsage("TOOL002", "Measurement Tool 2")
        );
        when(inspectionDAO.getIpResultToolUsageList(67890L, "TEST_BU")).thenReturn(toolUsageList);
        
        // Act
        ReportResponseDTO result = ipInspectionReportService.generateIpReportFormUI(validRequest);
        
        // Assert
        assertNotNull(result, "Result should not be null");
        assertNotNull(result.getFilename(), "Filename should be set");
        
        // Verify tool usage processing
        verify(inspectionDAO).getIpResultToolUsageList(67890L, "TEST_BU");
    }

    @Test
    @DisplayName("Should handle exception during inspection service call")
    void testGenerateIpReportFormUI_WithInspectionServiceException_ShouldPropagateException() throws Exception {
        // Arrange
        validRequest.setIpsnList(Arrays.asList(67890L));
        validRequest.setReportLayout("standardReport");
        when(inspectionService.getIPInspectDetail(any(IPInspectDetailRequestDTO.class)))
            .thenThrow(new RuntimeException("Inspection service error"));
        
        // Act & Assert
        Exception exception = assertThrows(Exception.class, () -> {
            ipInspectionReportService.generateIpReportFormUI(validRequest);
        });
        
        assertTrue(exception.getMessage().contains("Inspection service error") || 
                  exception instanceof RuntimeException,
                  "Should propagate or wrap the original exception");
        
        verify(inspectionService).getIPInspectDetail(any(IPInspectDetailRequestDTO.class));
    }

    // Helper methods for creating mock objects
    private void setupCompleteInspectionCriteria() {
        List<InspectionCriteriaDTO> criteriaList = new ArrayList<>();
        InspectionCriteriaDTO criteria = new InspectionCriteriaDTO();
        criteria.setCritCode("CRIT001");
        criteria.setCritSN(1L);
        criteria.setCritType("N");
        criteria.setClassification("Critical");
        criteria.setAttachmentGrp(1001L);
        criteria.setAttachmentGrpViewable(1002L);
        criteria.setResultAttachmentGrp(1003L);
        criteria.setInstructions("Test instructions");
        criteria.setResult("Test result");
        criteria.setSpecMin(BigDecimal.valueOf(10.0));
        criteria.setSpecMax(BigDecimal.valueOf(20.0));
        criteria.setTarget(BigDecimal.valueOf(15.0));
        criteria.setRevisionDate(testDate);
        criteria.setDateModified(testDate);
        criteria.setDateCapture(testDate);
        criteria.setDataCollection("Manual");
        criteriaList.add(criteria);
        
        mockInspectionResponse.setSpecificCriteriaDTOList(criteriaList);
    }

    private List<IpNumResult> createMockNumResults() {
        List<IpNumResult> numResults = new ArrayList<>();
        IpNumResult result1 = new IpNumResult();
        result1.setMeasure(BigDecimal.valueOf(12.5));
        result1.setPiece("1");
        result1.setSerialNum("SN001");
        numResults.add(result1);
        
        IpNumResult result2 = new IpNumResult();
        result2.setMeasure(BigDecimal.valueOf(14.8));
        result2.setPiece("2");
        result2.setSerialNum("SN002");
        numResults.add(result2);
        
        return numResults;
    }

    private IpResultToolUsageDTO createMockToolUsage(String assetNumber, String description) {
        IpResultToolUsageDTO toolUsage = new IpResultToolUsageDTO();
        toolUsage.setAssetNum(assetNumber);
        toolUsage.setAssetDesc(description);
        toolUsage.setCritCode("CRIT001");
        toolUsage.setCritDesc("Test Criteria");
        toolUsage.setCritsn(1L);
        return toolUsage;
    }

    private LinkedNcDTO createMockLinkedNc(String ncNumber, String ncStatus) {
        LinkedNcDTO linkedNc = new LinkedNcDTO();
        linkedNc.setNcnumber(ncNumber);
        linkedNc.setNcStatus(ncStatus);
        linkedNc.setNcsn(1L);
        linkedNc.setModLinkFrom("IP");
        linkedNc.setModLinkSn(67890L);
        linkedNc.setNcQtyNc(BigDecimal.valueOf(1.0));
        return linkedNc;
    }
}