package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqaservices.dto.ManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("ManufacturingPlanService Tests")
class ManufacturingPlanServiceTest extends BaseServiceTest {

    @Mock
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Mock
    private BusinessUnitService businessUnitService;

    @InjectMocks
    private ManufacturingPlanService manufacturingPlanService;

    private ManufacturingPlanRequestDTO validRequest;
    private GManufacturingPlan mockManufacturingPlan;
    private List<String> businessUnitList;

    @BeforeEach
    void setUp() {
        // Create test data
        validRequest = new ManufacturingPlanRequestDTO();
        validRequest.setPlanNumber(12345L);
        validRequest.setPlanRevision(1L);
        validRequest.setBusinessUnit(getTestBusinessUnit());
        validRequest.setActionItem("VIEW");

        mockManufacturingPlan = new GManufacturingPlan();
        mockManufacturingPlan.setPlanNumber(12345L);
        mockManufacturingPlan.setPlanRevision(1L);
        mockManufacturingPlan.setPartNumber("PN123456");
        mockManufacturingPlan.setPartRevision("A");
        mockManufacturingPlan.setBusinessUnit(getTestBusinessUnit());

        businessUnitList = new ArrayList<>();
        businessUnitList.add(getTestBusinessUnit());
        businessUnitList.add("CHILD_BU");

        // Global stubs using lenient to prevent UnnecessaryStubbingException
        lenient().when(businessUnitService.getChildrenOrParentBusinessUnits(any())).thenReturn(businessUnitList);
        lenient().when(manufacturingPlanDAO.getManufacturingPlan(anyLong(), anyLong(), anyList(), isNull())).thenReturn(mockManufacturingPlan);
    }

    @Nested
    @DisplayName("getManufacturingPlan Tests")
    class GetManufacturingPlanTests {

        @Test
        @DisplayName("should return manufacturing plan when valid request is provided")
        void shouldReturnManufacturingPlanWhenValidRequestProvided() throws Throwable {
            // Arrange
            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenReturn(businessUnitList);
            when(manufacturingPlanDAO.getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null)).thenReturn(mockManufacturingPlan);

