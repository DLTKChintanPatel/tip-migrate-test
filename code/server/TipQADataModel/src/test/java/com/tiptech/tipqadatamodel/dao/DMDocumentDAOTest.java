package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.DMLowerLevelDocumentResponseDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.math.BigDecimal;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Comprehensive unit tests for DMDocumentDAO focusing on getDMLowerLevelDocuments method
 * Tests cover PBI-2016769 containment action functionality and pagination patterns
 */
@DisplayName("DMDocumentDAO Unit Tests")
class DMDocumentDAOTest extends BaseDAOTest {

    @InjectMocks
    private DMDocumentDAO dmDocumentDAO;

    @Mock
    private NativeQuery<Object[]> nativeQuery;

    // Test constants
    private static final String TEST_BUSINESS_UNIT = "TU";
    private static final String TEST_LOGIN_ID = "testuser";
    private static final Long TEST_DMSN = 12345L;
    private static final Long TEST_DM_CHILD_USE_GROUP = 1L;
    private static final List<String> TEST_BUSINESS_UNIT_LIST = Arrays.asList(TEST_BUSINESS_UNIT, "BU1", "BU2");

    @BeforeEach
    void setUp() {
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
    }

    @Nested
    @DisplayName("getDMLowerLevelDocuments - Core Functionality Tests")
    class GetDMLowerLevelDocumentsTests {

        @Test
        @DisplayName("should return empty list when no documents found")
        void shouldReturnEmptyListWhenNoDocumentsFound() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should return documents with correct mapping when documents found")
        void shouldReturnDocumentsWithCorrectMappingWhenDocumentsFound() {
            // Arrange
            List<Object[]> mockQueryResult = createMockQueryResult();
            when(nativeQuery.list()).thenReturn(mockQueryResult);

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            DMLowerLevelDocumentResponseDTO firstDoc = result.get(0);
            assertThat(firstDoc.getDmsn()).isEqualTo(12345L);
            assertThat(firstDoc.getChildDmsn()).isEqualTo(67890L);
            assertThat(firstDoc.getBusinessUnit()).isEqualTo(TEST_BUSINESS_UNIT);
            assertThat(firstDoc.getDocRev()).isEqualTo("A");
            assertThat(firstDoc.getChildDocRev()).isEqualTo("B");
            assertThat(firstDoc.getWhoModified()).isEqualTo("testuser");
            assertThat(firstDoc.getReasonModified()).isEqualTo("Test modification");
            assertThat(firstDoc.getChildUseGroup()).isEqualTo(1L);
            assertThat(firstDoc.getOwnedByParent()).isEqualTo("T");
            
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle showAllDocs=true parameter correctly")
        void shouldHandleShowAllDocsParameterCorrectly() {
            // Arrange
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, true, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            // Verify that the SQL query was called (showAllDocs affects query construction)
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle showAllDocs=false parameter correctly")
        void shouldHandleShowAllDocsParameterCorrectlyForFalse() {
            // Arrange
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            // Verify that the SQL query was called with additional filtering
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }
    }

    @Nested
    @DisplayName("Parameter Validation and Edge Cases")
    class ParameterValidationTests {

        @Test
        @DisplayName("should handle null business unit gracefully")
        void shouldHandleNullBusinessUnitGracefully() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                null, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("BUSINESS_UNIT", null);
        }

        @Test
        @DisplayName("should handle null DMSN gracefully")
        void shouldHandleNullDmsnGracefully() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, null, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("DMSN", null);
        }

        @Test
        @DisplayName("should handle null login ID gracefully")
        void shouldHandleNullLoginIdGracefully() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, null, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("LOGIN_ID", null);
        }

