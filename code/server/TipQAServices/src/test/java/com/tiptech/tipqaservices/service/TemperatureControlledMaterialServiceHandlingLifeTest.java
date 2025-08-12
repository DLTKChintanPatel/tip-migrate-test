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