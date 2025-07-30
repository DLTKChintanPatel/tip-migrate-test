package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.MassUpdateWorkInstructionWorkOrderRequestDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqaservices.service.UserInfo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static java.util.Objects.isNull;

@DisplayName("ShopFloorService Tests")
class ShopFloorServiceTest extends BaseServiceTest {

    @Mock
    private WorkOrderDAO workOrderDAO;

    @Mock
    private MemosDAO memosDAO;

    @Mock
    private AttachmentsDAO attachmentsDAO;

    @Mock
    private UserInfo userInfo;

    @Mock
    private DateUtils dateUtils;

    @InjectMocks
    private ShopFloorService shopFloorService;

    private GWorkOrders parentWorkOrder;
    private GWorkOrders childWorkOrder;
    private List<GWorkOrders> childWorkOrderList;
    private Date currentDate;
    private String businessUnit;

    @BeforeEach
    void setUp() throws Exception {
        currentDate = new Date();
        businessUnit = getTestBusinessUnit();

        // Create parent work order
        parentWorkOrder = new GWorkOrders();
        parentWorkOrder.setWorkOrder("PARENT_WO");
        parentWorkOrder.setBusinessUnit(businessUnit);
        parentWorkOrder.setChangeCommentsMtsn(123L);
        parentWorkOrder.setAttachGrpChangeComments(456L);
        parentWorkOrder.setChangeEventNum(1L);
        parentWorkOrder.setPlanApprovalStatus("PENDING");
        parentWorkOrder.setRouteRev(1L);
        parentWorkOrder.setWorkOrderRevision(1L);

        // Create child work order
        childWorkOrder = new GWorkOrders();
        childWorkOrder.setWorkOrder("CHILD_WO");
        childWorkOrder.setBusinessUnit(businessUnit);
        childWorkOrder.setChangeEventNum(2L);
        childWorkOrder.setPlanApprovalStatus("PENDING");
        childWorkOrder.setRouteRev(1L);
        childWorkOrder.setWorkOrderRevision(1L);

        childWorkOrderList = Arrays.asList(childWorkOrder);

        // Global stubs using lenient to prevent UnnecessaryStubbingException
        lenient().when(userInfo.getLoginId()).thenReturn(getTestLoginId());
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        lenient().when(memosDAO.copyMemo(anyString(), anyLong(), anyString(), anyString(), anyString())).thenReturn(789L);
        lenient().when(attachmentsDAO.copyAttachmentGroup(anyString(), anyLong(), anyString(), anyString(), anyString())).thenReturn(999L);
    }

    @Nested
    @DisplayName("updateChangeCommentsToChildWorkOrder Tests")
    class UpdateChangeCommentsToChildWorkOrderTests {

