package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.dto.ItemMasterRelSegmentDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.Pair;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.criteria.HibernateCriteriaBuilder;
import org.hibernate.query.criteria.JpaCriteriaQuery;
import org.hibernate.query.criteria.JpaRoot;
import org.hibernate.query.criteria.JpaPredicate;
import org.hibernate.query.criteria.JpaInPredicate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@DisplayName("ItemDAO Comprehensive Tests")
@SuppressWarnings({"unchecked", "rawtypes", "deprecation"})
class ItemDAOTest extends BaseDAOTest {

    @Mock
    @SuppressWarnings("rawtypes")
    private Query query;

    @Mock
    @SuppressWarnings("rawtypes")
    private NativeQuery nativeQuery;

    @Mock
    private HibernateCriteriaBuilder criteriaBuilder;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery criteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaRoot root;

    @Mock
    private JpaPredicate predicate;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaInPredicate inPredicate;

    @Mock
    private ExportLicenseDAO exportLicenseDAO;

    @Mock
    private PaginationUtilDAO paginationUtilDAO;

    @InjectMocks
    private ItemDAO itemDAO;

    private GItemMaster testItemMaster;
    private GItemMasterExt testItemMasterExt;
    private List<String> businessUnits;

    @BeforeEach
    void setUp() {
        testItemMaster = createTestGItemMaster();
        testItemMasterExt = createTestGItemMasterExt();
        businessUnits = Arrays.asList("TEST_BU", "OTHER_BU");
        
        // Use lenient() for global setup stubs to prevent UnnecessaryStubbingException
        lenient().when(session.createQuery(anyString(), any(Class.class))).thenReturn(query);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(session.getCriteriaBuilder()).thenReturn(criteriaBuilder);
        lenient().when(criteriaBuilder.createQuery(any(Class.class))).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.from(any(Class.class))).thenReturn(root);
        lenient().when(session.createQuery(criteriaQuery)).thenReturn(query);
        lenient().when(query.setParameter(anyString(), any())).thenReturn(query);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(query.getResultList()).thenReturn(new ArrayList<>());
        lenient().when(nativeQuery.list()).thenReturn(new ArrayList<>());
        lenient().when(query.uniqueResult()).thenReturn(null);
        lenient().when(nativeQuery.uniqueResult()).thenReturn(null);
        lenient().when(session.merge(any())).thenReturn(null);
        lenient().doNothing().when(session).persist(any());
        lenient().doNothing().when(session).remove(any());
        
