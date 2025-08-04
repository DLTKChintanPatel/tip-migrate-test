package com.tiptech.tipqaservices.dto;

import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

/**
 * Unit tests for AllCombineAttachmentRequestDTO
 * for the "Carry Over Attachments when Auto-Generating NC" feature (ticket 2195200).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("AllCombineAttachmentRequestDTO Tests")
class AllCombineAttachmentRequestDTOTest extends BaseServiceTest {

    private AllCombineAttachmentRequestDTO dto;

    @BeforeEach
    void setUp() {
        dto = new AllCombineAttachmentRequestDTO();
    }

    @Nested
    @DisplayName("Constructor and Basic Operations")
    class ConstructorAndBasicOperations {

        @Test
        @DisplayName("should create instance with null allAttachListToCombine by default")
        void shouldCreateInstanceWithNullAllAttachListToCombineByDefault() {
            // Act
            AllCombineAttachmentRequestDTO newDto = new AllCombineAttachmentRequestDTO();
            
            // Assert
            assertNotNull(newDto, "DTO instance should not be null");
            assertNull(newDto.getAllAttachListToCombine(), "allAttachListToCombine should be null by default");
        }

        @Test
        @DisplayName("should allow setting and getting allAttachListToCombine")
        void shouldAllowSettingAndGettingAllAttachListToCombine() {
            // Arrange
            List<CombineAttachmentRequestDTO> combineList = createTestCombineAttachmentList();
            
            // Act
            dto.setAllAttachListToCombine(combineList);
            List<CombineAttachmentRequestDTO> result = dto.getAllAttachListToCombine();
            
            // Assert
            assertNotNull(result, "Retrieved list should not be null");
            assertEquals(2, result.size(), "List should contain 2 elements");
            assertSame(combineList, result, "Should return the same list instance");
        }

        @Test
        @DisplayName("should handle null allAttachListToCombine")
        void shouldHandleNullAllAttachListToCombine() {
            // Act
            dto.setAllAttachListToCombine(null);
            List<CombineAttachmentRequestDTO> result = dto.getAllAttachListToCombine();
            
            // Assert
            assertNull(result, "Should allow setting null allAttachListToCombine");
        }

        @Test
        @DisplayName("should handle empty allAttachListToCombine")
        void shouldHandleEmptyAllAttachListToCombine() {
            // Arrange
            List<CombineAttachmentRequestDTO> emptyList = new ArrayList<>();
            
            // Act
            dto.setAllAttachListToCombine(emptyList);
            List<CombineAttachmentRequestDTO> result = dto.getAllAttachListToCombine();
            
            // Assert
            assertNotNull(result, "Retrieved list should not be null");
            assertTrue(result.isEmpty(), "List should be empty");
            assertSame(emptyList, result, "Should return the same list instance");
        }
    }

    @Nested
    @DisplayName("Business Logic Scenarios")
    class BusinessLogicScenarios {

        @Test
        @DisplayName("should support AM to CA attachment combination scenario")
        void shouldSupportAmToCaAttachmentCombinationScenario() {
            // Arrange
            CombineAttachmentRequestDTO amToCa = createAmToCaCombineRequest();
            List<CombineAttachmentRequestDTO> combineList = Arrays.asList(amToCa);
            
            // Act
            dto.setAllAttachListToCombine(combineList);
            
            // Assert
            assertNotNull(dto.getAllAttachListToCombine(), "Combine list should not be null");
            assertEquals(1, dto.getAllAttachListToCombine().size(), "Should contain 1 combine request");
            
            CombineAttachmentRequestDTO retrieved = dto.getAllAttachListToCombine().get(0);
            assertEquals("CA", retrieved.getDestModuleType(), "Destination should be CA module");
            assertEquals("BU001", retrieved.getDestBusinessUnit(), "Business unit should match");
            assertNotNull(retrieved.getAttachListToCombine(), "Attachment list should not be null");
            assertEquals(2, retrieved.getAttachListToCombine().size(), "Should contain 2 AM attachments");
        }

        @Test
        @DisplayName("should support IP/RI to NC attachment combination scenario")
        void shouldSupportIpRiToNcAttachmentCombinationScenario() {
            // Arrange
            CombineAttachmentRequestDTO ipToNc = createIpToNcCombineRequest();
            CombineAttachmentRequestDTO riToNc = createRiToNcCombineRequest();
            List<CombineAttachmentRequestDTO> combineList = Arrays.asList(ipToNc, riToNc);
            
            // Act
            dto.setAllAttachListToCombine(combineList);
            
            // Assert
            assertNotNull(dto.getAllAttachListToCombine(), "Combine list should not be null");
            assertEquals(2, dto.getAllAttachListToCombine().size(), "Should contain 2 combine requests");
            
            // Verify IP to NC
            CombineAttachmentRequestDTO ipResult = dto.getAllAttachListToCombine().get(0);
            assertEquals("NC", ipResult.getDestModuleType(), "First destination should be NC module");
            assertEquals("IP", ipResult.getAttachListToCombine().get(0).getModuleType(), "Source should be IP");
            
            // Verify RI to NC
            CombineAttachmentRequestDTO riResult = dto.getAllAttachListToCombine().get(1);
            assertEquals("NC", riResult.getDestModuleType(), "Second destination should be NC module");
            assertEquals("RI", riResult.getAttachListToCombine().get(0).getModuleType(), "Source should be RI");
        }

        @Test
        @DisplayName("should support multiple attachment groups from same source module")
        void shouldSupportMultipleAttachmentGroupsFromSameSourceModule() {
            // Arrange
            CombineAttachmentRequestDTO multipleAmToCa = createMultipleAmToCaCombineRequest();
            List<CombineAttachmentRequestDTO> combineList = Arrays.asList(multipleAmToCa);
            
            // Act
            dto.setAllAttachListToCombine(combineList);
            
            // Assert
            CombineAttachmentRequestDTO retrieved = dto.getAllAttachListToCombine().get(0);
            assertEquals(3, retrieved.getAttachListToCombine().size(), "Should contain 3 AM attachment groups");
            
            // Verify all are from AM module
            for (AttachmentRequestDTO attachment : retrieved.getAttachListToCombine()) {
                assertEquals("AM", attachment.getModuleType(), "All attachments should be from AM module");
                assertEquals("BU001", attachment.getBusinessUnit(), "All should be from same business unit");
            }
        }

        @Test
        @DisplayName("should support cross-business-unit attachment combination")
        void shouldSupportCrossBusinessUnitAttachmentCombination() {
            // Arrange
            CombineAttachmentRequestDTO crossBuCombine = createCrossBusinessUnitCombineRequest();
            List<CombineAttachmentRequestDTO> combineList = Arrays.asList(crossBuCombine);
            
            // Act
            dto.setAllAttachListToCombine(combineList);
            
            // Assert
            CombineAttachmentRequestDTO retrieved = dto.getAllAttachListToCombine().get(0);
            assertEquals("BU002", retrieved.getDestBusinessUnit(), "Destination should be BU002");
            assertEquals("BU001", retrieved.getAttachListToCombine().get(0).getBusinessUnit(), "Source should be BU001");
            
            // Verify cross-business-unit scenario is properly configured
            assertNotEquals(retrieved.getDestBusinessUnit(), 
                          retrieved.getAttachListToCombine().get(0).getBusinessUnit(),
                          "Source and destination business units should be different");
        }
    }

    @Nested
    @DisplayName("Edge Cases and Validation")
    class EdgeCasesAndValidation {

        @Test
        @DisplayName("should handle list modification after setting")
        void shouldHandleListModificationAfterSetting() {
            // Arrange
            List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
            combineList.add(createAmToCaCombineRequest());
            dto.setAllAttachListToCombine(combineList);
            
            // Act - Modify the original list
            combineList.add(createIpToNcCombineRequest());
            
            // Assert - DTO should reflect the change (since it's the same reference)
            assertEquals(2, dto.getAllAttachListToCombine().size(), 
                        "DTO should reflect changes to the original list");
        }

        @Test
        @DisplayName("should handle very large attachment combination lists")
        void shouldHandleVeryLargeAttachmentCombinationLists() {
            // Arrange
            List<CombineAttachmentRequestDTO> largeList = new ArrayList<>();
            for (int i = 0; i < 100; i++) {
                CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
                combineRequest.setDestModuleType("NC");
                combineRequest.setDestBusinessUnit("BU" + String.format("%03d", i));
                
                List<AttachmentRequestDTO> attachList = new ArrayList<>();
                AttachmentRequestDTO attachment = new AttachmentRequestDTO();
                attachment.setModuleType("AM");
                attachment.setAttachmentGrp(1000L + i);
                attachment.setBusinessUnit("BU" + String.format("%03d", i));
                attachList.add(attachment);
                
                combineRequest.setAttachListToCombine(attachList);
                largeList.add(combineRequest);
            }
            
            // Act
            dto.setAllAttachListToCombine(largeList);
            
            // Assert
            assertNotNull(dto.getAllAttachListToCombine(), "Large list should be handled properly");
            assertEquals(100, dto.getAllAttachListToCombine().size(), "Should contain all 100 elements");
        }
    }

    // Helper methods to create test data

    private List<CombineAttachmentRequestDTO> createTestCombineAttachmentList() {
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        combineList.add(createAmToCaCombineRequest());
        combineList.add(createIpToNcCombineRequest());
        return combineList;
    }

    private CombineAttachmentRequestDTO createAmToCaCombineRequest() {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType("CA");
        combineRequest.setDestBusinessUnit("BU001");
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        
        AttachmentRequestDTO am1 = new AttachmentRequestDTO();
        am1.setModuleType("AM");
        am1.setAttachmentGrp(1001L);
        am1.setBusinessUnit("BU001");
        attachList.add(am1);
        
        AttachmentRequestDTO am2 = new AttachmentRequestDTO();
        am2.setModuleType("AM");
        am2.setAttachmentGrp(1002L);
        am2.setBusinessUnit("BU001");
        attachList.add(am2);
        
        combineRequest.setAttachListToCombine(attachList);
        return combineRequest;
    }

    private CombineAttachmentRequestDTO createIpToNcCombineRequest() {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType("NC");
        combineRequest.setDestBusinessUnit("BU002");
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        AttachmentRequestDTO ip = new AttachmentRequestDTO();
        ip.setModuleType("IP");
        ip.setAttachmentGrp(2001L);
        ip.setBusinessUnit("BU002");
        attachList.add(ip);
        
        combineRequest.setAttachListToCombine(attachList);
        return combineRequest;
    }

    private CombineAttachmentRequestDTO createRiToNcCombineRequest() {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType("NC");
        combineRequest.setDestBusinessUnit("BU002");
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        AttachmentRequestDTO ri = new AttachmentRequestDTO();
        ri.setModuleType("RI");
        ri.setAttachmentGrp(2002L);
        ri.setBusinessUnit("BU002");
        attachList.add(ri);
        
        combineRequest.setAttachListToCombine(attachList);
        return combineRequest;
    }

    private CombineAttachmentRequestDTO createMultipleAmToCaCombineRequest() {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType("CA");
        combineRequest.setDestBusinessUnit("BU001");
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        
        for (int i = 1; i <= 3; i++) {
            AttachmentRequestDTO am = new AttachmentRequestDTO();
            am.setModuleType("AM");
            am.setAttachmentGrp(3000L + i);
            am.setBusinessUnit("BU001");
            attachList.add(am);
        }
        
        combineRequest.setAttachListToCombine(attachList);
        return combineRequest;
    }

    private CombineAttachmentRequestDTO createCrossBusinessUnitCombineRequest() {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType("CA");
        combineRequest.setDestBusinessUnit("BU002");
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        AttachmentRequestDTO am = new AttachmentRequestDTO();
        am.setModuleType("AM");
        am.setAttachmentGrp(4001L);
        am.setBusinessUnit("BU001"); // Different from destination BU
        attachList.add(am);
        
        combineRequest.setAttachListToCombine(attachList);
        return combineRequest;
    }
}