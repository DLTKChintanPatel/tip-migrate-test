package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("ShopFloorService - Handling Life Tests")
class ShopFloorServiceHandlingLifeTest extends BaseServiceTest {

    @Mock
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    @Mock
    private TcmInventoryDAO tcmInventoryDAO;

    @Mock
    private ShopFloorDAO shopFloorDAO;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private Session session;

    @Mock
    private UserInfo userInfo;

    @Mock
    private GtMasterDAO gtMasterDAO;

    @Mock
    private WorkOrderDAO workOrderDAO;

    @Mock
    private ItemDAO itemDAO;

    @Mock
    private UtilDAO utilDAO;

    @Mock
    private SecurityDAO securityDAO;

    @Mock
    private UserDAO userDAO;

    @Mock
    private OperationDAO operationDAO;

    @Mock
    private NonconformanceListDAO nonconformanceListDAO;

    @Mock
    private InspectionDAO inspectionDAO;

    @Mock
    private CustomDataCaptureService customDataCaptureService;

    @Mock
    private WorkOrderService workOrderService;

    @Mock
    private ValidationService validationService;

    @Mock
    private AccessService accessService;

    @InjectMocks
    private ShopFloorService shopFloorService;

    private ImMaterialAllocation testMaterialAllocation;
    private TcmTransaction testTransaction;
    private GItemMasterExt testItemMasterExt;
    private List<String> businessUnits;
    private Date currentDate;
    private Date futureDate;
    private String workOrder;
    private String businessUnit;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        futureDate = new Date(currentDate.getTime() + 7200000L); // 2 hours later
        businessUnits = Arrays.asList("TEST_BU");
        workOrder = "WO001";
        businessUnit = "TEST_BU";

        // Setup test data
        testMaterialAllocation = createTestImMaterialAllocation();
        testTransaction = createTestTcmTransaction();
        testItemMasterExt = createTestGItemMasterExt();

        // Common lenient stubs to prevent UnnecessaryStubbingException
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(businessUnits);
        lenient().when(businessUnitService.getBusinessUnitList(eq(session), anyString())).thenReturn(businessUnits);
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(temperatureControlledMaterialDAO.getTcmTransactionRecordByTransactionSn(
            any(Long.class), eq(businessUnits))).thenReturn(testTransaction);
        lenient().when(tcmInventoryDAO.getMaterialAllocationByWorkOrderMaxLl(
            anyString(), anyString())).thenReturn(Arrays.asList(testMaterialAllocation));
        lenient().when(tcmInventoryDAO.getMaterialAllocationByWorkOrderMaxLl(
            eq(session), anyString(), anyString())).thenReturn(Arrays.asList(testMaterialAllocation));
        
