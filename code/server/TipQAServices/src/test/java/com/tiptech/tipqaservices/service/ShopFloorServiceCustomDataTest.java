package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnCustomDataSummary;
import com.tiptech.tipqadatamodel.dto.CustomDataFieldDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link ShopFloorService} custom data population methods.
 *
 * Tests cover the pagination feature (TFS #2375775) for SFE - Shop Floor List:
 * - saveOperationStepWithCustomData: Saves operation step and populates custom data summary
 * - populateCustomDataSummaryForOperationStep: Populates custom data for already-saved operation steps
 * - Element processing for various types (standard, timeControlled, timeLapseEvent, recordAsset)
 * - JSON attribute parsing and data type determination
 * - Error handling and edge cases
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ShopFloorService Custom Data Tests")
class ShopFloorServiceCustomDataTest {

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private Session session;

    @Mock
    private Transaction transaction;

    @Mock
    private NativeQuery<Object> nativeQuery;

    @Mock
    private WorkOrderDAO workOrderDAO;

    @Mock
    private ShopFloorDAO shopFloorDAO;

    @Mock
    private CustomDataCaptureService customDataCaptureService;

    @InjectMocks
    private ShopFloorService shopFloorService;

    @BeforeEach
    void setUp() {
        // Inject mocked dependencies
        ReflectionTestUtils.setField(shopFloorService, "sessionFactory", sessionFactory);
        ReflectionTestUtils.setField(shopFloorService, "workOrderDAO", workOrderDAO);
        ReflectionTestUtils.setField(shopFloorService, "shopFloorDAO", shopFloorDAO);
        ReflectionTestUtils.setField(shopFloorService, "customDataCaptureService", customDataCaptureService);

        // Setup session factory and transaction mocks
        when(sessionFactory.openSession()).thenReturn(session);
        when(session.beginTransaction()).thenReturn(transaction);
        when(transaction.isActive()).thenReturn(true);

        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
    }

    @Nested
    @DisplayName("saveOperationStepWithCustomData Tests")
    class SaveOperationStepWithCustomDataTests {

        @Test
        @DisplayName("should save operation step and populate custom data summary when operation is new")
        void should_SaveAndPopulateCustomData_When_OperationStepIsNew() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(
                    createStandardElement("ELEM_001", "Test Element", "text")
            ));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(workOrderDAO).saveGWorkOrderOperationSteps(opStep, true);
            verify(sessionFactory).openSession();
            verify(session).beginTransaction();
            verify(customDataCaptureService).getElementsByCustomRecord(any(), any(CustomElementGetRequestDTO.class));
            verify(shopFloorDAO, atLeastOnce()).saveOrUpdateCustomDataSummaryRecord(any(), any(SnCustomDataSummary.class));
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("should save operation step and populate custom data summary when updating existing operation")
        void should_SaveAndPopulateCustomData_When_OperationStepIsUpdated() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(
                    createStandardElement("ELEM_002", "Updated Element", "number")
            ));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, false);

            // Assert
            verify(workOrderDAO).saveGWorkOrderOperationSteps(opStep, false);
            verify(customDataCaptureService).getElementsByCustomRecord(any(), any(CustomElementGetRequestDTO.class));
            verify(shopFloorDAO, atLeastOnce()).saveOrUpdateCustomDataSummaryRecord(any(), any(SnCustomDataSummary.class));
        }

        @Test
        @DisplayName("should handle operation step without operation history gracefully")
        void should_HandleGracefully_When_NoOperationHistoryPk() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, null);

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(workOrderDAO).saveGWorkOrderOperationSteps(opStep, true);
            verify(sessionFactory).openSession();
            verify(customDataCaptureService, never()).getElementsByCustomRecord(any(), any());
            verify(transaction).commit();
        }

        @Test
        @DisplayName("should handle operation step with no custom elements configured")
        void should_HandleGracefully_When_NoCustomElementsConfigured() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, new ArrayList<>()); // Empty list

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(workOrderDAO).saveGWorkOrderOperationSteps(opStep, true);
            verify(customDataCaptureService).getElementsByCustomRecord(any(), any(CustomElementGetRequestDTO.class));
            verify(shopFloorDAO, never()).saveOrUpdateCustomDataSummaryRecord(any(), any());
        }

        @Test
        @DisplayName("should rollback transaction when error occurs during custom data population")
        void should_RollbackTransaction_When_ErrorOccursDuringPopulation() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(
                    createStandardElement("ELEM_001", "Test", "text")
            ));

            doThrow(new RuntimeException("Database error"))
                    .when(shopFloorDAO).saveOrUpdateCustomDataSummaryRecord(any(), any());

            // Act - Operation step save succeeds, but custom data population fails
            // Exception is caught and not propagated (non-critical operation)
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(workOrderDAO).saveGWorkOrderOperationSteps(opStep, true);
            verify(transaction).rollback();
            verify(session).close();
        }
    }

    @Nested
    @DisplayName("populateCustomDataSummaryForOperationStep Tests")
    class PopulateCustomDataSummaryForOperationStepTests {

        @BeforeEach
        void setUpNestedTests() {
            // shopFloorService is already a real instance with mocked dependencies via @InjectMocks
            // Dependencies are already injected in the main setUp() method
            // No additional configuration needed - real methods are called by default
        }

        @Test
        @DisplayName("should populate custom data for already-saved operation step")
        void should_PopulateCustomData_When_OperationStepAlreadySaved() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(
                    createStandardElement("ELEM_001", "Test Element", "text")
            ));

            // Act
            shopFloorService.populateCustomDataSummaryForOperationStep(opStep);

            // Assert
            verify(workOrderDAO, never()).saveGWorkOrderOperationSteps(any(), anyBoolean());
            verify(customDataCaptureService).getElementsByCustomRecord(any(), any(CustomElementGetRequestDTO.class));
            verify(shopFloorDAO, atLeastOnce()).saveOrUpdateCustomDataSummaryRecord(any(), any(SnCustomDataSummary.class));
        }

        @Test
        @DisplayName("should not save operation step when calling populateCustomDataSummaryForOperationStep")
        void should_NotSaveOperationStep_When_PopulatingForSavedStep() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, new ArrayList<>());

            // Act
            shopFloorService.populateCustomDataSummaryForOperationStep(opStep);

            // Assert
            verify(workOrderDAO, never()).saveGWorkOrderOperationSteps(any(), anyBoolean());
            verify(sessionFactory).openSession();
            verify(session).close();
        }
    }

    @Nested
    @DisplayName("Standard Element Processing Tests")
    class StandardElementProcessingTests {

        @ParameterizedTest
        @MethodSource("provideStandardElementTestCases")
        @DisplayName("should process standard elements with correct data types")
        void should_ProcessStandardElements_With_CorrectDataTypes(
                String elementType, String expectedDataType, String description) throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO element = createStandardElement("ELEM_001", "Test", elementType);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(element));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            // Skip assertions for element types that should be skipped
            if ("textarea".equals(elementType) || "customDataCalculation".equals(elementType)) {
                verify(shopFloorDAO, never()).saveOrUpdateCustomDataSummaryRecord(any(), any());
            } else {
                ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
                verify(shopFloorDAO, atLeastOnce()).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

                SnCustomDataSummary captured = captor.getValue();
                assertThat(captured.getDataType()).isEqualTo(expectedDataType);
                assertThat(captured.getElementId()).isEqualTo("1"); // Converted from Long to String
                assertThat(captured.getDisplayName()).isEqualTo("Test");
                assertThat(captured.getElementValue()).isEmpty();
            }
        }

        static Stream<Arguments> provideStandardElementTestCases() {
            return Stream.of(
                    Arguments.of("text", "string", "Text element"),
                    Arguments.of("textarea", "string", "Textarea element - should be skipped"),
                    Arguments.of("number", "number", "Number element"),
                    Arguments.of("date", "date", "Date element"),
                    Arguments.of("datetime", "datetime", "DateTime element"),
                    Arguments.of("dropdown", "string", "Dropdown element"),
                    Arguments.of("checkbox", "boolean", "Checkbox element"),
                    Arguments.of("customDataCalculation", "number", "Calculation element")
            );
        }

        @Test
        @DisplayName("should skip section headers and non-data elements")
        void should_SkipNonDataElements_When_ProcessingElements() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            List<CustomElementDTO> elements = Arrays.asList(
                    createElementWithType("sectionHeader", "O"),
                    createStandardElement("ELEM_001", "Valid Element", "text"),
                    createElementWithType("attachmentbarWithTextarea", "O"),
                    createElementWithType("spcDataEntry", "O")
            );
            setupMocksForCustomDataPopulation(1001L, 5L, elements);

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(1)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());
            assertThat(captor.getValue().getElementId()).isEqualTo("1"); // Converted from Long to String
        }

        @Test
        @DisplayName("should skip non-operation-level elements")
        void should_SkipNonOperationLevelElements_When_ProcessingElements() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            List<CustomElementDTO> elements = Arrays.asList(
                    createElementWithDataCaptureLevel("ELEM_001", "Batch Level", "text", "B"),
                    createElementWithDataCaptureLevel("ELEM_002", "Operation Level", "text", "O"),
                    createElementWithDataCaptureLevel("ELEM_003", "Other Level", "text", "X")
            );
            setupMocksForCustomDataPopulation(1001L, 5L, elements);

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(1)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());
            assertThat(captor.getValue().getElementId()).isEqualTo("2"); // Converted from Long to String
            assertThat(captor.getValue().getDisplayName()).isEqualTo("Operation Level");
        }
    }

    @Nested
    @DisplayName("Time Controlled Element Processing Tests")
    class TimeControlledElementProcessingTests {

        @Test
        @DisplayName("should create four records for timeControlled element")
        void should_CreateFourRecords_When_ProcessingTimeControlledElement() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO timeElement = createTimeControlledElement("Time Test", "60");
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(timeElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(4)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            List<SnCustomDataSummary> allRecords = captor.getAllValues();
            assertThat(allRecords).hasSize(4);

            // Verify timeDuration
            SnCustomDataSummary timeDuration = findRecordByElementId(allRecords, "timeDuration");
            assertThat(timeDuration).isNotNull();
            assertThat(timeDuration.getDisplayName()).isEqualTo("Time Duration");
            assertThat(timeDuration.getElementValue()).isEqualTo("Time Test");
            assertThat(timeDuration.getDataType()).isEqualTo("string");

            // Verify startTime
            SnCustomDataSummary startTime = findRecordByElementId(allRecords, "startTime");
            assertThat(startTime).isNotNull();
            assertThat(startTime.getDisplayName()).isEqualTo("Start Time");
            assertThat(startTime.getDataType()).isEqualTo("string");

            // Verify endTime
            SnCustomDataSummary endTime = findRecordByElementId(allRecords, "endTime");
            assertThat(endTime).isNotNull();
            assertThat(endTime.getDisplayName()).isEqualTo("End Time");
            assertThat(endTime.getDataType()).isEqualTo("string");

            // Verify DURATION
            SnCustomDataSummary duration = findRecordByElementId(allRecords, "DURATION");
            assertThat(duration).isNotNull();
            assertThat(duration.getDisplayName()).isEqualTo("Duration");
            assertThat(duration.getElementValue()).isEqualTo("60");
            assertThat(duration.getDataType()).isEqualTo("number");
        }

        @Test
        @DisplayName("should handle timeControlled element without duration attribute")
        void should_HandleTimeControlled_When_NoDurationAttribute() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO timeElement = createTimeControlledElement("Time Test", null);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(timeElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(4)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            SnCustomDataSummary duration = findRecordByElementId(captor.getAllValues(), "DURATION");
            assertThat(duration.getElementValue()).isEmpty();
        }

        @Test
        @DisplayName("should handle timeControlled element with invalid JSON attributes")
        void should_HandleTimeControlled_When_InvalidJsonAttributes() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO timeElement = createStandardElement("ELEM_001", "Time Test", "timeControlled");
            timeElement.setAttributes("{ invalid json }");
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(timeElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert - Should still create 4 records, but DURATION will be empty
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(4)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            SnCustomDataSummary duration = findRecordByElementId(captor.getAllValues(), "DURATION");
            assertThat(duration.getElementValue()).isEmpty();
        }
    }

    @Nested
    @DisplayName("Time Lapse Event Element Processing Tests")
    class TimeLapseEventElementProcessingTests {

        @Test
        @DisplayName("should create two records for timeLapseEvent element")
        void should_CreateTwoRecords_When_ProcessingTimeLapseEventElement() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO timeLapseElement = createStandardElement("ELEM_001", "Time Lapse Test", "timeLapseEvent");
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(timeLapseElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(2)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            List<SnCustomDataSummary> allRecords = captor.getAllValues();
            assertThat(allRecords).hasSize(2);

            // Verify timeLapseWarning
            SnCustomDataSummary warning = findRecordByElementId(allRecords, "timeLapseWarning");
            assertThat(warning).isNotNull();
            assertThat(warning.getDisplayName()).isEqualTo("Time Lapse Warning");
            assertThat(warning.getDataType()).isEqualTo("string");
            assertThat(warning.getElementValue()).isEmpty();

            // Verify timeLapseExpirationDate
            SnCustomDataSummary expirationDate = findRecordByElementId(allRecords, "timeLapseExpirationDate");
            assertThat(expirationDate).isNotNull();
            assertThat(expirationDate.getDisplayName()).isEqualTo("Time Lapse Expiration Date");
            assertThat(expirationDate.getDataType()).isEqualTo("datetime");
            assertThat(expirationDate.getElementValue()).isEmpty();
        }
    }

    @Nested
    @DisplayName("Record Asset Element Processing Tests")
    class RecordAssetElementProcessingTests {

        @Test
        @DisplayName("should create single record for recordAsset with undefined assetInputType")
        void should_CreateSingleRecord_When_AssetInputTypeIsUndefined() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO assetElement = createRecordAssetElement("123", "Asset Test", null);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(assetElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(1)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            SnCustomDataSummary record = captor.getValue();
            assertThat(record.getElementId()).isEqualTo("123");
            assertThat(record.getDisplayName()).isEqualTo("Asset Test");
            assertThat(record.getDataType()).isEqualTo("string");
        }

        @Test
        @DisplayName("should create multiple records for recordAsset with assetNumber groups")
        void should_CreateMultipleRecords_When_AssetInputTypeIsAssetNumber() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            String groupsJson = "[{\"groupName\":\"Group A\"},{\"groupName\":\"Group B\"},{\"groupName\":\"Group A\"}]";
            CustomElementDTO assetElement = createRecordAssetElement("123", "Asset Test", "assetNumber", groupsJson);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(assetElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(2)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            List<SnCustomDataSummary> allRecords = captor.getAllValues();
            assertThat(allRecords).hasSize(2); // Distinct groups only

            // Verify distinct group names
            assertThat(allRecords.stream().map(SnCustomDataSummary::getElementId))
                    .containsExactlyInAnyOrder("123_Group_A", "123_Group_B");
            assertThat(allRecords.stream().map(SnCustomDataSummary::getDisplayName))
                    .allMatch(name -> name.startsWith("Record Asset Number"));
        }

        @Test
        @DisplayName("should create multiple records for recordAsset with assetFamily groups")
        void should_CreateMultipleRecords_When_AssetInputTypeIsAssetFamily() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            String groupsJson = "[{\"groupName\":\"Family X\"},{\"groupName\":\"Family Y\"}]";
            CustomElementDTO assetElement = createRecordAssetElement("456", "Family Test", "assetFamily", groupsJson);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(assetElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO, times(2)).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());

            List<SnCustomDataSummary> allRecords = captor.getAllValues();
            assertThat(allRecords.stream().map(SnCustomDataSummary::getDisplayName))
                    .allMatch(name -> name.startsWith("Record Asset From Asset Family"));
        }

        @Test
        @DisplayName("should handle recordAsset with empty groups array")
        void should_CreateNoRecords_When_AssetGroupsArrayIsEmpty() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            String emptyGroupsJson = "[]";
            CustomElementDTO assetElement = createRecordAssetElement("789", "Empty Groups", "assetNumber", emptyGroupsJson);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(assetElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(shopFloorDAO, never()).saveOrUpdateCustomDataSummaryRecord(any(), any());
        }

        @Test
        @DisplayName("should handle recordAsset with no groups attribute")
        void should_CreateSingleRecord_When_NoGroupsAttribute() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            CustomElementDTO assetElement = createStandardElement("999", "No Groups", "recordAsset");
            assetElement.setAttributes("{\"assetInputType\":\"assetNumber\"}"); // No recordAssetGroupsGrid
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(assetElement));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert - Returns 0 when assetInputType is assetNumber but no groups grid
            verify(shopFloorDAO, never()).saveOrUpdateCustomDataSummaryRecord(any(), any());
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("should handle null response from CustomDataCaptureService")
        void should_HandleGracefully_When_CustomDataServiceReturnsNull() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            Object[] mockResult = new Object[]{1001L, 5L};
            when(shopFloorDAO.getMinStepSn(any(), nullable(String.class), nullable(String.class), anyLong(), anyLong(), anyString()))
                    .thenReturn(100L);
            when(shopFloorDAO.deleteCustomDataSummaryBySnsnAndBusinessUnit(any(), anyLong(), anyString()))
                    .thenReturn(0);
            when(shopFloorDAO.getOperationHistInfo(any(), anyLong()))
                    .thenReturn(mockResult);
            when(customDataCaptureService.getElementsByCustomRecord(any(), any()))
                    .thenReturn(null);

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(shopFloorDAO, never()).saveOrUpdateCustomDataSummaryRecord(any(), any());
            verify(transaction).commit();
        }

        @Test
        @DisplayName("should handle exception from G_OPERATION_HIST query")
        void should_HandleGracefully_When_OperationHistQueryFails() {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            when(shopFloorDAO.getMinStepSn(any(), nullable(String.class), nullable(String.class), anyLong(), anyLong(), anyString()))
                    .thenReturn(100L);
            when(shopFloorDAO.deleteCustomDataSummaryBySnsnAndBusinessUnit(any(), anyLong(), anyString()))
                    .thenReturn(0);
            when(shopFloorDAO.getOperationHistInfo(any(), anyLong()))
                    .thenThrow(new RuntimeException("Database error"));

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            verify(workOrderDAO).saveGWorkOrderOperationSteps(opStep, true);
            verify(transaction).rollback();
            verify(session).close();
        }

        @Test
        @DisplayName("should handle mixed element types in single operation")
        void should_ProcessAllElements_When_MixedElementTypes() throws Exception {
            // Arrange
            GWorkOrderOperationSteps opStep = createTestOperationStep(12345L, 1001L);
            List<CustomElementDTO> mixedElements = Arrays.asList(
                    createStandardElement("ELEM_001", "Text Field", "text"),
                    createTimeControlledElement("Time Test", "30"),
                    createStandardElement("ELEM_002", "Number Field", "number"),
                    createStandardElement("ELEM_003", "Time Lapse", "timeLapseEvent")
            );
            setupMocksForCustomDataPopulation(1001L, 5L, mixedElements);

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            // Should create: 1 (text) + 4 (timeControlled) + 1 (number) + 2 (timeLapse) = 8 records
            verify(shopFloorDAO, times(8)).saveOrUpdateCustomDataSummaryRecord(any(), any(SnCustomDataSummary.class));
        }

        @Test
        @DisplayName("should handle operation step with very large SNSN value")
        void should_HandleLargeSnsnValue_When_ProcessingOperationStep() throws Exception {
            // Arrange
            long largeSnsn = Long.MAX_VALUE;
            GWorkOrderOperationSteps opStep = createTestOperationStep(largeSnsn, 1001L);
            setupMocksForCustomDataPopulation(1001L, 5L, Arrays.asList(
                    createStandardElement("ELEM_001", "Test", "text")
            ));

            // Override mock to return the large SNSN value for this test
            when(shopFloorDAO.getMinStepSn(any(), nullable(String.class), nullable(String.class), anyLong(), anyLong(), anyString()))
                    .thenReturn(largeSnsn);

            // Act
            shopFloorService.saveOperationStepWithCustomData(opStep, true);

            // Assert
            ArgumentCaptor<SnCustomDataSummary> captor = ArgumentCaptor.forClass(SnCustomDataSummary.class);
            verify(shopFloorDAO).saveOrUpdateCustomDataSummaryRecord(any(), captor.capture());
            assertThat(captor.getValue().getSnsn()).isEqualTo(largeSnsn);
        }
    }

    // Helper methods for creating test objects
    private GWorkOrderOperationSteps createTestOperationStep(long stepSn, Long gOperationHistPk) {
        GWorkOrderOperationSteps opStep = new GWorkOrderOperationSteps();
        opStep.setStepSn(stepSn);
        opStep.setGOperationHistPk(gOperationHistPk);
        opStep.setBusinessUnit("BU001");
        opStep.setWorkOrder("WO12345");
        return opStep;
    }

    private CustomElementDTO createStandardElement(String elementId, String label, String elementType) {
        CustomElementDTO element = new CustomElementDTO();
        element.setElementId(Long.parseLong(elementId.replaceAll("[^0-9]", "0")));
        element.setLabel(label);
        element.setElementType(elementType);
        element.setDataCaptureLevel("O"); // Operation level
        element.setAttributes(null);
        return element;
    }

    private CustomElementDTO createElementWithType(String elementType, String dataCaptureLevel) {
        CustomElementDTO element = new CustomElementDTO();
        element.setElementId(System.currentTimeMillis());
        element.setLabel("Test Element");
        element.setElementType(elementType);
        element.setDataCaptureLevel(dataCaptureLevel);
        return element;
    }

    private CustomElementDTO createElementWithDataCaptureLevel(String elementId, String label,
                                                                String elementType, String dataCaptureLevel) {
        CustomElementDTO element = createStandardElement(elementId, label, elementType);
        element.setDataCaptureLevel(dataCaptureLevel);
        return element;
    }

    private CustomElementDTO createTimeControlledElement(String label, String duration) {
        CustomElementDTO element = createStandardElement("ELEM_TIME", label, "timeControlled");
        if (duration != null) {
            element.setAttributes("{\"duration\":\"" + duration + "\"}");
        } else {
            element.setAttributes("{}");
        }
        return element;
    }

    private CustomElementDTO createRecordAssetElement(String elementId, String label, String assetInputType) {
        return createRecordAssetElement(elementId, label, assetInputType, null);
    }

    private CustomElementDTO createRecordAssetElement(String elementId, String label,
                                                       String assetInputType, String groupsJson) {
        CustomElementDTO element = createStandardElement(elementId, label, "recordAsset");
        if (assetInputType == null) {
            element.setAttributes("{}");
        } else if (groupsJson != null) {
            element.setAttributes("{\"assetInputType\":\"" + assetInputType +
                    "\",\"recordAssetGroupsGrid\":" + groupsJson + "}");
        } else {
            element.setAttributes("{\"assetInputType\":\"" + assetInputType + "\"}");
        }
        return element;
    }

    private void setupMocksForCustomDataPopulation(Long gOperationHistPk, Long gOperationPk,
                                                    List<CustomElementDTO> elements) throws Exception {
        Object[] mockResult = new Object[]{gOperationPk, 5L};

        // Mock shopFloorDAO methods
        // Note: operationCode can be null, so use nullable() instead of anyString()
        when(shopFloorDAO.getMinStepSn(any(), nullable(String.class), nullable(String.class), anyLong(), anyLong(), anyString()))
                .thenReturn(100L);
        when(shopFloorDAO.deleteCustomDataSummaryBySnsnAndBusinessUnit(any(), anyLong(), anyString()))
                .thenReturn(0);
        when(shopFloorDAO.getOperationHistInfo(any(), anyLong()))
                .thenReturn(mockResult);

        CustomElementGetResponseDTO response = new CustomElementGetResponseDTO();
        response.setElements(elements);

        // Create GUiCustomRecords with enableCustomDataCapture = "T"
        com.tiptech.tipqadatamodel.domain.GUiCustomRecords customRecordDetail = new com.tiptech.tipqadatamodel.domain.GUiCustomRecords();
        customRecordDetail.setEnableCustomDataCapture("T");
        response.setCustomRecordDetail(customRecordDetail);

        when(customDataCaptureService.getElementsByCustomRecord(any(), any()))
                .thenReturn(response);
    }

    private SnCustomDataSummary findRecordByElementId(List<SnCustomDataSummary> records, String elementId) {
        return records.stream()
                .filter(r -> elementId.equals(r.getElementId()))
                .findFirst()
                .orElse(null);
    }
}
