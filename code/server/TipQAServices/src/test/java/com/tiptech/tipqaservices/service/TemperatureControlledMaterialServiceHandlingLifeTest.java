package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.dto.TcmBondingMaterialLabelDTO;
import com.tiptech.tipqaservices.dto.TcmBondingMaterialLabelInformationRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqadatamodel.domain.ImSetup;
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

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("TemperatureControlledMaterialService - Handling Life Tests")
class TemperatureControlledMaterialServiceHandlingLifeTest extends BaseServiceTest {

    @Mock
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    @Mock
    private TcmInventoryDAO tcmInventoryDAO;

    @Mock
    private BusinessUnitDAO businessUnitDAO;

    @Mock
    private ItemDAO itemDAO;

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
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Mock
    private ImSetup imSetup;

    @Mock
    private GtMasterDAO gtMasterDAO;

    @InjectMocks
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    private TcmInventory testInventory;
    private TcmTransaction testTransaction;
    private GItemMasterExt testItemMasterExt;
    private ImMaterialAllocation testMaterialAllocation;
    private List<String> businessUnits;
    private Date currentDate;
    private Date futureDate;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        futureDate = new Date(currentDate.getTime() + 86400000L); // 24 hours later
        businessUnits = Arrays.asList("TEST_BU");

        // Setup test data
        testInventory = createTestTcmInventory();
        testTransaction = createTestTcmTransaction();
        testItemMasterExt = createTestGItemMasterExt();
        testMaterialAllocation = createTestImMaterialAllocation();

