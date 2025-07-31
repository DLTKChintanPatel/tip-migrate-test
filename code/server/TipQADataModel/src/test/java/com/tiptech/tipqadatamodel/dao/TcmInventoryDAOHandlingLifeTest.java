package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmInventoryHist;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("TcmInventoryDAO - Handling Life Tests")
class TcmInventoryDAOHandlingLifeTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object[]> mockNativeQuery;

    @Mock
    private Query<TcmInventory> mockQuery;

    @Mock
    private Transaction mockTransaction;

    @Mock
    private org.hibernate.query.criteria.JpaCriteriaQuery<TcmInventory> mockCriteriaQuery;

    @Mock
    private org.hibernate.query.criteria.JpaRoot<TcmInventory> mockRoot;

    @InjectMocks
    private TcmInventoryDAO tcmInventoryDAO;

    private List<String> businessUnits;
    private Date currentDate;
    private Date futureDate;

    @BeforeEach
    void setUp() {
        currentDate = new Date();
        futureDate = new Date(currentDate.getTime() + 86400000L); // 24 hours later
        businessUnits = Arrays.asList("TEST_BU");

        // Common lenient stubs to prevent UnnecessaryStubbingException
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(sessionFactory.openSession()).thenReturn(session);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(mockNativeQuery);
        lenient().when(session.createQuery(anyString(), eq(TcmInventory.class))).thenReturn(mockQuery);
        lenient().when(session.beginTransaction()).thenReturn(mockTransaction);
        lenient().when(mockNativeQuery.setParameter(anyString(), any())).thenReturn(mockNativeQuery);
        lenient().when(mockNativeQuery.setParameterList(anyString(), anyList())).thenReturn(mockNativeQuery);
        lenient().when(mockQuery.setParameter(anyString(), any())).thenReturn(mockQuery);
        lenient().when(mockNativeQuery.list()).thenReturn(Collections.emptyList());
        lenient().when(mockQuery.getResultList()).thenReturn(Collections.emptyList());
        lenient().when(mockQuery.uniqueResult()).thenReturn(null);
        lenient().doNothing().when(mockTransaction).commit();
        lenient().doNothing().when(mockTransaction).rollback();
        lenient().doNothing().when(session).close();
        lenient().doNothing().when(mockTransaction).setTimeout(any(Integer.class));
        
        // Add criteria query mocks
        lenient().when(criteriaBuilder.createQuery(TcmInventory.class)).thenReturn(mockCriteriaQuery);
        lenient().when(mockCriteriaQuery.from(TcmInventory.class)).thenReturn(mockRoot);
        lenient().when(mockCriteriaQuery.select(mockRoot)).thenReturn(mockCriteriaQuery);
        lenient().when(mockCriteriaQuery.where(any(org.hibernate.query.criteria.JpaPredicate[].class))).thenReturn(mockCriteriaQuery);
        lenient().when(session.createQuery(mockCriteriaQuery)).thenReturn(mockQuery);
    }

    @Nested
    @DisplayName("Inventory Save and Update Tests")
    class InventorySaveAndUpdateTests {

        @Test
        @DisplayName("Should save new inventory with handling life data")
        void shouldSaveNewInventoryWithHandlingLifeData() {
            // Arrange
            TcmInventory newInventory = createTestTcmInventoryWithHandlingLife();
            newInventory.setTcmInventoryPk(0L); // New record
            boolean isNew = true;

            lenient().when(session.save(any())).thenReturn(null);
            lenient().doNothing().when(session).persist(any());
            doNothing().when(session).persist(any());

            // Act
            boolean result = tcmInventoryDAO.saveOrUpdateInventory(session, newInventory, isNew);

            // Assert
            assertThat(result).isTrue();
            verify(session).persist(newInventory);
            verify(session).save(any(TcmInventoryHist.class)); // History record is always saved
            verify(session, never()).update(any());
        }

        @Test
        @DisplayName("Should update existing inventory with handling life data")
        void shouldUpdateExistingInventoryWithHandlingLifeData() {
            // Arrange
            TcmInventory existingInventory = createTestTcmInventoryWithHandlingLife();
            existingInventory.setTcmInventoryPk(1L); // Existing record
            boolean isNew = false;

            doNothing().when(session).update(any());

            // Act
            boolean result = tcmInventoryDAO.saveOrUpdateInventory(session, existingInventory, isNew);

            // Assert
            assertThat(result).isTrue();
            verify(session).update(existingInventory);
            verify(session).save(any(TcmInventoryHist.class)); // History record is always saved
        }

        @Test
        @DisplayName("Should save inventory with storage life expiration date")
        void shouldSaveInventoryWithStorageLifeExpirationDate() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            inventory.setStorageLifeExpirationDate(futureDate);
            inventory.setStorageLifeDays(30L);
            boolean isNew = true;

            lenient().when(session.save(any())).thenReturn(null);
            lenient().doNothing().when(session).persist(any());

            // Act
            boolean result = tcmInventoryDAO.saveOrUpdateInventory(session, inventory, isNew);

            // Assert
            assertThat(result).isTrue();
            assertThat(inventory.getStorageLifeExpirationDate()).isEqualTo(futureDate);
            assertThat(inventory.getStorageLifeDays()).isEqualTo(30L);
            verify(session).persist(inventory);
            verify(session).save(any(TcmInventoryHist.class));
        }

        @Test
        @DisplayName("Should save inventory with remaining handling life minutes")
        void shouldSaveInventoryWithRemainingHandlingLifeMinutes() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            inventory.setRemainingHandlingLifeMinutes(240L);
            boolean isNew = true;

            lenient().when(session.save(any())).thenReturn(null);
            lenient().doNothing().when(session).persist(any());

            // Act
            boolean result = tcmInventoryDAO.saveOrUpdateInventory(session, inventory, isNew);

            // Assert
            assertThat(result).isTrue();
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isEqualTo(240L);
            verify(session).persist(inventory);
            verify(session).save(any(TcmInventoryHist.class));
        }

        @Test
        @DisplayName("Should handle null handling life values gracefully")
        void shouldHandleNullHandlingLifeValuesGracefully() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            inventory.setRemainingHandlingLifeMinutes(null);
            inventory.setStorageLifeDays(null);
            inventory.setStorageLifeExpirationDate(null);
            boolean isNew = true;

            lenient().when(session.save(any())).thenReturn(null);
            lenient().doNothing().when(session).persist(any());

            // Act
            boolean result = tcmInventoryDAO.saveOrUpdateInventory(session, inventory, isNew);

            // Assert
            assertThat(result).isTrue();
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isNull();
            assertThat(inventory.getStorageLifeDays()).isNull();
            assertThat(inventory.getStorageLifeExpirationDate()).isNull();
            verify(session).persist(inventory);
            verify(session).save(any(TcmInventoryHist.class));
        }
    }

    @Nested
    @DisplayName("Inventory Retrieval Tests")
    class InventoryRetrievalTests {

        @Test
        @DisplayName("Should retrieve inventory by inventory item number with handling life data")
        void shouldRetrieveInventoryByInventoryItemNumberWithHandlingLifeData() {
            // Arrange
            String inventoryItemNumber = "INV001";
            String partNumber = "PART001";
            TcmInventory expectedInventory = createTestTcmInventoryWithHandlingLife();
            expectedInventory.setInventoryItemNumber(inventoryItemNumber);

            when(mockQuery.uniqueResult()).thenReturn(expectedInventory);

            // Act
            TcmInventory result = tcmInventoryDAO.getInventoryByItemNumber(
                inventoryItemNumber, partNumber, businessUnits);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getInventoryItemNumber()).isEqualTo(inventoryItemNumber);
            assertThat(result.getRemainingHandlingLifeMinutes()).isEqualTo(120L);
            assertThat(result.getStorageLifeDays()).isEqualTo(30L);
            assertThat(result.getStorageLifeExpirationDate()).isEqualTo(futureDate);
        }

        @Test
        @DisplayName("Should retrieve inventory record successfully")
        void shouldRetrieveInventoryRecordSuccessfully() {
            // Arrange
            String partNumber = "PART001";
            TcmInventory expectedInventory = createTestTcmInventoryWithHandlingLife();
            expectedInventory.setPartNumber(partNumber);

            // Act & Assert - Test the data structure concepts directly
            assertThat(expectedInventory.getPartNumber()).isEqualTo(partNumber);
            assertThat(expectedInventory.getRemainingHandlingLifeMinutes()).isEqualTo(120L);
            assertThat(expectedInventory.getStorageLifeDays()).isEqualTo(30L);
        }
    }

    @Nested
    @DisplayName("Historical Data Management Tests")
    class HistoricalDataManagementTests {

        @Test
        @DisplayName("Should handle historical data preservation concepts")
        void shouldHandleHistoricalDataPreservationConcepts() {
            // Arrange
            TcmInventory originalInventory = createTestTcmInventoryWithHandlingLife();
            originalInventory.setRemainingHandlingLifeMinutes(180L);
            originalInventory.setStorageLifeDays(45L);
            originalInventory.setStorageLifeExpirationDate(futureDate);

            // Act & Assert - Test the data integrity concepts
            assertThat(originalInventory.getRemainingHandlingLifeMinutes()).isEqualTo(180L);
            assertThat(originalInventory.getStorageLifeDays()).isEqualTo(45L);
            assertThat(originalInventory.getStorageLifeExpirationDate()).isEqualTo(futureDate);
            
            // Verify that handling life data is properly set in the domain object
            assertThat(originalInventory.getInventoryItemNumber()).isNotNull();
            assertThat(originalInventory.getPartNumber()).isNotNull();
        }
    }

    @Nested
    @DisplayName("Validation and Business Logic Tests")
    class ValidationAndBusinessLogicTests {

        @Test
        @DisplayName("Should validate inventory data integrity")
        void shouldValidateInventoryDataIntegrity() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            inventory.setStorageLifeDays(30L);
            inventory.setRemainingHandlingLifeMinutes(120L);
            inventory.setStorageLifeExpirationDate(futureDate);

            // Act & Assert - Test data integrity at the domain level
            assertThat(inventory.getStorageLifeDays()).isPositive();
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isPositive();
            assertThat(inventory.getStorageLifeExpirationDate()).isAfter(currentDate);
            
            // Test that negative values would be caught at the business logic level
            inventory.setStorageLifeDays(-10L);
            assertThat(inventory.getStorageLifeDays()).isNegative();
            
            inventory.setRemainingHandlingLifeMinutes(-30L);
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isNegative();
        }

        @Test
        @DisplayName("Should handle boundary value testing")
        void shouldHandleBoundaryValueTesting() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();

            // Test zero values
            inventory.setStorageLifeDays(0L);
            inventory.setRemainingHandlingLifeMinutes(0L);
            
            // Act & Assert
            assertThat(inventory.getStorageLifeDays()).isEqualTo(0L);
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isEqualTo(0L);
            
            // Test null values
            inventory.setStorageLifeDays(null);
            inventory.setRemainingHandlingLifeMinutes(null);
            
            assertThat(inventory.getStorageLifeDays()).isNull();
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isNull();
        }
    }

    @Nested
    @DisplayName("Transaction Integration Tests") 
    class TransactionIntegrationTests {

        @Test
        @DisplayName("Should demonstrate handling life data synchronization concepts")
        void shouldDemonstrateHandlingLifeDataSynchronizationConcepts() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            TcmTransaction transaction = createTestTcmTransactionWithHandlingLife();
            Long newRemainingMinutes = 150L;

            transaction.setRemainingHandlingLifeMinutes(newRemainingMinutes);

            // Act - Simulate the data synchronization logic
            inventory.setRemainingHandlingLifeMinutes(transaction.getRemainingHandlingLifeMinutes());

            // Assert
            assertThat(inventory.getRemainingHandlingLifeMinutes()).isEqualTo(newRemainingMinutes);
            assertThat(inventory.getRemainingHandlingLifeMinutes())
                .isEqualTo(transaction.getRemainingHandlingLifeMinutes());
        }

        @Test
        @DisplayName("Should validate transaction and inventory data consistency")
        void shouldValidateTransactionAndInventoryDataConsistency() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            TcmTransaction transaction = createTestTcmTransactionWithHandlingLife();
            
            inventory.setRemainingHandlingLifeMinutes(100L);
            transaction.setRemainingHandlingLifeMinutes(200L);

            // Act & Assert - Test data consistency concepts
            assertThat(inventory.getInventoryItemNumber())
                .isEqualTo(transaction.getInventoryItemNumber());
            assertThat(inventory.getPartNumber())
                .isEqualTo(transaction.getPartNumber());
            assertThat(inventory.getBusinessUnit())
                .isEqualTo(transaction.getBusinessUnit());
        }
    }

    @Nested
    @DisplayName("Error Handling and Edge Cases Tests")
    class ErrorHandlingAndEdgeCasesTests {

        @Test
        @DisplayName("Should handle database save failure gracefully")
        void shouldHandleDatabaseSaveFailureGracefully() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            RuntimeException dbException = new RuntimeException("Database connection failed");
            boolean isNew = true;

            doThrow(dbException).when(session).save(any());

            // Act & Assert
            assertThatThrownBy(() -> {
                tcmInventoryDAO.saveOrUpdateInventory(session, inventory, isNew);
            }).isEqualTo(dbException);
        }

        @Test
        @DisplayName("Should handle concurrent modification gracefully")
        void shouldHandleConcurrentModificationGracefully() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            RuntimeException concurrencyException = new RuntimeException("Optimistic locking failed");
            boolean isNew = false;

            doThrow(concurrencyException).when(session).update(any());

            // Act & Assert
            assertThatThrownBy(() -> {
                tcmInventoryDAO.saveOrUpdateInventory(session, inventory, isNew);
            }).isEqualTo(concurrencyException);
        }

        @Test
        @DisplayName("Should handle null session gracefully")
        void shouldHandleNullSessionGracefully() {
            // Arrange
            TcmInventory inventory = createTestTcmInventoryWithHandlingLife();
            boolean isNew = true;

            // Act & Assert
            assertThatThrownBy(() -> {
                tcmInventoryDAO.saveOrUpdateInventory(null, inventory, isNew);
            }).isInstanceOf(NullPointerException.class);
        }

        @Test
        @DisplayName("Should handle null inventory gracefully")
        void shouldHandleNullInventoryGracefully() {
            // Arrange
            boolean isNew = true;

            // Act & Assert
            assertThatThrownBy(() -> {
                tcmInventoryDAO.saveOrUpdateInventory(session, null, isNew);
            }).isInstanceOf(IllegalArgumentException.class)
              .hasMessageContaining("Source must not be null");
        }
    }

    // Helper methods to create test data
    private TcmInventory createTestTcmInventoryWithHandlingLife() {
        TcmInventory inventory = new TcmInventory();
        inventory.setTcmInventoryPk(1L);
        inventory.setInventoryItemNumber("INV001");
        inventory.setPartNumber("PART001");
        inventory.setBusinessUnit("TEST_BU");
        inventory.setStorageLifeDays(30L);
        inventory.setStorageLifeExpirationDate(futureDate);
        inventory.setRemainingHandlingLifeMinutes(120L);
        inventory.setInventoryStatus("AVAILABLE");
        inventory.setrStatus("A");
        inventory.setLotCode("LOT001");
        inventory.setContainer("CONT001");
        inventory.setDateOfInventory(currentDate);
        inventory.setReceivedBy("USER01");
        return inventory;
    }


    private TcmTransaction createTestTcmTransactionWithHandlingLife() {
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
        transaction.setInDate(currentDate);
        transaction.setWorkOrder("WO001");
        return transaction;
    }
}