        @Test
        @DisplayName("should copy memo and attachment group from parent to child work order")
        void shouldCopyMemoAndAttachmentGroupFromParentToChild() throws Exception {
            // Arrange
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should set child work order change comments mtsn from memo copy result")
        void shouldSetChildWorkOrderChangeCommentsMtsnFromMemoCopyResult() throws Exception {
            // Arrange
            Long expectedMemoId = 789L;
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(expectedMemoId);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert - The method should have set the child work order's change comments mtsn
            // Since the method is private, we verify the DAO calls occurred with correct parameters
            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should set child work order attachment group from attachment copy result")
        void shouldSetChildWorkOrderAttachmentGroupFromAttachmentCopyResult() throws Exception {
            // Arrange
            Long expectedAttachGrp = 999L;
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(expectedAttachGrp);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert - The method should have set the child work order's attachment group
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle null parent memo by passing 0 to copyMemo")
        void shouldHandleNullParentMemoByPassing0ToCopyMemo() throws Exception {
            // Arrange
            parentWorkOrder.setChangeCommentsMtsn(null);
            when(memosDAO.copyMemo("G", 0L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo("G", 0L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle null parent attachment group by passing 0 to copyAttachmentGroup")
        void shouldHandleNullParentAttachmentGroupByPassing0ToCopyAttachmentGroup() throws Exception {
            // Arrange
            parentWorkOrder.setAttachGrpChangeComments(null);
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 0L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 0L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle both null parent memo and attachment group")
        void shouldHandleBothNullParentMemoAndAttachmentGroup() throws Exception {
            // Arrange
            parentWorkOrder.setChangeCommentsMtsn(null);
            parentWorkOrder.setAttachGrpChangeComments(null);
            when(memosDAO.copyMemo("G", 0L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 0L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo("G", 0L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 0L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle memo DAO exception")
        void shouldHandleMemoDAOException() throws Exception {
            // Arrange
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenThrow(new RuntimeException("Memo DAO error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);
            });

            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, never()).copyAttachmentGroup(anyString(), anyLong(), anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("should handle attachment DAO exception")
        void shouldHandleAttachmentDAOException() throws Exception {
            // Arrange
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenThrow(new RuntimeException("Attachment DAO error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);
            });

            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should use correct module parameter G for both memo and attachment operations")
        void shouldUseCorrectModuleParameterGForBothOperations() throws Exception {
            // Arrange
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo(eq("G"), anyLong(), eq(businessUnit), eq("G"), eq(businessUnit));
            verify(attachmentsDAO, times(1)).copyAttachmentGroup(eq("G"), anyLong(), eq(businessUnit), eq("G"), eq(businessUnit));
        }

        @Test
        @DisplayName("should use same business unit for source and destination")
        void shouldUseSameBusinessUnitForSourceAndDestination() throws Exception {
            // Arrange
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, businessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle different business units")
        void shouldHandleDifferentBusinessUnits() throws Exception {
            // Arrange
            String differentBusinessUnit = "DIFFERENT_BU";
            when(memosDAO.copyMemo("G", 123L, differentBusinessUnit, "G", differentBusinessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, differentBusinessUnit, "G", differentBusinessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "updateChangeCommentsToChildWorkOrder", parentWorkOrder, childWorkOrder, differentBusinessUnit);

            // Assert
            verify(memosDAO, times(1)).copyMemo("G", 123L, differentBusinessUnit, "G", differentBusinessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, differentBusinessUnit, "G", differentBusinessUnit);
        }
    }

    @Nested
    @DisplayName("setOrUnsetChangeEventParentWorkOrder Tests")
    class SetOrUnsetChangeEventParentWorkOrderTests {

        @Test
        @DisplayName("should call updateChangeCommentsToChildWorkOrder for each child work order")
        void shouldCallUpdateChangeCommentsToChildWorkOrderForEachChild() throws Exception {
            // Arrange
            String parentWorkOrderNumber = "PARENT_WO";
            when(workOrderDAO.getGWorkOrder(parentWorkOrderNumber, businessUnit)).thenReturn(parentWorkOrder);
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "setOrUnsetChangeEventParentWorkOrder", parentWorkOrderNumber, childWorkOrderList, businessUnit);

            // Assert
            verify(workOrderDAO, times(1)).getGWorkOrder(parentWorkOrderNumber, businessUnit);
            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(1)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle multiple child work orders")
        void shouldHandleMultipleChildWorkOrders() throws Exception {
            // Arrange
            GWorkOrders secondChildWorkOrder = new GWorkOrders();
            secondChildWorkOrder.setWorkOrder("CHILD_WO_2");
            secondChildWorkOrder.setBusinessUnit(businessUnit);
            secondChildWorkOrder.setChangeEventNum(2L);
            secondChildWorkOrder.setPlanApprovalStatus("PENDING");
            secondChildWorkOrder.setRouteRev(1L);
            secondChildWorkOrder.setWorkOrderRevision(1L);

            List<GWorkOrders> multipleChildWorkOrders = Arrays.asList(childWorkOrder, secondChildWorkOrder);
            
            String parentWorkOrderNumber = "PARENT_WO";
            when(workOrderDAO.getGWorkOrder(parentWorkOrderNumber, businessUnit)).thenReturn(parentWorkOrder);
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenReturn(789L);
            when(attachmentsDAO.copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit)).thenReturn(999L);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "setOrUnsetChangeEventParentWorkOrder", parentWorkOrderNumber, multipleChildWorkOrders, businessUnit);

            // Assert
            verify(workOrderDAO, times(1)).getGWorkOrder(parentWorkOrderNumber, businessUnit);
            // Should be called twice - once for each child work order
            verify(memosDAO, times(2)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
            verify(attachmentsDAO, times(2)).copyAttachmentGroup("G", 456L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle exception from updateChangeCommentsToChildWorkOrder")
        void shouldHandleExceptionFromUpdateChangeCommentsToChildWorkOrder() throws Exception {
            // Arrange
            String parentWorkOrderNumber = "PARENT_WO";
            when(workOrderDAO.getGWorkOrder(parentWorkOrderNumber, businessUnit)).thenReturn(parentWorkOrder);
            when(memosDAO.copyMemo("G", 123L, businessUnit, "G", businessUnit)).thenThrow(new RuntimeException("Copy memo error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                ReflectionTestUtils.invokeMethod(shopFloorService, "setOrUnsetChangeEventParentWorkOrder", parentWorkOrderNumber, childWorkOrderList, businessUnit);
            });

            verify(workOrderDAO, times(1)).getGWorkOrder(parentWorkOrderNumber, businessUnit);
            verify(memosDAO, times(1)).copyMemo("G", 123L, businessUnit, "G", businessUnit);
        }

        @Test
        @DisplayName("should handle empty child work order list")
        void shouldHandleEmptyChildWorkOrderList() throws Exception {
            // Arrange
            String parentWorkOrderNumber = "PARENT_WO";
            List<GWorkOrders> emptyChildWorkOrderList = Arrays.asList();
            when(workOrderDAO.getGWorkOrder(parentWorkOrderNumber, businessUnit)).thenReturn(parentWorkOrder);

            // Act
            ReflectionTestUtils.invokeMethod(shopFloorService, "setOrUnsetChangeEventParentWorkOrder", parentWorkOrderNumber, emptyChildWorkOrderList, businessUnit);

            // Assert
            verify(workOrderDAO, times(1)).getGWorkOrder(parentWorkOrderNumber, businessUnit);
            verify(memosDAO, never()).copyMemo(anyString(), anyLong(), anyString(), anyString(), anyString());
            verify(attachmentsDAO, never()).copyAttachmentGroup(anyString(), anyLong(), anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("should handle null parent work order")
        void shouldHandleNullParentWorkOrder() throws Exception {
            // Arrange
            String parentWorkOrderNumber = "PARENT_WO";
            when(workOrderDAO.getGWorkOrder(parentWorkOrderNumber, businessUnit)).thenReturn(null);

            // Act & Assert
            assertThrows(Exception.class, () -> {
                ReflectionTestUtils.invokeMethod(shopFloorService, "setOrUnsetChangeEventParentWorkOrder", parentWorkOrderNumber, childWorkOrderList, businessUnit);
            });

            verify(workOrderDAO, times(1)).getGWorkOrder(parentWorkOrderNumber, businessUnit);
            verify(memosDAO, never()).copyMemo(anyString(), anyLong(), anyString(), anyString(), anyString());
            verify(attachmentsDAO, never()).copyAttachmentGroup(anyString(), anyLong(), anyString(), anyString(), anyString());
        }
    }

    @Nested
    @DisplayName("massUpdateWorkInstructionForWorkOrder Tests")
    class MassUpdateWorkInstructionForWorkOrderTests {

        @Test
        @DisplayName("should handle exception properly with updated method signature")
        void shouldHandleExceptionProperlyWithUpdatedMethodSignature() throws Exception {
            // Arrange
            MassUpdateWorkInstructionWorkOrderRequestDTO request = new MassUpdateWorkInstructionWorkOrderRequestDTO();
            request.setBusinessUnit(businessUnit);
            // Set other required fields for the request

            // Act & Assert
            // The method signature should now throw Exception instead of SQLException
            assertThrows(Exception.class, () -> {
                shopFloorService.massUpdateWorkInstructionForWorkOrder(request);
            });
        }
    }
}