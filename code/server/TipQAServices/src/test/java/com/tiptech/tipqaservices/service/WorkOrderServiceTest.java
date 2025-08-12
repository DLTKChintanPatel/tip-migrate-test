package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqaservices.service.UserInfo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.Date;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.doThrow;

@DisplayName("WorkOrderService Tests")
class WorkOrderServiceTest extends BaseServiceTest {

    @Mock
    private WorkOrderDAO workOrderDAO;

    @Mock
    private MemoService memoService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private WorkOrderService workOrderService;

    private WorkInstChangeEventRequestDTO validRequest;
    private WorkOrderQueryResult mockQueryResult;
    private GWorkOrders mockWorkOrder;
    private Date currentDate;

    @BeforeEach
    void setUp() {
        // Create test data
        currentDate = new Date();
        
        mockQueryResult = new WorkOrderQueryResult();
        mockQueryResult.setWorkOrder(getTestWorkOrder());
        mockQueryResult.setBusinessUnit(getTestBusinessUnit());
        mockQueryResult.setChangeCommentsText("Test change comments");
        mockQueryResult.setChangeCommentsMtsn(123L);
        mockQueryResult.setAttachGrpChangeComments(456L);
        mockQueryResult.setWorkOrderRevision(1L);

        validRequest = new WorkInstChangeEventRequestDTO();
        validRequest.setQryResult(mockQueryResult);
        validRequest.setBusinessUnit(getTestBusinessUnit());

        mockWorkOrder = new GWorkOrders();
        mockWorkOrder.setWorkOrder(getTestWorkOrder());
        mockWorkOrder.setBusinessUnit(getTestBusinessUnit());
        mockWorkOrder.setWorkOrderRevision(1L);
        mockWorkOrder.setChangeCommentsMtsn(123L);
        mockWorkOrder.setAttachGrpChangeComments(456L);
        mockWorkOrder.setDateModifiedRouting(currentDate);
        mockWorkOrder.setWhoModifiedRouting(getTestLoginId());

        // Global stubs using lenient to prevent UnnecessaryStubbingException
        lenient().when(workOrderDAO.getGWorkOrder(anyString(), anyString())).thenReturn(mockWorkOrder);
        lenient().when(memoService.saveMemo(anyString(), anyString(), anyString(), any())).thenReturn(789L);
        lenient().when(userInfo.getLoginId()).thenReturn(getTestLoginId());
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
    }

    @Nested
    @DisplayName("workOrderChangeCommentsSaveOrUpdate Tests")
    class WorkOrderChangeCommentsSaveOrUpdateTests {

        @Test
        @DisplayName("should save work order change comments successfully")
        void shouldSaveWorkOrderChangeCommentsSuccessfully() throws Exception {
            // Arrange
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getWorkOrder()).isNotNull();
            assertThat(result.getWorkOrder().getChangeCommentsMtsn()).isEqualTo(789L);
            assertThat(result.getWorkOrder().getAttachGrpChangeComments()).isEqualTo(456L);
            assertThat(result.getWorkOrder().getWorkOrderRevision()).isEqualTo(2L);
            assertThat(result.getWorkOrder().getDateModifiedRouting()).isEqualTo(currentDate);
            assertThat(result.getWorkOrder().getWhoModifiedRouting()).isEqualTo(getTestLoginId());