            // Act
            ManufacturingPlanResponseDTO result = manufacturingPlanService.getManufacturingPlan(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgManufacturingPlan()).isEqualTo(mockManufacturingPlan);
            assertThat(result.getgManufacturingPlan().getPlanNumber()).isEqualTo(12345L);
            assertThat(result.getgManufacturingPlan().getPlanRevision()).isEqualTo(1L);
            assertThat(result.getgManufacturingPlan().getPartNumber()).isEqualTo("PN123456");

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit());
            verify(manufacturingPlanDAO, times(1)).getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null);
        }

        @Test
        @DisplayName("should return null manufacturing plan when not found in database")
        void shouldReturnNullManufacturingPlanWhenNotFoundInDatabase() throws Throwable {
            // Arrange
            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenReturn(businessUnitList);
            when(manufacturingPlanDAO.getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null)).thenReturn(null);

            // Act
            ManufacturingPlanResponseDTO result = manufacturingPlanService.getManufacturingPlan(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgManufacturingPlan()).isNull();

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit());
            verify(manufacturingPlanDAO, times(1)).getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null);
        }

        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() {
            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                manufacturingPlanService.getManufacturingPlan(null);
            });

            verify(businessUnitService, never()).getChildrenOrParentBusinessUnits(any());
            // DAO method is never called due to NullPointerException
        }

        @Test
        @DisplayName("should handle request with null plan number")
        void shouldHandleRequestWithNullPlanNumber() throws Throwable {
            // Arrange
            ManufacturingPlanRequestDTO invalidRequest = new ManufacturingPlanRequestDTO();
            invalidRequest.setPlanNumber(null);
            invalidRequest.setPlanRevision(1L);
            invalidRequest.setBusinessUnit(getTestBusinessUnit());

            when(businessUnitService.getChildrenOrParentBusinessUnits(invalidRequest.getBusinessUnit())).thenReturn(businessUnitList);

            // Act & Assert
            // The service method will throw NullPointerException when trying to call longValue() on null planNumber
            assertThrows(NullPointerException.class, () -> {
                manufacturingPlanService.getManufacturingPlan(invalidRequest);
            });

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(invalidRequest.getBusinessUnit());
            // DAO method is never called due to NullPointerException
        }

        @Test
        @DisplayName("should handle request with null plan revision")
        void shouldHandleRequestWithNullPlanRevision() throws Throwable {
            // Arrange
            ManufacturingPlanRequestDTO invalidRequest = new ManufacturingPlanRequestDTO();
            invalidRequest.setPlanNumber(12345L);
            invalidRequest.setPlanRevision(null);
            invalidRequest.setBusinessUnit(getTestBusinessUnit());

            when(businessUnitService.getChildrenOrParentBusinessUnits(invalidRequest.getBusinessUnit())).thenReturn(businessUnitList);

            // Act & Assert
            // The service method will throw NullPointerException when trying to call longValue() on null planRevision
            assertThrows(NullPointerException.class, () -> {
                manufacturingPlanService.getManufacturingPlan(invalidRequest);
            });

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(invalidRequest.getBusinessUnit());
            // DAO method is never called due to NullPointerException
        }

        @Test
        @DisplayName("should handle empty business unit list")
        void shouldHandleEmptyBusinessUnitList() throws Throwable {
            // Arrange
            List<String> emptyBusinessUnitList = new ArrayList<>();
            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenReturn(emptyBusinessUnitList);
            when(manufacturingPlanDAO.getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), emptyBusinessUnitList, null)).thenReturn(null);

            // Act
            ManufacturingPlanResponseDTO result = manufacturingPlanService.getManufacturingPlan(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgManufacturingPlan()).isNull();

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit());
            verify(manufacturingPlanDAO, times(1)).getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), emptyBusinessUnitList, null);
        }

        @Test
        @DisplayName("should handle business unit service exception")
        void shouldHandleBusinessUnitServiceException() {
            // Arrange
            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenThrow(new RuntimeException("Business unit service error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                manufacturingPlanService.getManufacturingPlan(validRequest);
            });

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit());
            // DAO method is never called due to exception
        }

        @Test
        @DisplayName("should handle DAO exception")
        void shouldHandleDAOException() {
            // Arrange
            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenReturn(businessUnitList);
            when(manufacturingPlanDAO.getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null))
                    .thenThrow(new RuntimeException("DAO error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                manufacturingPlanService.getManufacturingPlan(validRequest);
            });

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit());
            verify(manufacturingPlanDAO, times(1)).getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null);
        }

        @Test
        @DisplayName("should handle different business unit hierarchies")
        void shouldHandleDifferentBusinessUnitHierarchies() throws Throwable {
            // Arrange
            List<String> largeBusinessUnitList = new ArrayList<>();
            largeBusinessUnitList.add(getTestBusinessUnit());
            largeBusinessUnitList.add("CHILD_BU_1");
            largeBusinessUnitList.add("CHILD_BU_2");
            largeBusinessUnitList.add("PARENT_BU");

            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenReturn(largeBusinessUnitList);
            when(manufacturingPlanDAO.getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), largeBusinessUnitList, null)).thenReturn(mockManufacturingPlan);

            // Act
            ManufacturingPlanResponseDTO result = manufacturingPlanService.getManufacturingPlan(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getgManufacturingPlan()).isEqualTo(mockManufacturingPlan);

            verify(businessUnitService, times(1)).getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit());
            verify(manufacturingPlanDAO, times(1)).getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), largeBusinessUnitList, null);
        }

        @Test
        @DisplayName("should pass null as fourth parameter to DAO")
        void shouldPassNullAsFourthParameterToDAO() throws Throwable {
            // Arrange
            when(businessUnitService.getChildrenOrParentBusinessUnits(validRequest.getBusinessUnit())).thenReturn(businessUnitList);
            when(manufacturingPlanDAO.getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null)).thenReturn(mockManufacturingPlan);

            // Act
            manufacturingPlanService.getManufacturingPlan(validRequest);

            // Assert
            verify(manufacturingPlanDAO, times(1)).getManufacturingPlan(validRequest.getPlanNumber(), validRequest.getPlanRevision(), businessUnitList, null);
        }
    }
}