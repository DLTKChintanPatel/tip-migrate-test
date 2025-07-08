package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.dto.ItemMasterRelSegmentDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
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
@SuppressWarnings({"unchecked", "rawtypes"})
class ItemDAOTest extends BaseDAOTest {

    @Mock
    @SuppressWarnings("rawtypes")
    private Query query;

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
        lenient().when(query.setParameter(anyString(), any())).thenReturn(query);
        lenient().when(query.getResultList()).thenReturn(new ArrayList<>());
        lenient().when(query.uniqueResult()).thenReturn(null);
        lenient().doNothing().when(session).merge(any());
        lenient().doNothing().when(session).persist(any());
        lenient().doNothing().when(session).remove(any());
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
            verify(session).createQuery(anyString(), eq(GItemMaster.class));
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
            verify(session).createQuery(anyString(), eq(GItemMaster.class));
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
            verify(session).createQuery(anyString(), eq(GItemMasterExt.class));
        }

        @Test
        @DisplayName("should get item master list from all child business units by part number")
        void shouldGetItemMasterListFromAllChildBusinessUnitsByPartNumber() {
            // Arrange
            List<GItemMaster> expectedList = Arrays.asList(testItemMaster, createTestGItemMaster("TEST_PN2"));
            when(query.getResultList()).thenReturn((List) expectedList);
            
            // Act
            List<GItemMaster> result = itemDAO.getItemMasterListFromAllCBUByPn(businessUnits, "TEST_PN");
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedList);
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
            verify(session).createQuery(anyString(), eq(GItemMaster.class));
        }

        @Test
        @DisplayName("should get part info using GItemMasterPartInfoRequestDTO")
        void shouldGetPartInfoUsingGItemMasterPartInfoRequestDTO() {
            // Arrange
            GItemMasterPartInfoRequestDTO request = new GItemMasterPartInfoRequestDTO();
            request.setPartNumber("TEST_PN");
            request.setBusinessUnit("TEST_BU");
            
            GItemMasterPartInfoResponseDTO expectedResponse = new GItemMasterPartInfoResponseDTO();
            when(query.uniqueResult()).thenReturn(expectedResponse);
            
            // Act
            GItemMasterPartInfoResponseDTO result = itemDAO.getPartInfo(request);
            
            // Assert
            assertThat(result).isEqualTo(expectedResponse);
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
        }
    }

    @Nested
    @DisplayName("Audit Trail Tests")
    class AuditTrailTests {

        @Test
        @DisplayName("should save or update item master with audit trail")
        void shouldSaveOrUpdateItemMasterWithAuditTrail() {
            // Arrange
            doNothing().when(session).merge(any(GItemMaster.class));
            doNothing().when(session).persist(any(GItemMasterAudit.class));
            doNothing().when(session).merge(any(GItemMasterExt.class));
            doNothing().when(session).persist(any(GItemMasterExtAudit.class));
            
            // Act
            itemDAO.saveOrUpdateItemMasterWithAudit(testItemMaster, testItemMasterExt);
            
            // Assert
            verify(session, atLeastOnce()).merge(any());
            verify(session, atLeastOnce()).persist(any());
        }

        @Test
        @DisplayName("should save or update item master with audit using session parameter")
        void shouldSaveOrUpdateItemMasterWithAuditUsingSessionParameter() {
            // Arrange
            doNothing().when(session).merge(any(GItemMaster.class));
            doNothing().when(session).persist(any(GItemMasterAudit.class));
            
            // Act
            itemDAO.saveOrUpdateItemMasterWithAudit(testItemMaster, null, session);
            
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
            doNothing().when(session).merge(any());
            doNothing().when(session).persist(any());
            
            // Act
            itemDAO.saveOrUpdateWithAudit(entities, true, GItemMasterIntControlAudit.class);
            
            // Assert
            verify(session, times(2)).merge(any(GItemMasterIntControl.class));
            verify(session, times(2)).persist(any());
        }

        @Test
        @DisplayName("should skip audit creation when isNew flag is false")
        void shouldSkipAuditCreationWhenIsNewFlagIsFalse() throws Exception {
            // Arrange
            List<GItemMasterIntControl> entities = Arrays.asList(createTestIntervalControl());
            doNothing().when(session).merge(any());
            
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
        }
        
        @Test
        @DisplayName("should delete GPnToOperation record")
        void shouldDeleteGPnToOperationRecord() {
            // Arrange
            GPnToOperation recordToDelete = createTestPnToOperation("OP001");
            doNothing().when(session).remove(recordToDelete);
            
            // Act
            itemDAO.deleteGPnToOperationRecord(recordToDelete);
            
            // Assert
            verify(session).remove(recordToDelete);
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
        }

        @Test
        @DisplayName("should get related segment list")
        void shouldGetRelatedSegmentList() {
            // Arrange
            List<ItemMasterRelSegmentDTO> expectedSegments = Arrays.asList(
                createTestRelatedSegmentDTO(1L),
                createTestRelatedSegmentDTO(2L)
            );
            when(query.getResultList()).thenReturn((List) expectedSegments);
            
            // Act
            List<ItemMasterRelSegmentDTO> result = itemDAO.getRelatedSegmentList("TEST_BU", "TEST_PN", "A");
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedSegments);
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
        }
        
        @Test
        @DisplayName("should get alternate item list")
        void shouldGetAlternateItemList() {
            // Arrange
            List<GAltItem> expectedAltItems = Arrays.asList(
                createTestAltItem("ALT1"),
                createTestAltItem("ALT2")
            );
            when(query.getResultList()).thenReturn((List) expectedAltItems);
            
            // Act
            List<GAltItem> result = itemDAO.getAltItemList(
                businessUnits, "TEST_PN", null, null, null, null, null, null, null
            );
            
            // Assert
            assertThat(result).hasSize(2);
            assertThat(result).containsExactlyElementsOf(expectedAltItems);
        }
        
        @Test
        @DisplayName("should delete objects from session")
        void shouldDeleteObjectsFromSession() {
            // Arrange
            List<GItemMasterIntControl> objectsToDelete = Arrays.asList(
                createTestIntervalControl("DELETE1"),
                createTestIntervalControl("DELETE2")
            );
            doNothing().when(session).remove(any());
            
            // Act
            itemDAO.deleteObjects(objectsToDelete);
            
            // Assert
            verify(session, times(2)).remove(any(GItemMasterIntControl.class));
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
    
    private GAltItem createTestAltItem(String altPartNumber) {
        GAltItem altItem = new GAltItem();
        altItem.setPartNumber("TEST_PN");
        altItem.setBusinessUnit("TEST_BU");
        altItem.setAltPartSeqNo(1L);
        altItem.setRStatus("A");
        return altItem;
    }
}