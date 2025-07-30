package com.tiptech.tipqadatamodel.dao;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.hibernate.query.criteria.JpaPath;
import org.hibernate.query.criteria.JpaPredicate;
import org.hibernate.query.criteria.JpaCriteriaQuery;
import org.hibernate.query.criteria.JpaRoot;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.FindSupplierRequestDTO;

@ExtendWith(MockitoExtension.class)
@DisplayName("GVendorDAO Tests")
class GVendorDAOTest extends BaseDAOTest {

    @Mock
    private NativeQuery nativeQuery;

    @Mock
    private UtilDAO utilDAO;

    @Mock
    @SuppressWarnings("rawtypes")
    private JpaCriteriaQuery criteriaQuery;

    @Mock
    @SuppressWarnings("rawtypes")  
    private JpaRoot<GVendor> gVendorRoot;

    @Mock
    @SuppressWarnings("rawtypes")
    private Query hibernateQuery;

    @Mock
    private JpaPath mockPath;

    @InjectMocks
    private GVendorDAO gVendorDAO;

    private FindSupplierRequestDTO findSupplierRequest;
    private List<String> businessUnitList;
    private List<Object[]> mockSupplierList;

    @BeforeEach
    @SuppressWarnings("deprecation")
    void setUp() {
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(session.createNativeQuery(anyString())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), any(List.class))).thenReturn(nativeQuery);
        lenient().when(utilDAO.getSupplierRestrictSQL(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn("");
        
        // Setup common mocks for Criteria API following working PR pattern
        lenient().doReturn(criteriaBuilder).when(session).getCriteriaBuilder();
        lenient().doReturn(criteriaQuery).when(criteriaBuilder).createQuery(any(Class.class));
        lenient().doReturn(gVendorRoot).when(criteriaQuery).from(any(Class.class));
        lenient().doReturn(mockPath).when(gVendorRoot).get(anyString());
        lenient().doReturn(predicate).when(criteriaBuilder).equal(any(JpaPath.class), any());
        lenient().doReturn(predicate).when(criteriaBuilder).and(any(JpaPredicate[].class));
        lenient().doReturn(criteriaQuery).when(criteriaQuery).select(any());
        lenient().doReturn(criteriaQuery).when(criteriaQuery).where(any(JpaPredicate.class));
        lenient().doReturn(hibernateQuery).when(session).createQuery(criteriaQuery);
        lenient().doReturn(null).when(hibernateQuery).uniqueResult();
        
        findSupplierRequest = new FindSupplierRequestDTO();
        businessUnitList = Arrays.asList("BU001", "BU002");
        mockSupplierList = createMockSupplierList();
    }

    @Nested
    @DisplayName("Find Suppliers Tests")
    class FindSuppliersTests {

        @Test
        @DisplayName("Should find suppliers with calibration supplier filter enabled")
        void shouldFindSuppliersWithCalibrationSupplierFilterEnabled() {
            findSupplierRequest.setCalibrationSupplier("T");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            assertThat(result.size()).isEqualTo(2);
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should find suppliers with calibration supplier filter disabled")
        void shouldFindSuppliersWithCalibrationSupplierFilterDisabled() {
            findSupplierRequest.setCalibrationSupplier("F");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "F");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should find suppliers with calibration supplier wildcard filter")
        void shouldFindSuppliersWithCalibrationSupplierWildcardFilter() {
            findSupplierRequest.setCalibrationSupplier("%");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "%");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should find suppliers without calibration supplier filter")
        void shouldFindSuppliersWithoutCalibrationSupplierFilter() {
            findSupplierRequest.setCalibrationSupplier(null);
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery, never()).setParameter(eq("calibrationSupplier"), any());
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should find suppliers with empty calibration supplier filter")
        void shouldFindSuppliersWithEmptyCalibrationSupplierFilter() {
            findSupplierRequest.setCalibrationSupplier("");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery, never()).setParameter(eq("calibrationSupplier"), any());
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should find suppliers with multiple filters including calibration supplier")
        void shouldFindSuppliersWithMultipleFiltersIncludingCalibrationSupplier() {
            findSupplierRequest.setCalibrationSupplier("T");
            findSupplierRequest.setSupplier("V001");
            findSupplierRequest.setSupplierName("Test Vendor");
            findSupplierRequest.setSupplierType("SERVICE");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery).setParameter("supplier", "V001");
            verify(nativeQuery).setParameter("supplierName", "Test Vendor");
            verify(nativeQuery).setParameter("supplierType", "SERVICE");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should handle empty business unit list")
        void shouldHandleEmptyBusinessUnitList() {
            findSupplierRequest.setCalibrationSupplier("T");
            List<String> emptyBusinessUnitList = new ArrayList<>();
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, emptyBusinessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(emptyBusinessUnitList));
        }

        @Test
        @DisplayName("Should handle null business unit list")
        void shouldHandleNullBusinessUnitList() {
            findSupplierRequest.setCalibrationSupplier("T");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, null);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery, never()).setParameterList(eq("businessUnitList"), any(List.class));
        }

        @Test
        @DisplayName("Should return empty list when no suppliers found")
        void shouldReturnEmptyListWhenNoSuppliersFound() {
            findSupplierRequest.setCalibrationSupplier("T");
            when(nativeQuery.list()).thenReturn(new ArrayList<>());

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }
    }

    @Nested
    @DisplayName("Get GVendor Tests")
    class GetGVendorTests {

        @Test
        @DisplayName("Should get vendor by supplier number and business unit")
        void shouldGetVendorBySupplierNumberAndBusinessUnit() {
            // Test the actual method - setup is handled in @BeforeEach
            GVendor result = gVendorDAO.getGVendor("V001", "BU001");
            
            // Verify the result and interactions
            assertThat(result).isNull();
            verify(sessionFactory).getCurrentSession();
        }

        @Test
        @DisplayName("Should get active vendor by supplier number and business unit")
        void shouldGetActiveVendorBySupplierNumberAndBusinessUnit() {
            // Test the actual method - setup is handled in @BeforeEach
            GVendor result = gVendorDAO.getActiveGVendor("V001", "BU001");
            
            // Verify the result and interactions
            assertThat(result).isNull();
            verify(sessionFactory).getCurrentSession();
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("Should handle special characters in calibration supplier filter")
        void shouldHandleSpecialCharactersInCalibrationSupplierFilter() {
            findSupplierRequest.setCalibrationSupplier("T%F");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T%F");
        }

        @Test
        @DisplayName("Should handle very long calibration supplier filter")
        void shouldHandleVeryLongCalibrationSupplierFilter() {
            String longFilter = "T".repeat(100);
            findSupplierRequest.setCalibrationSupplier(longFilter);
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", longFilter);
        }

        @Test
        @DisplayName("Should handle whitespace in calibration supplier filter")
        void shouldHandleWhitespaceInCalibrationSupplierFilter() {
            findSupplierRequest.setCalibrationSupplier("  T  ");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "  T  ");
        }

        @Test
        @DisplayName("Should handle large business unit list")
        void shouldHandleLargeBusinessUnitList() {
            List<String> largeBusinessUnitList = new ArrayList<>();
            for (int i = 0; i < 1000; i++) {
                largeBusinessUnitList.add("BU" + String.format("%03d", i));
            }
            findSupplierRequest.setCalibrationSupplier("T");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, largeBusinessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(largeBusinessUnitList));
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should find calibration suppliers with complex filter combination")
        void shouldFindCalibrationSuppliersWithComplexFilterCombination() {
            findSupplierRequest.setCalibrationSupplier("T");
            findSupplierRequest.setSupplier("CAL%");
            findSupplierRequest.setSupplierName("Calibration%");
            findSupplierRequest.setSupplierType("SERVICE");
            findSupplierRequest.setSrCategory("CALIBRATION");
            findSupplierRequest.setMfgOnly("Y");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "T");
            verify(nativeQuery).setParameter("supplier", "CAL%");
            verify(nativeQuery).setParameter("supplierName", "Calibration%");
            verify(nativeQuery).setParameter("supplierType", "SERVICE");
            verify(nativeQuery).setParameter("srCategory", "CALIBRATION");
            verify(nativeQuery).setParameter("mfgOnly", "Y");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }

        @Test
        @DisplayName("Should handle supplier search with calibration supplier false and all other filters")
        void shouldHandleSupplierSearchWithCalibrationSupplierFalseAndAllOtherFilters() {
            findSupplierRequest.setCalibrationSupplier("F");
            findSupplierRequest.setSupplier("REG%");
            findSupplierRequest.setSupplierName("Regular%");
            findSupplierRequest.setSupplierType("MANUFACTURING");
            findSupplierRequest.setSrCategory("GENERAL");
            findSupplierRequest.setMfgOnly("N");
            when(nativeQuery.list()).thenReturn(mockSupplierList);

            List<Object[]> result = gVendorDAO.findSuppliers(findSupplierRequest, businessUnitList);

            assertThat(result).isNotEmpty();
            verify(nativeQuery).setParameter("calibrationSupplier", "F");
            verify(nativeQuery).setParameter("supplier", "REG%");
            verify(nativeQuery).setParameter("supplierName", "Regular%");
            verify(nativeQuery).setParameter("supplierType", "MANUFACTURING");
            verify(nativeQuery).setParameter("srCategory", "GENERAL");
            verify(nativeQuery).setParameter("mfgOnly", "N");
            verify(nativeQuery).setParameterList(eq("businessUnitList"), eq(businessUnitList));
        }
    }

    private List<Object[]> createMockSupplierList() {
        List<Object[]> supplierList = new ArrayList<>();
        
        Object[] supplier1 = new Object[14];
        supplier1[0] = "V001";
        supplier1[1] = "BU001";
        supplier1[2] = "ENTERPRISE001";
        supplier1[3] = "AGENCY001";
        supplier1[4] = "Calibration Supplier Inc";
        supplier1[5] = "A";
        supplier1[6] = "SERVICE";
        supplier1[7] = null;
        supplier1[8] = "CALIBRATION";
        supplier1[9] = "Y";
        supplier1[10] = "P";
        supplier1[11] = "ACTIVE";
        supplier1[12] = 1L;
        supplier1[13] = "SITE001";
        
        Object[] supplier2 = new Object[14];
        supplier2[0] = "V002";
        supplier2[1] = "BU002";
        supplier2[2] = "ENTERPRISE002";
        supplier2[3] = "AGENCY002";
        supplier2[4] = "Regular Supplier Inc";
        supplier2[5] = "A";
        supplier2[6] = "MANUFACTURING";
        supplier2[7] = null;
        supplier2[8] = "GENERAL";
        supplier2[9] = "N";
        supplier2[10] = "B";
        supplier2[11] = "ACTIVE";
        supplier2[12] = 2L;
        supplier2[13] = "SITE002";
        
        supplierList.add(supplier1);
        supplierList.add(supplier2);
        
        return supplierList;
    }
}