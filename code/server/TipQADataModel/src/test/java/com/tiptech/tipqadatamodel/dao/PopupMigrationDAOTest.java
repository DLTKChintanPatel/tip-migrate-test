package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.PopupMigrationStatus;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.query.Query;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.criteria.HibernateCriteriaBuilder;
import org.hibernate.query.criteria.JpaCriteriaQuery;
import org.hibernate.query.criteria.JpaRoot;
import org.hibernate.query.criteria.JpaPredicate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("PopupMigrationDAO Tests")
@SuppressWarnings({"unchecked", "rawtypes", "deprecation"})
class PopupMigrationDAOTest extends BaseDAOTest {

    @Mock
    private CaTypeDAO caTypeDAO;

    @Mock
    private Query<GDllForms> gDllFormsQuery;

    @Mock
    private Query<NcTypeHist> ncTypeHistQuery;

    @Mock
    private Query<CaTypeHist> caTypeHistQuery;

    @Mock
    private Query<GUiCustomRecords> gUiCustomRecordsQuery;

    @Mock
    private Query<NcDisPopup> ncDisPopupQuery;

    @Mock
    private Query<NcGenericPop6> ncGenericPop6Query;

    @Mock
    private Query<CaGenericPop1> caGenericPop1Query;

    @Mock
    private Query<CaGenericPop2> caGenericPop2Query;

    @Mock
    private Query<PopupMigrationStatus> popupMigrationStatusQuery;

    @Mock
    private NativeQuery nativeQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery gDllFormsCriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery ncTypeHistCriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery caTypeHistCriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery gUiCustomRecordsCriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery ncDisPopupCriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery ncGenericPop6CriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery caGenericPop1CriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery caGenericPop2CriteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot gDllFormsRoot;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot ncTypeHistRoot;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot caTypeHistRoot;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot gUiCustomRecordsRoot;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot ncDisPopupRoot;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot ncGenericPop6Root;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot caGenericPop1Root;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot caGenericPop2Root;

    @InjectMocks
    private PopupMigrationDAO popupMigrationDAO;