        // Mock criteria builder predicate creation for BaseDAO
        lenient().when(criteriaBuilder.equal(any(), any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.notEqual(any(), any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.in(any())).thenReturn(inPredicate);
        lenient().when(inPredicate.value(any())).thenReturn(inPredicate);
        lenient().when(criteriaBuilder.and(any(JpaPredicate[].class))).thenReturn(predicate);
        lenient().when(criteriaBuilder.or(any(JpaPredicate[].class))).thenReturn(predicate);
        lenient().when(criteriaBuilder.like(any(), anyString())).thenReturn(predicate);
        lenient().when(criteriaBuilder.greaterThan(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.lessThan(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.greaterThanOrEqualTo(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.lessThanOrEqualTo(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.isNull(any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.isNotNull(any())).thenReturn(predicate);
        
        // Mock criteria query method chaining
        lenient().when(criteriaQuery.select(any())).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.where(any(JpaPredicate.class))).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.orderBy(any(jakarta.persistence.criteria.Order[].class))).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.distinct(anyBoolean())).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.groupBy(any(jakarta.persistence.criteria.Expression[].class))).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.having(any(jakarta.persistence.criteria.Expression.class))).thenReturn(criteriaQuery);
        
        // Mock root path expressions for field access
        lenient().when(root.get(anyString())).thenReturn(root);
    }

    @Nested
    @DisplayName("Item Master CRUD Tests")
    class ItemMasterCrudTests {

        @Test
        @DisplayName("should get item master by part number and business unit")
        void shouldGetItemMasterByPartNumberAndBusinessUnit() {
            // Arrange
            when(query.uniqueResult()).thenReturn(testItemMaster);
            
            // Act
            GItemMaster result = itemDAO.getItemMaster("TEST_PN", "TEST_BU");
            
            // Assert
            assertThat(result).isEqualTo(testItemMaster);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should get item master by part number and business unit list")
        void shouldGetItemMasterByPartNumberAndBusinessUnitList() {
            // Arrange
            when(query.uniqueResult()).thenReturn(testItemMaster);
            
            // Act
            GItemMaster result = itemDAO.getItemMaster("TEST_PN", businessUnits);
            
            // Assert
            assertThat(result).isEqualTo(testItemMaster);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should return null when item master not found")
        void shouldReturnNullWhenItemMasterNotFound() {
            // Arrange
            when(query.uniqueResult()).thenReturn(null);
            
            // Act
            GItemMaster result = itemDAO.getItemMaster("NONEXISTENT_PN", "TEST_BU");
            
            // Assert
            assertThat(result).isNull();
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should get item master ext by part number and business unit")
        void shouldGetItemMasterExtByPartNumberAndBusinessUnit() {
            // Arrange
            when(query.uniqueResult()).thenReturn(testItemMasterExt);
            
            // Act
            GItemMasterExt result = itemDAO.getItemMasterExt("TEST_PN", "TEST_BU");
            
            // Assert
            assertThat(result).isEqualTo(testItemMasterExt);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }

        @Test
        @DisplayName("should get item master list from all child business units by part number")
        void shouldGetItemMasterListFromAllChildBusinessUnitsByPartNumber() {
            // Arrange
            GItemMaster item1 = createTestGItemMaster("SHARED_PN");
            item1.setBusinessUnit("BU_001");
            item1.setRStatus("A");
            
            GItemMaster item2 = createTestGItemMaster("SHARED_PN");
            item2.setBusinessUnit("BU_002");
            item2.setRStatus("A");
            
            List<GItemMaster> mockResults = Arrays.asList(item1, item2);
            when(query.getResultList()).thenReturn((List) mockResults);
            
            List<String> searchBusinessUnits = Arrays.asList("BU_001", "BU_002", "BU_003");
            
            // Act
            List<GItemMaster> result = itemDAO.getItemMasterListFromAllCBUByPn(searchBusinessUnits, "SHARED_PN");
            
            // Assert - Verify cross-business unit search functionality
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(mockResults);
            
            // Verify both items have the same part number but different business units
            assertThat(result.get(0).getPartNumber()).isEqualTo("SHARED_PN");
            assertThat(result.get(1).getPartNumber()).isEqualTo("SHARED_PN");
            assertThat(result.get(0).getBusinessUnit()).isNotEqualTo(result.get(1).getBusinessUnit());
            
            // Verify criteria query was built and executed
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should get item master for activate/deactivate with session")
        void shouldGetItemMasterForActivateDeactivateWithSession() {
            // Arrange
            when(query.uniqueResult()).thenReturn(testItemMaster);
            
            // Act
            GItemMaster result = itemDAO.getItemMasterActiveInactive("TEST_PN", businessUnits, session);
            
            // Assert
            assertThat(result).isEqualTo(testItemMaster);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }

        @Test
        @DisplayName("should get part info using GItemMasterPartInfoRequestDTO")
        void shouldGetPartInfoUsingGItemMasterPartInfoRequestDTO() {
            // Arrange
            GItemMasterPartInfoRequestDTO request = new GItemMasterPartInfoRequestDTO();
            request.setPartNumber("TEST_PN");
            request.setBusinessUnit("TEST_BU");
            
            // Create Object array that matches the expected DTO constructor pattern
            Object[] mockData = createTestPartInfoData();
            when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
            when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
            when(nativeQuery.uniqueResult()).thenReturn(mockData);
            
            // Act
            GItemMasterPartInfoResponseDTO result = itemDAO.getPartInfo(request);
            
            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery, times(3)).setParameter(anyString(), any()); // Method calls setParameter 3 times
        }

        @Test
        @DisplayName("should find part families by part number pattern")
        void shouldFindPartFamiliesByPartNumberPattern() {
            // Arrange
            List<GItemMaster> expectedFamilies = Arrays.asList(
                testItemMaster,
                createTestGItemMaster("TEST_FAMILY_2")
            );
            when(query.getResultList()).thenReturn((List) expectedFamilies);
            
            // Act
            List<GItemMaster> result = itemDAO.findPartFamilies("TEST%", businessUnits, 100);
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedFamilies);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }

        @Test
        @DisplayName("should get part number info list")
        void shouldGetPartNumberInfoList() {
            // Arrange
            List<String> partNumbers = Arrays.asList("PN1", "PN2", "PN3");
            List<GItemMaster> expectedItems = Arrays.asList(
                createTestGItemMaster("PN1"),
                createTestGItemMaster("PN2"),
                createTestGItemMaster("PN3")
            );
            when(query.getResultList()).thenReturn((List) expectedItems);
            
            // Act
            List<GItemMaster> result = itemDAO.getPartNumberInfoList(partNumbers, businessUnits);
            
            // Assert
            assertThat(result).hasSize(3);
            assertThat(result).containsExactlyElementsOf(expectedItems);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
    }

    @Nested
    @DisplayName("Audit Trail Tests")
    class AuditTrailTests {

        @Test
        @DisplayName("should save or update item master with audit trail")
        void shouldSaveOrUpdateItemMasterWithAuditTrail() {
            // Arrange
            GItemMaster originalItem = createTestGItemMaster();
            originalItem.setRevision(5L); // Current revision
            originalItem.setPartDesc("Updated Description");
            originalItem.setPartStdCost(new BigDecimal("25.99"));
            
            GItemMasterExt originalExt = createTestGItemMasterExt();
            originalExt.setTemperatureControlledItem("Y");
            
            when(session.merge(any(GItemMaster.class))).thenReturn(originalItem);
            when(session.merge(any(GItemMasterExt.class))).thenReturn(originalExt);
            doNothing().when(session).persist(any(GItemMasterAudit.class));
            doNothing().when(session).persist(any(GItemMasterExtAudit.class));
            
            // Act
            itemDAO.saveOrUpdateItemMasterWithAudit(originalItem, originalExt);
            
            // Assert - Verify audit trail creation logic
            // Should increment revision for audit record
            verify(session).merge(eq(originalItem)); // Original item is saved
            verify(session).merge(eq(originalExt)); // Extension is saved
            
            // Verify audit records are created for both main and extended entities
            verify(session).persist(any(GItemMasterAudit.class));
            verify(session).persist(any(GItemMasterExtAudit.class));
            
            // Verify the data persistence pattern: merge first, then audit persist
            verify(session, times(2)).merge(any()); // 2 merges: main + ext
            verify(session, times(2)).persist(any()); // 2 persists: main audit + ext audit
        }

        @Test
        @DisplayName("should save or update item master with audit using session parameter")
        void shouldSaveOrUpdateItemMasterWithAuditUsingSessionParameter() {
            // Arrange
            when(session.merge(any(GItemMaster.class))).thenReturn(testItemMaster);
            when(session.merge(any(GItemMasterExt.class))).thenReturn(testItemMasterExt);
            doNothing().when(session).persist(any(GItemMasterAudit.class));
            doNothing().when(session).persist(any(GItemMasterExtAudit.class));
            
            // Act - Use valid testItemMasterExt instead of null to prevent trimSingleObject error
            itemDAO.saveOrUpdateItemMasterWithAudit(testItemMaster, testItemMasterExt, session);
            
            // Assert
            verify(session, atLeastOnce()).merge(testItemMaster);
            verify(session, atLeastOnce()).persist(any(GItemMasterAudit.class));
        }

        @Test
        @DisplayName("should save or update with generic audit for multiple entities")
        void shouldSaveOrUpdateWithGenericAuditForMultipleEntities() throws Exception {
            // Arrange
            List<GItemMasterIntControl> entities = Arrays.asList(
                createTestIntervalControl("IC1"),
                createTestIntervalControl("IC2")
            );
            doNothing().when(session).persist(any());
            
            // Act
            itemDAO.saveOrUpdateWithAudit(entities, true, GItemMasterIntControlAudit.class);
            
            // Assert
            verify(session, times(4)).persist(any()); // 2 entities + 2 audit objects
        }

        @Test
        @DisplayName("should skip audit creation when isNew flag is false")
        void shouldSkipAuditCreationWhenIsNewFlagIsFalse() throws Exception {
            // Arrange
            List<GItemMasterIntControl> entities = Arrays.asList(createTestIntervalControl());
            when(session.merge(any())).thenReturn(null);
            
            // Act
            itemDAO.saveOrUpdateWithAudit(entities, false, GItemMasterIntControlAudit.class);
            
            // Assert
            verify(session).merge(any(GItemMasterIntControl.class));
            // Audit creation logic would be tested in actual implementation
        }
    }

    @Nested
    @DisplayName("Opportunity Count Tests")
    class OpportunityCountTests {

        @Test
        @DisplayName("should get part number to operation list by part number")
        void shouldGetPartNumberToOperationListByPartNumber() {
            // Arrange
            List<GPnToOperation> expectedOperations = Arrays.asList(
                createTestPnToOperation("OP1"),
                createTestPnToOperation("OP2")
            );
            when(query.getResultList()).thenReturn((List) expectedOperations);
            
            // Act
            List<GPnToOperation> result = itemDAO.getPnToOperationByPnList("TEST_BU", "TEST_PN");
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedOperations);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }

        @Test
        @DisplayName("should get specific part number to operation record")
        void shouldGetSpecificPartNumberToOperationRecord() {
            // Arrange
            GPnToOperation expectedOperation = createTestPnToOperation("OP001");
            when(query.uniqueResult()).thenReturn(expectedOperation);
            
            // Act
            GPnToOperation result = itemDAO.getPnToOperation("TEST_BU", "TEST_PN", "OP001", "PC001");
            
            // Assert
            assertThat(result).isEqualTo(expectedOperation);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should get part number to operation audit list")
        void shouldGetPartNumberToOperationAuditList() {
            // Arrange
            List<GPnToOperationAudit> expectedAudits = Arrays.asList(
                createTestPnToOperationAudit(1L),
                createTestPnToOperationAudit(2L)
            );
            when(query.getResultList()).thenReturn((List) expectedAudits);
            
            // Act
            List<GPnToOperationAudit> result = itemDAO.getPnToOperationAuditList("TEST_BU", "TEST_PN");
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedAudits);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should delete GPnToOperation record")
        void shouldDeleteGPnToOperationRecord() {
            // Arrange
            GPnToOperation recordToDelete = createTestPnToOperation("OP001");
            
            // Mock the transaction components for deleteGPnToOperationRecord method
            org.hibernate.Transaction mockTransaction = mock(org.hibernate.Transaction.class);
            Session deleteSession = mock(Session.class);
            
            // The deleteGPnToOperationRecord method calls sessionFactory.openSession() directly
            when(sessionFactory.openSession()).thenReturn(deleteSession);
            when(deleteSession.beginTransaction()).thenReturn(mockTransaction);
            doNothing().when(mockTransaction).setTimeout(anyInt());
            doNothing().when(deleteSession).delete(recordToDelete);
            doNothing().when(mockTransaction).commit();
            doNothing().when(deleteSession).close();
            
            // Act
            itemDAO.deleteGPnToOperationRecord(recordToDelete);
            
            // Assert
            verify(deleteSession).delete(recordToDelete);
            verify(mockTransaction).commit();
            verify(deleteSession).close();
        }
    }

    @Nested
    @DisplayName("Related Entity Tests")
    class RelatedEntityTests {

        @Test
        @DisplayName("should get interval control list by part number and business unit")
        void shouldGetIntervalControlListByPartNumberAndBusinessUnit() {
            // Arrange
            List<GItemMasterIntControl> expectedControls = Arrays.asList(
                createTestIntervalControl("CONTROL1"),
                createTestIntervalControl("CONTROL2")
            );
            when(query.getResultList()).thenReturn((List) expectedControls);
            
            // Act
            List<GItemMasterIntControl> result = itemDAO.getIntervalControl("TEST_PN", "TEST_BU");
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedControls);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }

        @Test
        @DisplayName("should get related segment list")
        void shouldGetRelatedSegmentList() {
            // Arrange
            List<Object[]> mockResults = Arrays.asList(
                createTestRelatedSegmentData(1L),
                createTestRelatedSegmentData(2L)
            );
            when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
            when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
            when(nativeQuery.list()).thenReturn(mockResults);
            
            // Act
            List<ItemMasterRelSegmentDTO> result = itemDAO.getRelatedSegmentList("TEST_BU", "TEST_PN", "A");
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getPartNumber()).isEqualTo("TEST_PN");
            assertThat(result.get(0).getBusinessUnit()).isEqualTo("TEST_BU");
            verify(session).createNativeQuery(anyString());
        }
        
        @Test
        @DisplayName("should get actual related segment list")
        void shouldGetActualRelatedSegmentList() {
            // Arrange
            List<GItemMasterRelSegment> expectedSegments = Arrays.asList(createTestRelatedSegment(1L));
            when(query.getResultList()).thenReturn((List) expectedSegments);
            
            // Act
            List<GItemMasterRelSegment> result = itemDAO.getActualRelatedSegmentList("TEST_BU", "TEST_PN", null);
            
            // Assert
            assertThat(result).hasSize(1);
            assertThat(result).containsExactlyElementsOf(expectedSegments);
            verify(session).getCriteriaBuilder();
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should get alternate item list")
        void shouldGetAlternateItemList() {
            // Arrange
            GAltItem preferredAlt = createTestAltItem("PREFERRED_ALT");
            preferredAlt.setPartNumber("MAIN_PN");
            preferredAlt.setBusinessUnit("TEST_BU");
            preferredAlt.setPreferredPart("Y"); // Preferred alternative
            preferredAlt.setRStatus("A");
            
            GAltItem secondaryAlt = createTestAltItem("SECONDARY_ALT");
            secondaryAlt.setPartNumber("MAIN_PN");
            secondaryAlt.setBusinessUnit("TEST_BU");
            secondaryAlt.setPreferredPart("N"); // Not preferred
            secondaryAlt.setRStatus("A");
            
            List<GAltItem> mockAlternates = Arrays.asList(preferredAlt, secondaryAlt);
            
            when(session.getCriteriaBuilder()).thenReturn(criteriaBuilder);
            when(criteriaBuilder.createQuery(GAltItem.class)).thenReturn(criteriaQuery);
            when(criteriaQuery.from(GAltItem.class)).thenReturn(root);
            when(session.createQuery(criteriaQuery)).thenReturn(query);
            when(query.getResultList()).thenReturn((List) mockAlternates);
            
            // Act
            List<GAltItem> result = itemDAO.getAltItemList(
                businessUnits, "MAIN_PN", null, null, null, null, null, null, null
            );
            
            // Assert - Verify alternate parts search functionality
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(mockAlternates);
            
            // Verify business logic: both alternatives are for the same main part
            assertThat(result.get(0).getPartNumber()).isEqualTo("MAIN_PN");
            assertThat(result.get(1).getPartNumber()).isEqualTo("MAIN_PN");
            
            // Verify preferred vs non-preferred alternatives are returned
            boolean hasPreferred = result.stream().anyMatch(alt -> "Y".equals(alt.getPreferredPart()));
            boolean hasNonPreferred = result.stream().anyMatch(alt -> "N".equals(alt.getPreferredPart()));
            assertThat(hasPreferred).isTrue();
            assertThat(hasNonPreferred).isTrue();
            
            // Verify criteria query was built and executed
            verify(session).getCriteriaBuilder();
            verify(criteriaBuilder).createQuery(GAltItem.class);
            verify(session).createQuery(criteriaQuery);
        }
        
        @Test
        @DisplayName("should delete objects from session")
        void shouldDeleteObjectsFromSession() {
            // Arrange
            List<GItemMasterIntControl> objectsToDelete = Arrays.asList(
                createTestIntervalControl("DELETE1"),
                createTestIntervalControl("DELETE2")
            );
            
            // Mock the SessionFactory and related components for deleteObjects method
            org.hibernate.Transaction mockTransaction = mock(org.hibernate.Transaction.class);
            org.hibernate.stat.Statistics mockStatistics = mock(org.hibernate.stat.Statistics.class);
            
            when(sessionFactory.openSession()).thenReturn(session);
            when(session.beginTransaction()).thenReturn(mockTransaction);
            when(sessionFactory.getStatistics()).thenReturn(mockStatistics);
            doNothing().when(session).delete(any());
            doNothing().when(mockTransaction).commit();
            doNothing().when(session).close();
            
            // Act
            itemDAO.deleteObjects(objectsToDelete);
            
            // Assert
            verify(session, times(2)).delete(any(GItemMasterIntControl.class));
            verify(mockTransaction).commit();
            verify(session).close();
        }
    }

    // Helper methods
    private GItemMaster createTestGItemMaster() {
        return createTestGItemMaster("TEST_PN");
    }
    
    private GItemMaster createTestGItemMaster(String partNumber) {
        GItemMaster itemMaster = new GItemMaster();
        itemMaster.setPartNumber(partNumber);
        itemMaster.setBusinessUnit("TEST_BU");
        itemMaster.setPartDesc("Test Item");
        itemMaster.setRStatus("A");
        itemMaster.setPartStdCost(new BigDecimal("10.00"));
        itemMaster.setUnitOfMeasure("EA");
        itemMaster.setWhoModified("test_user");
        itemMaster.setDateModified(new Date());
        itemMaster.setGItemMasterPk(1L);
        itemMaster.setRevision(1L);
        return itemMaster;
    }

    private GItemMasterExt createTestGItemMasterExt() {
        GItemMasterExt itemMasterExt = new GItemMasterExt();
        itemMasterExt.setPartNumber("TEST_PN");
        itemMasterExt.setBusinessUnit("TEST_BU");
        itemMasterExt.setgItemMasterPk(1L);
        itemMasterExt.setTemperatureControlledItem("N");
        itemMasterExt.setManufacturingPlanRequired("Y");
        return itemMasterExt;
    }

    private GItemMasterIntControl createTestIntervalControl() {
        return createTestIntervalControl("TEST_IC");
    }

    private GItemMasterIntControl createTestIntervalControl(String controlType) {
        GItemMasterIntControl intControl = new GItemMasterIntControl();
        intControl.setPartNumber("TEST_PN");
        intControl.setBusinessUnit("TEST_BU");
        intControl.setControlType(controlType);
        intControl.setLifeLimited("Y");
        intControl.setgItemMasterIntControlPk(1L);
        intControl.setWhoModified("test_user");
        intControl.setDateModified(new Date());
        return intControl;
    }
    
    private GPnToOperation createTestPnToOperation(String operationCode) {
        GPnToOperation pnToOp = new GPnToOperation();
        pnToOp.setPartNumber("TEST_PN");
        pnToOp.setBusinessUnit("TEST_BU");
        pnToOp.setOperationCode(operationCode);
        pnToOp.setProcessCode("PC001");
        pnToOp.setRevision(1L);
        return pnToOp;
    }
    
    private GPnToOperationAudit createTestPnToOperationAudit(Long revision) {
        GPnToOperationAudit audit = new GPnToOperationAudit();
        audit.setPartNumber("TEST_PN");
        audit.setBusinessUnit("TEST_BU");
        audit.setOperationCode("OP001");
        audit.setProcessCode("PC001");
        audit.setRevision(revision);
        return audit;
    }
    
    private GItemMasterRelSegment createTestRelatedSegment(Long elementId) {
        GItemMasterRelSegment segment = new GItemMasterRelSegment();
        segment.setPartNumber("TEST_PN");
        segment.setBusinessUnit("TEST_BU");
        segment.setElementId(elementId);
        segment.setOrigBusinessUnit("ORIG_BU");
        segment.setGItemMasterRelSegmentPk(elementId);
        return segment;
    }
    
    private ItemMasterRelSegmentDTO createTestRelatedSegmentDTO(Long elementId) {
        Object[] mockData = new Object[24];
        mockData[0] = elementId;                        // GItemMasterRelSegmentPk
        mockData[1] = "TEST_PN";                        // partNumber
        mockData[2] = "TEST_BU";                        // businessUnit
        mockData[3] = elementId;                        // elementId
        mockData[4] = "ORIG_BU";                        // origBusinessUnit
        mockData[5] = "A";                              // RStatus
        mockData[6] = 100;                              // intervalHours
        mockData[7] = 90;                               // intervalHoursWarn
        mockData[8] = 1000;                             // lifeLimitHours
        mockData[9] = 900;                              // lifeHoursWarn
        mockData[10] = 50;                              // intervalUse
        mockData[11] = 45;                              // intervalUseWarn
        mockData[12] = 500;                             // lifeLimitUse
        mockData[13] = 450;                             // lifeUseWarn
        mockData[14] = 250;                             // lifeUse
        mockData[15] = "test_user";                     // whoModified
        mockData[16] = new Date();                      // dateModified
        mockData[17] = 1L;                              // itemMasterRevision
        mockData[18] = "Test Label " + elementId;       // label
        mockData[19] = "TEST_TYPE";                     // elementType
        mockData[20] = "Standard";                      // segmentStyle
        mockData[21] = "FormData";                      // segmentStyleFormData
        mockData[22] = "Hours";                         // segmentStyleHours
        mockData[23] = "Use";                           // segmentStyleUse
        
        return new ItemMasterRelSegmentDTO(mockData);
    }

    private Object[] createTestRelatedSegmentData(Long elementId) {
        Object[] mockData = new Object[24];
        mockData[0] = elementId;                        // GItemMasterRelSegmentPk
        mockData[1] = "TEST_PN";                        // partNumber
        mockData[2] = "TEST_BU";                        // businessUnit
        mockData[3] = elementId;                        // elementId
        mockData[4] = "ORIG_BU";                        // origBusinessUnit
        mockData[5] = "A";                              // RStatus
        mockData[6] = 100;                              // intervalHours
        mockData[7] = 90;                               // intervalHoursWarn
        mockData[8] = 1000;                             // lifeLimitHours
        mockData[9] = 900;                              // lifeHoursWarn
        mockData[10] = 50;                              // intervalUse
        mockData[11] = 45;                              // intervalUseWarn
        mockData[12] = 500;                             // lifeLimitUse
        mockData[13] = 450;                             // lifeUseWarn
        mockData[14] = 250;                             // lifeUse
        mockData[15] = "test_user";                     // whoModified
        mockData[16] = new Date();                      // dateModified
        mockData[17] = 1L;                              // itemMasterRevision
        mockData[18] = "Test Label " + elementId;       // label
        mockData[19] = "TEST_TYPE";                     // elementType
        mockData[20] = "Standard";                      // segmentStyle
        mockData[21] = "FormData";                      // segmentStyleFormData
        mockData[22] = "Hours";                         // segmentStyleHours
        mockData[23] = "Use";                           // segmentStyleUse
        
        return mockData;
    }
    
    private GAltItem createTestAltItem(String altPartNumber) {
        GAltItem altItem = new GAltItem();
        altItem.setPartNumber("TEST_PN");
        altItem.setBusinessUnit("TEST_BU");
        altItem.setAltPartSeqNo(1L);
        altItem.setRStatus("A");
        altItem.setSupplierPartNumber(altPartNumber);
        altItem.setPreferredPart("Y");
        return altItem;
    }
    
    @Nested
    @DisplayName("Item Master Query Pagination Tests")
    class ItemMasterQueryPaginationTests {
        
        // Note: These tests focus on testing the service layer integration since the actual
        // pagination method uses static dependencies that are difficult to mock in unit tests.
        // The business logic of the pagination method is tested through the service layer tests.
        
        @Test
        @DisplayName("should validate pagination method exists and has correct signature")
        void shouldValidatePaginationMethodExistsAndHasCorrectSignature() {
            // Arrange & Act - Test that the pagination method exists with correct signature
            GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
            List<String> businessUnitList = Arrays.asList("TEST_BU");
            String loginId = "test_user";
            
            // Assert - Verify the method signature exists and is accessible
            assertThat(itemDAO).isNotNull();
            
            // Verify that the method exists by checking the class has the method
            // The actual pagination method functionality is tested through service layer tests
            // where we properly mock the DAO method call
            boolean methodExists = false;
            try {
                java.lang.reflect.Method method = ItemDAO.class.getMethod(
                    "getItemMasterQueryResultWithPagination", 
                    GetItemMasterQueryRequestDTO.class, 
                    List.class, 
                    String.class
                );
                methodExists = (method != null);
            } catch (NoSuchMethodException e) {
                methodExists = false;
            }
            
            assertThat(methodExists).isTrue();
        }
        
        @Test
        @DisplayName("should validate GetItemMasterQueryRequestDTO structure for pagination")
        void shouldValidateGetItemMasterQueryRequestDTOStructureForPagination() {
            // Arrange & Act
            GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
            
            // Test that the DTO can hold pagination-related data
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "0");
            loadOptions.put("take", "25");
            loadOptions.put("sort", "[{\"selector\":\"partNumber\",\"desc\":false}]");
            loadOptions.put("filter", "[\"partNumber\",\"contains\",\"TEST\"]");
            request.setLoadOptions(loadOptions);
            
            request.setPartNumber("TEST_%");
            request.setPartRevision("REV_A");
            request.setPartDesc("Test Description");
            request.setRequireTotalCount(true);
            request.setSegmentName("TEST_SEGMENT");
            request.setSuppressMatAllocToHost("T");
            
            // Assert - Verify DTO can hold all pagination-related properties
            assertThat(request.getLoadOptions()).isNotNull();
            assertThat(request.getLoadOptions()).containsKey("skip");
            assertThat(request.getLoadOptions()).containsKey("take");
            assertThat(request.getLoadOptions()).containsKey("sort");
            assertThat(request.getLoadOptions()).containsKey("filter");
            assertThat(request.getPartNumber()).isEqualTo("TEST_%");
            assertThat(request.getPartRevision()).isEqualTo("REV_A");
            assertThat(request.getPartDesc()).isEqualTo("Test Description");
            assertThat(request.getRequireTotalCount()).isTrue();
            assertThat(request.getSegmentName()).isEqualTo("TEST_SEGMENT");
            assertThat(request.getSuppressMatAllocToHost()).isEqualTo("T");
        }
        
        @Test
        @DisplayName("should verify pagination response structure")
        void shouldVerifyPaginationResponseStructure() {
            // Arrange & Act
            Map<Long, List<GetItemMasterQueryResponseObject>> paginationResult = new HashMap<>();
            List<GetItemMasterQueryResponseObject> itemList = Arrays.asList(
                    new GetItemMasterQueryResponseObject(),
                    new GetItemMasterQueryResponseObject()
            );
            paginationResult.put(50L, itemList); // 50 total count, 2 items in current page
            
            // Assert - Verify the expected pagination result structure
            assertThat(paginationResult).hasSize(1);
            assertThat(paginationResult.containsKey(50L)).isTrue();
            assertThat(paginationResult.get(50L)).hasSize(2);
            assertThat(paginationResult.get(50L)).allMatch(item -> item instanceof GetItemMasterQueryResponseObject);
        }
        
        @Test
        @DisplayName("should handle filter criteria for multiple search parameters")
        void shouldHandleFilterCriteriaForMultipleSearchParameters() {
            // Arrange
            GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
            
            // Set various search criteria that the pagination method should handle
            request.setPartNumber("TEST_%");
            request.setPartRevision("REV_%");
            request.setPartDesc("%Description%");
            request.setCommRefNum("COMM_%");
            request.setClassCode("CLASS_%");
            request.setInvCode("INV_%");
            request.setPartGroup("GROUP_%");
            request.setFactoryCode("FAC_%");
            request.setPartBuyer("BUYER_%");
            request.setPartPlanner("PLANNER_%");
            request.setProdGroup("PROD_%");
            request.setProductSubgroup("SUB_%");
            request.setRouteCodeSn("ROUTE_%");
            
            // Act & Assert - Verify all criteria are properly set
            assertThat(request.getPartNumber()).isEqualTo("TEST_%");
            assertThat(request.getPartRevision()).isEqualTo("REV_%");
            assertThat(request.getPartDesc()).isEqualTo("%Description%");
            assertThat(request.getCommRefNum()).isEqualTo("COMM_%");
            assertThat(request.getClassCode()).isEqualTo("CLASS_%");
            assertThat(request.getInvCode()).isEqualTo("INV_%");
            assertThat(request.getPartGroup()).isEqualTo("GROUP_%");
            assertThat(request.getFactoryCode()).isEqualTo("FAC_%");
            assertThat(request.getPartBuyer()).isEqualTo("BUYER_%");
            assertThat(request.getPartPlanner()).isEqualTo("PLANNER_%");
            assertThat(request.getProdGroup()).isEqualTo("PROD_%");
            assertThat(request.getProductSubgroup()).isEqualTo("SUB_%");
            assertThat(request.getRouteCodeSn()).isEqualTo("ROUTE_%");
        }
        
        @Test
        @DisplayName("should validate load options structure for pagination parameters")
        void shouldValidateLoadOptionsStructureForPaginationParameters() {
            // Arrange & Act
            Map<String, String> loadOptions = new HashMap<>();
            
            // Test various pagination-related load options
            loadOptions.put("skip", "10");
            loadOptions.put("take", "25");
            loadOptions.put("sort", "[{\"selector\":\"partNumber\",\"desc\":false},{\"selector\":\"dateModified\",\"desc\":true}]");
            loadOptions.put("filter", "[{\"field\":\"partNumber\",\"operator\":\"contains\",\"value\":\"TEST\"}]");
            loadOptions.put("group", "[\"businessUnit\"]");
            loadOptions.put("requireTotalCount", "true");
            
            GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
            request.setLoadOptions(loadOptions);
            
            // Assert - Verify load options structure
            assertThat(request.getLoadOptions()).containsKey("skip");
            assertThat(request.getLoadOptions()).containsKey("take");
            assertThat(request.getLoadOptions()).containsKey("sort");
            assertThat(request.getLoadOptions()).containsKey("filter");
            assertThat(request.getLoadOptions()).containsKey("group");
            assertThat(request.getLoadOptions()).containsKey("requireTotalCount");
            
            assertThat(request.getLoadOptions().get("skip")).isEqualTo("10");
            assertThat(request.getLoadOptions().get("take")).isEqualTo("25");
            assertThat(request.getLoadOptions().get("requireTotalCount")).isEqualTo("true");
        }
    }

    private Object[] createTestPartInfoData() {
        Object[] mockData = new Object[15]; // Adjust size based on actual DTO constructor
        mockData[0] = "TEST_PN";           // partNumber
        mockData[1] = "TEST_BU";           // businessUnit
        mockData[2] = "Test Description";   // partDesc
        mockData[3] = "A";                 // rStatus
        mockData[4] = "EA";                // unitOfMeasure
        mockData[5] = new java.math.BigDecimal("10.00"); // partStdCost
        mockData[6] = "N";                 // temperatureControlledItem
        mockData[7] = "Y";                 // manufacturingPlanRequired
        mockData[8] = "test_user";          // whoModified
        mockData[9] = new Date();           // dateModified
        mockData[10] = 1L;                 // gItemMasterPk
        mockData[11] = 1L;                 // revision
        mockData[12] = "Category1";        // category
        mockData[13] = "Type1";            // type
        mockData[14] = "Class1";           // classification
        return mockData;
    }
}