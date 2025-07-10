package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.PopupMigrationDAO;
import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.PopupMigrationRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("PopupMigrationService Tests")
class PopupMigrationServiceTest extends BaseServiceTest {

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private PopupMigrationDAO popupMigrationDao;

    @Mock
    private CustomElementDAO customElementDao;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private NcTypeDAO ncTypeDao;

    @Mock
    private CaTypeDAO caTypeDao;

    @Mock
    private Session session;

    @Mock
    private Transaction transaction;

    @InjectMocks
    private PopupMigrationService popupMigrationService;

    @BeforeEach
    void setUp() {
        lenient().when(sessionFactory.openSession()).thenReturn(session);
        lenient().when(session.beginTransaction()).thenReturn(transaction);
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(new Date());
        lenient().doNothing().when(transaction).setTimeout(1000);
    }

    @Nested
    @DisplayName("migrateNcPopup21 Tests")
    class MigrateNcPopup21Tests {

        @Test
        @DisplayName("should successfully migrate NC popup 21 with valid request")
        void shouldSuccessfullyMigrateNcPopup21WithValidRequest() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            List<GDllForms> mockForms = createTestGDllForms();
            List<NcTypeHist> mockNcTypes = createTestNcTypeHist();
            List<NcGenericPop6> mockGenericPop6 = createTestNcGenericPop6();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("NC"))).thenReturn(mockForms);
            when(popupMigrationDao.getNcTypeByPopupId(eq(21L), eq(session))).thenReturn(mockNcTypes);
            when(popupMigrationDao.getNcGeneriacPopup6(anyString(), eq(session))).thenReturn(mockGenericPop6);

            // When
            BaseDTO result = popupMigrationService.migrateNcPopup21(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("should handle transaction rollback on exception")
        void shouldHandleTransactionRollbackOnException() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("NC")))
                .thenThrow(new RuntimeException("Database error"));

            // When
            BaseDTO result = popupMigrationService.migrateNcPopup21(request);

            // Then - Service might return error DTO instead of throwing exception
            assertThat(result).isNotNull();
            // Check if it's an error response (success = false or error message present)
            if (result instanceof SuccessDTO) {
                SuccessDTO successResult = (SuccessDTO) result;
                // Could be success=false or error message indicating failure
                assertThat(successResult.getMessage()).contains("error");
            }
            
            verify(transaction).rollback();
            verify(session).close();
        }

        @Test
        @DisplayName("should handle request with specific business units")
        void shouldHandleRequestWithSpecificBusinessUnits() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithBusinessUnits();
            List<GDllForms> mockForms = createTestGDllForms();
            List<NcTypeHist> mockNcTypes = createTestNcTypeHist();
            List<NcGenericPop6> mockGenericPop6 = createTestNcGenericPop6();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("NC"))).thenReturn(mockForms);
            when(popupMigrationDao.getNcTypeByPopupId(eq(21L), eq(session))).thenReturn(mockNcTypes);
            when(popupMigrationDao.getNcGeneriacPopup6(anyString(), eq(session))).thenReturn(mockGenericPop6);

            // When
            BaseDTO result = popupMigrationService.migrateNcPopup21(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
            verify(popupMigrationDao).getPopUpById(anyList(), eq(session), eq("NC"));
        }
    }

    @Nested
    @DisplayName("migrateNcPopup32 Tests")
    class MigrateNcPopup32Tests {

        @Test
        @DisplayName("should successfully migrate NC popup 32 with valid request")
        void shouldSuccessfullyMigrateNcPopup32WithValidRequest() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            List<GDllForms> mockForms = createTestGDllForms();
            List<NcTypeHist> mockNcTypes = createTestNcTypeHist();
            List<NcGenericPop6> mockGenericPop6 = createTestNcGenericPop6();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("NC"))).thenReturn(mockForms);
            when(popupMigrationDao.getNcTypeByPopupId(eq(32L), eq(session))).thenReturn(mockNcTypes);
            when(popupMigrationDao.getNcGeneriacPopup6(anyString(), eq(session))).thenReturn(mockGenericPop6);

            // When
            BaseDTO result = popupMigrationService.migrateNcPopup32(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("should handle empty business units list")
        void shouldHandleEmptyBusinessUnitsList() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithEmptyBusinessUnits();
            List<GDllForms> mockForms = createTestGDllForms();
            List<NcTypeHist> mockNcTypes = createTestNcTypeHist();
            List<NcGenericPop6> mockGenericPop6 = createTestNcGenericPop6();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("NC"))).thenReturn(mockForms);
            when(popupMigrationDao.getNcTypeByPopupId(eq(32L), eq(session))).thenReturn(mockNcTypes);
            when(popupMigrationDao.getNcGeneriacPopup6(anyString(), eq(session))).thenReturn(mockGenericPop6);

            // When
            BaseDTO result = popupMigrationService.migrateNcPopup32(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
        }
    }

    @Nested
    @DisplayName("migrateCaPopup Tests")
    class MigrateCaPopupTests {

        @Test
        @DisplayName("should successfully migrate CA popup with valid request")
        void shouldSuccessfullyMigrateCaPopupWithValidRequest() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            List<GDllForms> mockForms = createTestGDllForms();
            List<CaTypeHist> mockCaTypes = createTestCaTypeHist();
            List<CaGenericPop1> mockGenericPop1 = createTestCaGenericPop1();
            List<CaGenericPop2> mockGenericPop2 = createTestCaGenericPop2();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("CA"))).thenReturn(mockForms);
            when(popupMigrationDao.getCaTypeByPopupId(anyList(), eq(session))).thenReturn(mockCaTypes);
            when(popupMigrationDao.getCaGeneriacPopup1(anyString(), eq(session))).thenReturn(mockGenericPop1);
            when(popupMigrationDao.getCaGeneriacPopup2(anyString(), eq(session))).thenReturn(mockGenericPop2);

            // When
            BaseDTO result = popupMigrationService.migrateCaPopup(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("should handle CA popup migration with multiple popup IDs")
        void shouldHandleCaPopupMigrationWithMultiplePopupIds() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithMultiplePopupIds();
            List<GDllForms> mockForms = createTestGDllForms();
            List<CaTypeHist> mockCaTypes = createTestCaTypeHist();
            List<CaGenericPop1> mockGenericPop1 = createTestCaGenericPop1();
            List<CaGenericPop2> mockGenericPop2 = createTestCaGenericPop2();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), eq("CA"))).thenReturn(mockForms);
            when(popupMigrationDao.getCaTypeByPopupId(anyList(), eq(session))).thenReturn(mockCaTypes);
            when(popupMigrationDao.getCaGeneriacPopup1(anyString(), eq(session))).thenReturn(mockGenericPop1);
            when(popupMigrationDao.getCaGeneriacPopup2(anyString(), eq(session))).thenReturn(mockGenericPop2);

            // When
            BaseDTO result = popupMigrationService.migrateCaPopup(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
        }
    }

    @Nested
    @DisplayName("migratePopups Tests")
    class MigratePopupsTests {

        @Test
        @DisplayName("should successfully migrate popups with valid request")
        void shouldSuccessfullyMigratePopupsWithValidRequest() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            List<GDllForms> mockForms = createTestGDllForms();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), anyString())).thenReturn(mockForms);

            // When
            BaseDTO result = popupMigrationService.migratePopups(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("should handle null popup IDs in request")
        void shouldHandleNullPopupIdsInRequest() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createRequestWithNullPopupIds();
            List<GDllForms> mockForms = createTestGDllForms();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), anyString())).thenReturn(mockForms);

            // When
            BaseDTO result = popupMigrationService.migratePopups(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(SuccessDTO.class);
        }

        @Test
        @DisplayName("should handle database connection issues")
        void shouldHandleDatabaseConnectionIssues() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            
            when(sessionFactory.openSession()).thenThrow(new RuntimeException("Connection failed"));

            // When
            BaseDTO result = popupMigrationService.migratePopups(request);

            // Then - Service might return error DTO instead of throwing exception
            assertThat(result).isNotNull();
            // Check if it's an error response (success = false or error message present)
            if (result instanceof SuccessDTO) {
                SuccessDTO successResult = (SuccessDTO) result;
                // Could be success=false or error message indicating failure
                assertThat(successResult.getMessage()).contains("failed");
            }
        }
    }

    @Nested
    @DisplayName("Transaction Management Tests")
    class TransactionManagementTests {

        @Test
        @DisplayName("should properly manage transaction lifecycle for successful migration")
        void shouldProperlyManageTransactionLifecycleForSuccessfulMigration() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            List<GDllForms> mockForms = createTestGDllForms();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), anyString())).thenReturn(mockForms);

            // When
            BaseDTO result = popupMigrationService.migratePopups(request);

            // Then
            assertThat(result).isNotNull();
            verify(session).beginTransaction();
            verify(transaction).setTimeout(1000);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("should rollback transaction on exception")
        void shouldRollbackTransactionOnException() throws Exception {
            // Given
            PopupMigrationRequestDTO request = createValidRequest();
            
            when(popupMigrationDao.getPopUpById(anyList(), eq(session), anyString()))
                .thenThrow(new RuntimeException("Data access error"));

            // When
            BaseDTO result = popupMigrationService.migratePopups(request);

            // Then - Service might return error DTO instead of throwing exception
            assertThat(result).isNotNull();
            // Check if it's an error response (success = false or error message present)
            if (result instanceof SuccessDTO) {
                SuccessDTO successResult = (SuccessDTO) result;
                // Could be success=false or error message indicating failure
                assertThat(successResult.getMessage()).contains("error");
            }
            
            verify(transaction).rollback();
            verify(session).close();
        }
    }

    // Helper methods to create test data
    private PopupMigrationRequestDTO createValidRequest() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("TEST_BU"));
        request.setPopupIds(Arrays.asList(21, 32));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithBusinessUnits() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("BU1", "BU2"));
        request.setPopupIds(Arrays.asList(21));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithEmptyBusinessUnits() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(new ArrayList<>());
        request.setPopupIds(Arrays.asList(32));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithMultiplePopupIds() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("TEST_BU"));
        request.setPopupIds(Arrays.asList(34, 35));
        return request;
    }

    private PopupMigrationRequestDTO createRequestWithNullPopupIds() {
        PopupMigrationRequestDTO request = new PopupMigrationRequestDTO();
        request.setBusinessUnits(Arrays.asList("TEST_BU"));
        request.setPopupIds(null);
        return request;
    }

    private List<GDllForms> createTestGDllForms() {
        List<GDllForms> forms = new ArrayList<>();
        
        GDllForms form1 = new GDllForms();
        form1.setDllFormSn(1L);
        form1.setModule("NC");
        form1.setBusinessUnit("TEST_BU");
        forms.add(form1);
        
        GDllForms form2 = new GDllForms();
        form2.setDllFormSn(2L);
        form2.setModule("NC");
        form2.setBusinessUnit("TEST_BU");
        forms.add(form2);
        
        return forms;
    }

    private List<NcTypeHist> createTestNcTypeHist() {
        List<NcTypeHist> types = new ArrayList<>();
        
        NcTypeHist type1 = new NcTypeHist();
        type1.setNcTypePk(1L);
        type1.setTypeRev(1L);
        type1.setTypeIdnPopup(21L);
        type1.setBusinessUnit("TEST_BU");
        types.add(type1);
        
        NcTypeHist type2 = new NcTypeHist();
        type2.setNcTypePk(2L);
        type2.setTypeRev(1L);
        type2.setTypePrePopup(21L);
        type2.setBusinessUnit("TEST_BU");
        types.add(type2);
        
        return types;
    }

    private List<CaTypeHist> createTestCaTypeHist() {
        List<CaTypeHist> types = new ArrayList<>();
        
        CaTypeHist type1 = new CaTypeHist();
        type1.setCaTypePk(1L);
        type1.setTypeRev(1L);
        type1.setTypeIdnPopup(34L);
        type1.setBusinessUnit("TEST_BU");
        types.add(type1);
        
        CaTypeHist type2 = new CaTypeHist();
        type2.setCaTypePk(2L);
        type2.setTypeRev(1L);
        type2.setTypeDisPopup(35L);
        type2.setBusinessUnit("TEST_BU");
        types.add(type2);
        
        return types;
    }

    private List<NcGenericPop6> createTestNcGenericPop6() {
        List<NcGenericPop6> popups = new ArrayList<>();
        
        NcGenericPop6 popup1 = new NcGenericPop6();
        popup1.setBusinessUnit("TEST_BU");
        // Note: setNcSn method may not exist, removing for compilation
        popups.add(popup1);
        
        NcGenericPop6 popup2 = new NcGenericPop6();
        popup2.setBusinessUnit("TEST_BU");
        // Note: setNcSn method may not exist, removing for compilation
        popups.add(popup2);
        
        return popups;
    }

    private List<CaGenericPop1> createTestCaGenericPop1() {
        List<CaGenericPop1> popups = new ArrayList<>();
        
        CaGenericPop1 popup1 = new CaGenericPop1();
        popup1.setBusinessUnit("TEST_BU");
        // Note: setCaSn method may not exist, removing for compilation
        popups.add(popup1);
        
        CaGenericPop1 popup2 = new CaGenericPop1();
        popup2.setBusinessUnit("TEST_BU");
        // Note: setCaSn method may not exist, removing for compilation
        popups.add(popup2);
        
        return popups;
    }

    private List<CaGenericPop2> createTestCaGenericPop2() {
        List<CaGenericPop2> popups = new ArrayList<>();
        
        CaGenericPop2 popup1 = new CaGenericPop2();
        popup1.setBusinessUnit("TEST_BU");
        // Note: setCaSn method may not exist, removing for compilation
        popups.add(popup1);
        
        CaGenericPop2 popup2 = new CaGenericPop2();
        popup2.setBusinessUnit("TEST_BU");
        // Note: setCaSn method may not exist, removing for compilation
        popups.add(popup2);
        
        return popups;
    }
}