    @BeforeEach
    void setUp() {
        // Setup mock criteria queries - BaseDAOTest already mocks session.getCriteriaBuilder()
        lenient().when(criteriaBuilder.createQuery(any(Class.class))).thenReturn(gDllFormsCriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(GDllForms.class)).thenReturn(gDllFormsCriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(NcTypeHist.class)).thenReturn(ncTypeHistCriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(CaTypeHist.class)).thenReturn(caTypeHistCriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(GUiCustomRecords.class)).thenReturn(gUiCustomRecordsCriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(NcDisPopup.class)).thenReturn(ncDisPopupCriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(NcGenericPop6.class)).thenReturn(ncGenericPop6CriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(CaGenericPop1.class)).thenReturn(caGenericPop1CriteriaQuery);
        lenient().when(criteriaBuilder.createQuery(CaGenericPop2.class)).thenReturn(caGenericPop2CriteriaQuery);

        // Setup mock roots
        lenient().when(gDllFormsCriteriaQuery.from(any(Class.class))).thenReturn(gDllFormsRoot);
        lenient().when(ncTypeHistCriteriaQuery.from(any(Class.class))).thenReturn(ncTypeHistRoot);
        lenient().when(caTypeHistCriteriaQuery.from(any(Class.class))).thenReturn(caTypeHistRoot);
        lenient().when(gUiCustomRecordsCriteriaQuery.from(any(Class.class))).thenReturn(gUiCustomRecordsRoot);
        lenient().when(ncDisPopupCriteriaQuery.from(any(Class.class))).thenReturn(ncDisPopupRoot);
        lenient().when(ncGenericPop6CriteriaQuery.from(any(Class.class))).thenReturn(ncGenericPop6Root);
        lenient().when(caGenericPop1CriteriaQuery.from(any(Class.class))).thenReturn(caGenericPop1Root);
        lenient().when(caGenericPop2CriteriaQuery.from(any(Class.class))).thenReturn(caGenericPop2Root);

        // Setup query creation
        lenient().when(session.createQuery(gDllFormsCriteriaQuery)).thenReturn(gDllFormsQuery);
        lenient().when(session.createQuery(ncTypeHistCriteriaQuery)).thenReturn(ncTypeHistQuery);
        lenient().when(session.createQuery(caTypeHistCriteriaQuery)).thenReturn(caTypeHistQuery);
        lenient().when(session.createQuery(gUiCustomRecordsCriteriaQuery)).thenReturn(gUiCustomRecordsQuery);
        lenient().when(session.createQuery(ncDisPopupCriteriaQuery)).thenReturn(ncDisPopupQuery);
        lenient().when(session.createQuery(ncGenericPop6CriteriaQuery)).thenReturn(ncGenericPop6Query);
        lenient().when(session.createQuery(caGenericPop1CriteriaQuery)).thenReturn(caGenericPop1Query);
        lenient().when(session.createQuery(caGenericPop2CriteriaQuery)).thenReturn(caGenericPop2Query);

        // Setup criteria query method chaining
        lenient().when(gDllFormsCriteriaQuery.select(any())).thenReturn(gDllFormsCriteriaQuery);
        lenient().when(gDllFormsCriteriaQuery.where(any(JpaPredicate.class))).thenReturn(gDllFormsCriteriaQuery);
        lenient().when(ncTypeHistCriteriaQuery.select(any())).thenReturn(ncTypeHistCriteriaQuery);
        lenient().when(ncTypeHistCriteriaQuery.where(any(JpaPredicate.class))).thenReturn(ncTypeHistCriteriaQuery);
        lenient().when(caTypeHistCriteriaQuery.select(any())).thenReturn(caTypeHistCriteriaQuery);
        lenient().when(caTypeHistCriteriaQuery.where(any(JpaPredicate.class))).thenReturn(caTypeHistCriteriaQuery);
        lenient().when(gUiCustomRecordsCriteriaQuery.select(any())).thenReturn(gUiCustomRecordsCriteriaQuery);
        lenient().when(gUiCustomRecordsCriteriaQuery.where(any(JpaPredicate.class))).thenReturn(gUiCustomRecordsCriteriaQuery);
        lenient().when(ncDisPopupCriteriaQuery.select(any())).thenReturn(ncDisPopupCriteriaQuery);
        lenient().when(ncDisPopupCriteriaQuery.where(any(JpaPredicate.class))).thenReturn(ncDisPopupCriteriaQuery);
        lenient().when(ncGenericPop6CriteriaQuery.select(any())).thenReturn(ncGenericPop6CriteriaQuery);
        lenient().when(ncGenericPop6CriteriaQuery.where(any(JpaPredicate.class))).thenReturn(ncGenericPop6CriteriaQuery);
        lenient().when(caGenericPop1CriteriaQuery.select(any())).thenReturn(caGenericPop1CriteriaQuery);
        lenient().when(caGenericPop1CriteriaQuery.where(any(JpaPredicate.class))).thenReturn(caGenericPop1CriteriaQuery);
        lenient().when(caGenericPop2CriteriaQuery.select(any())).thenReturn(caGenericPop2CriteriaQuery);
        lenient().when(caGenericPop2CriteriaQuery.where(any(JpaPredicate.class))).thenReturn(caGenericPop2CriteriaQuery);
        
        // Setup mock root path expressions for field access
        lenient().when(gDllFormsRoot.get(anyString())).thenReturn(gDllFormsRoot);
        lenient().when(ncTypeHistRoot.get(anyString())).thenReturn(ncTypeHistRoot);
        lenient().when(caTypeHistRoot.get(anyString())).thenReturn(caTypeHistRoot);
        lenient().when(gUiCustomRecordsRoot.get(anyString())).thenReturn(gUiCustomRecordsRoot);
        lenient().when(ncDisPopupRoot.get(anyString())).thenReturn(ncDisPopupRoot);
        lenient().when(ncGenericPop6Root.get(anyString())).thenReturn(ncGenericPop6Root);
        lenient().when(caGenericPop1Root.get(anyString())).thenReturn(caGenericPop1Root);
        lenient().when(caGenericPop2Root.get(anyString())).thenReturn(caGenericPop2Root);

        // Setup native query
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.addEntity(any(Class.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
    }

    @Nested
    @DisplayName("getPopUpById Tests")
    class GetPopUpByIdTests {

        @Test
        @DisplayName("should retrieve popup forms by ID and module")
        void shouldRetrievePopupFormsByIdAndModule() {
            // Given
            List<Long> popupIds = Arrays.asList(1L, 2L);
            String module = "NC";
            List<GDllForms> expectedForms = createTestGDllForms();
            
            when(gDllFormsQuery.getResultList()).thenReturn(expectedForms);

            // When
            List<GDllForms> result = popupMigrationDAO.getPopUpById(popupIds, session, module);

            // Then
            assertThat(result).isSameAs(expectedForms); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(GDllForms.class);
            verify(gDllFormsCriteriaQuery).from(GDllForms.class);
            verify(gDllFormsCriteriaQuery).select(any());
            verify(session).createQuery(gDllFormsCriteriaQuery);
            verify(gDllFormsQuery).getResultList();
        }

        @Test
        @DisplayName("should return empty list when no popup forms found")
        void shouldReturnEmptyListWhenNoPopupFormsFound() {
            // Given
            List<Long> popupIds = Arrays.asList(999L);
            String module = "NC";
            
            when(gDllFormsQuery.getResultList()).thenReturn(new ArrayList<>());

            // When
            List<GDllForms> result = popupMigrationDAO.getPopUpById(popupIds, session, module);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            // Verify the query was still executed
            verify(gDllFormsQuery).getResultList();
        }
        
        @Test
        @DisplayName("should handle multiple popup IDs correctly")
        void shouldHandleMultiplePopupIdsCorrectly() {
            // Given
            List<Long> popupIds = Arrays.asList(1L, 999L, 2L);
            String module = "NC";
            List<GDllForms> expectedForms = createTestGDllForms();
            
            when(gDllFormsQuery.getResultList()).thenReturn(expectedForms);

            // When
            List<GDllForms> result = popupMigrationDAO.getPopUpById(popupIds, session, module);

            // Then
            assertThat(result).isSameAs(expectedForms); // Verify DAO returns query result directly
            
            // Verify the DAO method handled multiple popup IDs correctly
            verify(criteriaBuilder).createQuery(GDllForms.class);
            verify(gDllFormsCriteriaQuery).from(GDllForms.class);
            verify(gDllFormsCriteriaQuery).select(any());
            verify(session).createQuery(gDllFormsCriteriaQuery);
            verify(gDllFormsQuery).getResultList();
        }
    }

    @Nested
    @DisplayName("getNcTypeByPopupId Tests")
    class GetNcTypeByPopupIdTests {

        @Test
        @DisplayName("should retrieve NC type history by popup ID")
        void shouldRetrieveNcTypeHistoryByPopupId() {
            // Given
            long popupId = 1L;
            List<NcTypeHist> expectedTypes = createTestNcTypeHist();
            
            when(ncTypeHistQuery.getResultList()).thenReturn(expectedTypes);

            // When
            List<NcTypeHist> result = popupMigrationDAO.getNcTypeByPopupId(popupId, session);

            // Then
            assertThat(result).isSameAs(expectedTypes); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(NcTypeHist.class);
            verify(ncTypeHistCriteriaQuery).from(NcTypeHist.class);
            verify(ncTypeHistCriteriaQuery).select(any());
            verify(session).createQuery(ncTypeHistCriteriaQuery);
            verify(ncTypeHistQuery).getResultList();
        }

        @Test
        @DisplayName("should return empty list when no NC type history found")
        void shouldReturnEmptyListWhenNoNcTypeHistoryFound() {
            // Given
            long popupId = 999L;
            
            when(ncTypeHistQuery.getResultList()).thenReturn(new ArrayList<>());

            // When
            List<NcTypeHist> result = popupMigrationDAO.getNcTypeByPopupId(popupId, session);

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
        }
    }

    @Nested
    @DisplayName("getCaTypeByPopupId Tests")
    class GetCaTypeByPopupIdTests {

        @Test
        @DisplayName("should retrieve CA type history by popup ID and process each type")
        void shouldRetrieveCaTypeHistoryByPopupId() {
            // Given
            List<Long> popupIds = Arrays.asList(1L, 2L);
            List<CaTypeHist> expectedTypes = createTestCaTypeHist();
            CaTypeHist processedType1 = new CaTypeHist();
            CaTypeHist processedType2 = new CaTypeHist();
            
            when(caTypeHistQuery.getResultList()).thenReturn(expectedTypes);
            when(caTypeDAO.setDfltCaTypeExtHistIfExtIsNull(any(CaTypeHist.class)))
                .thenReturn(processedType1)
                .thenReturn(processedType2);

            // When
            List<CaTypeHist> result = popupMigrationDAO.getCaTypeByPopupId(popupIds, session);

            // Then
            assertThat(result).hasSize(2);
            assertThat(result.get(0)).isSameAs(processedType1); // Verify processed types are returned
            assertThat(result.get(1)).isSameAs(processedType2);
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(CaTypeHist.class);
            verify(caTypeHistCriteriaQuery).from(CaTypeHist.class);
            verify(caTypeHistCriteriaQuery).select(any());
            verify(session).createQuery(caTypeHistCriteriaQuery);
            verify(caTypeHistQuery).getResultList();
            
            // Verify processing was called for each original type
            verify(caTypeDAO, times(2)).setDfltCaTypeExtHistIfExtIsNull(any(CaTypeHist.class));
        }

        @Test
        @DisplayName("should return null when no CA type history found")
        void shouldReturnNullWhenNoCaTypeHistoryFound() {
            // Given
            List<Long> popupIds = Arrays.asList(999L);
            
            when(caTypeHistQuery.getResultList()).thenReturn(null);

            // When
            List<CaTypeHist> result = popupMigrationDAO.getCaTypeByPopupId(popupIds, session);

            // Then
            assertThat(result).isNull();
        }
    }

    @Nested
    @DisplayName("getGUiCustomRecordsByModulePk Tests")
    class GetGUiCustomRecordsByModulePkTests {

        @Test
        @DisplayName("should retrieve UI custom records by module PK")
        void shouldRetrieveUiCustomRecordsByModulePk() {
            // Given
            long modulePk = 1L;
            String moduleName = "NC";
            List<GUiCustomRecords> expectedRecords = createTestGUiCustomRecords();
            
            when(gUiCustomRecordsQuery.getResultList()).thenReturn(expectedRecords);

            // When
            List<GUiCustomRecords> result = popupMigrationDAO.getGUiCustomRecordsByModulePk(modulePk, session, moduleName);

            // Then
            assertThat(result).isSameAs(expectedRecords); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(GUiCustomRecords.class);
            verify(gUiCustomRecordsCriteriaQuery).from(GUiCustomRecords.class);
            verify(gUiCustomRecordsCriteriaQuery).select(any());
            verify(session).createQuery(gUiCustomRecordsCriteriaQuery);
            verify(gUiCustomRecordsQuery).getResultList();
        }
    }

    @Nested
    @DisplayName("getNcDisPopup Tests")
    class GetNcDisPopupTests {

        @Test
        @DisplayName("should retrieve NC disposition popup by business unit")
        void shouldRetrieveNcDisPopupByBusinessUnit() {
            // Given
            String businessUnit = "TEST_BU";
            List<NcDisPopup> expectedPopups = createTestNcDisPopup();
            
            when(ncDisPopupQuery.getResultList()).thenReturn(expectedPopups);

            // When
            List<NcDisPopup> result = popupMigrationDAO.getNcDisPopup(businessUnit, session);

            // Then
            assertThat(result).isSameAs(expectedPopups); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(NcDisPopup.class);
            verify(ncDisPopupCriteriaQuery).from(NcDisPopup.class);
            verify(ncDisPopupCriteriaQuery).select(any());
            verify(session).createQuery(ncDisPopupCriteriaQuery);
            verify(ncDisPopupQuery).getResultList();
        }
    }

    @Nested
    @DisplayName("getNcGeneriacPopup6 Tests")
    class GetNcGeneriacPopup6Tests {

        @Test
        @DisplayName("should retrieve NC generic popup 6 by business unit")
        void shouldRetrieveNcGenericPopup6ByBusinessUnit() {
            // Given
            String businessUnit = "TEST_BU";
            List<NcGenericPop6> expectedPopups = createTestNcGenericPop6();
            
            when(ncGenericPop6Query.getResultList()).thenReturn(expectedPopups);

            // When
            List<NcGenericPop6> result = popupMigrationDAO.getNcGeneriacPopup6(businessUnit, session);

            // Then
            assertThat(result).isSameAs(expectedPopups); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(NcGenericPop6.class);
            verify(ncGenericPop6CriteriaQuery).from(NcGenericPop6.class);
            verify(ncGenericPop6CriteriaQuery).select(any());
            verify(session).createQuery(ncGenericPop6CriteriaQuery);
            verify(ncGenericPop6Query).getResultList();
        }
    }

    @Nested
    @DisplayName("getCaGeneriacPopup1 Tests")
    class GetCaGeneriacPopup1Tests {

        @Test
        @DisplayName("should retrieve CA generic popup 1 by business unit")
        void shouldRetrieveCaGenericPopup1ByBusinessUnit() {
            // Given
            String businessUnit = "TEST_BU";
            List<CaGenericPop1> expectedPopups = createTestCaGenericPop1();
            
            when(caGenericPop1Query.getResultList()).thenReturn(expectedPopups);

            // When
            List<CaGenericPop1> result = popupMigrationDAO.getCaGeneriacPopup1(businessUnit, session);

            // Then
            assertThat(result).isSameAs(expectedPopups); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(CaGenericPop1.class);
            verify(caGenericPop1CriteriaQuery).from(CaGenericPop1.class);
            verify(caGenericPop1CriteriaQuery).select(any());
            verify(session).createQuery(caGenericPop1CriteriaQuery);
            verify(caGenericPop1Query).getResultList();
        }
    }

    @Nested
    @DisplayName("getCaGeneriacPopup2 Tests")
    class GetCaGeneriacPopup2Tests {

        @Test
        @DisplayName("should retrieve CA generic popup 2 by business unit")
        void shouldRetrieveCaGenericPopup2ByBusinessUnit() {
            // Given
            String businessUnit = "TEST_BU";
            List<CaGenericPop2> expectedPopups = createTestCaGenericPop2();
            
            when(caGenericPop2Query.getResultList()).thenReturn(expectedPopups);

            // When
            List<CaGenericPop2> result = popupMigrationDAO.getCaGeneriacPopup2(businessUnit, session);

            // Then
            assertThat(result).isSameAs(expectedPopups); // Verify DAO returns query result directly
            
            // Verify criteria query was built correctly
            verify(criteriaBuilder).createQuery(CaGenericPop2.class);
            verify(caGenericPop2CriteriaQuery).from(CaGenericPop2.class);
            verify(caGenericPop2CriteriaQuery).select(any());
            verify(session).createQuery(caGenericPop2CriteriaQuery);
            verify(caGenericPop2Query).getResultList();
        }
    }

    @Nested
    @DisplayName("getNcPopup13 Tests")
    class GetNcPopup13Tests {

        @Test
        @DisplayName("should retrieve NC popup 13 by business unit using native query")
        void shouldRetrieveNcPopup13ByBusinessUnit() {
            // Given
            String businessUnit = "TEST_BU";
            List<NcPopup> expectedPopups = createTestNcPopup();
            
            when(nativeQuery.getResultList()).thenReturn(expectedPopups);

            // When
            List<NcPopup> result = popupMigrationDAO.getNcPopup13(businessUnit, session);

            // Then
            assertThat(result).isSameAs(expectedPopups); // Verify DAO returns query result directly
            
            // Verify native query setup and parameter binding
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery).addEntity(NcPopup.class);
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).getResultList();
        }
    }

