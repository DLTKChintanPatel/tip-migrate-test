package com.tiptech.tipqadatamodel.dao;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import org.hibernate.StatelessSession;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.doThrow;
import static org.mockito.ArgumentMatchers.contains;
import org.springframework.test.util.ReflectionTestUtils;

import org.mockito.ArgumentCaptor;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.List;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.ZNextId;

@ExtendWith(MockitoExtension.class)
@DisplayName("SupplierStatusCodesDAO Vendor Approval Tests")
@SuppressWarnings({"deprecation", "unchecked"})
class SupplierStatusCodesDAOTest extends BaseDAOTest {

    @Mock
    private Transaction transaction;

    @Mock
    private NativeQuery nativeQuery;

    @Mock
    private com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory nextIdGeneratorFactory;

    @Mock
    private com.tiptech.tipqadatamodel.util.NextIdGenerator nextIdGenerator;
    
    @Mock
    private org.hibernate.StatelessSession statelessSession;

    @InjectMocks
    private SupplierStatusCodesDAO supplierStatusCodesDAO;

    private GHostVendorStatus testVendorStatus;
    private List<GHostVendorStatus> mockVendorApprovalList;
    private ZNextId mockZNextId;

    @BeforeEach
    void setUp() {
        setupMockVendorStatus();
        setupMockVendorApprovalList();
        setupMockZNextId();
        setupMockHibernateSession();
    }

    private void setupMockVendorStatus() {
        testVendorStatus = new GHostVendorStatus();
        testVendorStatus.setVNumber("V001");
        testVendorStatus.setVStatus("APPROVED");
        testVendorStatus.setBusinessUnit("TEST_BU");
        testVendorStatus.setTranstat("R");
        testVendorStatus.setTransId(1001L);
        testVendorStatus.setHostOrganization("ORG001");
        testVendorStatus.setErrorMsg(null);
    }

    private void setupMockVendorApprovalList() {
        mockVendorApprovalList = new ArrayList<>();
        
        GHostVendorStatus vendor1 = new GHostVendorStatus();
        vendor1.setVNumber("V001");
        vendor1.setVStatus("APPROVED");
        vendor1.setBusinessUnit("TEST_BU");
        vendor1.setTranstat("R");
        vendor1.setTransId(1001L);
        vendor1.setHostOrganization("ORG001");
        
        GHostVendorStatus vendor2 = new GHostVendorStatus();
        vendor2.setVNumber("V002");
        vendor2.setVStatus("PENDING");
        vendor2.setBusinessUnit("TEST_BU");
        vendor2.setTranstat("R");
        vendor2.setTransId(1002L);
        vendor2.setHostOrganization("ORG002");
        
        mockVendorApprovalList.add(vendor1);
        mockVendorApprovalList.add(vendor2);
    }

    private void setupMockZNextId() {
        mockZNextId = new ZNextId();
        mockZNextId.setBusinessUnit("TEST_BU");
        mockZNextId.setTableName("G_HOST_VENDOR_STATUS");
        mockZNextId.setFieldName("TRANS_ID");
        mockZNextId.setNextId(2001L);
    }

