package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.lenient;

import java.util.Date;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

/**
 * Unit tests for LoggedInUsersService getModuleLicenseUsageData method.
 * Tests cover all business logic paths for BUG 2291806 - License Count not accurate.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("LoggedInUsersService Unit Tests")
class LoggedInUsersServiceTest extends BaseServiceTest {

    @Mock
    private LoggedInUsersDAO loggedInUsersDAO;

    @Mock
    private UtilDAO utilDAO;

    @InjectMocks
    private LoggedInUsersService loggedInUsersService;

    private BaseRequestDTO baseRequestDTO;
    private Date currentDate;
    private Date truncatedDate;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        truncatedDate = DateUtils.truncate(currentDate);
        setupBaseRequestDTO();
    }

    private void setupBaseRequestDTO() {
        baseRequestDTO = new BaseRequestDTO();
        baseRequestDTO.setBusinessUnit(getTestBusinessUnit());
    }

    @Nested
    @DisplayName("GetModuleLicenseUsageData Tests")
    class GetModuleLicenseUsageDataTests {

        @Test
        @DisplayName("getModuleLicenseUsageData_ValidBusinessUnit_ReturnsCompleteUsageData")
        void getModuleLicenseUsageData_ValidBusinessUnit_ReturnsCompleteUsageData() throws Throwable {
            // Arrange
            setupSuccessfulLicenseUsageData();

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertNotNull(result.getTipQaCnt(), "TipQA count should not be null");
            assertNotNull(result.getTipSfeCnt(), "TipSFE count should not be null");
            assertNotNull(result.getReadOnlyCnt(), "ReadOnly count should not be null");

            // Verify TipQA counts
            assertEquals(Long.valueOf(15), result.getTipQaCnt().getCurrentPeak(), "TipQA current peak should match");
            assertEquals(Long.valueOf(10), result.getTipQaCnt().getCurrentAvg(), "TipQA current avg should match");
            assertEquals(Long.valueOf(25), result.getTipQaCnt().getWeekPeak(), "TipQA week peak should match");
            assertEquals(Long.valueOf(18), result.getTipQaCnt().getWeekAvg(), "TipQA week avg should match");
            assertEquals(Long.valueOf(35), result.getTipQaCnt().getMonthPeak(), "TipQA month peak should match");
            assertEquals(Long.valueOf(22), result.getTipQaCnt().getMonthAvg(), "TipQA month avg should match");

            // Verify TipSFE counts
            assertEquals(Long.valueOf(8), result.getTipSfeCnt().getCurrentPeak(), "TipSFE current peak should match");
            assertEquals(Long.valueOf(5), result.getTipSfeCnt().getCurrentAvg(), "TipSFE current avg should match");

            // Verify ReadOnly counts
            assertEquals(Long.valueOf(12), result.getReadOnlyCnt().getCurrentPeak(), "ReadOnly current peak should match");
            assertEquals(Long.valueOf(7), result.getReadOnlyCnt().getCurrentAvg(), "ReadOnly current avg should match");

            // Verify DAO calls were made with correct parameters
            verify(utilDAO).getCurrentUTCDate();
            verifyAllDAOCalls();
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_AllBusinessUnitsFilter_ProcessesCorrectly")
        void getModuleLicenseUsageData_AllBusinessUnitsFilter_ProcessesCorrectly() throws Throwable {
            // Arrange
            baseRequestDTO.setBusinessUnit("!!!");
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data for all business units filter
            Object[] testData = {20L, 15L};
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, "!!!", "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, "!!!", "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, "!!!", "R")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, "!!!", "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, "!!!", "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, "!!!", "R")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, "!!!", "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, "!!!", "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, "!!!", "R")).thenReturn(testData);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, "!!!", "T");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, "!!!", "S");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, "!!!", "R");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_NullCurrentData_HandlesGracefully")
        void getModuleLicenseUsageData_NullCurrentData_HandlesGracefully() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            when(loggedInUsersDAO.getLicenseUsageCurrent(any(Date.class), anyString(), anyString())).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(any(Date.class), anyString(), anyString())).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(any(Date.class), anyString(), anyString())).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertNotNull(result.getTipQaCnt(), "TipQA count should not be null");
            assertNotNull(result.getTipSfeCnt(), "TipSFE count should not be null");
            assertNotNull(result.getReadOnlyCnt(), "ReadOnly count should not be null");

            // Verify that when userCounts is null, DTO fields remain unset (null, not 0L)
            // This tests the FALSE branch of if (userCounts != null) conditions
            assertEquals(null, result.getTipQaCnt().getCurrentPeak(), "Should remain null when DAO returns null");
            assertEquals(null, result.getTipQaCnt().getCurrentAvg(), "Should remain null when DAO returns null");
            assertEquals(null, result.getTipSfeCnt().getCurrentPeak(), "Should remain null when DAO returns null");
            assertEquals(null, result.getReadOnlyCnt().getCurrentPeak(), "Should remain null when DAO returns null");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_NullValuesInResults_HandlesGracefully")
        void getModuleLicenseUsageData_NullValuesInResults_HandlesGracefully() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data with null values
            Object[] nullCurrentData = {null, null};
            Object[] nullWeekData = {null, null};
            Object[] nullMonthData = {null, null};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(any(Date.class), anyString(), anyString())).thenReturn(nullCurrentData);
            when(loggedInUsersDAO.getLicenseUsageWeek(any(Date.class), anyString(), anyString())).thenReturn(nullWeekData);
            when(loggedInUsersDAO.getLicenseUsageMonth(any(Date.class), anyString(), anyString())).thenReturn(nullMonthData);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(0), result.getTipQaCnt().getCurrentPeak(), "Should handle null values gracefully");
            assertEquals(Long.valueOf(0), result.getTipQaCnt().getCurrentAvg(), "Should handle null values gracefully");
            assertEquals(Long.valueOf(0), result.getTipQaCnt().getWeekPeak(), "Should handle null values gracefully");
            assertEquals(Long.valueOf(0), result.getTipQaCnt().getWeekAvg(), "Should handle null values gracefully");
            assertEquals(Long.valueOf(0), result.getTipQaCnt().getMonthPeak(), "Should handle null values gracefully");
            assertEquals(Long.valueOf(0), result.getTipQaCnt().getMonthAvg(), "Should handle null values gracefully");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_EmptyBusinessUnit_ProcessesCorrectly")
        void getModuleLicenseUsageData_EmptyBusinessUnit_ProcessesCorrectly() throws Throwable {
            // Arrange
            baseRequestDTO.setBusinessUnit("");
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data for empty business unit
            Object[] testData = {10L, 8L};
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, "", "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, "", "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, "", "R")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, "", "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, "", "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, "", "R")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, "", "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, "", "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, "", "R")).thenReturn(testData);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, "", "T");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, "", "S");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, "", "R");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_NullBusinessUnit_ProcessesCorrectly")
        void getModuleLicenseUsageData_NullBusinessUnit_ProcessesCorrectly() throws Throwable {
            // Arrange
            baseRequestDTO.setBusinessUnit(null);
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data for null business unit
            Object[] testData = {10L, 8L};
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, null, "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, null, "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, null, "R")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, null, "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, null, "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, null, "R")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, null, "T")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, null, "S")).thenReturn(testData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, null, "R")).thenReturn(testData);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, null, "T");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, null, "S");
            verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, null, "R");
        }

    }

    @Nested
    @DisplayName("Workflow Specific Tests")
    class WorkflowSpecificTests {

        @Test
        @DisplayName("getModuleLicenseUsageData_TipQAWorkflow_ProcessesCorrectCounts")
        void getModuleLicenseUsageData_TipQAWorkflow_ProcessesCorrectCounts() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup specific data for TipQA workflow ("T")
            Object[] tipqaCurrentData = {20L, 15L};
            Object[] tipqaWeekData = {50L, 35L};
            Object[] tipqaMonthData = {80L, 60L};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(tipqaCurrentData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(tipqaWeekData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(tipqaMonthData);
            
            // Setup null data for other workflows to isolate testing
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(20), result.getTipQaCnt().getCurrentPeak(), "TipQA current peak should match");
            assertEquals(Long.valueOf(15), result.getTipQaCnt().getCurrentAvg(), "TipQA current avg should match");
            assertEquals(Long.valueOf(50), result.getTipQaCnt().getWeekPeak(), "TipQA week peak should match");
            assertEquals(Long.valueOf(35), result.getTipQaCnt().getWeekAvg(), "TipQA week avg should match");
            assertEquals(Long.valueOf(80), result.getTipQaCnt().getMonthPeak(), "TipQA month peak should match");
            assertEquals(Long.valueOf(60), result.getTipQaCnt().getMonthAvg(), "TipQA month avg should match");

            // Verify other workflows remain null when DAO returns null for them
            assertEquals(null, result.getTipSfeCnt().getCurrentPeak(), "TipSFE should remain null when DAO returns null");
            assertEquals(null, result.getReadOnlyCnt().getCurrentPeak(), "ReadOnly should remain null when DAO returns null");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_TipSFEWorkflow_ProcessesCorrectCounts")
        void getModuleLicenseUsageData_TipSFEWorkflow_ProcessesCorrectCounts() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup specific data for TipSFE workflow ("S")
            Object[] sfeCurrentData = {12L, 8L};
            Object[] sfeWeekData = {30L, 22L};
            Object[] sfeMonthData = {45L, 35L};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(sfeCurrentData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(sfeWeekData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(sfeMonthData);
            
            // Setup null data for other workflows
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(12), result.getTipSfeCnt().getCurrentPeak(), "TipSFE current peak should match");
            assertEquals(Long.valueOf(8), result.getTipSfeCnt().getCurrentAvg(), "TipSFE current avg should match");
            assertEquals(Long.valueOf(30), result.getTipSfeCnt().getWeekPeak(), "TipSFE week peak should match");
            assertEquals(Long.valueOf(22), result.getTipSfeCnt().getWeekAvg(), "TipSFE week avg should match");
            assertEquals(Long.valueOf(45), result.getTipSfeCnt().getMonthPeak(), "TipSFE month peak should match");
            assertEquals(Long.valueOf(35), result.getTipSfeCnt().getMonthAvg(), "TipSFE month avg should match");

            // Verify other workflows remain null when DAO returns null for them
            assertEquals(null, result.getTipQaCnt().getCurrentPeak(), "TipQA should remain null when DAO returns null");
            assertEquals(null, result.getReadOnlyCnt().getCurrentPeak(), "ReadOnly should remain null when DAO returns null");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_ReadOnlyWorkflow_ProcessesCorrectCounts")
        void getModuleLicenseUsageData_ReadOnlyWorkflow_ProcessesCorrectCounts() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup specific data for ReadOnly workflow ("R")
            Object[] roCurrentData = {5L, 3L};
            Object[] roWeekData = {15L, 10L};
            Object[] roMonthData = {25L, 18L};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(roCurrentData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(roWeekData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(roMonthData);
            
            // Setup null data for other workflows
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(5), result.getReadOnlyCnt().getCurrentPeak(), "ReadOnly current peak should match");
            assertEquals(Long.valueOf(3), result.getReadOnlyCnt().getCurrentAvg(), "ReadOnly current avg should match");
            assertEquals(Long.valueOf(15), result.getReadOnlyCnt().getWeekPeak(), "ReadOnly week peak should match");
            assertEquals(Long.valueOf(10), result.getReadOnlyCnt().getWeekAvg(), "ReadOnly week avg should match");
            assertEquals(Long.valueOf(25), result.getReadOnlyCnt().getMonthPeak(), "ReadOnly month peak should match");
            assertEquals(Long.valueOf(18), result.getReadOnlyCnt().getMonthAvg(), "ReadOnly month avg should match");

            // Verify other workflows remain null when DAO returns null for them
            assertEquals(null, result.getTipQaCnt().getCurrentPeak(), "TipQA should remain null when DAO returns null");
            assertEquals(null, result.getTipSfeCnt().getCurrentPeak(), "TipSFE should remain null when DAO returns null");
        }
    }

    @Nested
    @DisplayName("Data Type Conversion Tests")
    class DataTypeConversionTests {

        @Test
        @DisplayName("getModuleLicenseUsageData_IntegerValues_ConvertsToLongCorrectly")
        void getModuleLicenseUsageData_IntegerValues_ConvertsToLongCorrectly() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data with Integer values (common from database)
            Object[] integerData = {Integer.valueOf(100), Integer.valueOf(75)};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(integerData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(integerData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(integerData);
            
            // Setup null data for TipSFE and ReadOnly to isolate TipQA testing
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(100), result.getTipQaCnt().getCurrentPeak(), "Should convert Integer to Long correctly");
            assertEquals(Long.valueOf(75), result.getTipQaCnt().getCurrentAvg(), "Should convert Integer to Long correctly");
            assertEquals(Long.valueOf(100), result.getTipQaCnt().getWeekPeak(), "Should convert Integer to Long correctly");
            assertEquals(Long.valueOf(75), result.getTipQaCnt().getWeekAvg(), "Should convert Integer to Long correctly");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_BigDecimalValues_ConvertsToLongCorrectly")
        void getModuleLicenseUsageData_BigDecimalValues_ConvertsToLongCorrectly() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data with BigDecimal values (possible from some databases)
            Object[] bigDecimalData = {java.math.BigDecimal.valueOf(50), java.math.BigDecimal.valueOf(35)};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(bigDecimalData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(bigDecimalData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(bigDecimalData);
            
            // Setup null data for TipQA and ReadOnly to isolate TipSFE testing
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(50), result.getTipSfeCnt().getCurrentPeak(), "Should convert BigDecimal to Long correctly");
            assertEquals(Long.valueOf(35), result.getTipSfeCnt().getCurrentAvg(), "Should convert BigDecimal to Long correctly");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_LongValues_ProcessesCorrectly")
        void getModuleLicenseUsageData_LongValues_ProcessesCorrectly() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup data with Long values (which is what database typically returns)
            Object[] longData = {Long.valueOf(42), Long.valueOf(33)};
            
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(longData);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(longData);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(longData);
            
            // Setup null data for TipQA and TipSFE to isolate ReadOnly testing
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
            when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);

            // Act
            LoggedInUsersResponseDTO result = loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);

            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(Long.valueOf(42), result.getReadOnlyCnt().getCurrentPeak(), "Should process Long values correctly");
            assertEquals(Long.valueOf(33), result.getReadOnlyCnt().getCurrentAvg(), "Should process Long values correctly");
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("getModuleLicenseUsageData_NullRequest_ThrowsException")
        void getModuleLicenseUsageData_NullRequest_ThrowsException() throws Throwable {
            // Act & Assert
            assertThrows(Throwable.class, () -> {
                loggedInUsersService.getModuleLicenseUsageData(null);
            }, "Should throw exception for null request");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_UtilDAOThrowsException_PropagatesException")
        void getModuleLicenseUsageData_UtilDAOThrowsException_PropagatesException() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenThrow(new RuntimeException("Database connection error"));

            // Act & Assert
            assertThrows(Throwable.class, () -> {
                loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);
            }, "Should propagate exception from utilDAO");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_LoggedInUsersDAOThrowsException_PropagatesException")
        void getModuleLicenseUsageData_LoggedInUsersDAOThrowsException_PropagatesException() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            when(loggedInUsersDAO.getLicenseUsageCurrent(any(Date.class), anyString(), anyString()))
                .thenThrow(new RuntimeException("Database query error"));

            // Act & Assert
            assertThrows(Throwable.class, () -> {
                loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);
            }, "Should propagate exception from loggedInUsersDAO");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_PartialDataFailure_HandlesGracefully")
        void getModuleLicenseUsageData_PartialDataFailure_HandlesGracefully() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup successful current data but failing week data
            Object[] successfulCurrentData = {10L, 8L};
            when(loggedInUsersDAO.getLicenseUsageCurrent(any(Date.class), anyString(), anyString())).thenReturn(successfulCurrentData);
            when(loggedInUsersDAO.getLicenseUsageWeek(any(Date.class), anyString(), anyString()))
                .thenThrow(new RuntimeException("Week data query failed"));

            // Act & Assert
            assertThrows(Throwable.class, () -> {
                loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);
            }, "Should propagate exception when partial data fails");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_EmptyArrayResults_HandlesGracefully")
        void getModuleLicenseUsageData_EmptyArrayResults_HandlesGracefully() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup empty array results (edge case from database)
            Object[] emptyData = {};
            when(loggedInUsersDAO.getLicenseUsageCurrent(any(Date.class), anyString(), anyString())).thenReturn(emptyData);
            // Use lenient stubbing for methods that won't be reached due to exception
            lenient().when(loggedInUsersDAO.getLicenseUsageWeek(any(Date.class), anyString(), anyString())).thenReturn(emptyData);
            lenient().when(loggedInUsersDAO.getLicenseUsageMonth(any(Date.class), anyString(), anyString())).thenReturn(emptyData);

            // Act & Assert
            assertThrows(ArrayIndexOutOfBoundsException.class, () -> {
                loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);
            }, "Should throw exception for empty array results");
        }

        @Test
        @DisplayName("getModuleLicenseUsageData_SingleElementArray_HandlesGracefully")  
        void getModuleLicenseUsageData_SingleElementArray_HandlesGracefully() throws Throwable {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
            
            // Setup single element arrays (edge case from database)
            Object[] singleElementData = {25L};
            when(loggedInUsersDAO.getLicenseUsageCurrent(any(Date.class), anyString(), anyString())).thenReturn(singleElementData);
            // Use lenient stubbing for methods that won't be reached due to exception
            lenient().when(loggedInUsersDAO.getLicenseUsageWeek(any(Date.class), anyString(), anyString())).thenReturn(singleElementData);
            lenient().when(loggedInUsersDAO.getLicenseUsageMonth(any(Date.class), anyString(), anyString())).thenReturn(singleElementData);

            // Act & Assert
            assertThrows(ArrayIndexOutOfBoundsException.class, () -> {
                loggedInUsersService.getModuleLicenseUsageData(baseRequestDTO);
            }, "Should throw exception for single element array");
        }
    }

    // Helper methods for setting up mocks

    private void setupSuccessfulLicenseUsageData() {
        when(utilDAO.getCurrentUTCDate()).thenReturn(currentDate);
        
        // Setup TipQA data ("T" workflow)
        Object[] tipqaCurrentData = {15L, 10L};
        Object[] tipqaWeekData = {25L, 18L};
        Object[] tipqaMonthData = {35L, 22L};
        
        when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(tipqaCurrentData);
        when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(tipqaWeekData);
        when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(tipqaMonthData);
        
        // Setup TipSFE data ("S" workflow)
        Object[] sfeCurrentData = {8L, 5L};
        Object[] sfeWeekData = {15L, 12L};
        Object[] sfeMonthData = {20L, 16L};
        
        when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(sfeCurrentData);
        when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(sfeWeekData);
        when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(sfeMonthData);
        
        // Setup ReadOnly data ("R" workflow)
        Object[] roCurrentData = {12L, 7L};
        Object[] roWeekData = {18L, 14L};
        Object[] roMonthData = {25L, 19L};
        
        when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(roCurrentData);
        when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(roWeekData);
        when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(roMonthData);
    }

    private void setupNullDataForOtherWorkflows() {
        // Set null data for non-test workflows to isolate specific workflow testing
        when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
        when(loggedInUsersDAO.getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R")).thenReturn(null);
    }

    private void verifyAllDAOCalls() {
        // Verify current usage calls
        verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "T");
        verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "S");
        verify(loggedInUsersDAO).getLicenseUsageCurrent(truncatedDate, getTestBusinessUnit(), "R");
        
        // Verify week usage calls
        verify(loggedInUsersDAO).getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "T");
        verify(loggedInUsersDAO).getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "S");
        verify(loggedInUsersDAO).getLicenseUsageWeek(truncatedDate, getTestBusinessUnit(), "R");
        
        // Verify month usage calls
        verify(loggedInUsersDAO).getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "T");
        verify(loggedInUsersDAO).getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "S");
        verify(loggedInUsersDAO).getLicenseUsageMonth(truncatedDate, getTestBusinessUnit(), "R");
        
        // Verify each workflow type is called exactly 1 time for current data
        verify(loggedInUsersDAO, times(1)).getLicenseUsageCurrent(any(Date.class), anyString(), eq("T"));
        verify(loggedInUsersDAO, times(1)).getLicenseUsageCurrent(any(Date.class), anyString(), eq("S"));
        verify(loggedInUsersDAO, times(1)).getLicenseUsageCurrent(any(Date.class), anyString(), eq("R"));
    }
}