            verify(workOrderDAO, times(1)).getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit());
            verify(memoService, times(1)).saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), 123L);
            verify(workOrderDAO, times(1)).saveGWorkOrders(mockWorkOrder);
        }

        @Test
        @DisplayName("should increment work order revision by 1")
        void shouldIncrementWorkOrderRevisionBy1() throws Exception {
            // Arrange
            mockWorkOrder.setWorkOrderRevision(5L);
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result.getWorkOrder().getWorkOrderRevision()).isEqualTo(6L);
            assertThat(mockWorkOrder.getWorkOrderRevision()).isEqualTo(6L);
        }

        @Test
        @DisplayName("should update work order with memo service return value")
        void shouldUpdateWorkOrderWithMemoServiceReturnValue() throws Exception {
            // Arrange
            Long expectedMemoId = 999L;
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(expectedMemoId);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result.getWorkOrder().getChangeCommentsMtsn()).isEqualTo(expectedMemoId);
            assertThat(mockWorkOrder.getChangeCommentsMtsn()).isEqualTo(expectedMemoId);
        }

        @Test
        @DisplayName("should set attachment group from query result")
        void shouldSetAttachmentGroupFromQueryResult() throws Exception {
            // Arrange
            Long expectedAttachGrp = 777L;
            mockQueryResult.setAttachGrpChangeComments(expectedAttachGrp);
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result.getWorkOrder().getAttachGrpChangeComments()).isEqualTo(expectedAttachGrp);
            assertThat(mockWorkOrder.getAttachGrpChangeComments()).isEqualTo(expectedAttachGrp);
        }

        @Test
        @DisplayName("should update modification tracking fields")
        void shouldUpdateModificationTrackingFields() throws Exception {
            // Arrange
            Date expectedDate = new Date();
            String expectedUser = "test_modifier";
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(expectedUser);
            when(dateUtils.getCurrentUTCDate()).thenReturn(expectedDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result.getWorkOrder().getDateModifiedRouting()).isEqualTo(expectedDate);
            assertThat(result.getWorkOrder().getWhoModifiedRouting()).isEqualTo(expectedUser);
            assertThat(mockWorkOrder.getDateModifiedRouting()).isEqualTo(expectedDate);
            assertThat(mockWorkOrder.getWhoModifiedRouting()).isEqualTo(expectedUser);
        }

        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                workOrderService.workOrderChangeCommentsSaveOrUpdate(null);
            });

            verify(workOrderDAO, never()).getGWorkOrder(anyString(), anyString());
            verify(memoService, never()).saveMemo(any(), any(), any(), any());
            verify(workOrderDAO, never()).saveGWorkOrders(any());
        }

        @Test
        @DisplayName("should handle null query result gracefully")
        void shouldHandleNullQueryResultGracefully() throws Exception {
            // Arrange
            WorkInstChangeEventRequestDTO requestWithNullQuery = new WorkInstChangeEventRequestDTO();
            requestWithNullQuery.setQryResult(null);
            requestWithNullQuery.setBusinessUnit(getTestBusinessUnit());

            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                workOrderService.workOrderChangeCommentsSaveOrUpdate(requestWithNullQuery);
            });

            verify(workOrderDAO, never()).getGWorkOrder(anyString(), anyString());
            verify(memoService, never()).saveMemo(any(), any(), any(), any());
            verify(workOrderDAO, never()).saveGWorkOrders(any());
        }

        @Test
        @DisplayName("should handle work order not found in database")
        void shouldHandleWorkOrderNotFoundInDatabase() throws Exception {
            // Arrange
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(null);

            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);
            });

            verify(workOrderDAO, times(1)).getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit());
            verify(memoService, times(1)).saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), 123L);
            verify(workOrderDAO, never()).saveGWorkOrders(any());
        }

        @Test
        @DisplayName("should handle memo service exception")
        void shouldHandleMemoServiceException() throws Exception {
            // Arrange
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn()))
                    .thenThrow(new RuntimeException("Memo service error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);
            });

            verify(workOrderDAO, times(1)).getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit());
            verify(memoService, times(1)).saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn());
            verify(workOrderDAO, never()).saveGWorkOrders(any());
        }

        @Test
        @DisplayName("should handle work order DAO save exception")
        void shouldHandleWorkOrderDAOSaveException() throws Exception {
            // Arrange
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
            doThrow(new RuntimeException("DAO save error")).when(workOrderDAO).saveGWorkOrders(mockWorkOrder);

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);
            });

            verify(workOrderDAO, times(1)).getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit());
            verify(memoService, times(1)).saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn());
            verify(workOrderDAO, times(1)).saveGWorkOrders(mockWorkOrder);
        }

        @Test
        @DisplayName("should handle null change comments text")
        void shouldHandleNullChangeCommentsText() throws Exception {
            // Arrange
            mockQueryResult.setChangeCommentsText(null);
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), null, mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getWorkOrder()).isNotNull();
            verify(memoService, times(1)).saveMemo("G", mockQueryResult.getBusinessUnit(), null, 123L);
        }

        @Test
        @DisplayName("should handle null attachment group")
        void shouldHandleNullAttachmentGroup() throws Exception {
            // Arrange
            mockQueryResult.setAttachGrpChangeComments(null);
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getWorkOrder().getAttachGrpChangeComments()).isNull();
            assertThat(mockWorkOrder.getAttachGrpChangeComments()).isNull();
        }

        @Test
        @DisplayName("should pass correct parameters to memo service")
        void shouldPassCorrectParametersToMemoService() throws Exception {
            // Arrange
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            verify(memoService, times(1)).saveMemo(
                    eq("G"),
                    eq(mockQueryResult.getBusinessUnit()),
                    eq(mockQueryResult.getChangeCommentsText()),
                    eq(123L)
            );
        }

        @Test
        @DisplayName("should return updated query result in response")
        void shouldReturnUpdatedQueryResultInResponse() throws Exception {
            // Arrange
            when(workOrderDAO.getGWorkOrder(mockQueryResult.getWorkOrder(), validRequest.getBusinessUnit())).thenReturn(mockWorkOrder);
            when(memoService.saveMemo("G", mockQueryResult.getBusinessUnit(), mockQueryResult.getChangeCommentsText(), mockQueryResult.getChangeCommentsMtsn())).thenReturn(789L);
            when(userInfo.getLoginId()).thenReturn(getTestLoginId());
            when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);

            // Act
            WorkInstChangeEventResponseDTO result = workOrderService.workOrderChangeCommentsSaveOrUpdate(validRequest);

            // Assert
            assertThat(result.getWorkOrder()).isSameAs(mockQueryResult);
            assertThat(result.getWorkOrder().getChangeCommentsMtsn()).isEqualTo(789L);
            assertThat(result.getWorkOrder().getAttachGrpChangeComments()).isEqualTo(456L);
            assertThat(result.getWorkOrder().getWorkOrderRevision()).isEqualTo(2L);
            assertThat(result.getWorkOrder().getDateModifiedRouting()).isEqualTo(currentDate);
            assertThat(result.getWorkOrder().getWhoModifiedRouting()).isEqualTo(getTestLoginId());
        }
    }
}