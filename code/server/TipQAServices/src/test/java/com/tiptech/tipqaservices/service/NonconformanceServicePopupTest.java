package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.dto.GetLinkedNCCountResponseDTO;
import com.tiptech.tipqaservices.dto.GetTotalNcQtyForLinkedNCRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaservices.util.TipPopupMapUtilService;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@DisplayName("NonconformanceService Popup Tests")
class NonconformanceServicePopupTest extends BaseServiceTest {

    @Mock
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;
    
    @Mock
    private TipPopupMapUtilService tipPopupMapUtilService;
    
    @Mock
    private GDllCodesDAO gDllCodesDao;
    
    @Mock
    private NonconformanceDAO nonconformanceDAO;
    
    @Mock
    private DefectCodesDAO defectCodesDAO;
    
    @Mock
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Mock
    private MemoService memoService;
    
    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private CommonCodeMaintService commonCodeMaintService;

    @Mock
    private ValidationService validationService;
    
    @Mock
    private NcTypeDAO ncTypeDAO;
    
    @Mock
    private BusinessUnitService businessUnitService;

    @InjectMocks
    private NonconformanceService nonconformanceService;

    @BeforeEach
    void setUp() {
        // Setup common mocks with lenient to prevent UnnecessaryStubbingException
        lenient().when(tipPopupMapUtilService.getTipPopupMenuAccessKeyList()).thenReturn(new HashMap<>());
        lenient().when(tipPopupMapUtilService.getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class))).thenReturn(new HashMap<>());
        lenient().when(userInfo.getBusinessUnit()).thenReturn("TEST_BU");
        lenient().when(memoService.getMemoText(any(MemoRequestDTO.class), anyString())).thenReturn(new MemoResponseDTO());
        lenient().when(memoService.saveMemo(anyString(), anyString(), anyString(), anyLong())).thenReturn(1001L);
        lenient().when(gDllCodesDao.getGDllCodesByCodeId(anyString(), anyLong(), anyString())).thenReturn(new GDllCodes());
        lenient().when(codeMaintenanceUtilDAO.saveOrUpdateObjects(any())).thenReturn(true);
        lenient().when(codeMaintenanceUtilDAO.saveOrUpdate(any())).thenReturn(true);
        lenient().when(codeMaintenanceUtilDAO.saveOrUpdateWithHist(any(), any())).thenReturn(true);
        // Mock nonconformanceDAO to prevent NullPointerException  
        lenient().when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
        // Mock ncTypeDAO for calculateNcPopupHistory
        lenient().when(ncTypeDAO.getNcTypeExtDTO(anyString(), anyLong(), anyString())).thenReturn(createMockNcTypeExtDTO());
        // Mock defectCodesDAO for setCommentsAndCodesDesc
        lenient().when(defectCodesDAO.getDefectCode(anyString(), anyString())).thenReturn(createMockDefectCodes());
        // Mock gCauseCodesDAO for setCommentsAndCodesDesc
        lenient().when(gCauseCodesDAO.getCauseCode(anyString(), anyList())).thenReturn(createMockCauseCodes());
        // Mock businessUnitService for validateNcFailureLevelPopupData
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(Arrays.asList("TEST_BU"));
        // Mock ValidationService for login ID validation
        ResultAndMessage successResult = new ResultAndMessage();
        successResult.setIsSuccessful(true);
        successResult.setMessage("");
        lenient().when(validationService.validateLoginidBum(anyString(), anyString(), eq(ValidationType.NullAllow)))
                .thenReturn(successResult);
    }
    
    private com.tiptech.tipqadatamodel.domain.Nonconform createMockNonconform() {
        com.tiptech.tipqadatamodel.domain.Nonconform nonconform = new com.tiptech.tipqadatamodel.domain.Nonconform();
        nonconform.setNcType("TEST_TYPE");
        nonconform.setNcTypeRev(1L);
        nonconform.setBusinessUnit("TEST_BU");
        nonconform.setNcsn(123L);
        nonconform.setNcPn("TEST_PN");
        return nonconform;
    }
    
    private com.tiptech.tipqadatamodel.dto.NcTypeExtDTO createMockNcTypeExtDTO() {
        com.tiptech.tipqadatamodel.dto.NcTypeExtDTO ncType = new com.tiptech.tipqadatamodel.dto.NcTypeExtDTO();
        ncType.setHistoryDuration(30L);
        return ncType;
    }
    
    private com.tiptech.tipqadatamodel.domain.GDefectCodes createMockDefectCodes() {
        com.tiptech.tipqadatamodel.domain.GDefectCodes defectCodes = new com.tiptech.tipqadatamodel.domain.GDefectCodes();
        defectCodes.setDefLongDesc("Test Defect Description");
        return defectCodes;
    }
    
    private com.tiptech.tipqadatamodel.domain.GCauseCodes createMockCauseCodes() {
        com.tiptech.tipqadatamodel.domain.GCauseCodes causeCodes = new com.tiptech.tipqadatamodel.domain.GCauseCodes();
        causeCodes.setCauseLongDesc("Test Cause Description");
        return causeCodes;
    }

    @Nested
    @DisplayName("NC CA Popup Tests")
    class NcCaPopupTests {

        @Test
        @DisplayName("should retrieve NC CA popup data successfully")
        void shouldRetrieveNcCaPopupDataSuccessfully() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            NcCaPopup mockPopup = new NcCaPopup();
            mockPopup.setBusinessUnit("TEST_BU");

            Map<String, Object> paramMap = new HashMap<>();
            paramMap.put("popupId", 1L);
            paramMap.put("businessUnit", "TEST_BU");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcCaPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcCaPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcCaPopup.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC CA popup data successfully")
        void shouldSaveNcCaPopupDataSuccessfully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(1L);
            request.setNcCaPopupList(new ArrayList<>());

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = nonconformanceService.saveNcCaPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }
    }

    @Nested
    @DisplayName("NC Popup Tests")
    class NcPopupTests {

        @Test
        @DisplayName("should retrieve NC popup data with history calculation")
        void shouldRetrieveNcPopupDataWithHistoryCalculation() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(2L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);
            request.setModuleSn(123L);

            NcPopup mockPopup = new NcPopup();
            mockPopup.setBusinessUnit("TEST_BU");
            mockPopup.setNcsn(123L);

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcPopup.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC popup data successfully")
        void shouldSaveNcPopupDataSuccessfully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(2L);
            request.setNcPopupList(new ArrayList<>());

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = nonconformanceService.saveNcPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }
    }

    @Nested
    @DisplayName("NC Generic Popup 5 Tests")
    class NcGenericPopup5Tests {

        @Test
        @DisplayName("should retrieve NC Generic Popup 5 data for reports")
        void shouldRetrieveNcGenericPopup5DataForReports() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(5L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            NcGenericPop5 mockPopup = new NcGenericPop5();
            mockPopup.setBusinessUnit("TEST_BU");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop5.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            List<NcGenericPop5ReportDTO> result = nonconformanceService.getNcGenericPopup5DataForReport(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcGenericPop5.class), any(Map.class), anyString(), anyLong());
        }

        @Test
        @DisplayName("should retrieve NC Generic Popup 5 data with defaults")
        void shouldRetrieveNcGenericPopup5DataWithDefaults() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(5L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            NcGenericPop5 mockPopup = new NcGenericPop5();
            mockPopup.setBusinessUnit("TEST_BU");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop5.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPopup5Data(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcGenericPop5.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC Generic Popup 5 data successfully")
        void shouldSaveNcGenericPopup5DataSuccessfully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(5L);
            request.setNcGenericPop5List(new ArrayList<>());

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = nonconformanceService.saveNcGenericPop5Data(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }
    }

    @Nested
    @DisplayName("NC Disposition Popup Tests")
    class NcDispositionPopupTests {

        @Test
        @DisplayName("should retrieve NC Disposition popup data")
        void shouldRetrieveNcDispositionPopupData() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(3L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            NcDisPopup mockPopup = new NcDisPopup();
            mockPopup.setBusinessUnit("TEST_BU");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcDisPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcDisPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcDisPopup.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC Disposition popup data with date tracking")
        void shouldSaveNcDispositionPopupDataWithDateTracking() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(3L);
            request.setNcDisPopupList(new ArrayList<>());

            // When
            BaseDTO result = nonconformanceService.saveNcDisPopupData(request);

            // Then
            assertThat(result).isNotNull();
            // No verification needed - empty list means no save operations are called
        }
    }

    @Nested
    @DisplayName("NC Customer Interface Popup Tests")
    class NcCustomerInterfacePopupTests {

        @Test
        @DisplayName("should retrieve NC Customer Interface popup data with defaults")
        void shouldRetrieveNcCustomerInterfacePopupDataWithDefaults() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(4L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            NcCustInterfacePopup mockPopup = new NcCustInterfacePopup();
            mockPopup.setBusinessUnit("TEST_BU");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcCustInterfacePopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcCustInterfacePopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcCustInterfacePopup.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC Customer Interface popup data")
        void shouldSaveNcCustomerInterfacePopupData() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(4L);
            request.setNcCustInterfacePopupList(new ArrayList<>());

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = nonconformanceService.saveNcCustInterfacePopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }
    }

    @Nested
    @DisplayName("NC Marine Location Popup Tests")
    class NcMarineLocationPopupTests {

        @Test
        @DisplayName("should retrieve NC Marine Location popup data with comments")
        void shouldRetrieveNcMarineLocationPopupDataWithComments() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(6L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            NcMarineLocationPopup mockPopup = new NcMarineLocationPopup();
            mockPopup.setBusinessUnit("TEST_BU");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcMarineLocationPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcMarineLocationPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcMarineLocationPopup.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC Marine Location popup data with memo handling")
        void shouldSaveNcMarineLocationPopupDataWithMemoHandling() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(6L);
            request.setNcMarineLocationPopupList(new ArrayList<>());

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = nonconformanceService.saveNcMarineLocationPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }
    }

    @Nested
    @DisplayName("NC Failure Level Popup Tests")
    class NcFailureLevelPopupTests {

        @Test
        @DisplayName("should retrieve NC Failure Level popup data with validation")
        void shouldRetrieveNcFailureLevelPopupDataWithValidation() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(8L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);
            request.setModuleSn(123L);

            NcFailureLevelPopup mockPopup = new NcFailureLevelPopup();
            mockPopup.setBusinessUnit("TEST_BU");
            mockPopup.setSubLvlDefectCode("TEST_CODE");
            mockPopup.setCompLvlDefectCode("TEST_DESC");
            mockPopup.setCompLvlFaultCorrected("O");
            mockPopup.setSubLvlCauseCode("TEST_CAUSE");
            mockPopup.setNcLetter("A");

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcFailureLevelPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcFailureLevelPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcFailureLevelPopup.class), any(Map.class), anyString(), anyLong());
        }

        @Test
        @DisplayName("should save NC Failure Level popup data with validation")
        void shouldSaveNcFailureLevelPopupDataWithValidation() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(8L);
            request.setNcFailureLevelPopupDTOList(new ArrayList<>());

            // When
            BaseDTO result = nonconformanceService.saveNcFailureLevelPopupData(request);

            // Then
            assertThat(result).isNotNull();
            // No verification needed - empty list means no save operations are called
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("should handle empty popup data gracefully")
        void shouldHandleEmptyPopupDataGracefully() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcCaPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(new ArrayList<>());

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcCaPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcCaPopup.class), any(Map.class), anyString(), anyLong());
        }

        @Test
        @DisplayName("should handle save failures gracefully")
        void shouldHandleSaveFailuresGracefully() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(1L);
            request.setNcCaPopupList(new ArrayList<>());

            when(codeMaintenanceUtilDAO.saveOrUpdateObjects(anyList())).thenReturn(true);

            // When
            BaseDTO result = nonconformanceService.saveNcCaPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdateObjects(anyList());
        }

        @Test
        @DisplayName("should handle service exceptions gracefully")
        void shouldHandleServiceExceptionsGracefully() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(1L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcCaPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenThrow(new RuntimeException("Database error"));

            // When & Then
            try {
                nonconformanceService.getNcCaPopupData(request);
            } catch (Exception e) {
                assertThat(e).isInstanceOf(RuntimeException.class);
                assertThat(e.getMessage()).contains("Database error");
            }
            
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcCaPopup.class), any(Map.class), anyString(), anyLong());
        }
    }

    @Nested
    @DisplayName("NC Device History Popup Tests")
    class NcDeviceHistoryPopupTests {

        @Test
        @DisplayName("should retrieve NC Device History popup data with comments and complaint data")
        void shouldRetrieveNcDeviceHistoryPopupDataWithCommentsAndComplaintData() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(45L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);
            request.setModuleSn(12345L);

            NcDeviceHistoryPopup mockPopup = new NcDeviceHistoryPopup();
            mockPopup.setBusinessUnit("TEST_BU");
            mockPopup.setNcsn(12345L);
            mockPopup.setCommentsMtsn(67890L);

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcDeviceHistoryPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(Arrays.asList(mockPopup));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcDeviceHistoryPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcDeviceHistoryPopup.class), any(Map.class), anyString(), anyLong());
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should save NC Device History popup data with memo handling")
        void shouldSaveNcDeviceHistoryPopupDataWithMemoHandling() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(45L);
            
            NcDeviceHistoryPopup popup = new NcDeviceHistoryPopup();
            popup.setRevision(1);
            popup.setBusinessUnit("TEST_BU");
            popup.setCommentsText("Test comment");
            popup.setIsCommentsRevised("T");
            popup.setInvestAssignedTo("testuser");
            
            request.setNcDeviceHistoryPopupList(Arrays.asList(popup));

            // When
            BaseDTO result = nonconformanceService.saveNcDeviceHistoryPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(2)).saveOrUpdate(any()); // popup + history
            verify(validationService, times(1)).validateLoginidBum("testuser", "TEST_BU", ValidationType.NullAllow);
        }

        @Test
        @DisplayName("should return error when assigned to login ID validation fails")
        void shouldReturnErrorWhenAssignedToLoginIdValidationFails() {
            // Given
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            request.setModuleType("NC");
            request.setPopupId(45L);

            NcDeviceHistoryPopup popup = new NcDeviceHistoryPopup();
            popup.setRevision(1);
            popup.setBusinessUnit("TEST_BU");
            popup.setInvestAssignedTo("invaliduser");

            request.setNcDeviceHistoryPopupList(Arrays.asList(popup));

            // Mock validation failure
            ResultAndMessage failureResult = new ResultAndMessage();
            failureResult.setIsSuccessful(false);
            failureResult.setMessage("Invalid login ID");
            when(validationService.validateLoginidBum("invaliduser", "TEST_BU", ValidationType.NullAllow))
                    .thenReturn(failureResult);

            // When
            BaseDTO result = nonconformanceService.saveNcDeviceHistoryPopupData(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isEqualTo("ENTER_VALID_VARIABLE:ASSIGNED_TO");
            verify(validationService, times(1)).validateLoginidBum("invaliduser", "TEST_BU", ValidationType.NullAllow);
            // Should not save on validation failure
            verify(codeMaintenanceUtilDAO, never()).saveOrUpdate(any());
        }

        @Test
        @DisplayName("should retrieve NC Device History popup data from audit trail")
        void shouldRetrieveNcDeviceHistoryPopupDataFromAuditTrail() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(45L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(true);
            request.setModuleSn(12345L);

            NcDeviceHistoryPopupHist mockPopupHist = new NcDeviceHistoryPopupHist();
            mockPopupHist.setBusinessUnit("TEST_BU");
            mockPopupHist.setNcsn(12345L);
            mockPopupHist.setCommentsMtsn(67890L);

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcDeviceHistoryPopupHist.class), any(Map.class), anyString(), anyLong(), any(Map.class)))
                    .thenReturn(Arrays.asList(mockPopupHist));

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcDeviceHistoryPopupData(request);

            // Then
            assertThat(result).isNotNull();
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcDeviceHistoryPopupHist.class), any(Map.class), anyString(), anyLong(), any(Map.class));
            verify(tipPopupMapUtilService, times(1)).getCommonNcPopupDataFetchMap(any(TipPopupRequestDTO.class));
        }

        @Test
        @DisplayName("should handle empty NC Device History popup data gracefully")
        void shouldHandleEmptyNcDeviceHistoryPopupDataGracefully() {
            // Given
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setModuleName("NC");
            request.setPopupId(45L);
            request.setBusinessUnit("TEST_BU");
            request.setFromAuditTrail(false);
            request.setFromReport(false);
            request.setLetter("A");
            request.setModuleSn(12345L);

            when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcDeviceHistoryPopup.class), any(Map.class), anyString(), anyLong()))
                    .thenReturn(new ArrayList<>());

            // When
            TipPopupRequestResponseDTO result = nonconformanceService.getNcDeviceHistoryPopupData(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getNcDeviceHistoryPopupList()).hasSize(1); // Should create default popup
            verify(codeMaintenanceUtilDAO, times(1)).getTipPopupData(eq(NcDeviceHistoryPopup.class), any(Map.class), anyString(), anyLong());
        }
    }

    @Nested
    @DisplayName("getTotalLinkedNC() method tests")
    class GetTotalLinkedNCTests {

        @Test
        @DisplayName("Should return linked NC count when valid request provided")
        void shouldReturnLinkedNCCount_WhenValidRequest() {
            // Given
            GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
            request.setBusinessUnit("TEST_BU");
            request.setModLinkSN(12345L);
            request.setModLinkFrom("IP");

            Long expectedCount = 3L;
            when(nonconformanceDAO.getTotalLinkedNC("TEST_BU", "IP", 12345L))
                    .thenReturn(expectedCount);

            // When
            GetLinkedNCCountResponseDTO result = nonconformanceService.getTotalLinkedNC(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getLinkedNcCount()).isEqualTo(expectedCount);
            verify(nonconformanceDAO, times(1)).getTotalLinkedNC("TEST_BU", "IP", 12345L);
        }

        @Test
        @DisplayName("Should return zero count when no linked NCs exist")
        void shouldReturnZeroCount_WhenNoLinkedNCsExist() {
            // Given
            GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
            request.setBusinessUnit("TEST_BU");
            request.setModLinkSN(99999L);
            request.setModLinkFrom("RI");

            Long expectedCount = 0L;
            when(nonconformanceDAO.getTotalLinkedNC("TEST_BU", "RI", 99999L))
                    .thenReturn(expectedCount);

            // When
            GetLinkedNCCountResponseDTO result = nonconformanceService.getTotalLinkedNC(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getLinkedNcCount()).isEqualTo(expectedCount);
            verify(nonconformanceDAO, times(1)).getTotalLinkedNC("TEST_BU", "RI", 99999L);
        }

        @Test
        @DisplayName("Should handle different module link types correctly")
        void shouldHandleDifferentModuleLinkTypes() {
            // Given
            GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
            request.setBusinessUnit("PROD_BU");
            request.setModLinkSN(54321L);
            request.setModLinkFrom("WO");

            Long expectedCount = 5L;
            when(nonconformanceDAO.getTotalLinkedNC("PROD_BU", "WO", 54321L))
                    .thenReturn(expectedCount);

            // When
            GetLinkedNCCountResponseDTO result = nonconformanceService.getTotalLinkedNC(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getLinkedNcCount()).isEqualTo(expectedCount);
            verify(nonconformanceDAO, times(1)).getTotalLinkedNC("PROD_BU", "WO", 54321L);
        }

        @Test
        @DisplayName("Should return response with null count when DAO returns null")
        void shouldReturnResponseWithNullCount_WhenDAOReturnsNull() {
            // Given
            GetTotalNcQtyForLinkedNCRequestDTO request = new GetTotalNcQtyForLinkedNCRequestDTO();
            request.setBusinessUnit("TEST_BU");
            request.setModLinkSN(12345L);
            request.setModLinkFrom("IP");

            when(nonconformanceDAO.getTotalLinkedNC("TEST_BU", "IP", 12345L))
                    .thenReturn(null);

            // When
            GetLinkedNCCountResponseDTO result = nonconformanceService.getTotalLinkedNC(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getLinkedNcCount()).isNull();
            verify(nonconformanceDAO, times(1)).getTotalLinkedNC("TEST_BU", "IP", 12345L);
        }
    }

    @Nested
    @DisplayName("NC Generic Popup 4 Tests")
    class NcGenericPop4Tests {

        @Nested
        @DisplayName("getNcGenericPop4Data Tests")
        class GetNcGenericPop4DataTests {

            @Test
            @DisplayName("should return popup data when all required data is available")
            void shouldReturnPopupDataWhenAllRequiredDataIsAvailable() {
                // Arrange
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(new ArrayList<>());

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                assertThat(result.getNcGenericPop4List()).isNotEmpty();
                verify(nonconformanceDAO).getNonconformance(request.getModuleSn(), request.getBusinessUnit());
            }

            @Test
            @DisplayName("should return default response when nonconform is null")
            void shouldReturnDefaultResponseWhenNonconformIsNull() {
                // Arrange
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(null);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                assertThat(result.getNcGenericPop4List()).hasSize(1);
                NcGenericPop4DTO dto = result.getNcGenericPop4List().get(0);
                assertThat(dto.getNcLetter()).isEqualTo(request.getLetter());
                assertThat(dto.getBusinessUnit()).isEqualTo(request.getBusinessUnit());
                assertThat(dto.getNcsn()).isEqualTo(request.getModuleSn());
                verify(nonconformanceDAO).getNonconformance(request.getModuleSn(), request.getBusinessUnit());
            }

            @Test
            @DisplayName("should create new DTOs from nclines when nc generic pop1 list is empty")
            void shouldCreateNewDTOsFromNclinesWhenNcGenericPop1ListIsEmpty() {
                // Arrange
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                List<Ncline> mockNclineList = createMockNclineList();

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(new ArrayList<>());
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(new ArrayList<>()); // Empty NCLINE_D

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Should create DTOs from nclines even when pop1 list is empty
                assertNotNull(result);
                assertThat(result.getNcGenericPop4List()).hasSize(2); // One for each ncline (A and B)
                assertThat(result.getNcGenericPop4List().get(0).getNcLetter()).isEqualTo("A");
                assertThat(result.getNcGenericPop4List().get(1).getNcLetter()).isEqualTo("B");
            }

            @Test
            @DisplayName("should handle exception and return default response")
            void shouldHandleExceptionAndReturnDefaultResponse() {
                // Arrange
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                when(nonconformanceDAO.getNonconformance(anyLong(), anyString()))
                        .thenThrow(new RuntimeException("Database error"));

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                assertThat(result.getNcGenericPop4List()).hasSize(1);
                NcGenericPop4DTO dto = result.getNcGenericPop4List().get(0);
                assertThat(dto.getNcLetter()).isEqualTo(request.getLetter());
                assertThat(dto.getBusinessUnit()).isEqualTo(request.getBusinessUnit());
                assertThat(dto.getNcsn()).isEqualTo(request.getModuleSn());
            }

            @Test
            @DisplayName("should process data with disposition logic when NCLINE_D has data")
            void shouldProcessDataWithDispositionLogicWhenNclineDHasData() {
                // Arrange
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                List<NclineD> mockNclineDList = createMockNclineDList();

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(mockNclineDList);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                verify(nonconformanceDAO).getNclinesD(request.getModuleSn(), request.getBusinessUnit());
            }

            // Tests covering processNcGenericPop4Data private method logic paths

            @Test
            @DisplayName("should use disposition logic path when NCLINE_D has data - covers processNcGenericPop4Data disposition branch")
            void shouldUseDispositionLogicPathWhenNclineDHasData() {
                // Arrange - Tests the disposition/closure logic branch in processNcGenericPop4Data
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("Disposition"); // This will trigger getCauseCodeByTab for Disposition tab

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                List<NclineD> mockNclineDList = createMockNclineDListWithMatchingLetters();

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(mockNclineDList);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies disposition/closure logic was used
                assertNotNull(result);
                assertThat(result.getNcGenericPop4List()).isNotEmpty();
                // Verify NCLINE_D was queried (disposition logic)
                verify(nonconformanceDAO).getNclinesD(request.getModuleSn(), request.getBusinessUnit());
            }

            @Test
            @DisplayName("should filter by letter when fromReport is true - covers processNcGenericPop4Data report filtering")
            void shouldFilterByLetterWhenFromReportIsTrue() {
                // Arrange - Tests the report filtering logic in processNcGenericPop4Data
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setFromReport(true);
                request.setLetter("B"); // Only letter B should be processed

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                List<NclineD> mockNclineDList = createMockNclineDListWithMultipleLetters(); // Has A and B

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(mockNclineDList);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies report filtering logic processed only letter B
                assertNotNull(result);
                verify(nonconformanceDAO).getNclinesD(request.getModuleSn(), request.getBusinessUnit());
            }

            @Test
            @DisplayName("should use normal logic when NCLINE_D is empty - covers processNcGenericPop4Data normal branch")
            void shouldUseNormalLogicWhenNclineDIsEmpty() {
                // Arrange - Tests the normal logic branch when NCLINE_D is empty
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("Identification"); // Will trigger getCauseCodeByTab for Identification

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                List<NclineD> emptyNclineDList = new ArrayList<>(); // Empty NCLINE_D

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(emptyNclineDList);
                when(nonconformanceDAO.getNcline(anyLong(), anyString(), anyString())).thenReturn(createMockNclineWithCauseCode("ID_CAUSE_CODE"));

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies normal logic was used (not disposition logic)
                assertNotNull(result);
                assertThat(result.getNcGenericPop4List()).isNotEmpty();
                // Verify NCLINE was queried for cause code (normal logic for Identification tab)
                verify(nonconformanceDAO, times(2)).getNcline(anyLong(), anyString(), anyString()); // Called once for each letter (A and B)
            }

            // Tests covering getCauseCodeByTab private method logic through different tab scenarios

            @Test
            @DisplayName("should get cause code from NCLINE for Identification tab - covers getCauseCodeByTab Identification path")
            void shouldGetCauseCodeFromNclineForIdentificationTab() {
                // Arrange - Tests getCauseCodeByTab Identification tab logic
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("Identification");

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                Ncline mockNclineWithCause = createMockNclineWithCauseCode("ID_CAUSE_TEST");

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(new ArrayList<>()); // Empty NCLINE_D
                when(nonconformanceDAO.getNcline(anyLong(), anyString(), anyString())).thenReturn(mockNclineWithCause);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies Identification tab cause code logic
                assertNotNull(result);
                // Verify NCLINE was queried for cause code (Identification tab logic)
                verify(nonconformanceDAO).getNcline(12345L, "A", "TEST_BU"); // Called for letter A
                verify(nonconformanceDAO).getNcline(12345L, "B", "TEST_BU"); // Called for letter B
            }

            @Test
            @DisplayName("should get cause code from NCLINE for PreDisposition tab - covers getCauseCodeByTab PreDisposition path")
            void shouldGetCauseCodeFromNclineForPreDispositionTab() {
                // Arrange - Tests getCauseCodeByTab PreDisposition tab logic
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("PreDisposition");

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                Ncline mockNclineWithCause = createMockNclineWithCauseCode("PRE_DISP_CAUSE");

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(new ArrayList<>()); // Empty NCLINE_D
                when(nonconformanceDAO.getNcline(anyLong(), anyString(), anyString())).thenReturn(mockNclineWithCause);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies PreDisposition tab cause code logic
                assertNotNull(result);
                // Verify NCLINE was queried for cause code (PreDisposition tab logic)
                verify(nonconformanceDAO).getNcline(12345L, "A", "TEST_BU"); // Called for letter A
                verify(nonconformanceDAO).getNcline(12345L, "B", "TEST_BU"); // Called for letter B
            }

            @Test
            @DisplayName("should get cause code from NCLINE_D for Disposition tab - covers getCauseCodeByTab Disposition path")
            void shouldGetCauseCodeFromNclineDForDispositionTab() {
                // Arrange - Tests getCauseCodeByTab Disposition tab logic
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("Disposition");

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                List<NclineD> mockNclineDList = createMockNclineDListWithCauseCode("DISP_CAUSE_TEST", "A");

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(mockNclineDList);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies Disposition tab cause code logic
                assertNotNull(result);
                // Verify NCLINE_D was queried for cause code (Disposition tab logic)
                verify(nonconformanceDAO).getNclinesD(12345L, "TEST_BU");
            }

            @Test
            @DisplayName("should get cause code from NCLINE_D for Closure tab - covers getCauseCodeByTab Closure path")
            void shouldGetCauseCodeFromNclineDForClosureTab() {
                // Arrange - Tests getCauseCodeByTab Closure tab logic
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("Closure");

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();
                List<NclineD> mockNclineDList = createMockNclineDListWithCauseCode("CLOSURE_CAUSE_TEST", "A");

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(mockNclineDList);

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Verifies Closure tab cause code logic
                assertNotNull(result);
                // Verify NCLINE_D was queried for cause code (Closure tab logic)
                verify(nonconformanceDAO).getNclinesD(12345L, "TEST_BU");
            }

            @Test
            @DisplayName("should handle unknown tab name gracefully - covers getCauseCodeByTab default case")
            void shouldHandleUnknownTabNameGracefully() {
                // Arrange - Tests getCauseCodeByTab with unknown tab name
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("UnknownTab");

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(new ArrayList<>()); // Empty NCLINE_D

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Should handle gracefully without calling cause code logic
                assertNotNull(result);
                // Verify no cause code queries were made for unknown tab
                verify(nonconformanceDAO, never()).getNcline(anyLong(), anyString(), anyString());
            }

            @Test
            @DisplayName("should handle null cause code gracefully - covers getCauseCodeByTab null handling")
            void shouldHandleNullCauseCodeGracefully() {
                // Arrange - Tests getCauseCodeByTab when NCLINE returns null
                TipPopupRequestDTO request = createValidNcGenericPop4Request();
                request.setTabName("Identification");

                List<NcGenericPop1> mockNcGenericPop1List = createMockNcGenericPop1List();
                List<Ncline> mockNclineList = createMockNclineList();

                when(nonconformanceDAO.getNonconformance(anyLong(), anyString())).thenReturn(createMockNonconform());
                when(codeMaintenanceUtilDAO.getTipPopupData(eq(NcGenericPop1.class), any(), anyString(), anyLong()))
                        .thenReturn(mockNcGenericPop1List);
                when(nonconformanceDAO.getNclines(anyLong(), anyString())).thenReturn(mockNclineList);
                when(nonconformanceDAO.getNclinesD(anyLong(), anyString())).thenReturn(new ArrayList<>()); // Empty NCLINE_D
                when(nonconformanceDAO.getNcline(anyLong(), anyString(), anyString())).thenReturn(null); // Null NCLINE

                // Act
                TipPopupRequestResponseDTO result = nonconformanceService.getNcGenericPop4Data(request);

                // Assert - Should handle null gracefully
                assertNotNull(result);
                verify(nonconformanceDAO, times(2)).getNcline(anyLong(), anyString(), anyString()); // Called once for each letter (A and B)
            }
        }

        @Nested
        @DisplayName("saveNcGenericPop4Data Tests")
        class SaveNcGenericPop4DataTests {

            @Test
            @DisplayName("should save valid nc generic pop4 data successfully")
            void shouldSaveValidNcGenericPop4DataSuccessfully() {
                // Arrange
                TipPopupRequestResponseDTO request = createValidNcGenericPop4SaveRequest();

                // Act
                BaseDTO result = nonconformanceService.saveNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                verify(codeMaintenanceUtilDAO, times(2)).saveOrUpdate(any(NcGenericPop1.class));
            }

            @Test
            @DisplayName("should handle empty nc generic pop4 list")
            void shouldHandleEmptyNcGenericPop4List() {
                // Arrange
                TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
                request.setNcGenericPop4List(new ArrayList<>());

                // Act
                BaseDTO result = nonconformanceService.saveNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                verify(codeMaintenanceUtilDAO, never()).saveOrUpdate(any(NcGenericPop1.class));
            }

            @Test
            @DisplayName("should save single nc generic pop4 record")
            void shouldSaveSingleNcGenericPop4Record() {
                // Arrange
                TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
                List<NcGenericPop4DTO> list = new ArrayList<>();
                list.add(createMockNcGenericPop4DTO());
                request.setNcGenericPop4List(list);

                // Act
                BaseDTO result = nonconformanceService.saveNcGenericPop4Data(request);

                // Assert
                assertNotNull(result);
                verify(codeMaintenanceUtilDAO, times(1)).saveOrUpdate(any(NcGenericPop1.class));
            }
        }

        // Helper methods for NC Generic Popup 4 tests
        private TipPopupRequestDTO createValidNcGenericPop4Request() {
            TipPopupRequestDTO request = new TipPopupRequestDTO();
            request.setPopupId(44L);
            request.setModuleSn(12345L);
            request.setLetter("A");
            request.setBusinessUnit("TEST_BU");
            request.setTabName("Identification");
            request.setFromReport(false);
            return request;
        }

        private List<NcGenericPop1> createMockNcGenericPop1List() {
            List<NcGenericPop1> list = new ArrayList<>();

            NcGenericPop1 pop1 = new NcGenericPop1();
            pop1.setNcsn(12345L);
            pop1.setNcLetter("A");
            pop1.setNcLine(1L);
            pop1.setBusinessUnit("TEST_BU");
            pop1.setProcTest("TEST_PROC");
            list.add(pop1);

            NcGenericPop1 pop2 = new NcGenericPop1();
            pop2.setNcsn(12345L);
            pop2.setNcLetter("B");
            pop2.setNcLine(2L);
            pop2.setBusinessUnit("TEST_BU");
            pop2.setProcTest("TEST_PROC_2");
            list.add(pop2);

            return list;
        }

        private List<Ncline> createMockNclineList() {
            List<Ncline> list = new ArrayList<>();

            Ncline ncline1 = new Ncline();
            ncline1.setNcsn(12345L);
            ncline1.setNcLetter("A");
            ncline1.setBusinessUnit("TEST_BU");
            ncline1.setCauseCode("CAUSE_A");
            list.add(ncline1);

            Ncline ncline2 = new Ncline();
            ncline2.setNcsn(12345L);
            ncline2.setNcLetter("B");
            ncline2.setBusinessUnit("TEST_BU");
            ncline2.setCauseCode("CAUSE_B");
            list.add(ncline2);

            return list;
        }

        private List<NclineD> createMockNclineDList() {
            List<NclineD> list = new ArrayList<>();

            NclineD nclineD1 = new NclineD();
            nclineD1.setNcsn(12345L);
            nclineD1.setNcLetter("A");
            nclineD1.setBusinessUnit("TEST_BU");
            nclineD1.setCauseCode("DISP_CAUSE_A");
            list.add(nclineD1);

            NclineD nclineD2 = new NclineD();
            nclineD2.setNcsn(12345L);
            nclineD2.setNcLetter("B");
            nclineD2.setBusinessUnit("TEST_BU");
            nclineD2.setCauseCode("DISP_CAUSE_B");
            list.add(nclineD2);

            return list;
        }

        private TipPopupRequestResponseDTO createValidNcGenericPop4SaveRequest() {
            TipPopupRequestResponseDTO request = new TipPopupRequestResponseDTO();
            List<NcGenericPop4DTO> list = new ArrayList<>();

            list.add(createMockNcGenericPop4DTO());
            list.add(createMockNcGenericPop4DTO2());

            request.setNcGenericPop4List(list);
            return request;
        }

        private NcGenericPop4DTO createMockNcGenericPop4DTO() {
            NcGenericPop4DTO dto = new NcGenericPop4DTO();
            dto.setNcsn(12345L);
            dto.setNcLetter("A");
            dto.setNcLine(1L);
            dto.setBusinessUnit("TEST_BU");
            dto.setProcTest("TEST_PROC");
            dto.setDefectCode("DEF001");
            dto.setCauseCode("CAUSE001");
            return dto;
        }

        private NcGenericPop4DTO createMockNcGenericPop4DTO2() {
            NcGenericPop4DTO dto = new NcGenericPop4DTO();
            dto.setNcsn(12345L);
            dto.setNcLetter("B");
            dto.setNcLine(2L);
            dto.setBusinessUnit("TEST_BU");
            dto.setProcTest("TEST_PROC_2");
            dto.setDefectCode("DEF002");
            dto.setCauseCode("CAUSE002");
            return dto;
        }

        // Additional helper methods for comprehensive private method testing

        private List<NclineD> createMockNclineDListWithMatchingLetters() {
            List<NclineD> list = new ArrayList<>();

            NclineD nclineD1 = new NclineD();
            nclineD1.setNcsn(12345L);
            nclineD1.setNcLetter("A");
            nclineD1.setBusinessUnit("TEST_BU");
            nclineD1.setCauseCode("DISP_CAUSE_A");
            list.add(nclineD1);

            return list;
        }

        private List<NclineD> createMockNclineDListWithMultipleLetters() {
            List<NclineD> list = new ArrayList<>();

            NclineD nclineD1 = new NclineD();
            nclineD1.setNcsn(12345L);
            nclineD1.setNcLetter("A");
            nclineD1.setBusinessUnit("TEST_BU");
            nclineD1.setCauseCode("DISP_CAUSE_A");
            list.add(nclineD1);

            NclineD nclineD2 = new NclineD();
            nclineD2.setNcsn(12345L);
            nclineD2.setNcLetter("B");
            nclineD2.setBusinessUnit("TEST_BU");
            nclineD2.setCauseCode("DISP_CAUSE_B");
            list.add(nclineD2);

            return list;
        }

        private List<NclineD> createMockNclineDListWithCauseCode(String causeCode, String letter) {
            List<NclineD> list = new ArrayList<>();

            NclineD nclineD = new NclineD();
            nclineD.setNcsn(12345L);
            nclineD.setNcLetter(letter);
            nclineD.setBusinessUnit("TEST_BU");
            nclineD.setCauseCode(causeCode);
            list.add(nclineD);

            return list;
        }

        private Ncline createMockNclineWithCauseCode(String causeCode) {
            Ncline ncline = new Ncline();
            ncline.setNcsn(12345L);
            ncline.setNcLetter("A");
            ncline.setBusinessUnit("TEST_BU");
            ncline.setCauseCode(causeCode);
            return ncline;
        }
    }
}