        // Setup critical dependency mocks to prevent NullPointerException
        lenient().when(userInfo.getLoginId()).thenReturn("test_user");
        lenient().when(userInfo.getDefaultSiteCode()).thenReturn("TEST_SITE");
        lenient().when(gtMasterDAO.getGtMasterByToolNumList(anyList(), anyString())).thenReturn(Collections.emptyList());
    }

    @Nested
    @DisplayName("Material Handling Life Function Tests")
    class MaterialHandlingLifeFunctionTests {

        @Test
        @DisplayName("Should perform material handling life function correctly")
        void shouldPerformMaterialHandlingLifeFunctionCorrectly() {
            // Arrange
            Long handlingLifeMinutes = 240L;
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + (handlingLifeMinutes * 60000L));
            Map<String, GItemMasterExt> inventoryToItemMasterExtMap = new HashMap<>();
            
            testItemMasterExt.setMatHandlingLifeMinutes(handlingLifeMinutes);
            inventoryToItemMasterExtMap.put(createInventoryKey(), testItemMasterExt);
            
            // Don't mock static methods - let the actual calculation happen
            // The test will verify the behavior with real date math

            // Act
            boolean result = shopFloorService.performMatHandlingLifeFunc(
                session, testMaterialAllocation, currentDate, inventoryToItemMasterExtMap);

            // Assert
            assertThat(result).isTrue();
            // Verify that the handling life expiration date was set (actual date calculation)
            assertThat(testMaterialAllocation.getMatHandlingExpLifeDate()).isNotNull();
            // The actual date should be approximately 4 hours from currentDate (240 minutes)
            long timeDiffMinutes = (testMaterialAllocation.getMatHandlingExpLifeDate().getTime() - currentDate.getTime()) / 60000L;
            assertThat(timeDiffMinutes).isBetween(235L, 245L); // Allow for slight variance
        }

        @Test
        @DisplayName("Should not perform handling life function when item master ext has zero handling life minutes")
        void shouldNotPerformHandlingLifeFunctionWhenItemMasterExtHasZeroHandlingLifeMinutes() {
            // Arrange
            testItemMasterExt.setMatHandlingLifeMinutes(0L);
            Map<String, GItemMasterExt> inventoryToItemMasterExtMap = new HashMap<>();
            inventoryToItemMasterExtMap.put(createInventoryKey(), testItemMasterExt);

            // Act
            boolean result = shopFloorService.performMatHandlingLifeFunc(
                session, testMaterialAllocation, currentDate, inventoryToItemMasterExtMap);

            // Assert
            assertThat(result).isFalse();
            assertThat(testMaterialAllocation.getMatHandlingExpLifeDate()).isNull();
            // No verification needed for static methods
        }

        @Test
        @DisplayName("Should not perform handling life function when item master ext has null handling life minutes")
        void shouldNotPerformHandlingLifeFunctionWhenItemMasterExtHasNullHandlingLifeMinutes() {
            // Arrange
            testItemMasterExt.setMatHandlingLifeMinutes(null);
            Map<String, GItemMasterExt> inventoryToItemMasterExtMap = new HashMap<>();
            inventoryToItemMasterExtMap.put(createInventoryKey(), testItemMasterExt);

            // Act
            boolean result = shopFloorService.performMatHandlingLifeFunc(
                session, testMaterialAllocation, currentDate, inventoryToItemMasterExtMap);

            // Assert
            assertThat(result).isFalse();
            assertThat(testMaterialAllocation.getMatHandlingExpLifeDate()).isNull();
            // No verification needed for static methods
        }

        @Test
        @DisplayName("Should retrieve item master ext from DAO when not in cache")
        void shouldRetrieveItemMasterExtFromDaoWhenNotInCache() {
            // Arrange
            Long handlingLifeMinutes = 180L;
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + (handlingLifeMinutes * 60000L));
            Map<String, GItemMasterExt> emptyInventoryToItemMasterExtMap = new HashMap<>();
            
            testItemMasterExt.setMatHandlingLifeMinutes(handlingLifeMinutes);
            
            when(shopFloorDAO.getItemMasterExtAssociatedWithInventory(
                eq(session), eq(testMaterialAllocation.getInventoryItemNumber()), eq(businessUnits)))
                .thenReturn(testItemMasterExt);
            // Don't mock static methods - let the actual calculation happen
            // The test will verify the behavior with real date math

            // Act
            boolean result = shopFloorService.performMatHandlingLifeFunc(
                session, testMaterialAllocation, currentDate, emptyInventoryToItemMasterExtMap);

            // Assert
            assertThat(result).isTrue();
            assertThat(testMaterialAllocation.getMatHandlingExpLifeDate()).isEqualTo(handlingLifeExpirationDate);
            verify(shopFloorDAO).getItemMasterExtAssociatedWithInventory(
                session, testMaterialAllocation.getInventoryItemNumber(), businessUnits);
        }
    }

    @Nested
    @DisplayName("Remaining Handling Life Calculation Tests")
    class RemainingHandlingLifeCalculationTests {

        @Test
        @DisplayName("Should calculate remaining handling life minutes on cure for material handling life function")
        void shouldCalculateRemainingHandlingLifeMinutesOnCureForMaterialHandlingLifeFunction() {
            // Arrange
            Long handlingLifeMinutes = 300L;
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + (handlingLifeMinutes * 60000L));
            Long expectedRemainingMinutes = 240L;
            
            testItemMasterExt.setMatHandlingLifeMinutes(handlingLifeMinutes);
            testTransaction.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            
            // Don't mock static methods - let the actual calculation happen
            // Use real dates that will produce the expected result
            testTransaction.setHandlingLifeExpirationDate(new Date(currentDate.getTime() + (expectedRemainingMinutes * 60000L)));

            // Act
            boolean result = shopFloorService.calculateRemHandlingLifeMinutesCure(
                session, testMaterialAllocation, currentDate, true, false, testItemMasterExt, testTransaction);

            // Assert
            assertThat(result).isTrue();
            // With real date calculation, should be approximately expectedRemainingMinutes (240L)
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isBetween(235L, 245L);
            assertThat(testTransaction.getHandlingLifeExpirationDate()).isNull();
            assertThat(testMaterialAllocation.getHandlingLifeExpirationDate()).isNull();
            // No need to verify static method calls
        }

        @Test
        @DisplayName("Should calculate remaining handling life minutes on cure for mark as cured function")
        void shouldCalculateRemainingHandlingLifeMinutesOnCureForMarkAsCuredFunction() {
            // Arrange
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + 3600000L); // 1 hour from now
            Long expectedRemainingMinutes = 60L;
            
            testItemMasterExt.setMatHandlingLifeMinutes(0L); // Mark as cured when 0
            testTransaction.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            
            // Don't mock static methods - let the actual calculation happen
            // Use real dates that will produce the expected result
            testTransaction.setHandlingLifeExpirationDate(new Date(currentDate.getTime() + (expectedRemainingMinutes * 60000L)));

            // Act
            boolean result = shopFloorService.calculateRemHandlingLifeMinutesCure(
                session, testMaterialAllocation, currentDate, false, true, testItemMasterExt, testTransaction);

            // Assert
            assertThat(result).isTrue();
            // With real date calculation, should be approximately expectedRemainingMinutes (60L)
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isBetween(55L, 65L);
            assertThat(testTransaction.getHandlingLifeExpirationDate()).isNull();
            assertThat(testMaterialAllocation.getHandlingLifeExpirationDate()).isNull();
        }

        @Test
        @DisplayName("Should not calculate remaining handling life when item master ext has no handling life configured")
        void shouldNotCalculateRemainingHandlingLifeWhenItemMasterExtHasNoHandlingLifeConfigured() {
            // Arrange
            testItemMasterExt.setMatHandlingLifeMinutes(null);
            testTransaction.setHandlingLifeExpirationDate(futureDate);

            // Act
            boolean result = shopFloorService.calculateRemHandlingLifeMinutesCure(
                session, testMaterialAllocation, currentDate, true, false, testItemMasterExt, testTransaction);

            // Assert
            assertThat(result).isFalse();
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isNull();
            // No verification needed for static methods
        }

        @Test
        @DisplayName("Should not calculate remaining handling life when transaction has no expiration date")
        void shouldNotCalculateRemainingHandlingLifeWhenTransactionHasNoExpirationDate() {
            // Arrange
            testItemMasterExt.setMatHandlingLifeMinutes(180L);
            testTransaction.setHandlingLifeExpirationDate(null);

            // Act
            boolean result = shopFloorService.calculateRemHandlingLifeMinutesCure(
                session, testMaterialAllocation, currentDate, true, false, testItemMasterExt, testTransaction);

            // Assert
            assertThat(result).isFalse();
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isNull();
            // No verification needed for static methods
        }

        @Test
        @DisplayName("Should handle null transaction gracefully")
        void shouldHandleNullTransactionGracefully() {
            // Arrange
            testItemMasterExt.setMatHandlingLifeMinutes(180L);

            // Act
            boolean result = shopFloorService.calculateRemHandlingLifeMinutesCure(
                session, testMaterialAllocation, currentDate, true, false, testItemMasterExt, null);

            // Assert
            assertThat(result).isFalse();
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isNull();
            // No verification needed for static methods
        }
    }

    @Nested
    @DisplayName("Mark As Cured Function Tests")
    class MarkAsCuredFunctionTests {

        @Test
        @DisplayName("Should perform mark as cured function with handling life data")
        void shouldPerformMarkAsCuredFunctionWithHandlingLifeData() {
            // Arrange
            Date matHandlingLifeExpDate = new Date(currentDate.getTime() + 5400000L); // 1.5 hours from now
            Long expectedRemainingStagingLifeMinutes = 90L;
            List<MaterialAllocationDTO> materialAllocationDetailList = Collections.emptyList();
            String whoModified = "test_user";
            
            testMaterialAllocation.setMatHandlingExpLifeDate(matHandlingLifeExpDate);
            
            // Use real date calculation instead of mocking

            // Act
            boolean result = shopFloorService.performMarkAsCuredFuncBasedOnAssetDataUponOpComp(
                testMaterialAllocation, currentDate, whoModified, materialAllocationDetailList, testTransaction);

            // Assert
            assertThat(result).isTrue();
            // With real date calculation, check that remaining staging life was set (approximately 90 minutes)
            assertThat(testMaterialAllocation.getRemStagingLifeMinCure()).isBetween(85L, 95L);
            assertThat(testMaterialAllocation.getMatHandlingExpLifeDate()).isNull();
            // No need to verify static method calls
        }

        @Test
        @DisplayName("Should handle null material handling expiration date in mark as cured function")
        void shouldHandleNullMaterialHandlingExpirationDateInMarkAsCuredFunction() {
            // Arrange
            List<MaterialAllocationDTO> materialAllocationDetailList = Collections.emptyList();
            String whoModified = "test_user";
            
            testMaterialAllocation.setMatHandlingExpLifeDate(null);

            // Act
            boolean result = shopFloorService.performMarkAsCuredFuncBasedOnAssetDataUponOpComp(
                testMaterialAllocation, currentDate, whoModified, materialAllocationDetailList, testTransaction);

            // Assert
            assertThat(result).isTrue(); // Method still returns true for other processing
            assertThat(testMaterialAllocation.getRemStagingLifeMinCure()).isNull();
            // No verification needed for static methods
        }

        @Test
        @DisplayName("Should set material allocation cured fields during mark as cured")
        void shouldSetMaterialAllocationCuredFieldsDuringMarkAsCured() {
            // Arrange
            List<MaterialAllocationDTO> materialAllocationDetailList = Collections.emptyList();
            String whoModified = "test_user";
            Date matHandlingLifeExpDate = futureDate;
            
            testMaterialAllocation.setMatHandlingExpLifeDate(matHandlingLifeExpDate);
            
            // Use real date calculation instead of mocking

            // Act
            boolean result = shopFloorService.performMarkAsCuredFuncBasedOnAssetDataUponOpComp(
                testMaterialAllocation, currentDate, whoModified, materialAllocationDetailList, testTransaction);

            // Assert
            assertThat(result).isTrue();
            // Verify that setMaterialAllocCuredFields is called (implicitly through the method execution)
            assertThat(testMaterialAllocation.getMatHandlingExpLifeDate()).isNull();
        }
    }

    @Nested
    @DisplayName("Operation Completion Material Allocation Update Tests")
    class OperationCompletionMaterialAllocationUpdateTests {

        @Test
        @DisplayName("Should decide on material allocation update based on asset data")
        void shouldDecideOnMaterialAllocationUpdateBasedOnAssetData() {
            // Arrange
            List<SnAssetCustomData> assetCustomDataList = createMockAssetCustomDataList();
            List<SnCustomData> undefinedAssetCustomDataList = Collections.emptyList();

            // Act
            Map<String, Boolean> result = shopFloorService.decideOnMatAllocUpdateBasedOnAssetDataOnOpCompletion(
                session, assetCustomDataList, businessUnit, undefinedAssetCustomDataList);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).containsKey(EnumTypes.MAT_ALLOC_FUNC_ON_OP_COMPLETION.MAT_HANDLE_LIFE_FUNC.getValue());
            assertThat(result).containsKey(EnumTypes.MAT_ALLOC_FUNC_ON_OP_COMPLETION.MARK_AS_CURED_FUNC.getValue());
        }

        @Test
        @DisplayName("Should perform material allocation update on operation completion")
        void shouldPerformMaterialAllocationUpdateOnOperationCompletion() {
            // Arrange
            boolean initiateMaterialHandlingLifeFunc = true;
            boolean initiateMarkAsCuredFunc = false;
            List<ImMaterialAllocation> materialAllocationToUpdate = new ArrayList<>();
            Map<String, GItemMasterExt> inventoryToItemMasterExtMap = new HashMap<>();
            
            testItemMasterExt.setMatHandlingLifeMinutes(240L);
            inventoryToItemMasterExtMap.put(createInventoryKey(), testItemMasterExt);
            
            // Don't mock static methods - let the actual calculation happen

            // Act
            shopFloorService.performMatAllocUpdateOnOpCompletion(
                session, workOrder, businessUnit, initiateMaterialHandlingLifeFunc, 
                initiateMarkAsCuredFunc, materialAllocationToUpdate);

            // Assert
            verify(tcmInventoryDAO).getMaterialAllocationByWorkOrderMaxLl(session, workOrder, businessUnit);
        }

        @Test
        @DisplayName("Should initiate both handling life and mark as cured functions")
        void shouldInitiateBothHandlingLifeAndMarkAsCuredFunctions() {
            // Arrange
            boolean initiateMaterialHandlingLifeFunc = true;
            boolean initiateMarkAsCuredFunc = true;
            List<ImMaterialAllocation> materialAllocationToUpdate = new ArrayList<>();
            Map<String, GItemMasterExt> inventoryToItemMasterExtMap = new HashMap<>();
            
            testItemMasterExt.setMatHandlingLifeMinutes(240L);
            testTransaction.setHandlingLifeExpirationDate(futureDate);
            inventoryToItemMasterExtMap.put(createInventoryKey(), testItemMasterExt);
            
            // Don't mock static methods - let the actual calculation happen
            // Use real dates for calculation - set expiration 2 hours from now
            testTransaction.setHandlingLifeExpirationDate(new Date(currentDate.getTime() + (120L * 60000L)));

            // Act
            shopFloorService.performMatAllocUpdateOnOpCompletion(
                session, workOrder, businessUnit, initiateMaterialHandlingLifeFunc, 
                initiateMarkAsCuredFunc, materialAllocationToUpdate);

            // Assert
            verify(tcmInventoryDAO).getMaterialAllocationByWorkOrderMaxLl(session, workOrder, businessUnit);
            // No need to verify static method calls - focus on business logic verification
        }
    }

    @Nested
    @DisplayName("Integration and Error Handling Tests")
    class IntegrationAndErrorHandlingTests {

        @Test
        @DisplayName("Should handle material allocation update with empty work order list")
        void shouldHandleMaterialAllocationUpdateWithEmptyWorkOrderList() {
            // Arrange
            when(tcmInventoryDAO.getMaterialAllocationByWorkOrderMaxLl(eq(session), anyString(), anyString()))
                .thenReturn(Collections.emptyList());

            // Act
            shopFloorService.performMatAllocUpdateOnOpCompletion(
                session, workOrder, businessUnit, true, false, Collections.emptyList());

            // Assert
            verify(tcmInventoryDAO).getMaterialAllocationByWorkOrderMaxLl(session, workOrder, businessUnit);
            // No further processing should occur with empty list
        }

        @Test
        @DisplayName("Should handle null material allocation input parameters")
        void shouldHandleNullMaterialAllocationInputParameters() {
            // Arrange & Act & Assert
            // The service method will likely throw a NullPointerException when accessing null material allocation
            assertThatThrownBy(() -> {
                shopFloorService.performMatHandlingLifeFunc(
                    session, null, currentDate, new HashMap<>());
            }).isInstanceOf(NullPointerException.class);
        }
    }

    // Helper methods to create test data
    private ImMaterialAllocation createTestImMaterialAllocation() {
        ImMaterialAllocation allocation = new ImMaterialAllocation();
        allocation.setImMaterialAllocationPk(1L);
        allocation.setInventoryItemNumber("INV001");
        allocation.setBusinessUnit("TEST_BU");
        allocation.setTransactionSn(1001L);
        allocation.setWorkOrder("WO001");
        allocation.setAllocationStatus("ALLOCATED");
        allocation.setHandlingLifeExpirationDate(futureDate);
        allocation.setRemHandlingLifeMinCure(null);
        allocation.setMatHandlingExpLifeDate(null);
        allocation.setRemStagingLifeMinCure(null);
        return allocation;
    }

    private TcmTransaction createTestTcmTransaction() {
        TcmTransaction transaction = new TcmTransaction();
        transaction.setTransactionSn(1001L);
        transaction.setInventoryItemNumber("INV001");
        transaction.setPartNumber("PART001");
        transaction.setBusinessUnit("TEST_BU");
        transaction.setHandlingLifeMinutes(240L);
        transaction.setHandlingLifeExpirationDate(futureDate);
        transaction.setRemainingHandlingLifeMinutes(180L);
        transaction.setStatusType("OUT");
        transaction.setRStatus("A");
        return transaction;
    }

    private GItemMasterExt createTestGItemMasterExt() {
        GItemMasterExt itemMasterExt = new GItemMasterExt();
        itemMasterExt.setPartNumber("PART001");
        itemMasterExt.setBusinessUnit("TEST_BU");
        itemMasterExt.setMatHandlingLifeMinutes(240L);
        itemMasterExt.setStorageLifeDays(30L);
        itemMasterExt.setHandlingLifeWarningMinutes(30L);
        return itemMasterExt;
    }

    private List<SnAssetCustomData> createMockAssetCustomDataList() {
        SnAssetCustomData assetData = new SnAssetCustomData();
        assetData.setSnAssetCustomDataPk(1L);
        assetData.setSnCustomDataPk(1L); // Link to custom data definition
        assetData.setAssetValue("Y"); // Use assetValue property for the value
        assetData.setGroupNo(1L);
        return Arrays.asList(assetData);
    }

    private String createInventoryKey() {
        // Match the service method's key format: inventoryItemNumber + "#" + businessUnit + "#"
        return testMaterialAllocation.getInventoryItemNumber() + "#" + testMaterialAllocation.getBusinessUnit() + "#";
    }
}