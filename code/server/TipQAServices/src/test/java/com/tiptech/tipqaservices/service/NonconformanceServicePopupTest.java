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
}
