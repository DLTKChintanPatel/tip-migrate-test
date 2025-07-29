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

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

/**
 * Unit tests for CombineAttachmentResponseDTO
 * for the "Carry Over Attachments when Auto-Generating NC" feature (ticket 2195200).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("CombineAttachmentResponseDTO Tests")
class CombineAttachmentResponseDTOTest extends BaseServiceTest {

    private CombineAttachmentResponseDTO dto;

    @BeforeEach
    void setUp() {
        dto = new CombineAttachmentResponseDTO();
    }

    @Nested
    @DisplayName("Constructor and Inheritance")
    class ConstructorAndInheritance {

        @Test
        @DisplayName("should create instance with null combinedAttachmentGrpList by default")
        void shouldCreateInstanceWithNullCombinedAttachmentGrpListByDefault() {
            // Act
            CombineAttachmentResponseDTO newDto = new CombineAttachmentResponseDTO();
            
            // Assert
            assertNotNull(newDto, "DTO instance should not be null");
            assertNull(newDto.getCombinedAttachmentGrpList(), "combinedAttachmentGrpList should be null by default");
        }

        @Test
        @DisplayName("should extend BaseDTO")
        void shouldExtendBaseDTO() {
            // Assert
            assertTrue(dto instanceof BaseDTO, "DTO should extend BaseDTO");
        }

        @Test
        @DisplayName("should inherit BaseDTO properties")
        void shouldInheritBaseDTOProperties() {
            // Arrange
            String testMessage = "Test message";
            
            // Act - Using inherited setMessage method
            dto.setMessage(testMessage);
            
            // Assert - Using inherited getMessage method
            assertEquals(testMessage, dto.getMessage(), "Should inherit message property from BaseDTO");
        }
    }

    @Nested
    @DisplayName("CombinedAttachmentGrpList Property Tests")
    class CombinedAttachmentGrpListPropertyTests {

        @Test
        @DisplayName("should allow setting and getting combinedAttachmentGrpList")
        void shouldAllowSettingAndGettingCombinedAttachmentGrpList() {
            // Arrange
            List<Long> grpList = Arrays.asList(1001L, 1002L, 1003L);
            
            // Act
            dto.setCombinedAttachmentGrpList(grpList);
            List<Long> result = dto.getCombinedAttachmentGrpList();
            
            // Assert
            assertNotNull(result, "Retrieved list should not be null");
            assertEquals(3, result.size(), "List should contain 3 elements");
            assertSame(grpList, result, "Should return the same list instance");
            assertEquals(Arrays.asList(1001L, 1002L, 1003L), result, "List contents should match");
        }

        @Test
        @DisplayName("should handle null combinedAttachmentGrpList")
        void shouldHandleNullCombinedAttachmentGrpList() {
            // Act
            dto.setCombinedAttachmentGrpList(null);
            List<Long> result = dto.getCombinedAttachmentGrpList();
            
            // Assert
            assertNull(result, "Should allow setting null combinedAttachmentGrpList");
        }

        @Test
        @DisplayName("should handle empty combinedAttachmentGrpList")
        void shouldHandleEmptyCombinedAttachmentGrpList() {
            // Arrange
            List<Long> emptyList = new ArrayList<>();
            
            // Act
            dto.setCombinedAttachmentGrpList(emptyList);
            List<Long> result = dto.getCombinedAttachmentGrpList();
            
            // Assert
            assertNotNull(result, "Retrieved list should not be null");
            assertTrue(result.isEmpty(), "List should be empty");
            assertSame(emptyList, result, "Should return the same list instance");
        }

        @Test
        @DisplayName("should handle single attachment group")
        void shouldHandleSingleAttachmentGroup() {
            // Arrange
            List<Long> singleGrpList = Arrays.asList(5001L);
            
            // Act
            dto.setCombinedAttachmentGrpList(singleGrpList);
            
            // Assert
            assertEquals(1, dto.getCombinedAttachmentGrpList().size(), "Should contain 1 element");
            assertEquals(5001L, dto.getCombinedAttachmentGrpList().get(0), "Should contain correct attachment group ID");
        }

        @Test
        @DisplayName("should handle multiple attachment groups")
        void shouldHandleMultipleAttachmentGroups() {
            // Arrange
            List<Long> multipleGrpList = Arrays.asList(6001L, 6002L, 6003L, 6004L, 6005L);
            
            // Act
            dto.setCombinedAttachmentGrpList(multipleGrpList);
            
            // Assert
            assertEquals(5, dto.getCombinedAttachmentGrpList().size(), "Should contain 5 elements");
            assertEquals(6001L, dto.getCombinedAttachmentGrpList().get(0), "First element should match");
            assertEquals(6005L, dto.getCombinedAttachmentGrpList().get(4), "Last element should match");
        }

        @Test
        @DisplayName("should handle duplicate attachment group IDs")
        void shouldHandleDuplicateAttachmentGroupIds() {
            // Arrange
            List<Long> duplicateGrpList = Arrays.asList(7001L, 7002L, 7001L, 7003L, 7002L);
            
            // Act
            dto.setCombinedAttachmentGrpList(duplicateGrpList);
            
            // Assert
            assertEquals(5, dto.getCombinedAttachmentGrpList().size(), "Should contain all 5 elements including duplicates");
            assertEquals(7001L, dto.getCombinedAttachmentGrpList().get(0), "First occurrence should be preserved");
            assertEquals(7001L, dto.getCombinedAttachmentGrpList().get(2), "Second occurrence should be preserved");
        }

        @Test
        @DisplayName("should handle zero attachment group IDs")
        void shouldHandleZeroAttachmentGroupIds() {
            // Arrange
            List<Long> zeroGrpList = Arrays.asList(0L, 1001L, 0L);
            
            // Act
            dto.setCombinedAttachmentGrpList(zeroGrpList);
            
            // Assert
            assertEquals(3, dto.getCombinedAttachmentGrpList().size(), "Should contain all elements including zeros");
            assertEquals(0L, dto.getCombinedAttachmentGrpList().get(0), "Should preserve zero values");
            assertEquals(0L, dto.getCombinedAttachmentGrpList().get(2), "Should preserve all zero values");
        }

        @Test
        @DisplayName("should handle negative attachment group IDs")
        void shouldHandleNegativeAttachmentGroupIds() {
            // Arrange
            List<Long> negativeGrpList = Arrays.asList(-1L, 1001L, -999L);
            
            // Act
            dto.setCombinedAttachmentGrpList(negativeGrpList);
            
            // Assert
            assertEquals(3, dto.getCombinedAttachmentGrpList().size(), "Should contain all elements including negatives");
            assertEquals(-1L, dto.getCombinedAttachmentGrpList().get(0), "Should preserve negative values");
            assertEquals(-999L, dto.getCombinedAttachmentGrpList().get(2), "Should preserve all negative values");
        }
    }

    @Nested
    @DisplayName("Business Logic Scenarios")
    class BusinessLogicScenarios {

        @Test
        @DisplayName("should represent successful AM to CA attachment combination")
        void shouldRepresentSuccessfulAmToCaAttachmentCombination() {
            // Arrange - Simulating successful AM to CA combination
            List<Long> amToCaResult = Arrays.asList(8001L);
            
            // Act
            dto.setCombinedAttachmentGrpList(amToCaResult);
            
            // Assert
            assertEquals(1, dto.getCombinedAttachmentGrpList().size(), "Should contain 1 combined group for AM to CA");
            assertEquals(8001L, dto.getCombinedAttachmentGrpList().get(0), "Should contain the CA attachment group ID");
        }

        @Test
        @DisplayName("should represent successful IP/RI to NC attachment combination")
        void shouldRepresentSuccessfulIpRiToNcAttachmentCombination() {
            // Arrange - Simulating successful IP and RI to NC combinations
            List<Long> ipRiToNcResult = Arrays.asList(9001L, 9002L);
            
            // Act
            dto.setCombinedAttachmentGrpList(ipRiToNcResult);
            
            // Assert
            assertEquals(2, dto.getCombinedAttachmentGrpList().size(), "Should contain 2 combined groups for IP/RI to NC");
            assertEquals(9001L, dto.getCombinedAttachmentGrpList().get(0), "First NC group should match IP combination");
            assertEquals(9002L, dto.getCombinedAttachmentGrpList().get(1), "Second NC group should match RI combination");
        }

        @Test
        @DisplayName("should represent mixed module combination results")
        void shouldRepresentMixedModuleCombinationResults() {
            // Arrange - Simulating multiple different module combinations
            List<Long> mixedResults = Arrays.asList(10001L, 10002L, 10003L, 10004L);
            
            // Act
            dto.setCombinedAttachmentGrpList(mixedResults);
            
            // Assert
            assertEquals(4, dto.getCombinedAttachmentGrpList().size(), "Should contain all 4 combination results");
            assertTrue(dto.getCombinedAttachmentGrpList().contains(10001L), "Should contain first combination result");
            assertTrue(dto.getCombinedAttachmentGrpList().contains(10004L), "Should contain last combination result");
        }

        @Test
        @DisplayName("should represent no combinations when empty list")
        void shouldRepresentNoCombinationsWhenEmptyList() {
            // Arrange
            List<Long> noCombinations = new ArrayList<>();
            
            // Act
            dto.setCombinedAttachmentGrpList(noCombinations);
            
            // Assert
            assertTrue(dto.getCombinedAttachmentGrpList().isEmpty(), "Should represent no successful combinations");
        }

        @Test
        @DisplayName("should represent failed combinations with error message")
        void shouldRepresentFailedCombinationsWithErrorMessage() {
            // Arrange
            String errorMessage = "Failed to combine attachments: Source attachment group not found";
            
            // Act
            dto.setCombinedAttachmentGrpList(new ArrayList<>());
            dto.setMessage(errorMessage);
            
            // Assert
            assertTrue(dto.getCombinedAttachmentGrpList().isEmpty(), "Should have empty list on failure");
            assertEquals(errorMessage, dto.getMessage(), "Should contain error message");
        }

        @Test
        @DisplayName("should represent partial success with some failures")
        void shouldRepresentPartialSuccessWithSomeFailures() {
            // Arrange - Some combinations succeeded, others failed
            List<Long> partialResults = Arrays.asList(11001L, 0L, 11002L); // 0L indicates failure
            String partialMessage = "2 of 3 combinations succeeded";
            
            // Act
            dto.setCombinedAttachmentGrpList(partialResults);
            dto.setMessage(partialMessage);
            
            // Assert
            assertEquals(3, dto.getCombinedAttachmentGrpList().size(), "Should contain all results including failures");
            assertEquals(11001L, dto.getCombinedAttachmentGrpList().get(0), "First success should be preserved");
            assertEquals(0L, dto.getCombinedAttachmentGrpList().get(1), "Failure indicator should be preserved");
            assertEquals(11002L, dto.getCombinedAttachmentGrpList().get(2), "Second success should be preserved");
            assertEquals(partialMessage, dto.getMessage(), "Should contain partial success message");
        }
    }

    @Nested
    @DisplayName("Edge Cases and Validation")
    class EdgeCasesAndValidation {

        @Test
        @DisplayName("should handle very large attachment group IDs")
        void shouldHandleVeryLargeAttachmentGroupIds() {
            // Arrange
            List<Long> largeIds = Arrays.asList(Long.MAX_VALUE, Long.MAX_VALUE - 1, 999999999999L);
            
            // Act
            dto.setCombinedAttachmentGrpList(largeIds);
            
            // Assert
            assertEquals(3, dto.getCombinedAttachmentGrpList().size(), "Should handle large IDs");
            assertEquals(Long.MAX_VALUE, dto.getCombinedAttachmentGrpList().get(0), "Should preserve max long value");
            assertEquals(999999999999L, dto.getCombinedAttachmentGrpList().get(2), "Should preserve large ID");
        }

        @Test
        @DisplayName("should handle list modification after setting")
        void shouldHandleListModificationAfterSetting() {
            // Arrange
            List<Long> modifiableList = new ArrayList<>();
            modifiableList.add(12001L);
            dto.setCombinedAttachmentGrpList(modifiableList);
            
            // Act - Modify the original list
            modifiableList.add(12002L);
            
            // Assert - DTO should reflect the change (since it's the same reference)
            assertEquals(2, dto.getCombinedAttachmentGrpList().size(), 
                        "DTO should reflect changes to the original list");
            assertTrue(dto.getCombinedAttachmentGrpList().contains(12002L), 
                      "Should contain newly added element");
        }

        @Test
        @DisplayName("should handle very large list of attachment groups")
        void shouldHandleVeryLargeListOfAttachmentGroups() {
            // Arrange
            List<Long> largeList = new ArrayList<>();
            for (int i = 0; i < 1000; i++) {
                largeList.add(20000L + i);
            }
            
            // Act
            dto.setCombinedAttachmentGrpList(largeList);
            
            // Assert
            assertEquals(1000, dto.getCombinedAttachmentGrpList().size(), "Should handle large list");
            assertEquals(20000L, dto.getCombinedAttachmentGrpList().get(0), "First element should match");
            assertEquals(20999L, dto.getCombinedAttachmentGrpList().get(999), "Last element should match");
        }

        @Test
        @DisplayName("should maintain order of attachment groups")
        void shouldMaintainOrderOfAttachmentGroups() {
            // Arrange
            List<Long> orderedList = Arrays.asList(13003L, 13001L, 13005L, 13002L, 13004L);
            
            // Act
            dto.setCombinedAttachmentGrpList(orderedList);
            
            // Assert
            assertEquals(orderedList, dto.getCombinedAttachmentGrpList(), "Should maintain the original order");
            assertEquals(13003L, dto.getCombinedAttachmentGrpList().get(0), "First element order should be preserved");
            assertEquals(13004L, dto.getCombinedAttachmentGrpList().get(4), "Last element order should be preserved");
        }
    }

    @Nested
    @DisplayName("Integration with BaseDTO")
    class IntegrationWithBaseDTO {

        @Test
        @DisplayName("should work with BaseDTO error handling patterns")
        void shouldWorkWithBaseDTOErrorHandlingPatterns() {
            // Arrange
            String errorMessage = "Database connection timeout during attachment combination";
            
            // Act
            dto.setCombinedAttachmentGrpList(null);
            dto.setMessage(errorMessage);
            
            // Assert
            assertNull(dto.getCombinedAttachmentGrpList(), "Should allow null list with error message");
            assertEquals(errorMessage, dto.getMessage(), "Should preserve error message from BaseDTO");
        }

        @Test
        @DisplayName("should work with BaseDTO success patterns")
        void shouldWorkWithBaseDTOSuccessPatterns() {
            // Arrange
            List<Long> successfulGroups = Arrays.asList(14001L, 14002L);
            String successMessage = "Successfully combined 2 attachment groups";
            
            // Act
            dto.setCombinedAttachmentGrpList(successfulGroups);
            dto.setMessage(successMessage);
            
            // Assert
            assertNotNull(dto.getCombinedAttachmentGrpList(), "Should have non-null list on success");
            assertEquals(2, dto.getCombinedAttachmentGrpList().size(), "Should contain successful results");
            assertEquals(successMessage, dto.getMessage(), "Should preserve success message from BaseDTO");
        }

        @Test
        @DisplayName("should support message-only responses without attachment groups")
        void shouldSupportMessageOnlyResponsesWithoutAttachmentGroups() {
            // Arrange
            String infoMessage = "No attachments found to combine";
            
            // Act
            dto.setMessage(infoMessage);
            // Note: not setting combinedAttachmentGrpList (remains null)
            
            // Assert
            assertNull(dto.getCombinedAttachmentGrpList(), "Attachment group list should remain null");
            assertEquals(infoMessage, dto.getMessage(), "Should contain informational message");
        }
    }
}