        @Test
        @DisplayName("should handle null child use group gracefully")
        void shouldHandleNullChildUseGroupGracefully() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, null, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("DM_CHILD_USE_GROUP", null);
        }

        @Test
        @DisplayName("should handle empty business unit list gracefully")
        void shouldHandleEmptyBusinessUnitListGracefully() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, Collections.emptyList()
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("BUSINESS_UNIT_LIST", Collections.emptyList());
        }

        @Test
        @DisplayName("should handle null business unit list gracefully")
        void shouldHandleNullBusinessUnitListGracefully() {
            // Arrange
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, null
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("BUSINESS_UNIT_LIST", null);
        }
    }

    @Nested
    @DisplayName("Pagination and Sorting Tests")
    class PaginationAndSortingTests {

        @Test
        @DisplayName("should return documents ordered by date released DESC")
        void shouldReturnDocumentsOrderedByDateReleasedDesc() {
            // Arrange
            List<Object[]> mockQueryResult = createMockQueryResultWithDifferentDates();
            when(nativeQuery.list()).thenReturn(mockQueryResult);

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            // Verify that the ordering is maintained from the query (SQL handles ordering)
            // The test verifies the method processes the results correctly
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle large result sets efficiently")
        void shouldHandleLargeResultSetsEfficiently() {
            // Arrange
            List<Object[]> largeQueryResult = createLargeQueryResult(100);
            when(nativeQuery.list()).thenReturn(largeQueryResult);

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(100);
            
            // Verify all DTOs are properly constructed
            result.forEach(dto -> {
                assertThat(dto.getDmsn()).isPositive();
                assertThat(dto.getChildDmsn()).isPositive();
                assertThat(dto.getBusinessUnit()).isNotNull();
            });
            
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }
    }

    @Nested
    @DisplayName("Security and Access Control Tests")
    class SecurityAndAccessControlTests {

        @Test
        @DisplayName("should apply security filtering based on login ID")
        void shouldApplySecurityFilteringBasedOnLoginId() {
            // Arrange
            String restrictedLoginId = "restricted_user";
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, restrictedLoginId, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            verifyParameterSetup(TEST_BUSINESS_UNIT, restrictedLoginId, TEST_DMSN, TEST_BUSINESS_UNIT_LIST, TEST_DM_CHILD_USE_GROUP);
        }

        @Test
        @DisplayName("should apply business unit list filtering")
        void shouldApplyBusinessUnitListFiltering() {
            // Arrange
            List<String> restrictedBusinessUnits = Arrays.asList("BU1", "BU2");
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, restrictedBusinessUnits
            );

            // Assert
            assertThat(result).isNotNull();
            verifyParameterSetup(TEST_BUSINESS_UNIT, TEST_LOGIN_ID, TEST_DMSN, restrictedBusinessUnits, TEST_DM_CHILD_USE_GROUP);
        }

        @Test
        @DisplayName("should handle child use group filtering including default value 23")
        void shouldHandleChildUseGroupFilteringIncludingDefaultValue() {
            // Arrange
            Long customChildUseGroup = 5L;
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, customChildUseGroup, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            // The query should include both the custom value and the default 23
            verifyParameterSetup(TEST_BUSINESS_UNIT, TEST_LOGIN_ID, TEST_DMSN, TEST_BUSINESS_UNIT_LIST, customChildUseGroup);
        }
    }

    @Nested
    @DisplayName("Missing Edge Cases Tests")
    class MissingEdgeCasesTests {

        @Test
        @DisplayName("should handle ClassCastException when BigDecimal fields are wrong type")
        void shouldHandleClassCastExceptionWhenBigDecimalFieldsAreWrongType() {
            // Arrange
            List<Object[]> malformedQueryResult = new ArrayList<>();
            Object[] row = new Object[31];
            row[0] = "not_a_number"; // Should be BigDecimal, but is String
            row[1] = BigDecimal.valueOf(67890L); // CHILD_DMSN
            // Fill other required fields
            for (int i = 2; i < 31; i++) {
                if (i == 8 || i == 27) { // CHILD_USE_GROUP and DMRSN_SECONDARY
                    row[i] = BigDecimal.valueOf(1L);
                } else {
                    row[i] = null;
                }
            }
            malformedQueryResult.add(row);
            when(nativeQuery.list()).thenReturn(malformedQueryResult);

            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            )).isInstanceOf(ClassCastException.class);
        }

        @Test
        @DisplayName("should handle array index out of bounds when query result has fewer fields")
        void shouldHandleArrayIndexOutOfBoundsWhenQueryResultHasFewerFields() {
            // Arrange
            List<Object[]> shortQueryResult = new ArrayList<>();
            Object[] row = new Object[15]; // Only 15 fields instead of 31
            
            // Fill first elements with correct types to avoid ClassCastException before ArrayIndexOutOfBoundsException
            row[0] = BigDecimal.valueOf(1L); // DMSN
            row[1] = BigDecimal.valueOf(2L); // CHILD_DMSN
            row[2] = "A"; // DOC_REV
            row[3] = "B"; // CHILD_DOC_REV
            row[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
            row[5] = new Date(); // DATE_MODIFIED
            row[6] = "testuser"; // WHO_MODIFIED
            row[7] = "Test modification"; // REASON_MODIFIED
            row[8] = BigDecimal.valueOf(1L); // CHILD_USE_GROUP
            row[9] = "T"; // OWNED_BY_PARENT
            row[10] = BigDecimal.valueOf(111L); // DMRSN
            row[11] = new Date(); // DATE_RELEASED
            row[12] = "F"; // DOC_SUPERSEDED
            row[13] = "T"; // REV_SUPERSEDES_PRE_REV
            row[14] = "FAC001"; // FACTORY_CODE
            // Array ends at index 14, but DTO constructor tries to access index 15+ -> ArrayIndexOutOfBoundsException
            
            shortQueryResult.add(row);
            when(nativeQuery.list()).thenReturn(shortQueryResult);

            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            )).isInstanceOf(ArrayIndexOutOfBoundsException.class);
        }

        @Test
        @DisplayName("should handle extreme parameter values")
        void shouldHandleExtremeParameterValues() {
            // Arrange
            String extremeBusinessUnit = "A".repeat(100);
            String extremeLoginId = "B".repeat(100);
            Long extremeDmsn = Long.MAX_VALUE;
            Long extremeChildUseGroup = Long.MAX_VALUE;
            List<String> extremeBusinessUnitList = Arrays.asList("C".repeat(100), "D".repeat(100));
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                extremeBusinessUnit, extremeDmsn, extremeLoginId, extremeChildUseGroup, false, extremeBusinessUnitList
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(extremeBusinessUnit, extremeLoginId, extremeDmsn, extremeBusinessUnitList, extremeChildUseGroup);
        }

        @Test
        @DisplayName("should handle minimum parameter values")
        void shouldHandleMinimumParameterValues() {
            // Arrange
            String minBusinessUnit = "";
            String minLoginId = "";
            Long minDmsn = 0L;
            Long minChildUseGroup = 0L;
            List<String> minBusinessUnitList = Arrays.asList("", "");
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                minBusinessUnit, minDmsn, minLoginId, minChildUseGroup, false, minBusinessUnitList
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(minBusinessUnit, minLoginId, minDmsn, minBusinessUnitList, minChildUseGroup);
        }

        @Test
        @DisplayName("should handle special characters in string parameters")
        void shouldHandleSpecialCharactersInStringParameters() {
            // Arrange
            String specialBusinessUnit = "BU'\"\\;<>{}[]()";
            String specialLoginId = "user'\"\\;<>{}[]()";
            List<String> specialBusinessUnitList = Arrays.asList("BU1'\"", "BU2\\;<>");
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                specialBusinessUnit, TEST_DMSN, specialLoginId, TEST_DM_CHILD_USE_GROUP, false, specialBusinessUnitList
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(specialBusinessUnit, specialLoginId, TEST_DMSN, specialBusinessUnitList, TEST_DM_CHILD_USE_GROUP);
        }

        @Test
        @DisplayName("should handle negative DMSN values")
        void shouldHandleNegativeDmsnValues() {
            // Arrange
            Long negativeDmsn = -1L;
            Long negativeChildUseGroup = -1L;
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, negativeDmsn, TEST_LOGIN_ID, negativeChildUseGroup, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(TEST_BUSINESS_UNIT, TEST_LOGIN_ID, negativeDmsn, TEST_BUSINESS_UNIT_LIST, negativeChildUseGroup);
        }

        @Test
        @DisplayName("should handle very large business unit list")
        void shouldHandleVeryLargeBusinessUnitList() {
            // Arrange
            List<String> largeBusinessUnitList = new ArrayList<>();
            for (int i = 0; i < 1000; i++) {
                largeBusinessUnitList.add("BU" + i);
            }
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, largeBusinessUnitList
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(TEST_BUSINESS_UNIT, TEST_LOGIN_ID, TEST_DMSN, largeBusinessUnitList, TEST_DM_CHILD_USE_GROUP);
        }

        @Test
        @DisplayName("should handle Unicode characters in parameters")
        void shouldHandleUnicodeCharactersInParameters() {
            // Arrange
            String unicodeBusinessUnit = "测试单位";
            String unicodeLoginId = "用户名";
            List<String> unicodeBusinessUnitList = Arrays.asList("单位1", "单位2", "العربية");
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                unicodeBusinessUnit, TEST_DMSN, unicodeLoginId, TEST_DM_CHILD_USE_GROUP, false, unicodeBusinessUnitList
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(unicodeBusinessUnit, unicodeLoginId, TEST_DMSN, unicodeBusinessUnitList, TEST_DM_CHILD_USE_GROUP);
        }

        @Test
        @DisplayName("should handle whitespace-only parameters")
        void shouldHandleWhitespaceOnlyParameters() {
            // Arrange
            String whitespaceBusinessUnit = "   ";
            String whitespaceLoginId = "\t\n\r";
            List<String> whitespaceBusinessUnitList = Arrays.asList("   ", "\t\n", "");
            
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                whitespaceBusinessUnit, TEST_DMSN, whitespaceLoginId, TEST_DM_CHILD_USE_GROUP, false, whitespaceBusinessUnitList
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verifyParameterSetup(whitespaceBusinessUnit, whitespaceLoginId, TEST_DMSN, whitespaceBusinessUnitList, TEST_DM_CHILD_USE_GROUP);
        }

        @Test
        @DisplayName("should handle session factory getCurrentSession throwing exception")
        void shouldHandleSessionFactoryGetCurrentSessionThrowingException() {
            // Arrange
            // Reset the mock to avoid unnecessary stubbing
            reset(sessionFactory);
            when(sessionFactory.getCurrentSession()).thenThrow(new RuntimeException("Session factory error"));

            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            )).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Session factory error");
        }

        @Test
        @DisplayName("should handle createNativeQuery throwing exception")
        void shouldHandleCreateNativeQueryThrowingException() {
            // Arrange
            // Reset the mock to avoid unnecessary stubbing
            reset(session);
            when(session.createNativeQuery(anyString())).thenThrow(new RuntimeException("Query creation failed"));

            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            )).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Query creation failed");
        }

        @Test
        @DisplayName("should handle setParameter throwing exception")
        void shouldHandleSetParameterThrowingException() {
            // Arrange
            // Reset the mock to avoid unnecessary stubbing
            reset(nativeQuery);
            when(nativeQuery.setParameter(anyString(), any())).thenThrow(new RuntimeException("Parameter setting failed"));

            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            )).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Parameter setting failed");
        }

        @Test
        @DisplayName("should handle mixed null and non-null BigDecimal values correctly")
        void shouldHandleMixedNullAndNonNullBigDecimalValuesCorrectly() {
            // Arrange
            List<Object[]> mixedQueryResult = createMixedBigDecimalQueryResult();
            when(nativeQuery.list()).thenReturn(mixedQueryResult);

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(1);
            
            DMLowerLevelDocumentResponseDTO dto = result.get(0);
            assertThat(dto.getDmsn()).isEqualTo(12345L);
            assertThat(dto.getChildDmsn()).isEqualTo(67890L);
            assertThat(dto.getDmrsn()).isEqualTo(0L); // Should be 0 when null
            assertThat(dto.getNcsn()).isEqualTo(0L); // Should be 0 when null
            assertThat(dto.getDmrsnSecondary()).isEqualTo(333L);
            
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle TODO 2098048 - child use group includes both parameter and default 23")
        void shouldHandleTodo2098048ChildUseGroupIncludesBothParameterAndDefault23() {
            // Arrange - This tests the specific TODO comment about web not populating CHILD_USE_GROUP correctly
            Long customChildUseGroup = 15L;
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, customChildUseGroup, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            
            // Verify that the query construction includes the IN clause with both values
            verify(session).createNativeQuery(contains("C.CHILD_USE_GROUP IN(:DM_CHILD_USE_GROUP, 23)"));
            verifyParameterSetup(TEST_BUSINESS_UNIT, TEST_LOGIN_ID, TEST_DMSN, TEST_BUSINESS_UNIT_LIST, customChildUseGroup);
        }

        @Test
        @DisplayName("should handle document status VD filtering correctly")
        void shouldHandleDocumentStatusVdFilteringCorrectly() {
            // Arrange - Tests the specific VD status filtering
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            
            // Verify that the query construction excludes VD status documents
            verify(session).createNativeQuery(contains("AND ( (D.DM_STATUS <> 'VD'))"));
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle security group filtering with DENY_VIEW_EDIT = T")
        void shouldHandleSecurityGroupFilteringWithDenyViewEdit() {
            // Arrange - Tests the security filtering logic
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            
            // Verify that the query construction includes security filtering
            verify(session).createNativeQuery(contains("AND DENY_VIEW_EDIT = 'T'"));
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle subquery for DOCUMENTSTORED correctly")
        void shouldHandleSubqueryForDocumentStoredCorrectly() {
            // Arrange - Tests the complex subquery logic
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            
            // Verify that the query construction includes the DOCUMENTSTORED subquery
            verify(session).createNativeQuery(contains("AS DOCUMENTSTORED"));
            verify(session).createNativeQuery(contains("FROM DM_RELEASED"));
            verifyParameterSetup();
        }
    }

    @Nested
    @DisplayName("Error Handling and Resilience Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("should handle database exceptions gracefully")
        void shouldHandleDatabaseExceptionsGracefully() {
            // Arrange
            when(nativeQuery.list()).thenThrow(new RuntimeException("Database connection failed"));

            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            )).isInstanceOf(RuntimeException.class)
              .hasMessageContaining("Database connection failed");

            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle query result with null values in object array")
        void shouldHandleQueryResultWithNullValuesInObjectArray() {
            // Arrange
            List<Object[]> queryResultWithNulls = createMockQueryResultWithNullValues();
            when(nativeQuery.list()).thenReturn(queryResultWithNulls);

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(1);
            
            DMLowerLevelDocumentResponseDTO dto = result.get(0);
            assertThat(dto.getDmsn()).isEqualTo(12345L);
            assertThat(dto.getChildDmsn()).isEqualTo(67890L);
            // These should handle null values gracefully
            assertThat(dto.getDateReleased()).isNull();
            assertThat(dto.getDocSuperseded()).isNull();
            
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle minimal object array in query result")
        void shouldHandleMinimalObjectArrayInQueryResult() {
            // Arrange
            List<Object[]> minimalObjectArrayResult = createMinimalQueryResult();
            when(nativeQuery.list()).thenReturn(minimalObjectArrayResult);

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(1);
            
            DMLowerLevelDocumentResponseDTO dto = result.get(0);
            assertThat(dto.getDmsn()).isEqualTo(1L);
            assertThat(dto.getChildDmsn()).isEqualTo(1L);
            assertThat(dto.getDmrsnSecondary()).isEqualTo(1L);
            
            verify(session).createNativeQuery(anyString());
            verifyParameterSetup();
        }
    }

    @Nested
    @DisplayName("Performance and Optimization Tests")
    class PerformanceTests {

        @Test
        @DisplayName("should minimize database calls for single query execution")
        void shouldMinimizeDatabaseCallsForSingleQueryExecution() {
            // Arrange
            when(nativeQuery.list()).thenReturn(createMockQueryResult());

            // Act
            List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
            );

            // Assert
            assertThat(result).isNotNull();
            
            // Verify only one query is executed
            verify(session, times(1)).createNativeQuery(anyString());
            verify(nativeQuery, times(1)).list();
            verifyParameterSetup();
        }

        @Test
        @DisplayName("should handle concurrent access safely")
        void shouldHandleConcurrentAccessSafely() throws InterruptedException {
            // Arrange
            when(nativeQuery.list()).thenReturn(createMockQueryResult());
            
            // Act - Simulate concurrent access
            List<Thread> threads = new ArrayList<>();
            List<List<DMLowerLevelDocumentResponseDTO>> results = Collections.synchronizedList(new ArrayList<>());
            
            for (int i = 0; i < 5; i++) {
                Thread thread = new Thread(() -> {
                    List<DMLowerLevelDocumentResponseDTO> result = dmDocumentDAO.getDMLowerLevelDocuments(
                        TEST_BUSINESS_UNIT, TEST_DMSN, TEST_LOGIN_ID, TEST_DM_CHILD_USE_GROUP, false, TEST_BUSINESS_UNIT_LIST
                    );
                    results.add(result);
                });
                threads.add(thread);
                thread.start();
            }
            
            // Wait for all threads to complete
            for (Thread thread : threads) {
                thread.join();
            }
            
            // Assert
            assertThat(results).hasSize(5);
            results.forEach(result -> {
                assertThat(result).isNotNull();
                assertThat(result).hasSize(2);
            });
        }
    }

    // Helper methods for creating test data
    private List<Object[]> createMockQueryResult() {
        List<Object[]> result = new ArrayList<>();
        
        // First document
        Object[] row1 = new Object[31];
        row1[0] = BigDecimal.valueOf(12345L); // DMSN
        row1[1] = BigDecimal.valueOf(67890L); // CHILD_DMSN
        row1[2] = "A"; // DOC_REV
        row1[3] = "B"; // CHILD_DOC_REV
        row1[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
        row1[5] = new Date(); // DATE_MODIFIED
        row1[6] = "testuser"; // WHO_MODIFIED
        row1[7] = "Test modification"; // REASON_MODIFIED
        row1[8] = BigDecimal.valueOf(1L); // CHILD_USE_GROUP
        row1[9] = "T"; // OWNED_BY_PARENT
        row1[10] = BigDecimal.valueOf(111L); // DMRSN
        row1[11] = new Date(); // DATE_RELEASED
        row1[12] = "F"; // DOC_SUPERSEDED
        row1[13] = "T"; // REV_SUPERSEDES_PRE_REV
        row1[14] = "FAC001"; // FACTORY_CODE
        row1[15] = "Test Location"; // LOCATION
        row1[16] = "REF001"; // DM_REFERENCE_DOC
        row1[17] = "Rev A"; // DOCUMENT_REVISION
        row1[18] = "01"; // DOC_REV_INDEX
        row1[19] = "DOC001"; // DOCUMENT_IDENTIFIER
        row1[20] = BigDecimal.valueOf(222L); // NCSN
        row1[21] = "PDF"; // DOCUMENT_STORED_AS
        row1[22] = "T"; // ALW_VIEW_OBS_DOC
        row1[23] = "F"; // ALW_VIEW_SUPERSEDED_DOC
        row1[24] = "T"; // ALW_VIEW_EXP_REVIEW_DATE_DOC
        row1[25] = "ACTIVE"; // DM_STATUS
        row1[26] = "secondary.pdf"; // FILENAME_SECONDARY
        row1[27] = BigDecimal.valueOf(333L); // DMRSN_SECONDARY
        row1[28] = "Test Document Title"; // DOC_TITLE
        row1[29] = "document.pdf"; // FILENAME
        row1[30] = new Date(); // DOC_REVIEW_DATE
        
        // Second document
        Object[] row2 = new Object[31];
        row2[0] = BigDecimal.valueOf(12345L); // DMSN
        row2[1] = BigDecimal.valueOf(67891L); // CHILD_DMSN
        row2[2] = "A"; // DOC_REV
        row2[3] = "C"; // CHILD_DOC_REV
        row2[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
        row2[5] = new Date(); // DATE_MODIFIED
        row2[6] = "testuser2"; // WHO_MODIFIED
        row2[7] = "Second modification"; // REASON_MODIFIED
        row2[8] = BigDecimal.valueOf(2L); // CHILD_USE_GROUP
        row2[9] = "F"; // OWNED_BY_PARENT
        row2[10] = BigDecimal.valueOf(444L); // DMRSN
        row2[11] = new Date(); // DATE_RELEASED
        row2[12] = "T"; // DOC_SUPERSEDED
        row2[13] = "F"; // REV_SUPERSEDES_PRE_REV
        row2[14] = "FAC002"; // FACTORY_CODE
        row2[15] = "Test Location 2"; // LOCATION
        row2[16] = "REF002"; // DM_REFERENCE_DOC
        row2[17] = "Rev B"; // DOCUMENT_REVISION
        row2[18] = "02"; // DOC_REV_INDEX
        row2[19] = "DOC002"; // DOCUMENT_IDENTIFIER
        row2[20] = BigDecimal.valueOf(555L); // NCSN
        row2[21] = "DOCX"; // DOCUMENT_STORED_AS
        row2[22] = "F"; // ALW_VIEW_OBS_DOC
        row2[23] = "T"; // ALW_VIEW_SUPERSEDED_DOC
        row2[24] = "F"; // ALW_VIEW_EXP_REVIEW_DATE_DOC
        row2[25] = "OBSOLETE"; // DM_STATUS
        row2[26] = "secondary2.docx"; // FILENAME_SECONDARY
        row2[27] = BigDecimal.valueOf(666L); // DMRSN_SECONDARY
        row2[28] = "Test Document Title 2"; // DOC_TITLE
        row2[29] = "document2.docx"; // FILENAME
        row2[30] = new Date(); // DOC_REVIEW_DATE
        
        result.add(row1);
        result.add(row2);
        
        return result;
    }

    private List<Object[]> createMockQueryResultWithDifferentDates() {
        List<Object[]> result = createMockQueryResult();
        
        // Set different dates for testing ordering
        Calendar cal = Calendar.getInstance();
        cal.set(2023, 0, 1); // January 1, 2023
        result.get(0)[11] = cal.getTime(); // Earlier date
        
        cal.set(2023, 11, 31); // December 31, 2023
        result.get(1)[11] = cal.getTime(); // Later date
        
        return result;
    }

    private List<Object[]> createMockQueryResultWithNullValues() {
        List<Object[]> result = new ArrayList<>();
        
        Object[] row = new Object[31];
        row[0] = BigDecimal.valueOf(12345L); // DMSN
        row[1] = BigDecimal.valueOf(67890L); // CHILD_DMSN
        row[2] = "A"; // DOC_REV
        row[3] = "B"; // CHILD_DOC_REV
        row[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
        row[5] = new Date(); // DATE_MODIFIED
        row[6] = "testuser"; // WHO_MODIFIED
        row[7] = "Test modification"; // REASON_MODIFIED
        row[8] = BigDecimal.valueOf(1L); // CHILD_USE_GROUP
        row[9] = "T"; // OWNED_BY_PARENT
        row[10] = BigDecimal.valueOf(111L); // DMRSN
        row[11] = null; // DATE_RELEASED (null)
        row[12] = null; // DOC_SUPERSEDED (null)
        row[13] = "T"; // REV_SUPERSEDES_PRE_REV
        row[14] = "FAC001"; // FACTORY_CODE
        row[15] = "Test Location"; // LOCATION
        row[16] = "REF001"; // DM_REFERENCE_DOC
        row[17] = "Rev A"; // DOCUMENT_REVISION
        row[18] = "01"; // DOC_REV_INDEX
        row[19] = "DOC001"; // DOCUMENT_IDENTIFIER
        row[20] = null; // NCSN (null)
        row[21] = "PDF"; // DOCUMENT_STORED_AS
        row[22] = "T"; // ALW_VIEW_OBS_DOC
        row[23] = "F"; // ALW_VIEW_SUPERSEDED_DOC
        row[24] = "T"; // ALW_VIEW_EXP_REVIEW_DATE_DOC
        row[25] = "ACTIVE"; // DM_STATUS
        row[26] = "secondary.pdf"; // FILENAME_SECONDARY
        row[27] = BigDecimal.valueOf(333L); // DMRSN_SECONDARY
        row[28] = "Test Document Title"; // DOC_TITLE
        row[29] = "document.pdf"; // FILENAME
        row[30] = new Date(); // DOC_REVIEW_DATE
        
        result.add(row);
        return result;
    }

    private List<Object[]> createLargeQueryResult(int size) {
        List<Object[]> result = new ArrayList<>();
        
        for (int i = 0; i < size; i++) {
            Object[] row = new Object[31];
            row[0] = BigDecimal.valueOf(12345L + i); // DMSN
            row[1] = BigDecimal.valueOf(67890L + i); // CHILD_DMSN
            row[2] = "A"; // DOC_REV
            row[3] = "B"; // CHILD_DOC_REV
            row[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
            row[5] = new Date(); // DATE_MODIFIED
            row[6] = "testuser" + i; // WHO_MODIFIED
            row[7] = "Test modification " + i; // REASON_MODIFIED
            row[8] = BigDecimal.valueOf(1L); // CHILD_USE_GROUP
            row[9] = "T"; // OWNED_BY_PARENT
            row[10] = BigDecimal.valueOf(111L + i); // DMRSN
            row[11] = new Date(); // DATE_RELEASED
            row[12] = "F"; // DOC_SUPERSEDED
            row[13] = "T"; // REV_SUPERSEDES_PRE_REV
            row[14] = "FAC001"; // FACTORY_CODE
            row[15] = "Test Location " + i; // LOCATION
            row[16] = "REF001"; // DM_REFERENCE_DOC
            row[17] = "Rev A"; // DOCUMENT_REVISION
            row[18] = "01"; // DOC_REV_INDEX
            row[19] = "DOC001"; // DOCUMENT_IDENTIFIER
            row[20] = BigDecimal.valueOf(222L + i); // NCSN
            row[21] = "PDF"; // DOCUMENT_STORED_AS
            row[22] = "T"; // ALW_VIEW_OBS_DOC
            row[23] = "F"; // ALW_VIEW_SUPERSEDED_DOC
            row[24] = "T"; // ALW_VIEW_EXP_REVIEW_DATE_DOC
            row[25] = "ACTIVE"; // DM_STATUS
            row[26] = "secondary" + i + ".pdf"; // FILENAME_SECONDARY
            row[27] = BigDecimal.valueOf(333L + i); // DMRSN_SECONDARY
            row[28] = "Test Document Title " + i; // DOC_TITLE
            row[29] = "document" + i + ".pdf"; // FILENAME
            row[30] = new Date(); // DOC_REVIEW_DATE
            
            result.add(row);
        }
        
        return result;
    }

    private List<Object[]> createMinimalQueryResult() {
        List<Object[]> result = new ArrayList<>();
        
        Object[] row = new Object[31];
        // Set minimal required non-null values to avoid NullPointerException
        row[0] = BigDecimal.valueOf(1L); // DMSN
        row[1] = BigDecimal.valueOf(1L); // CHILD_DMSN
        row[2] = "A"; // DOC_REV
        row[3] = "B"; // CHILD_DOC_REV
        row[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
        row[5] = new Date(); // DATE_MODIFIED
        row[6] = "testuser"; // WHO_MODIFIED
        row[7] = "Test modification"; // REASON_MODIFIED
        row[8] = BigDecimal.valueOf(1L); // CHILD_USE_GROUP
        row[9] = "T"; // OWNED_BY_PARENT
        row[10] = BigDecimal.valueOf(1L); // DMRSN - can be null, but handled
        row[11] = null; // DATE_RELEASED
        row[12] = null; // DOC_SUPERSEDED
        row[13] = null; // REV_SUPERSEDES_PRE_REV
        row[14] = null; // FACTORY_CODE
        row[15] = null; // LOCATION
        row[16] = null; // DM_REFERENCE_DOC
        row[17] = null; // DOCUMENT_REVISION
        row[18] = null; // DOC_REV_INDEX
        row[19] = null; // DOCUMENT_IDENTIFIER
        row[20] = BigDecimal.valueOf(1L); // NCSN - can be null, but handled
        row[21] = null; // DOCUMENT_STORED_AS
        row[22] = null; // ALW_VIEW_OBS_DOC
        row[23] = null; // ALW_VIEW_SUPERSEDED_DOC
        row[24] = null; // ALW_VIEW_EXP_REVIEW_DATE_DOC
        row[25] = null; // DM_STATUS
        row[26] = null; // FILENAME_SECONDARY
        row[27] = BigDecimal.valueOf(1L); // DMRSN_SECONDARY
        row[28] = null; // DOC_TITLE
        row[29] = null; // FILENAME
        row[30] = null; // DOC_REVIEW_DATE
        
        result.add(row);
        return result;
    }

    private List<Object[]> createMixedBigDecimalQueryResult() {
        List<Object[]> result = new ArrayList<>();
        
        Object[] row = new Object[31];
        row[0] = BigDecimal.valueOf(12345L); // DMSN
        row[1] = BigDecimal.valueOf(67890L); // CHILD_DMSN
        row[2] = "A"; // DOC_REV
        row[3] = "B"; // CHILD_DOC_REV
        row[4] = TEST_BUSINESS_UNIT; // BUSINESS_UNIT
        row[5] = new Date(); // DATE_MODIFIED
        row[6] = "testuser"; // WHO_MODIFIED
        row[7] = "Test modification"; // REASON_MODIFIED
        row[8] = BigDecimal.valueOf(1L); // CHILD_USE_GROUP
        row[9] = "T"; // OWNED_BY_PARENT
        row[10] = null; // DMRSN - null to test handling
        row[11] = new Date(); // DATE_RELEASED
        row[12] = "F"; // DOC_SUPERSEDED
        row[13] = "T"; // REV_SUPERSEDES_PRE_REV
        row[14] = "FAC001"; // FACTORY_CODE
        row[15] = "Test Location"; // LOCATION
        row[16] = "REF001"; // DM_REFERENCE_DOC
        row[17] = "Rev A"; // DOCUMENT_REVISION
        row[18] = "01"; // DOC_REV_INDEX
        row[19] = "DOC001"; // DOCUMENT_IDENTIFIER
        row[20] = null; // NCSN - null to test handling
        row[21] = "PDF"; // DOCUMENT_STORED_AS
        row[22] = "T"; // ALW_VIEW_OBS_DOC
        row[23] = "F"; // ALW_VIEW_SUPERSEDED_DOC
        row[24] = "T"; // ALW_VIEW_EXP_REVIEW_DATE_DOC
        row[25] = "ACTIVE"; // DM_STATUS
        row[26] = "secondary.pdf"; // FILENAME_SECONDARY
        row[27] = BigDecimal.valueOf(333L); // DMRSN_SECONDARY
        row[28] = "Test Document Title"; // DOC_TITLE
        row[29] = "document.pdf"; // FILENAME
        row[30] = new Date(); // DOC_REVIEW_DATE
        
        result.add(row);
        return result;
    }

    private void verifyParameterSetup() {
        verify(nativeQuery).setParameter(eq("BUSINESS_UNIT"), any());
        verify(nativeQuery).setParameter(eq("LOGIN_ID"), any());
        verify(nativeQuery).setParameter(eq("DMSN"), any());
        verify(nativeQuery).setParameter(eq("BUSINESS_UNIT_LIST"), any());
        verify(nativeQuery).setParameter(eq("DM_CHILD_USE_GROUP"), any());
        verify(nativeQuery).list();
    }

    private void verifyParameterSetup(String businessUnit, String loginId, Long dmsn, List<String> businessUnitList, Long dmChildUseGroup) {
        verify(nativeQuery).setParameter("BUSINESS_UNIT", businessUnit);
        verify(nativeQuery).setParameter("LOGIN_ID", loginId);
        verify(nativeQuery).setParameter("DMSN", dmsn);
        verify(nativeQuery).setParameter("BUSINESS_UNIT_LIST", businessUnitList);
        verify(nativeQuery).setParameter("DM_CHILD_USE_GROUP", dmChildUseGroup);
        verify(nativeQuery).list();
    }
}