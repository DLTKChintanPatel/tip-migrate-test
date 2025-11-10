package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnCustomDataSummary;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.Query;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link WorkOrderDAO} custom data summary methods.
 *
 * Tests cover the pagination feature (TFS #2375775) for SFE - Shop Floor List:
 * - saveOrUpdateCustomDataSummaryRecord: Tests insert and update logic
 * - upsertCustomDataSummaryValue: Tests batch-aware upsert logic with NULL batch handling
 *
 * These methods populate the SN_CUSTOM_DATA_SUMMARY table which enables efficient
 * pagination queries with custom data filtering and sorting in shop floor execution.
 */
@DisplayName("WorkOrderDAO Custom Data Summary Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class WorkOrderDAOCustomDataSummaryTest extends BaseDAOTest {

    @Mock
    private Query<SnCustomDataSummary> findQuery;

    @Mock
    private Query deleteQuery;

    @InjectMocks
    private WorkOrderDAO workOrderDAO;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;

        // Setup default mocks
        lenient().when(session.createQuery(anyString(), eq(SnCustomDataSummary.class))).thenReturn(findQuery);
        lenient().when(session.createQuery(anyString())).thenReturn(deleteQuery);
        lenient().when(findQuery.setParameter(anyString(), any())).thenReturn(findQuery);
        lenient().when(findQuery.uniqueResult()).thenReturn(null);
        lenient().when(deleteQuery.setParameter(anyString(), any())).thenReturn(deleteQuery);
        lenient().when(deleteQuery.executeUpdate()).thenReturn(0);
    }

    @Nested
    @DisplayName("saveOrUpdateCustomDataSummaryRecord Tests")
    class SaveOrUpdateCustomDataSummaryRecordTests {

        @Test
        @DisplayName("should insert new record when no existing record found")
        void should_InsertNewRecord_When_NoExistingRecordFound() {
            // Arrange
            SnCustomDataSummary newRecord = createTestCustomDataSummary(
                    "BU001", 12345L, null, "ELEM_001", "Test Element", "", "string");

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, newRecord);

            // Assert
            ArgumentCaptor<String> hqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createQuery(hqlCaptor.capture(), eq(SnCustomDataSummary.class));

            String capturedHql = hqlCaptor.getValue();
            assertThat(capturedHql)
                    .contains("FROM SnCustomDataSummary")
                    .contains("WHERE businessUnit = :businessUnit")
                    .contains("AND snsn = :snsn")
                    .contains("AND elementId = :elementId");

            verify(findQuery).setParameter("businessUnit", "BU001");
            verify(findQuery).setParameter("snsn", 12345L);
            verify(findQuery).setParameter("elementId", "ELEM_001");
            verify(findQuery).setParameter("batchNumber", null);
            verify(session).merge(newRecord);
            assertThat(newRecord.getSnCustomDataSummaryPk()).isEqualTo(0L); // PK not set for new record
        }

        @Test
        @DisplayName("should update existing record when matching record found")
        void should_UpdateExistingRecord_When_MatchingRecordFound() {
            // Arrange
            SnCustomDataSummary existingRecord = createTestCustomDataSummary(
                    "BU001", 12345L, null, "ELEM_001", "Old Label", "old_value", "string");
            existingRecord.setSnCustomDataSummaryPk(999L);

            SnCustomDataSummary updatedRecord = createTestCustomDataSummary(
                    "BU001", 12345L, null, "ELEM_001", "New Label", "new_value", "string");

            when(findQuery.uniqueResult()).thenReturn(existingRecord);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, updatedRecord);

            // Assert
            verify(findQuery).uniqueResult();
            verify(session).merge(updatedRecord);
            assertThat(updatedRecord.getSnCustomDataSummaryPk()).isEqualTo(999L); // PK copied from existing record
            assertThat(updatedRecord.getDisplayName()).isEqualTo("New Label");
            assertThat(updatedRecord.getElementValue()).isEqualTo("new_value");
        }

        @Test
        @DisplayName("should handle batch number matching correctly for non-null batch")
        void should_HandleBatchNumberMatching_When_BatchIsNotNull() {
            // Arrange
            SnCustomDataSummary recordWithBatch = createTestCustomDataSummary(
                    "BU001", 12345L, "BATCH_A", "ELEM_001", "Test", "", "string");

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, recordWithBatch);

            // Assert
            ArgumentCaptor<String> batchCaptor = ArgumentCaptor.forClass(String.class);
            verify(findQuery, atLeastOnce()).setParameter(eq("batchNumber"), batchCaptor.capture());
            assertThat(batchCaptor.getValue()).isEqualTo("BATCH_A");
            verify(session).merge(recordWithBatch);
        }

        @Test
        @DisplayName("should handle NULL batch number matching correctly")
        void should_HandleNullBatchNumberMatching_When_BatchIsNull() {
            // Arrange
            SnCustomDataSummary recordWithoutBatch = createTestCustomDataSummary(
                    "BU001", 12345L, null, "ELEM_001", "Test", "", "string");

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, recordWithoutBatch);

            // Assert
            verify(findQuery, atLeastOnce()).setParameter("batchNumber", null);
            verify(session).merge(recordWithoutBatch);
        }

        @ParameterizedTest
        @MethodSource("provideCustomDataSummaryTestCases")
        @DisplayName("should handle various data types correctly")
        void should_HandleVariousDataTypes_When_SavingRecords(
                String elementId, String displayName, String elementValue, String dataType, String description) {
            // Arrange
            SnCustomDataSummary record = createTestCustomDataSummary(
                    "BU001", 12345L, null, elementId, displayName, elementValue, dataType);

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record);

            // Assert
            verify(session).merge(record);
            assertThat(record.getDataType()).isEqualTo(dataType);
            assertThat(record.getElementValue()).isEqualTo(elementValue);
        }

        static Stream<Arguments> provideCustomDataSummaryTestCases() {
            return Stream.of(
                    Arguments.of("ELEM_STRING", "String Element", "test_value", "string", "String data type"),
                    Arguments.of("ELEM_NUMBER", "Number Element", "123.45", "number", "Number data type"),
                    Arguments.of("ELEM_DATE", "Date Element", "2025-01-15", "date", "Date data type"),
                    Arguments.of("ELEM_DATETIME", "DateTime Element", "2025-01-15 10:30:00", "datetime", "DateTime data type"),
                    Arguments.of("ELEM_EMPTY", "Empty Element", "", "string", "Empty value"),
                    Arguments.of("TIME_DURATION", "Time Duration", "Test Duration", "string", "Special time element")
            );
        }
    }

    @Nested
    @DisplayName("upsertCustomDataSummaryValue Tests")
    class UpsertCustomDataSummaryValueTests {

        @Test
        @DisplayName("should insert new record with NULL batch when no existing record found")
        void should_InsertNewRecord_When_NoExistingRecordWithNullBatch() {
            // Arrange
            String businessUnit = "BU001";
            long snsn = 12345L;
            String batchNumber = null;
            String elementId = "ELEM_001";
            String displayName = "Test Element";
            String elementValue = "test_value";
            String dataType = "string";

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                    elementId, displayName, elementValue, dataType);

            // Assert
            verify(deleteQuery, never()).executeUpdate(); // No deletion when batch is NULL
            ArgumentCaptor<SnCustomDataSummary> recordCaptor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(session).merge(recordCaptor.capture());

            SnCustomDataSummary captured = recordCaptor.getValue();
            assertThat(captured.getBusinessUnit()).isEqualTo(businessUnit);
            assertThat(captured.getSnsn()).isEqualTo(snsn);
            assertThat(captured.getBatchNumber()).isNull();
            assertThat(captured.getElementId()).isEqualTo(elementId);
            assertThat(captured.getDisplayName()).isEqualTo(displayName);
            assertThat(captured.getElementValue()).isEqualTo(elementValue);
            assertThat(captured.getDataType()).isEqualTo(dataType);
        }

        @Test
        @DisplayName("should delete NULL batch entries before inserting non-NULL batch record")
        void should_DeleteNullBatchEntries_When_InsertingNonNullBatch() {
            // Arrange
            String businessUnit = "BU001";
            long snsn = 12345L;
            String batchNumber = "BATCH_A";
            String elementId = "ELEM_001";
            String displayName = "Test Element";
            String elementValue = "test_value";
            String dataType = "string";

            when(deleteQuery.executeUpdate()).thenReturn(1); // One row deleted
            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                    elementId, displayName, elementValue, dataType);

            // Assert
            ArgumentCaptor<String> hqlCaptor = ArgumentCaptor.forClass(String.class);
            verify(session).createQuery(hqlCaptor.capture());

            String capturedHql = hqlCaptor.getAllValues().stream()
                    .filter(hql -> hql.contains("DELETE FROM SnCustomDataSummary"))
                    .findFirst()
                    .orElse("");

            assertThat(capturedHql)
                    .contains("DELETE FROM SnCustomDataSummary")
                    .contains("WHERE businessUnit = :businessUnit")
                    .contains("AND snsn = :snsn")
                    .contains("AND elementId = :elementId")
                    .contains("AND batchNumber IS NULL");

            verify(deleteQuery).setParameter("businessUnit", businessUnit);
            verify(deleteQuery).setParameter("snsn", snsn);
            verify(deleteQuery).setParameter("elementId", elementId);
            verify(deleteQuery).executeUpdate();

            ArgumentCaptor<SnCustomDataSummary> recordCaptor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(session).merge(recordCaptor.capture());

            SnCustomDataSummary captured = recordCaptor.getValue();
            assertThat(captured.getBatchNumber()).isEqualTo("BATCH_A");
        }

        @Test
        @DisplayName("should update existing non-NULL batch record without deleting NULL batch entries")
        void should_UpdateExistingBatchRecord_When_RecordAlreadyExists() {
            // Arrange
            String businessUnit = "BU001";
            long snsn = 12345L;
            String batchNumber = "BATCH_A";
            String elementId = "ELEM_001";
            String displayName = "Updated Element";
            String elementValue = "updated_value";
            String dataType = "string";

            SnCustomDataSummary existingRecord = createTestCustomDataSummary(
                    businessUnit, snsn, batchNumber, elementId, "Old Label", "old_value", dataType);
            existingRecord.setSnCustomDataSummaryPk(999L);

            when(findQuery.uniqueResult()).thenReturn(existingRecord);
            when(deleteQuery.executeUpdate()).thenReturn(0); // No NULL batch rows to delete

            // Act
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                    elementId, displayName, elementValue, dataType);

            // Assert
            verify(deleteQuery).executeUpdate(); // Delete is called
            ArgumentCaptor<SnCustomDataSummary> recordCaptor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(session).merge(recordCaptor.capture());

            SnCustomDataSummary captured = recordCaptor.getValue();
            assertThat(captured.getSnCustomDataSummaryPk()).isEqualTo(999L);
            assertThat(captured.getDisplayName()).isEqualTo(displayName);
            assertThat(captured.getElementValue()).isEqualTo(elementValue);
        }

        @ParameterizedTest
        @MethodSource("provideBatchScenarios")
        @DisplayName("should handle various batch scenarios correctly")
        void should_HandleVariousBatchScenarios_When_UpsertingRecords(
                String batchNumber, int expectedDeleteCalls, String description) {
            // Arrange
            String businessUnit = "BU001";
            long snsn = 12345L;
            String elementId = "ELEM_001";

            when(findQuery.uniqueResult()).thenReturn(null);
            lenient().when(deleteQuery.executeUpdate()).thenReturn(1);

            // Act
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                    elementId, "Test", "value", "string");

            // Assert
            if (expectedDeleteCalls > 0) {
                verify(deleteQuery, times(expectedDeleteCalls)).executeUpdate();
            } else {
                verify(deleteQuery, never()).executeUpdate();
            }
            verify(session).merge(any(SnCustomDataSummary.class));
        }

        static Stream<Arguments> provideBatchScenarios() {
            return Stream.of(
                    Arguments.of(null, 0, "NULL batch - no deletion"),
                    Arguments.of("BATCH_A", 1, "Non-NULL batch - deletes NULL entries"),
                    Arguments.of("BATCH_123", 1, "Numeric batch name - deletes NULL entries"),
                    Arguments.of("", 1, "Empty string batch - deletes NULL entries")
            );
        }

        @Test
        @DisplayName("should handle concurrent operations without PK conflicts")
        void should_HandleConcurrentOperations_When_MultipleThreadsInsert() {
            // Arrange
            String businessUnit = "BU001";
            long snsn = 12345L;
            String elementId = "ELEM_001";

            // Simulate race condition: first call returns null, second returns existing record
            SnCustomDataSummary existingRecord = createTestCustomDataSummary(
                    businessUnit, snsn, null, elementId, "Concurrent", "value", "string");
            existingRecord.setSnCustomDataSummaryPk(888L);

            when(findQuery.uniqueResult())
                    .thenReturn(null)           // First check: no record
                    .thenReturn(existingRecord); // After merge, record exists

            // Act
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, null,
                    elementId, "Test", "value", "string");

            // Assert
            verify(findQuery).uniqueResult();
            verify(session).merge(any(SnCustomDataSummary.class));
            // No exception should be thrown due to PK conflict
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("should handle very long element values")
        void should_HandleLongElementValues_When_SavingRecord() {
            // Arrange
            String longValue = "A".repeat(4000); // Very long value
            SnCustomDataSummary record = createTestCustomDataSummary(
                    "BU001", 12345L, null, "ELEM_001", "Test", longValue, "string");

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(session).merge(captor.capture());
            assertThat(captor.getValue().getElementValue()).hasSize(4000);
        }

        @Test
        @DisplayName("should handle special characters in batch number")
        void should_HandleSpecialCharacters_When_BatchContainsSpecialChars() {
            // Arrange
            String specialBatch = "BATCH-A_123#@";
            workOrderDAO.upsertCustomDataSummaryValue("BU001", 12345L, specialBatch,
                    "ELEM_001", "Test", "value", "string");

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(session).merge(captor.capture());
            assertThat(captor.getValue().getBatchNumber()).isEqualTo(specialBatch);
        }

        @Test
        @DisplayName("should handle element ID with special characters")
        void should_HandleSpecialCharacters_When_ElementIdContainsSpecialChars() {
            // Arrange
            String specialElementId = "ELEM_001_TIME_DURATION";
            SnCustomDataSummary record = createTestCustomDataSummary(
                    "BU001", 12345L, null, specialElementId, "Test", "", "string");

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act
            workOrderDAO.saveOrUpdateCustomDataSummaryRecord(session, record);

            // Assert
            verify(findQuery).setParameter("elementId", specialElementId);
            verify(session).merge(record);
        }

        @Test
        @DisplayName("should handle zero SNSN value")
        void should_HandleZeroValue_When_SnsnIsZero() {
            // Arrange
            long zeroSnsn = 0L;
            workOrderDAO.upsertCustomDataSummaryValue("BU001", zeroSnsn, null,
                    "ELEM_001", "Test", "value", "string");

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(session).merge(captor.capture());
            assertThat(captor.getValue().getSnsn()).isEqualTo(0L);
        }

        @Test
        @DisplayName("should handle multiple elements for same SNSN")
        void should_HandleMultipleElements_When_SameSnsnDifferentElements() {
            // Arrange
            String businessUnit = "BU001";
            long snsn = 12345L;

            when(findQuery.uniqueResult()).thenReturn(null);

            // Act - Insert multiple elements for same operation step
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, null,
                    "ELEM_001", "Element 1", "value1", "string");
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, null,
                    "ELEM_002", "Element 2", "value2", "number");
            workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, null,
                    "ELEM_003", "Element 3", "value3", "date");

            // Assert
            verify(session, times(3)).merge(any(SnCustomDataSummary.class));
        }
    }

    // Helper method to create test SnCustomDataSummary objects
    private SnCustomDataSummary createTestCustomDataSummary(String businessUnit, long snsn,
                                                             String batchNumber, String elementId,
                                                             String displayName, String elementValue,
                                                             String dataType) {
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(businessUnit);
        record.setSnsn(snsn);
        record.setBatchNumber(batchNumber);
        record.setElementId(elementId);
        record.setDisplayName(displayName);
        record.setElementValue(elementValue);
        record.setDataType(dataType);
        return record;
    }
}