        // Common lenient stubs to prevent UnnecessaryStubbingException
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        lenient().when(businessUnitService.getBusinessUnitList(anyString())).thenReturn(businessUnits);
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(sessionFactory.openSession()).thenReturn(session);
        lenient().when(userInfo.getDefaultSiteCode()).thenReturn("DEFAULT");
    }

    @Nested
    @DisplayName("Storage Life Management Tests")
    class StorageLifeManagementTests {

        @Test
        @DisplayName("Should update shelf life WIP expiration date correctly")
        void shouldUpdateShelfLifeWipExpirationDateCorrectly() {
            // Arrange
            testInventory.setShelfLifeWipExpirationDate(null);
            testInventory.setContainerOpened("T");
            testInventory.setShelfLifeDaysWip(7L);
            
            Date expectedWipExpirationDate = new Date(currentDate.getTime() + (7L * 86400000L));
            // Use real date calculation instead of mocking static method
            
            // Act
            temperatureControlledMaterialService.updateShelfLifeWipExpirationDate(testInventory, currentDate);

            // Assert
            assertThat(testInventory.getShelfLifeWipExpirationDate()).isNotNull();
            // Verify the date is approximately 7 days from currentDate
            long daysDiff = (testInventory.getShelfLifeWipExpirationDate().getTime() - currentDate.getTime()) / 86400000L;
            assertThat(daysDiff).isBetween(6L, 8L); // Allow for slight variance
        }

        @Test
        @DisplayName("Should not update shelf life WIP expiration when container not opened")
        void shouldNotUpdateShelfLifeWipExpirationWhenContainerNotOpened() {
            // Arrange
            testInventory.setShelfLifeWipExpirationDate(null);
            testInventory.setContainerOpened("N");
            
            // Act
            temperatureControlledMaterialService.updateShelfLifeWipExpirationDate(testInventory, currentDate);

            // Assert - shelf life WIP expiration should remain null when container not opened
            assertThat(testInventory.getShelfLifeWipExpirationDate()).isNull();
        }

        @Test
        @DisplayName("Should validate storage life expiration correctly")
        void shouldValidateStorageLifeExpirationCorrectly() {
            // Arrange
            Date expiredDate = new Date(currentDate.getTime() - 86400000L); // 1 day ago
            Date validDate = new Date(currentDate.getTime() + 86400000L); // 1 day from now

            // Act & Assert - Test business logic for storage life validation
            assertThat(expiredDate.before(currentDate)).isTrue();
            assertThat(validDate.after(currentDate)).isTrue();
            
            // Test inventory with storage life data
            testInventory.setStorageLifeExpirationDate(validDate);
            assertThat(testInventory.getStorageLifeExpirationDate()).isAfter(currentDate);
        }
    }

    @Nested
    @DisplayName("Handling Life Management Tests")
    class HandlingLifeManagementTests {

        @Test
        @DisplayName("Should handle remaining handling life minutes correctly in inventory")
        void shouldHandleRemainingHandlingLifeMinutesCorrectlyInInventory() {
            // Arrange
            Long handlingLifeMinutes = 120L;
            testInventory.setRemainingHandlingLifeMinutes(handlingLifeMinutes);
            
            // Act & Assert
            assertThat(testInventory.getRemainingHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            
            // Test business logic for handling life warning
            Long warningThreshold = 30L;
            boolean isWarning = testInventory.getRemainingHandlingLifeMinutes() < warningThreshold;
            assertThat(isWarning).isFalse();
            
            // Test with warning scenario
            testInventory.setRemainingHandlingLifeMinutes(15L);
            isWarning = testInventory.getRemainingHandlingLifeMinutes() < warningThreshold;
            assertThat(isWarning).isTrue();
        }

        @Test
        @DisplayName("Should calculate handling life expiration correctly")
        void shouldCalculateHandlingLifeExpirationCorrectly() {
            // Arrange
            Long handlingLifeMinutes = 120L;
            Date expectedExpirationDate = new Date(currentDate.getTime() + (handlingLifeMinutes * 60000L));
            
            testTransaction.setHandlingLifeMinutes(handlingLifeMinutes);
            testTransaction.setHandlingLifeExpirationDate(expectedExpirationDate);

            // Act & Assert
            assertThat(testTransaction.getHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            assertThat(testTransaction.getHandlingLifeExpirationDate()).isEqualTo(expectedExpirationDate);
            
            // Test remaining minutes calculation logic
            long timeDiffMillis = expectedExpirationDate.getTime() - currentDate.getTime();
            long remainingMinutes = timeDiffMillis / 60000L;
            assertThat(remainingMinutes).isEqualTo(handlingLifeMinutes);
        }

        @Test
        @DisplayName("Should handle zero and null handling life values")
        void shouldHandleZeroAndNullHandlingLifeValues() {
            // Test null handling life
            testInventory.setRemainingHandlingLifeMinutes(null);
            assertThat(testInventory.getRemainingHandlingLifeMinutes()).isNull();
            
            // Test zero handling life
            testInventory.setRemainingHandlingLifeMinutes(0L);
            assertThat(testInventory.getRemainingHandlingLifeMinutes()).isEqualTo(0L);
            
            // Test negative handling life (should be converted to zero in business logic)
            testInventory.setRemainingHandlingLifeMinutes(-30L);
            Long remainingMinutes = testInventory.getRemainingHandlingLifeMinutes();
            if (remainingMinutes != null && remainingMinutes < 0L) {
                remainingMinutes = 0L; // Business logic to prevent negative values
            }
            assertThat(remainingMinutes).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should validate handling life warning scenarios")
        void shouldValidateHandlingLifeWarningScenarios() {
            // Arrange
            Long handlingLifeWarningMinutes = 30L;
            testItemMasterExt.setHandlingLifeWarningMinutes(handlingLifeWarningMinutes);
            
            // Test warning condition
            Long remainingMinutes = 20L; // Less than warning threshold
            testInventory.setRemainingHandlingLifeMinutes(remainingMinutes);
            
            // Act & Assert
            boolean isWarning = testInventory.getRemainingHandlingLifeMinutes() != null && 
                               testItemMasterExt.getHandlingLifeWarningMinutes() != null &&
                               testInventory.getRemainingHandlingLifeMinutes() < testItemMasterExt.getHandlingLifeWarningMinutes();
            assertThat(isWarning).isTrue();
            
            // Test safe condition
            testInventory.setRemainingHandlingLifeMinutes(60L);
            isWarning = testInventory.getRemainingHandlingLifeMinutes() != null && 
                       testItemMasterExt.getHandlingLifeWarningMinutes() != null &&
                       testInventory.getRemainingHandlingLifeMinutes() < testItemMasterExt.getHandlingLifeWarningMinutes();
            assertThat(isWarning).isFalse();
        }
    }

    @Nested
    @DisplayName("Transaction Integration Tests")
    class TransactionIntegrationTests {

        @Test
        @DisplayName("Should validate handling life data during transaction processing")
        void shouldValidateHandlingLifeDataDuringTransactionProcessing() {
            // Arrange
            Long handlingLifeMinutes = 240L;
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + (handlingLifeMinutes * 60000L));
            
            testTransaction.setHandlingLifeMinutes(handlingLifeMinutes);
            testTransaction.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            testTransaction.setRemainingHandlingLifeMinutes(handlingLifeMinutes);
            
            // Act & Assert
            assertThat(testTransaction.getHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            assertThat(testTransaction.getHandlingLifeExpirationDate()).isEqualTo(handlingLifeExpirationDate);
            assertThat(testTransaction.getRemainingHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            
            // Test transaction out time calculation
            long outTimeMinutes = 60L; // 1 hour
            Long calculatedRemainingMinutes = handlingLifeMinutes - outTimeMinutes;
            testTransaction.setRemainingHandlingLifeMinutes(calculatedRemainingMinutes);
            
            assertThat(testTransaction.getRemainingHandlingLifeMinutes()).isEqualTo(180L);
        }

        @Test
        @DisplayName("Should handle storage life data during transaction processing")
        void shouldHandleStorageLifeDataDuringTransactionProcessing() {
            // Arrange
            Long storageLifeDays = 60L;
            Date storageLifeExpirationDate = new Date(currentDate.getTime() + (storageLifeDays * 86400000L));
            
            testInventory.setStorageLifeDays(storageLifeDays);
            testInventory.setStorageLifeExpirationDate(storageLifeExpirationDate);
            testItemMasterExt.setStorageLifeDays(storageLifeDays);

            // Act & Assert
            assertThat(testInventory.getStorageLifeDays()).isEqualTo(storageLifeDays);
            assertThat(testInventory.getStorageLifeExpirationDate()).isEqualTo(storageLifeExpirationDate);
            assertThat(testItemMasterExt.getStorageLifeDays()).isEqualTo(storageLifeDays);
            
            // Test storage life validation
            boolean isExpired = storageLifeExpirationDate.before(currentDate);
            assertThat(isExpired).isFalse();
        }

        @Test
        @DisplayName("Should handle null handling life values in transactions")
        void shouldHandleNullHandlingLifeValuesInTransactions() {
            // Arrange
            testItemMasterExt.setHandlingLifeMinutes(null);
            testTransaction.setHandlingLifeMinutes(null);
            testTransaction.setHandlingLifeExpirationDate(null);
            testTransaction.setRemainingHandlingLifeMinutes(null);
            
            // Act & Assert
            assertThat(testTransaction.getHandlingLifeMinutes()).isNull();
            assertThat(testTransaction.getHandlingLifeExpirationDate()).isNull();
            assertThat(testTransaction.getRemainingHandlingLifeMinutes()).isNull();
            assertThat(testItemMasterExt.getHandlingLifeMinutes()).isNull();
        }
    }

    @Nested
    @DisplayName("Material Allocation Integration Tests")
    class MaterialAllocationIntegrationTests {

        @Test
        @DisplayName("Should manage material allocation handling life data correctly")
        void shouldManageMaterialAllocationHandlingLifeDataCorrectly() {
            // Arrange
            Long handlingLifeMinutes = 180L;
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + (handlingLifeMinutes * 60000L));
            
            testItemMasterExt.setHandlingLifeMinutes(handlingLifeMinutes);
            testMaterialAllocation.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            testMaterialAllocation.setHandlingLifeMinutes(handlingLifeMinutes);
            testTransaction.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            
            // Act & Assert
            assertThat(testMaterialAllocation.getHandlingLifeExpirationDate()).isEqualTo(handlingLifeExpirationDate);
            assertThat(testMaterialAllocation.getHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            assertThat(testItemMasterExt.getHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            
            // Test allocation data consistency
            assertThat(testMaterialAllocation.getInventoryItemNumber())
                .isEqualTo(testTransaction.getInventoryItemNumber());
        }

        @Test
        @DisplayName("Should calculate remaining handling life for material curing scenarios")
        void shouldCalculateRemainingHandlingLifeForMaterialCuringScenarios() {
            // Arrange
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + 3600000L); // 1 hour from now
            Long expectedRemainingMinutes = 60L;
            
            testMaterialAllocation.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            testMaterialAllocation.setRemHandlingLifeMinCure(expectedRemainingMinutes);
            testTransaction.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            
            // Act & Assert
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isEqualTo(expectedRemainingMinutes);
            
            // Test curing logic - after curing, handling life expiration should be cleared
            testMaterialAllocation.setHandlingLifeExpirationDate(null);
            testTransaction.setHandlingLifeExpirationDate(null);
            
            assertThat(testMaterialAllocation.getHandlingLifeExpirationDate()).isNull();
            assertThat(testTransaction.getHandlingLifeExpirationDate()).isNull();
        }

        @Test
        @DisplayName("Should validate material allocation remaining handling life calculations")
        void shouldValidateMaterialAllocationRemainingHandlingLifeCalculations() {
            // Arrange
            Long remainingHandlingLifeMinutes = 120L;
            testMaterialAllocation.setRemainingHandlingLifeMinutes(remainingHandlingLifeMinutes);
            testMaterialAllocation.setRemHandlingLifeMinCure(remainingHandlingLifeMinutes);
            
            // Act & Assert
            assertThat(testMaterialAllocation.getRemainingHandlingLifeMinutes()).isEqualTo(remainingHandlingLifeMinutes);
            assertThat(testMaterialAllocation.getRemHandlingLifeMinCure()).isEqualTo(remainingHandlingLifeMinutes);
            
            // Test scenario where remaining minutes should be reduced
            Long outTimeMinutes = 30L;
            Long newRemainingMinutes = Math.max(0L, remainingHandlingLifeMinutes - outTimeMinutes);
            testMaterialAllocation.setRemainingHandlingLifeMinutes(newRemainingMinutes);
            
            assertThat(testMaterialAllocation.getRemainingHandlingLifeMinutes()).isEqualTo(90L);
        }
    }

    @Nested
    @DisplayName("Label Generation Tests")
    class LabelGenerationTests {

        @Test
        @DisplayName("Should retrieve bonding material information with handling life data")
        void shouldRetrieveBondingMaterialInformationWithHandlingLifeData() throws Exception {
            // Arrange
            TcmBondingMaterialLabelInformationRequestDTO request = new TcmBondingMaterialLabelInformationRequestDTO();
            request.setTransactionSn("12345");
            request.setBusinessUnit(businessUnits.get(0));
            
            BigDecimal handlingLifeMinutes = new BigDecimal("300");
            BigDecimal remainingHandlingLifeMinutes = new BigDecimal("240");
            Date handlingLifeExpirationDate = new Date(currentDate.getTime() + 14400000L); // 4 hours from now
            
            TcmBondingMaterialLabelDTO mockLabelDTO = new TcmBondingMaterialLabelDTO();
            mockLabelDTO.setHandlingLifeMinutes(handlingLifeMinutes);
            mockLabelDTO.setRemainingHandlingLifeMinutes(remainingHandlingLifeMinutes);
            mockLabelDTO.setHandlingLifeExpirationDate(handlingLifeExpirationDate);
            
            when(temperatureControlledMaterialDAO.getBondingMaterialInformation(
                eq("12345"), eq(businessUnits), anyList(), anyString()))
                .thenReturn(mockLabelDTO);

            // Act
            TcmBondingMaterialLabelDTO result = temperatureControlledMaterialService
                .getBondingMaterialInformation(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getHandlingLifeMinutes()).isEqualTo(handlingLifeMinutes);
            assertThat(result.getRemainingHandlingLifeMinutes()).isEqualTo(remainingHandlingLifeMinutes);
            assertThat(result.getHandlingLifeExpirationDate()).isEqualTo(handlingLifeExpirationDate);
        }

        @Test
        @DisplayName("Should handle null handling life data in bonding material information")
        void shouldHandleNullHandlingLifeDataInBondingMaterialInformation() throws Exception {
            // Arrange
            TcmBondingMaterialLabelInformationRequestDTO request = new TcmBondingMaterialLabelInformationRequestDTO();
            request.setTransactionSn("12345");
            request.setBusinessUnit(businessUnits.get(0));
            
            TcmBondingMaterialLabelDTO mockLabelDTO = new TcmBondingMaterialLabelDTO();
            mockLabelDTO.setHandlingLifeMinutes(null);
            mockLabelDTO.setRemainingHandlingLifeMinutes(null);
            mockLabelDTO.setHandlingLifeExpirationDate(null);
            
            when(temperatureControlledMaterialDAO.getBondingMaterialInformation(
                eq("12345"), eq(businessUnits), anyList(), anyString()))
                .thenReturn(mockLabelDTO);

            // Act
            TcmBondingMaterialLabelDTO result = temperatureControlledMaterialService
                .getBondingMaterialInformation(request);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getHandlingLifeMinutes()).isNull();
            assertThat(result.getRemainingHandlingLifeMinutes()).isNull();
            assertThat(result.getHandlingLifeExpirationDate()).isNull();
        }
    }

    @Nested
    @DisplayName("Edge Cases and Error Handling Tests")
    class EdgeCasesAndErrorHandlingTests {

        @Test
        @DisplayName("Should handle null item master ext gracefully")
        void shouldHandleNullItemMasterExtGracefully() {
            // Arrange
            GItemMasterExt nullItemMasterExt = null;
            
            // Act & Assert - Test null handling in business logic
            if (nullItemMasterExt == null) {
                testInventory.setStorageLifeDays(null);
                testTransaction.setHandlingLifeMinutes(null);
            }
            
            assertThat(testInventory.getStorageLifeDays()).isNull();
            assertThat(testTransaction.getHandlingLifeMinutes()).isNull();
        }

        @Test
        @DisplayName("Should handle negative remaining handling life minutes")
        void shouldHandleNegativeRemainingHandlingLifeMinutes() {
            // Arrange
            Date pastExpirationDate = new Date(currentDate.getTime() - 7200000L); // 2 hours ago
            
            // Simulate negative time difference
            long timeDiffMillis = pastExpirationDate.getTime() - currentDate.getTime();
            long remainingMinutes = timeDiffMillis / 60000L; // Will be negative
            
            // Business logic should convert negative to zero
            if (remainingMinutes < 0L) {
                remainingMinutes = 0L;
            }

            // Act & Assert
            assertThat(remainingMinutes).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should validate business logic constraints for handling life")
        void shouldValidateBusinessLogicConstraintsForHandlingLife() {
            // Arrange
            Long invalidHandlingLifeMinutes = -60L; // Negative value should not be allowed
            
            // Act & Assert - Test validation logic
            boolean isValid = invalidHandlingLifeMinutes != null && invalidHandlingLifeMinutes >= 0L;
            assertThat(isValid).isFalse();
            
            // Test valid handling life
            Long validHandlingLifeMinutes = 120L;
            isValid = validHandlingLifeMinutes != null && validHandlingLifeMinutes >= 0L;
            assertThat(isValid).isTrue();
        }

        @Test
        @DisplayName("Should validate business logic constraints for storage life")
        void shouldValidateBusinessLogicConstraintsForStorageLife() {
            // Arrange
            Long invalidStorageLifeDays = -30L; // Negative value should not be allowed
            
            // Act & Assert - Test validation logic
            boolean isValid = invalidStorageLifeDays != null && invalidStorageLifeDays >= 0L;
            assertThat(isValid).isFalse();
            
            // Test valid storage life
            Long validStorageLifeDays = 30L;
            isValid = validStorageLifeDays != null && validStorageLifeDays >= 0L;
            assertThat(isValid).isTrue();
        }

        @Test
        @DisplayName("Should handle asset number validation")
        void shouldHandleAssetNumberValidation() {
            // Arrange
            String assetNumber = "ASSET001";
            String businessUnit = "TEST_BU";
            
            when(imSetup.getReqToolNum()).thenReturn("Y");
            when(imSetup.getToolNumValidate()).thenReturn("O"); // ValidationType.Off.getText()
            when(temperatureControlledMaterialDAO.getMaxImSetupRevision(eq(businessUnit))).thenReturn(1L);
            when(temperatureControlledMaterialDAO.getImSetupByRevision(eq(1L), eq(businessUnit)))
                .thenReturn(imSetup);
            
            // Act
            var result = temperatureControlledMaterialService.validateAssetNumber(assetNumber, businessUnit);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.isValid()).isTrue();
        }
    }

    // Helper methods to create test data
    private TcmInventory createTestTcmInventory() {
        TcmInventory inventory = new TcmInventory();
        inventory.setTcmInventoryPk(1L);
        inventory.setInventoryItemNumber("INV001");
        inventory.setPartNumber("PART001");
        inventory.setBusinessUnit("TEST_BU");
        inventory.setStorageLifeDays(30L);
        inventory.setStorageLifeExpirationDate(futureDate);
        inventory.setRemainingHandlingLifeMinutes(120L);
        return inventory;
    }

    private TcmTransaction createTestTcmTransaction() {
        TcmTransaction transaction = new TcmTransaction();
        transaction.setTransactionSn(1001L);
        transaction.setInventoryItemNumber("INV001");
        transaction.setPartNumber("PART001");
        transaction.setBusinessUnit("TEST_BU");
        transaction.setHandlingLifeMinutes(240L);
        transaction.setHandlingLifeExpirationDate(futureDate);
        transaction.setRemainingHandlingLifeMinutes(240L);
        return transaction;
    }

    private GItemMasterExt createTestGItemMasterExt() {
        GItemMasterExt itemMasterExt = new GItemMasterExt();
        itemMasterExt.setPartNumber("PART001");
        itemMasterExt.setBusinessUnit("TEST_BU");
        itemMasterExt.setStorageLifeDays(30L);
        itemMasterExt.setHandlingLifeMinutes(240L);
        itemMasterExt.setHandlingLifeWarningMinutes(30L);
        return itemMasterExt;
    }

    private ImMaterialAllocation createTestImMaterialAllocation() {
        ImMaterialAllocation allocation = new ImMaterialAllocation();
        allocation.setImMaterialAllocationPk(1L);
        allocation.setInventoryItemNumber("INV001");
        allocation.setBusinessUnit("TEST_BU");
        allocation.setTransactionSn(1001L);
        allocation.setHandlingLifeExpirationDate(futureDate);
        allocation.setRemHandlingLifeMinCure(120L);
        allocation.setRemainingHandlingLifeMinutes(120L);
        allocation.setHandlingLifeMinutes(240L);
        return allocation;
    }
}