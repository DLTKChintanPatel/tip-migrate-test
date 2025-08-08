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
import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import com.tiptech.tipqaservices.test.BaseServiceTest;

/**
 * Unit tests for CombineAttachmentRequestDTO
 * for the "Carry Over Attachments when Auto-Generating NC" feature (ticket 2195200).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("CombineAttachmentRequestDTO Tests")
class CombineAttachmentRequestDTOTest extends BaseServiceTest {

    private CombineAttachmentRequestDTO dto;

    @BeforeEach
    void setUp() {
        dto = new CombineAttachmentRequestDTO();
    }

    @Nested
    @DisplayName("Constructor and Interface Implementation")
    class ConstructorAndInterfaceImplementation {

        @Test
        @DisplayName("should create instance with null properties by default")
        void shouldCreateInstanceWithNullPropertiesByDefault() {
            // Act
            CombineAttachmentRequestDTO newDto = new CombineAttachmentRequestDTO();
            
            // Assert
            assertNotNull(newDto, "DTO instance should not be null");
            assertNull(newDto.getAttachListToCombine(), "attachListToCombine should be null by default");
            assertNull(newDto.getDestBusinessUnit(), "destBusinessUnit should be null by default");
            assertNull(newDto.getDestModuleType(), "destModuleType should be null by default");
        }

        @Test
        @DisplayName("should implement TipQADataModelIF interface")
        void shouldImplementTipQADataModelIFInterface() {
            // Assert
            assertTrue(dto instanceof TipQADataModelIF, "DTO should implement TipQADataModelIF interface");
        }
    }

    @Nested
    @DisplayName("AttachListToCombine Property Tests")
    class AttachListToCombinePropertyTests {

        @Test
        @DisplayName("should allow setting and getting attachListToCombine")
        void shouldAllowSettingAndGettingAttachListToCombine() {
            // Arrange
            List<AttachmentRequestDTO> attachList = createTestAttachmentList();
            
            // Act
            dto.setAttachListToCombine(attachList);
            List<AttachmentRequestDTO> result = dto.getAttachListToCombine();
            
            // Assert
            assertNotNull(result, "Retrieved list should not be null");
            assertEquals(2, result.size(), "List should contain 2 elements");
            assertSame(attachList, result, "Should return the same list instance");
        }

        @Test
        @DisplayName("should handle null attachListToCombine")
        void shouldHandleNullAttachListToCombine() {
            // Act
            dto.setAttachListToCombine(null);
            List<AttachmentRequestDTO> result = dto.getAttachListToCombine();
            
            // Assert
            assertNull(result, "Should allow setting null attachListToCombine");
        }

        @Test
        @DisplayName("should handle empty attachListToCombine")
        void shouldHandleEmptyAttachListToCombine() {
            // Arrange
            List<AttachmentRequestDTO> emptyList = new ArrayList<>();
            
            // Act
            dto.setAttachListToCombine(emptyList);
            List<AttachmentRequestDTO> result = dto.getAttachListToCombine();
            
            // Assert
            assertNotNull(result, "Retrieved list should not be null");
            assertTrue(result.isEmpty(), "List should be empty");
            assertSame(emptyList, result, "Should return the same list instance");
        }

        @Test
        @DisplayName("should handle attachListToCombine with multiple attachments")
        void shouldHandleAttachListToCombineWithMultipleAttachments() {
            // Arrange
            List<AttachmentRequestDTO> multipleAttachments = createMultipleAttachmentList();
            
            // Act
            dto.setAttachListToCombine(multipleAttachments);
            
            // Assert
            assertEquals(5, dto.getAttachListToCombine().size(), "Should contain 5 attachments");
            
            // Verify all attachments are properly set
            for (int i = 0; i < 5; i++) {
                AttachmentRequestDTO attachment = dto.getAttachListToCombine().get(i);
                assertEquals("AM", attachment.getModuleType(), "All should be AM modules");
                assertEquals(1000L + i, attachment.getAttachmentGrp(), "Attachment groups should increment");
            }
        }
    }

    @Nested
    @DisplayName("DestBusinessUnit Property Tests")
    class DestBusinessUnitPropertyTests {

        @Test
        @DisplayName("should allow setting and getting destBusinessUnit")
        void shouldAllowSettingAndGettingDestBusinessUnit() {
            // Arrange
            String businessUnit = "BU001";
            
            // Act
            dto.setDestBusinessUnit(businessUnit);
            String result = dto.getDestBusinessUnit();
            
            // Assert
            assertEquals(businessUnit, result, "Should return the same business unit");
        }

        @Test
        @DisplayName("should handle null destBusinessUnit")
        void shouldHandleNullDestBusinessUnit() {
            // Act
            dto.setDestBusinessUnit(null);
            String result = dto.getDestBusinessUnit();
            
            // Assert
            assertNull(result, "Should allow setting null destBusinessUnit");
        }

        @Test
        @DisplayName("should handle empty destBusinessUnit")
        void shouldHandleEmptyDestBusinessUnit() {
            // Act
            dto.setDestBusinessUnit("");
            String result = dto.getDestBusinessUnit();
            
            // Assert
            assertEquals("", result, "Should handle empty string destBusinessUnit");
        }

        @Test
        @DisplayName("should handle destBusinessUnit with special characters")
        void shouldHandleDestBusinessUnitWithSpecialCharacters() {
            // Arrange
            String specialBu = "BU-001_TEST";
            
            // Act
            dto.setDestBusinessUnit(specialBu);
            
            // Assert
            assertEquals(specialBu, dto.getDestBusinessUnit(), "Should handle business unit with special characters");
        }
    }

    @Nested
    @DisplayName("DestModuleType Property Tests")
    class DestModuleTypePropertyTests {

        @Test
        @DisplayName("should allow setting and getting destModuleType")
        void shouldAllowSettingAndGettingDestModuleType() {
            // Arrange
            String moduleType = "CA";
            
            // Act
            dto.setDestModuleType(moduleType);
            String result = dto.getDestModuleType();
            
            // Assert
            assertEquals(moduleType, result, "Should return the same module type");
        }

        @Test
        @DisplayName("should handle null destModuleType")
        void shouldHandleNullDestModuleType() {
            // Act
            dto.setDestModuleType(null);
            String result = dto.getDestModuleType();
            
            // Assert
            assertNull(result, "Should allow setting null destModuleType");
        }

        @Test
        @DisplayName("should handle all valid destination module types")
        void shouldHandleAllValidDestinationModuleTypes() {
            // Arrange
            String[] validModules = {"CA", "NC", "AM", "IP", "RI"};
            
            // Act & Assert
            for (String moduleType : validModules) {
                dto.setDestModuleType(moduleType);
                assertEquals(moduleType, dto.getDestModuleType(), 
                           "Should handle " + moduleType + " module type");
            }
        }
    }

    @Nested
    @DisplayName("Business Logic Scenarios")
    class BusinessLogicScenarios {

        @Test
        @DisplayName("should support AM to CA attachment carry-over scenario")
        void shouldSupportAmToCaAttachmentCarryOverScenario() {
            // Arrange
            dto.setDestModuleType("CA");
            dto.setDestBusinessUnit("BU001");
            
            List<AttachmentRequestDTO> amAttachments = Arrays.asList(
                createAttachmentRequest("AM", 1001L, "BU001"),
                createAttachmentRequest("AM", 1002L, "BU001")
            );
            dto.setAttachListToCombine(amAttachments);
            
            // Assert
            assertEquals("CA", dto.getDestModuleType(), "Destination should be CA module");
            assertEquals("BU001", dto.getDestBusinessUnit(), "Business unit should match");
            assertEquals(2, dto.getAttachListToCombine().size(), "Should contain 2 AM attachments");
            
            // Verify all source attachments are from AM
            for (AttachmentRequestDTO attachment : dto.getAttachListToCombine()) {
                assertEquals("AM", attachment.getModuleType(), "All sources should be AM");
                assertEquals("BU001", attachment.getBusinessUnit(), "All should be from same BU");
            }
        }

        @Test
        @DisplayName("should support IP to NC attachment carry-over scenario")
        void shouldSupportIpToNcAttachmentCarryOverScenario() {
            // Arrange
            dto.setDestModuleType("NC");
            dto.setDestBusinessUnit("BU002");
            
            List<AttachmentRequestDTO> ipAttachments = Arrays.asList(
                createAttachmentRequest("IP", 2001L, "BU002")
            );
            dto.setAttachListToCombine(ipAttachments);
            
            // Assert
            assertEquals("NC", dto.getDestModuleType(), "Destination should be NC module");
            assertEquals("BU002", dto.getDestBusinessUnit(), "Business unit should match");
            assertEquals(1, dto.getAttachListToCombine().size(), "Should contain 1 IP attachment");
            assertEquals("IP", dto.getAttachListToCombine().get(0).getModuleType(), "Source should be IP");
        }

        @Test
        @DisplayName("should support RI to NC attachment carry-over scenario")
        void shouldSupportRiToNcAttachmentCarryOverScenario() {
            // Arrange
            dto.setDestModuleType("NC");
            dto.setDestBusinessUnit("BU003");
            
            List<AttachmentRequestDTO> riAttachments = Arrays.asList(
                createAttachmentRequest("RI", 3001L, "BU003")
            );
            dto.setAttachListToCombine(riAttachments);
            
            // Assert
            assertEquals("NC", dto.getDestModuleType(), "Destination should be NC module");
            assertEquals("RI", dto.getAttachListToCombine().get(0).getModuleType(), "Source should be RI");
        }

        @Test
        @DisplayName("should support cross-business-unit attachment combining")
        void shouldSupportCrossBusinessUnitAttachmentCombining() {
            // Arrange - Source from BU001, destination to BU002
            dto.setDestModuleType("CA");
            dto.setDestBusinessUnit("BU002");
            
            List<AttachmentRequestDTO> crossBuAttachments = Arrays.asList(
                createAttachmentRequest("AM", 1001L, "BU001")
            );
            dto.setAttachListToCombine(crossBuAttachments);
            
            // Assert
            assertEquals("BU002", dto.getDestBusinessUnit(), "Destination should be BU002");
            assertEquals("BU001", dto.getAttachListToCombine().get(0).getBusinessUnit(), "Source should be BU001");
            
            // Verify cross-business-unit scenario
            assertNotEquals(dto.getDestBusinessUnit(), 
                          dto.getAttachListToCombine().get(0).getBusinessUnit(),
                          "Source and destination business units should be different");
        }

        @Test
        @DisplayName("should support combining multiple attachment groups from same source")
        void shouldSupportCombiningMultipleAttachmentGroupsFromSameSource() {
            // Arrange
            dto.setDestModuleType("CA");
            dto.setDestBusinessUnit("BU001");
            
            List<AttachmentRequestDTO> multipleAmAttachments = Arrays.asList(
                createAttachmentRequest("AM", 1001L, "BU001"),
                createAttachmentRequest("AM", 1002L, "BU001"),
                createAttachmentRequest("AM", 1003L, "BU001"),
                createAttachmentRequest("AM", 1004L, "BU001")
            );
            dto.setAttachListToCombine(multipleAmAttachments);
            
            // Assert
            assertEquals(4, dto.getAttachListToCombine().size(), "Should contain 4 attachment groups");
            
            // Verify all are from same source module and business unit
            for (AttachmentRequestDTO attachment : dto.getAttachListToCombine()) {
                assertEquals("AM", attachment.getModuleType(), "All should be from AM module");
                assertEquals("BU001", attachment.getBusinessUnit(), "All should be from BU001");
            }
        }
    }

    @Nested
    @DisplayName("Edge Cases and Validation")
    class EdgeCasesAndValidation {

        @Test
        @DisplayName("should handle all properties set to null")
        void shouldHandleAllPropertiesSetToNull() {
            // Act
            dto.setAttachListToCombine(null);
            dto.setDestBusinessUnit(null);
            dto.setDestModuleType(null);
            
            // Assert
            assertNull(dto.getAttachListToCombine(), "attachListToCombine should be null");
            assertNull(dto.getDestBusinessUnit(), "destBusinessUnit should be null");
            assertNull(dto.getDestModuleType(), "destModuleType should be null");
        }

        @Test
        @DisplayName("should handle all properties set to valid values")
        void shouldHandleAllPropertiesSetToValidValues() {
            // Arrange
            List<AttachmentRequestDTO> attachments = createTestAttachmentList();
            String businessUnit = "BU001";
            String moduleType = "CA";
            
            // Act
            dto.setAttachListToCombine(attachments);
            dto.setDestBusinessUnit(businessUnit);
            dto.setDestModuleType(moduleType);
            
            // Assert
            assertNotNull(dto.getAttachListToCombine(), "attachListToCombine should not be null");
            assertEquals(businessUnit, dto.getDestBusinessUnit(), "destBusinessUnit should match");
            assertEquals(moduleType, dto.getDestModuleType(), "destModuleType should match");
            assertEquals(2, dto.getAttachListToCombine().size(), "Should contain 2 attachments");
        }

        @Test
        @DisplayName("should handle list modification after setting")
        void shouldHandleListModificationAfterSetting() {
            // Arrange
            List<AttachmentRequestDTO> attachments = new ArrayList<>();
            attachments.add(createAttachmentRequest("AM", 1001L, "BU001"));
            dto.setAttachListToCombine(attachments);
            
            // Act - Modify the original list
            attachments.add(createAttachmentRequest("AM", 1002L, "BU001"));
            
            // Assert - DTO should reflect the change (since it's the same reference)
            assertEquals(2, dto.getAttachListToCombine().size(), 
                        "DTO should reflect changes to the original list");
        }

        @Test
        @DisplayName("should handle very long business unit and module type names")
        void shouldHandleVeryLongBusinessUnitAndModuleTypeNames() {
            // Arrange
            String longBusinessUnit = "VERY_LONG_BUSINESS_UNIT_NAME_WITH_MANY_CHARACTERS_123456789";
            String longModuleType = "VERY_LONG_MODULE_TYPE_NAME";
            
            // Act
            dto.setDestBusinessUnit(longBusinessUnit);
            dto.setDestModuleType(longModuleType);
            
            // Assert
            assertEquals(longBusinessUnit, dto.getDestBusinessUnit(), "Should handle long business unit name");
            assertEquals(longModuleType, dto.getDestModuleType(), "Should handle long module type name");
        }
    }

    // Helper methods to create test data

    private List<AttachmentRequestDTO> createTestAttachmentList() {
        List<AttachmentRequestDTO> attachments = new ArrayList<>();
        attachments.add(createAttachmentRequest("AM", 1001L, "BU001"));
        attachments.add(createAttachmentRequest("AM", 1002L, "BU001"));
        return attachments;
    }

    private List<AttachmentRequestDTO> createMultipleAttachmentList() {
        List<AttachmentRequestDTO> attachments = new ArrayList<>();
        for (int i = 0; i < 5; i++) {
            attachments.add(createAttachmentRequest("AM", 1000L + i, "BU001"));
        }
        return attachments;
    }

    private AttachmentRequestDTO createAttachmentRequest(String moduleType, long attachmentGrp, String businessUnit) {
        AttachmentRequestDTO request = new AttachmentRequestDTO();
        request.setModuleType(moduleType);
        request.setAttachmentGrp(attachmentGrp);
        request.setBusinessUnit(businessUnit);
        return request;
    }
}