    // Helper methods to create test data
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
        type1.setTypeIdnPopup(1L);
        types.add(type1);
        
        NcTypeHist type2 = new NcTypeHist();
        type2.setNcTypePk(2L);
        type2.setTypeRev(1L);
        type2.setTypePrePopup(1L);
        types.add(type2);
        
        return types;
    }

    private List<CaTypeHist> createTestCaTypeHist() {
        List<CaTypeHist> types = new ArrayList<>();
        
        CaTypeHist type1 = new CaTypeHist();
        type1.setCaTypePk(1L);
        type1.setTypeRev(1L);
        type1.setTypeIdnPopup(1L);
        types.add(type1);
        
        CaTypeHist type2 = new CaTypeHist();
        type2.setCaTypePk(2L);
        type2.setTypeRev(1L);
        type2.setTypeDisPopup(1L);
        types.add(type2);
        
        return types;
    }

    private List<GUiCustomRecords> createTestGUiCustomRecords() {
        List<GUiCustomRecords> records = new ArrayList<>();
        
        GUiCustomRecords record1 = new GUiCustomRecords();
        record1.setModuleFk(1L);
        record1.setModuleName("NC");
        records.add(record1);
        
        GUiCustomRecords record2 = new GUiCustomRecords();
        record2.setModuleFk(2L);
        record2.setModuleName("NC");
        records.add(record2);
        
        return records;
    }

    private List<NcDisPopup> createTestNcDisPopup() {
        List<NcDisPopup> popups = new ArrayList<>();
        
        NcDisPopup popup1 = new NcDisPopup();
        popup1.setBusinessUnit("TEST_BU");
        popups.add(popup1);
        
        NcDisPopup popup2 = new NcDisPopup();
        popup2.setBusinessUnit("TEST_BU");
        popups.add(popup2);
        
        return popups;
    }

    private List<NcGenericPop6> createTestNcGenericPop6() {
        List<NcGenericPop6> popups = new ArrayList<>();
        
        NcGenericPop6 popup1 = new NcGenericPop6();
        popup1.setBusinessUnit("TEST_BU");
        popups.add(popup1);
        
        NcGenericPop6 popup2 = new NcGenericPop6();
        popup2.setBusinessUnit("TEST_BU");
        popups.add(popup2);
        
        return popups;
    }

    private List<CaGenericPop1> createTestCaGenericPop1() {
        List<CaGenericPop1> popups = new ArrayList<>();
        
        CaGenericPop1 popup1 = new CaGenericPop1();
        popup1.setBusinessUnit("TEST_BU");
        popups.add(popup1);
        
        CaGenericPop1 popup2 = new CaGenericPop1();
        popup2.setBusinessUnit("TEST_BU");
        popups.add(popup2);
        
        return popups;
    }

    private List<CaGenericPop2> createTestCaGenericPop2() {
        List<CaGenericPop2> popups = new ArrayList<>();
        
        CaGenericPop2 popup1 = new CaGenericPop2();
        popup1.setBusinessUnit("TEST_BU");
        popups.add(popup1);
        
        CaGenericPop2 popup2 = new CaGenericPop2();
        popup2.setBusinessUnit("TEST_BU");
        popups.add(popup2);
        
        return popups;
    }

    private List<NcPopup> createTestNcPopup() {
        List<NcPopup> popups = new ArrayList<>();
        
        NcPopup popup1 = new NcPopup();
        popup1.setBusinessUnit("TEST_BU");
        popups.add(popup1);
        
        NcPopup popup2 = new NcPopup();
        popup2.setBusinessUnit("TEST_BU");
        popups.add(popup2);
        
        return popups;
    }
}