    @SuppressWarnings("deprecation")
    private void setupMockHibernateSession() {
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(sessionFactory.openSession()).thenReturn(session);
        lenient().when(session.beginTransaction()).thenReturn(transaction);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(session.createNativeQuery(anyString(), eq(GHostVendorStatus.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), any(List.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.list()).thenReturn(mockVendorApprovalList);
        lenient().when(transaction.isActive()).thenReturn(true);
        
        // Mock NextIdGeneratorFactory setup
        lenient().when(nextIdGeneratorFactory.getNextIdGenerator(anyString(), anyString(), anyString())).thenReturn(nextIdGenerator);
        lenient().when(nextIdGenerator.getNext(eq(statelessSession), eq(1L))).thenReturn(mockZNextId);
        
        // Mock StatelessSession for BaseDAO.getNext() method
        lenient().when(sessionFactory.openStatelessSession()).thenReturn(statelessSession);
        
        // Inject the NextIdGeneratorFactory into the DAO
        ReflectionTestUtils.setField(supplierStatusCodesDAO, "nextIdGeneratorFactory", nextIdGeneratorFactory);
    }

    @Nested
    @DisplayName("getVendorApprovalRecords Tests")
    class GetVendorApprovalRecordsTests {

        @Test
        @DisplayName("Should get vendor approval records for business unit")
        void shouldGetVendorApprovalRecordsForBusinessUnit() {
            // Arrange
            String businessUnit = "TEST_BU";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getVNumber()).isEqualTo("V001");
            assertThat(result.get(0).getVStatus()).isEqualTo("APPROVED");
            assertThat(result.get(0).getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(result.get(0).getTranstat()).isEqualTo("R");
            assertThat(result.get(1).getVNumber()).isEqualTo("V002");
            assertThat(result.get(1).getVStatus()).isEqualTo("PENDING");
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery, never()).setParameterList(eq("hostOrganization"), any(List.class));
        }

        @Test
        @DisplayName("Should get vendor approval records for business unit with host organization filter")
        void shouldGetVendorApprovalRecordsForBusinessUnitWithHostOrganizationFilter() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001;ORG002";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001", "ORG002")));
        }

        @Test
        @DisplayName("Should get vendor approval records with single host organization")
        void shouldGetVendorApprovalRecordsWithSingleHostOrganization() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001")));
        }

        @Test
        @DisplayName("Should handle empty host organization filter")
        void shouldHandleEmptyHostOrganizationFilter() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("")));
        }

        @Test
        @DisplayName("Should handle null host organization filter")
        void shouldHandleNullHostOrganizationFilter() {
            // Arrange
            String businessUnit = "TEST_BU";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, null);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery, never()).setParameterList(eq("hostOrganization"), any(List.class));
        }

        @Test
        @DisplayName("Should return empty list when no vendor approval records found")
        void shouldReturnEmptyListWhenNoVendorApprovalRecordsFound() {
            // Arrange
            String businessUnit = "TEST_BU";
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
        }

        @Test
        @DisplayName("Should handle complex host organization filter with multiple semicolon-separated values")
        void shouldHandleComplexHostOrganizationFilterWithMultipleSemicolonSeparatedValues() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001;ORG002;ORG003;ORG004";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001", "ORG002", "ORG003", "ORG004")));
        }

        @Test
        @DisplayName("Should detach all vendor status records from session")
        void shouldDetachAllVendorStatusRecordsFromSession() {
            // Arrange
            String businessUnit = "TEST_BU";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            // Verify that detach is called for each record
            verify(session, times(2)).detach(any(GHostVendorStatus.class));
        }
    }

    @Nested
    @DisplayName("updateGHostVendorStatus Tests")
    class UpdateGHostVendorStatusTests {

        @Test
        @DisplayName("Should update existing vendor status record successfully")
        void shouldUpdateExistingVendorStatusRecordSuccessfully() {
            // Arrange
            testVendorStatus.setTransId(1001L); // Non-zero ID indicates existing record

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            
            verify(session).saveOrUpdate(testVendorStatus);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("Should create new vendor status record when trans ID is zero")
        void shouldCreateNewVendorStatusRecordWhenTransIdIsZero() {
            // Arrange
            testVendorStatus.setTransId(0L); // Zero ID indicates new record
            
            // NextIdGeneratorFactory is already injected via ReflectionTestUtils in setupMockHibernateSession

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getTransId()).isEqualTo(2001L);
            
            verify(session).saveOrUpdate(testVendorStatus);
            verify(transaction).commit();
            verify(session).close();
        }

        @Test
        @DisplayName("Should handle transaction rollback on exception")
        void shouldHandleTransactionRollbackOnException() {
            // Arrange
            RuntimeException testException = new RuntimeException("Database error");
            doThrow(testException).when(session).saveOrUpdate(any(GHostVendorStatus.class));

            // Act & Assert
            assertThatThrownBy(() -> supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("Database error");
            
            verify(transaction).rollback();
            verify(session).close();
        }

        @Test
        @DisplayName("Should handle null transaction during rollback")
        void shouldHandleNullTransactionDuringRollback() {
            // Arrange
            when(session.beginTransaction()).thenReturn(null);

            // Act & Assert
            assertThatThrownBy(() -> supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus))
                .isInstanceOf(NullPointerException.class)
                .hasMessageContaining("Cannot invoke \"org.hibernate.Transaction.setTimeout(int)\" because \"tx\" is null");
            
            verify(transaction, never()).rollback();
            verify(session).close();
        }

        @Test
        @DisplayName("Should set timeout on transaction")
        void shouldSetTimeoutOnTransaction() {
            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            verify(transaction).setTimeout(1000);
        }

        @Test
        @DisplayName("Should handle vendor status with error message")
        void shouldHandleVendorStatusWithErrorMessage() {
            // Arrange
            testVendorStatus.setErrorMsg("SAP connection failed");
            testVendorStatus.setTranstat("E");

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getErrorMsg()).isEqualTo("SAP connection failed");
            assertThat(testVendorStatus.getTranstat()).isEqualTo("E");
            
            verify(session).saveOrUpdate(testVendorStatus);
            verify(transaction).commit();
        }

        @Test
        @DisplayName("Should handle vendor status with success status")
        void shouldHandleVendorStatusWithSuccessStatus() {
            // Arrange
            testVendorStatus.setTranstat("C");
            testVendorStatus.setErrorMsg(null);

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getTranstat()).isEqualTo("C");
            assertThat(testVendorStatus.getErrorMsg()).isNull();
            
            verify(session).saveOrUpdate(testVendorStatus);
            verify(transaction).commit();
        }

        @Test
        @DisplayName("Should handle vendor status with all fields populated")
        void shouldHandleVendorStatusWithAllFieldsPopulated() {
            // Arrange
            testVendorStatus.setVNumber("V999");
            testVendorStatus.setVStatus("REJECTED");
            testVendorStatus.setBusinessUnit("TEST_BU_2");
            testVendorStatus.setTranstat("E");
            testVendorStatus.setTransId(9999L);
            testVendorStatus.setHostOrganization("ORG999");
            testVendorStatus.setErrorMsg("Vendor rejected by SAP");

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getVNumber()).isEqualTo("V999");
            assertThat(testVendorStatus.getVStatus()).isEqualTo("REJECTED");
            assertThat(testVendorStatus.getBusinessUnit()).isEqualTo("TEST_BU_2");
            assertThat(testVendorStatus.getTranstat()).isEqualTo("E");
            assertThat(testVendorStatus.getTransId()).isEqualTo(9999L);
            assertThat(testVendorStatus.getHostOrganization()).isEqualTo("ORG999");
            assertThat(testVendorStatus.getErrorMsg()).isEqualTo("Vendor rejected by SAP");
            
            verify(session).saveOrUpdate(testVendorStatus);
            verify(transaction).commit();
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("Should handle null business unit in getVendorApprovalRecords")
        void shouldHandleNullBusinessUnitInGetVendorApprovalRecords() {
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(null);

            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameter("businessUnit", null);
        }

        @Test
        @DisplayName("Should handle empty business unit in getVendorApprovalRecords")
        void shouldHandleEmptyBusinessUnitInGetVendorApprovalRecords() {
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords("");

            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameter("businessUnit", "");
        }

        @Test
        @DisplayName("Should handle null vendor status in updateGHostVendorStatus")
        void shouldHandleNullVendorStatusInUpdateGHostVendorStatus() {
            // Act & Assert
            assertThatThrownBy(() -> supplierStatusCodesDAO.updateGHostVendorStatus(null))
                .isInstanceOf(Exception.class);
        }

        @Test
        @DisplayName("Should handle host organization filter with trailing semicolon")
        void shouldHandleHostOrganizationFilterWithTrailingSemicolon() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001;ORG002;";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001", "ORG002")));
        }

        @Test
        @DisplayName("Should handle host organization filter with leading semicolon")
        void shouldHandleHostOrganizationFilterWithLeadingSemicolon() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = ";ORG001;ORG002";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("", "ORG001", "ORG002")));
        }

        @Test
        @DisplayName("Should handle host organization filter with only semicolons")
        void shouldHandleHostOrganizationFilterWithOnlySemicolons() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = ";;;";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);

            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList()));
        }

        @Test
        @DisplayName("Should handle very long vendor number")
        void shouldHandleVeryLongVendorNumber() {
            // Arrange
            String longVendorNumber = "V" + "0123456789".repeat(10);
            testVendorStatus.setVNumber(longVendorNumber);

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getVNumber()).isEqualTo(longVendorNumber);
        }

        @Test
        @DisplayName("Should handle very long error message")
        void shouldHandleVeryLongErrorMessage() {
            // Arrange
            String longErrorMessage = "Error: ".repeat(100);
            testVendorStatus.setErrorMsg(longErrorMessage);

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            // Database field might have length limit, so check if it starts with expected pattern
            assertThat(testVendorStatus.getErrorMsg()).startsWith("Error: Error: Error:");
        }

        @Test
        @DisplayName("Should handle special characters in vendor number")
        void shouldHandleSpecialCharactersInVendorNumber() {
            // Arrange
            testVendorStatus.setVNumber("V-001_TEST@SPECIAL.CHARS");

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getVNumber()).isEqualTo("V-001_TEST@SPECIAL.CHARS");
        }

        @Test
        @DisplayName("Should handle unicode characters in vendor status")
        void shouldHandleUnicodeCharactersInVendorStatus() {
            // Arrange
            testVendorStatus.setVStatus("APPROVED_测试");

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getVStatus()).isEqualTo("APPROVED_测试");
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should successfully process vendor approval workflow")
        void shouldSuccessfullyProcessVendorApprovalWorkflow() {
            // Arrange
            String businessUnit = "TEST_BU";
            
            // Step 1: Get vendor approval records
            List<GHostVendorStatus> vendorRecords = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);
            
            // Step 2: Update each record
            for (GHostVendorStatus vendor : vendorRecords) {
                vendor.setTranstat("C"); // Mark as completed
                vendor.setErrorMsg(null);
                
                Boolean updateResult = supplierStatusCodesDAO.updateGHostVendorStatus(vendor);
                assertThat(updateResult).isTrue();
            }
            
            // Verify
            assertThat(vendorRecords).hasSize(2);
            verify(session, times(2)).saveOrUpdate(any(GHostVendorStatus.class));
            verify(transaction, times(2)).commit();
        }

        @Test
        @DisplayName("Should handle mixed success and error scenarios")
        void shouldHandleMixedSuccessAndErrorScenarios() {
            // Arrange
            String businessUnit = "TEST_BU";
            List<GHostVendorStatus> vendorRecords = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);
            
            // Step 1: First record succeeds
            GHostVendorStatus firstVendor = vendorRecords.get(0);
            firstVendor.setTranstat("C");
            firstVendor.setErrorMsg(null);
            Boolean firstResult = supplierStatusCodesDAO.updateGHostVendorStatus(firstVendor);
            assertThat(firstResult).isTrue();
            
            // Step 2: Second record fails
            GHostVendorStatus secondVendor = vendorRecords.get(1);
            secondVendor.setTranstat("E");
            secondVendor.setErrorMsg("SAP connection timeout");
            Boolean secondResult = supplierStatusCodesDAO.updateGHostVendorStatus(secondVendor);
            assertThat(secondResult).isTrue();
            
            // Verify
            assertThat(firstVendor.getTranstat()).isEqualTo("C");
            assertThat(firstVendor.getErrorMsg()).isNull();
            assertThat(secondVendor.getTranstat()).isEqualTo("E");
            assertThat(secondVendor.getErrorMsg()).isEqualTo("SAP connection timeout");
        }

        @Test
        @DisplayName("Should handle filtered vendor approval records by host organization")
        void shouldHandleFilteredVendorApprovalRecordsByHostOrganization() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001";
            
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);
            
            // Process filtered records
            for (GHostVendorStatus vendor : result) {
                vendor.setTranstat("C");
                Boolean updateResult = supplierStatusCodesDAO.updateGHostVendorStatus(vendor);
                assertThat(updateResult).isTrue();
            }
            
            // Verify
            assertThat(result).hasSize(2);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001")));
            verify(session, times(2)).saveOrUpdate(any(GHostVendorStatus.class));
        }
    }
    
    @Nested
    @DisplayName("PR 150427 Specific Changes Tests")
    class PR150427SpecificChangesTests {
        
        @Test
        @DisplayName("Should conditionally include HOST_ORGANIZATION filter when hostOrganization is not null")
        void shouldConditionallyIncludeHostOrganizationFilterWhenHostOrganizationIsNotNull() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001;ORG002";
            
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);
            
            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001", "ORG002")));
        }
        
        @Test
        @DisplayName("Should skip HOST_ORGANIZATION filter when hostOrganization is null")
        void shouldSkipHostOrganizationFilterWhenHostOrganizationIsNull() {
            // Arrange
            String businessUnit = "TEST_BU";
            
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, null);
            
            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery, never()).setParameterList(eq("hostOrganization"), any(Collection.class));
        }
        
        @Test
        @DisplayName("Should use overloaded method with null parameter correctly")
        void shouldUseOverloadedMethodWithNullParameterCorrectly() {
            // Arrange
            String businessUnit = "TEST_BU";
            
            // Act - Call the single parameter method which internally calls the two-parameter method with null
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);
            
            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery, never()).setParameterList(eq("hostOrganization"), any(Collection.class));
        }
        
        @Test
        @DisplayName("Should build different SQL queries based on hostOrganization null check")
        void shouldBuildDifferentSqlQueriesBasedOnHostOrganizationNullCheck() {
            // Arrange
            String businessUnit = "TEST_BU";
            ArgumentCaptor<String> sqlCaptor = ArgumentCaptor.forClass(String.class);
            
            // Act 1: Call with null hostOrganization
            supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, null);
            
            // Act 2: Call with non-null hostOrganization  
            supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, "ORG001");
            
            // Assert
            verify(session, times(2)).createNativeQuery(sqlCaptor.capture(), eq(GHostVendorStatus.class));
            List<String> capturedQueries = sqlCaptor.getAllValues();
            
            // First query (null hostOrganization) should NOT contain HOST_ORGANIZATION filter
            assertThat(capturedQueries.get(0)).doesNotContain("AND s.HOST_ORGANIZATION in :hostOrganization");
            
            // Second query (non-null hostOrganization) should contain HOST_ORGANIZATION filter
            assertThat(capturedQueries.get(1)).contains("AND s.HOST_ORGANIZATION in :hostOrganization");
        }
        
        @Test
        @DisplayName("Should handle empty host organization list without null check impact")
        void shouldHandleEmptyHostOrganizationListWithoutNullCheckImpact() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = ""; // Empty string, not null
            
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);
            
            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            // Should still set parameter list because it's not null, just empty
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("")));
        }
        
        @Test
        @DisplayName("Should properly split semicolon-separated host organizations when not null")
        void shouldProperlySplitSemicolonSeparatedHostOrganizationsWhenNotNull() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001;ORG002;ORG003";
            
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);
            
            // Assert
            assertThat(result).isNotNull();
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001", "ORG002", "ORG003")));
        }
        
        @Test
        @DisplayName("Should maintain backward compatibility with single parameter method")
        void shouldMaintainBackwardCompatibilityWithSingleParameterMethod() {
            // Arrange
            String businessUnit = "TEST_BU";
            
            // Act
            List<GHostVendorStatus> result1 = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);
            List<GHostVendorStatus> result2 = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, null);
            
            // Assert - Both calls should behave identically
            assertThat(result1).isNotNull();
            assertThat(result2).isNotNull();
            assertThat(result1).hasSize(result2.size());
            
            // Both should call setParameter with businessUnit twice
            verify(nativeQuery, times(2)).setParameter("businessUnit", businessUnit);
            // Neither should call setParameterList for hostOrganization
            verify(nativeQuery, never()).setParameterList(eq("hostOrganization"), any(Collection.class));
        }
        
        @Test
        @DisplayName("Should preserve existing functionality while adding null check enhancement")
        void shouldPreserveExistingFunctionalityWhileAddingNullCheckEnhancement() {
            // Arrange
            String businessUnit = "TEST_BU";
            String hostOrganization = "ORG001;ORG002";
            
            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit, hostOrganization);
            
            // Assert - All existing functionality should still work
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getVNumber()).isEqualTo("V001");
            assertThat(result.get(1).getVNumber()).isEqualTo("V002");
            
            // Verify SQL building and parameter setting
            verify(session).createNativeQuery(org.mockito.ArgumentMatchers.contains("SELECT s.*"), eq(GHostVendorStatus.class));
            verify(nativeQuery).setParameter("businessUnit", businessUnit);
            verify(nativeQuery).setParameterList(eq("hostOrganization"), eq((Collection<?>) Arrays.asList("ORG001", "ORG002")));
            
            // Verify session detachment for all records
            verify(session, times(2)).detach(any(GHostVendorStatus.class));
        }
    }
}