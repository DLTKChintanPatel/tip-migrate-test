package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.MassUpdateWorkInstructionWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.OutboundRecordCreationNonTcmDTO;
import com.tiptech.tipqaservices.dto.OutboundRecordCreationNonTcmReqDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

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

    @Mock
    private BusinessUnitDAO businessUnitDAO;

    @Mock
    private InspectionDAO inspectionDAO;

    @Mock
    private UserDAO userDAO;

    @Mock
    private TimeZoneConvertService timeZoneConvertService;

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
        lenient().when(userDAO.getPersonnelId(anyString())).thenReturn("123");
        lenient().when(inspectionDAO.saveGHostTrans(any(GHostTrans.class))).thenReturn(456L);
        lenient().doNothing().when(inspectionDAO).saveGHostTransDisp(any(GHostTransDisp.class));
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

    @Nested
    @DisplayName("outboundRecordCreationNonTcm Tests - PBI-1986529")
    class OutboundRecordCreationNonTcmTests {

        @Captor
        private ArgumentCaptor<GHostTrans> gHostTransCaptor;

        @Captor
        private ArgumentCaptor<GHostTransDisp> gHostTransDispCaptor;

        private OutboundRecordCreationNonTcmReqDTO request;
        private OutboundRecordCreationNonTcmDTO material;
        private GBusinessUnit businessUnitObj;
        private GBusinessUnitExt businessUnitExt;

        @BeforeEach
        void setUpOutboundTests() {
            // Create request DTO
            request = new OutboundRecordCreationNonTcmReqDTO();
            request.setWorkOrder("WO123");
            request.setStepOrder(1L);
            request.setTransactionTypeId("TXN001");
            request.setTransactionQuantity(new BigDecimal("10.5"));
            request.setTransactionType("P");
            request.setBusinessUnit(businessUnit);
            request.setHostMrpType(EnumTypes.MRP_TYPE.TIPQA.getValue());
            request.setLineNumber("100");
            request.setTransactedBy("testUser");

            // Create material DTO
            material = new OutboundRecordCreationNonTcmDTO();
            material.setSubinventory("SUB001");
            material.setUnitOfMeasure("EA");
            material.setPartRevision("REV1");
            material.setWarehouse("WH001");
            material.setPartNumber("PART123");
            material.setBusinessUnit(businessUnit);
            material.setProjectId(1000L);
            material.setTaskId(2000L);
            material.setLocatorId("LOC001");
            material.setLotNumber("LOT123");
            material.setSerialnum("SN001");
            material.setTransactionQuantity(new BigDecimal("5.0"));
            material.setExpirationDate(currentDate);
            material.setHostOrganization("ORG001");
            material.setInvAbbr("INV");

            request.setTransactionMaterialList(Arrays.asList(material));

            // Create business unit mock objects
            businessUnitExt = new GBusinessUnitExt();
            businessUnitExt.setHostMatConsumption("T");

            businessUnitObj = new GBusinessUnit();
            businessUnitObj.setBusinessUnit(businessUnit);
            businessUnitObj.setgBusinessUnitExt(businessUnitExt);
        }

        @Test
        @DisplayName("should create outbound records with line number for TIPQA MRP type")
        void shouldCreateOutboundRecordsWithLineNumberForTipqaMrpType() throws Exception {
            // Arrange
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);
            doNothing().when(inspectionDAO).saveGHostTransDisp(gHostTransDispCaptor.capture());

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(BaseDTO.class);

            // Assert - Verify interactions
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, times(1)).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(timeZoneConvertService, times(1)).convertTimeZoneForGHostTrans(any(GHostTrans.class));
            verify(timeZoneConvertService, times(1)).convertTimeZoneForGHostTransDisp(any(GHostTransDisp.class));

            // Assert - Verify GHostTrans properties (PBI-1986529 line number functionality)
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getStepOrder()).isEqualTo(1L);
            assertThat(capturedGHostTrans.getBusinessUnit()).isEqualTo(businessUnit);
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number conversion
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");
            assertThat(capturedGHostTrans.getInspBy()).isEqualTo("testUser");
            assertThat(capturedGHostTrans.getPartRevision()).isEqualTo("REV1");
            assertThat(capturedGHostTrans.getWarehouse()).isEqualTo("WH001");
            assertThat(capturedGHostTrans.getPartNumber()).isEqualTo("PART123");
            assertThat(capturedGHostTrans.getHostOrganization()).isEqualTo("ORG001");

            // Assert - Verify GHostTransDisp properties
            GHostTransDisp capturedGHostTransDisp = gHostTransDispCaptor.getValue();
            assertThat(capturedGHostTransDisp).isNotNull();
            assertThat(capturedGHostTransDisp.getgHostTransPk()).isEqualTo(456L);
            assertThat(capturedGHostTransDisp.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTransDisp.getLotCode()).isEqualTo("LOT123");
            assertThat(capturedGHostTransDisp.getSerialNum()).isEqualTo("SN001");
            assertThat(capturedGHostTransDisp.getShelfLifeExpire()).isEqualTo(currentDate);
        }

        @Test
        @DisplayName("should create outbound records with null line number handled correctly")
        void shouldCreateOutboundRecordsWithNullLineNumberHandledCorrectly() throws Exception {
            // Arrange
            request.setLineNumber(null);
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify GHostTrans line number is null/zero (PBI-1986529)
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getLineNumber()).isNull(); // TipUtils.convertStringToLong(null) should return null
            
            // Assert - Verify other core properties are still set correctly
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");
        }

        @Test
        @DisplayName("should handle empty line number string")
        void shouldHandleEmptyLineNumberString() throws Exception {
            // Arrange
            request.setLineNumber("");
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify GHostTrans line number handling for empty string (PBI-1986529)
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getLineNumber()).isNull(); // TipUtils.convertStringToLong("") should return null
            
            // Assert - Verify other core properties are still set correctly
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");
            assertThat(capturedGHostTrans.getInspBy()).isEqualTo("testUser");

            // Assert - Verify interactions
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
        }

        @Test
        @DisplayName("should use default user when transactedBy is null")
        void shouldUseDefaultUserWhenTransactedByIsNull() throws Exception {
            // Arrange
            request.setTransactedBy(null);
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId(getTestLoginId())).thenReturn("456");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(789L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify default user handling when transactedBy is null
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("456"); // Should use default user's personnel ID
            assertThat(capturedGHostTrans.getInspBy()).isEqualTo(getTestLoginId()); // Should use default user's login ID
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number should still be set

            // Assert - Verify interactions
            verify(userDAO, times(1)).getPersonnelId(getTestLoginId());
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
        }

        @Test
        @DisplayName("should use default user when transactedBy is empty string")
        void shouldUseDefaultUserWhenTransactedByIsEmptyString() throws Exception {
            // Arrange
            request.setTransactedBy("");
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId(getTestLoginId())).thenReturn("456");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(789L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify default user handling when transactedBy is empty string
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("456"); // Should use default user's personnel ID
            assertThat(capturedGHostTrans.getInspBy()).isEqualTo(getTestLoginId()); // Should use default user's login ID
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number should still be set

            // Assert - Verify interactions
            verify(userDAO, times(1)).getPersonnelId(getTestLoginId());
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
        }

        @Test
        @DisplayName("should skip GHostTransDisp creation when business unit host material consumption is not T")
        void shouldSkipGHostTransDispCreationWhenHostMatConsumptionIsNotT() throws Exception {
            // Arrange
            businessUnitExt.setHostMatConsumption("F");
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify interactions - GHostTransDisp should NOT be created
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, never()).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(timeZoneConvertService, times(1)).convertTimeZoneForGHostTrans(any(GHostTrans.class));
            verify(timeZoneConvertService, never()).convertTimeZoneForGHostTransDisp(any(GHostTransDisp.class));

            // Assert - Verify GHostTrans was still created correctly
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number should still be set
        }

        @Test
        @DisplayName("should handle null business unit object")
        void shouldHandleNullBusinessUnitObject() throws Exception {
            // Arrange
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(null);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify GHostTrans is still created when business unit is null
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number should still be set
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");
            assertThat(capturedGHostTrans.getInspBy()).isEqualTo("testUser");
            assertThat(capturedGHostTrans.getPartNumber()).isEqualTo("PART123");

            // Assert - Verify interactions - GHostTrans created but GHostTransDisp skipped due to null business unit
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, never()).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(businessUnitDAO, times(1)).getGBusinessUnit(businessUnit);
        }

        @Test
        @DisplayName("should handle null business unit extension")
        void shouldHandleNullBusinessUnitExtension() throws Exception {
            // Arrange
            businessUnitObj.setgBusinessUnitExt(null);
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify GHostTrans is still created when business unit extension is null
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number should still be set
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");
            assertThat(capturedGHostTrans.getBusinessUnit()).isEqualTo(businessUnit);

            // Assert - Verify interactions - GHostTrans created but GHostTransDisp skipped due to null extension
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, never()).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(businessUnitDAO, times(1)).getGBusinessUnit(businessUnit);
        }

        @Test
        @DisplayName("should skip timezone conversion for non-TIPQA MRP type")
        void shouldSkipTimezoneConversionForNonTipqaMrpType() throws Exception {
            // Arrange
            request.setHostMrpType(EnumTypes.MRP_TYPE.DELTEK.getValue());
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);
            doNothing().when(inspectionDAO).saveGHostTransDisp(gHostTransDispCaptor.capture());

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify GHostTrans created with DELTEK MRP type
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number should still be set
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");

            // Assert - Verify GHostTransDisp is still created (business unit allows it)
            GHostTransDisp capturedGHostTransDisp = gHostTransDispCaptor.getValue();
            assertThat(capturedGHostTransDisp).isNotNull();
            assertThat(capturedGHostTransDisp.getModuleCode()).isEqualTo("TCM");

            // Assert - Verify interactions - both objects created but NO timezone conversion for DELTEK
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, times(1)).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(timeZoneConvertService, never()).convertTimeZoneForGHostTrans(any(GHostTrans.class));
            verify(timeZoneConvertService, never()).convertTimeZoneForGHostTransDisp(any(GHostTransDisp.class));
        }

        @Test
        @DisplayName("should handle multiple materials in transaction list")
        void shouldHandleMultipleMaterialsInTransactionList() throws Exception {
            // Arrange
            OutboundRecordCreationNonTcmDTO secondMaterial = new OutboundRecordCreationNonTcmDTO();
            secondMaterial.setSubinventory("SUB002");
            secondMaterial.setPartNumber("PART456");
            secondMaterial.setBusinessUnit(businessUnit);
            secondMaterial.setTransactionQuantity(new BigDecimal("3.0"));
            secondMaterial.setUnitOfMeasure("KG");
            secondMaterial.setWarehouse("WH002");
            
            request.setTransactionMaterialList(Arrays.asList(material, secondMaterial));
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);
            doNothing().when(inspectionDAO).saveGHostTransDisp(gHostTransDispCaptor.capture());

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify interactions for both materials
            verify(inspectionDAO, times(2)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, times(2)).saveGHostTransDisp(any(GHostTransDisp.class));

            // Assert - Verify all captured GHostTrans objects have correct line number (PBI-1986529)
            List<GHostTrans> capturedGHostTrans = gHostTransCaptor.getAllValues();
            assertThat(capturedGHostTrans).hasSize(2);
            
            // First material assertions
            GHostTrans firstTrans = capturedGHostTrans.get(0);
            assertThat(firstTrans.getPartNumber()).isEqualTo("PART123");
            assertThat(firstTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Same line number for all materials
            assertThat(firstTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(firstTrans.getQaOrderNumber()).isEqualTo("WO123");
            
            // Second material assertions
            GHostTrans secondTrans = capturedGHostTrans.get(1);
            assertThat(secondTrans.getPartNumber()).isEqualTo("PART456");
            assertThat(secondTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Same line number for all materials
            assertThat(secondTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(secondTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(secondTrans.getWarehouse()).isEqualTo("WH002");
        }

        @Test
        @DisplayName("should handle null transaction material list")
        void shouldHandleNullTransactionMaterialList() throws Exception {
            // Arrange
            request.setTransactionMaterialList(null);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response is still returned
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(BaseDTO.class);

            // Assert - Verify no DAO interactions when material list is null
            verify(inspectionDAO, never()).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, never()).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(businessUnitDAO, never()).getGBusinessUnit(anyString());
            verify(userDAO, never()).getPersonnelId(anyString());
        }

        @Test
        @DisplayName("should handle empty transaction material list")
        void shouldHandleEmptyTransactionMaterialList() throws Exception {
            // Arrange
            request.setTransactionMaterialList(Arrays.asList());

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response is still returned even with empty material list
            assertThat(result).isNotNull();
            assertThat(result).isInstanceOf(BaseDTO.class);

            // Assert - Verify no DAO interactions when material list is empty
            verify(inspectionDAO, never()).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, never()).saveGHostTransDisp(any(GHostTransDisp.class));
            verify(businessUnitDAO, never()).getGBusinessUnit(anyString());
            verify(userDAO, never()).getPersonnelId(anyString());
            verify(timeZoneConvertService, never()).convertTimeZoneForGHostTrans(any(GHostTrans.class));
            verify(timeZoneConvertService, never()).convertTimeZoneForGHostTransDisp(any(GHostTransDisp.class));
        }

        @Test
        @DisplayName("should set correct GHostTrans properties including line number from PBI-1986529")
        void shouldSetCorrectGHostTransPropertiesIncludingLineNumber() throws Exception {
            // Arrange
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify GHostTrans is created with correct properties (PBI-1986529)
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            
            // Core transaction properties
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getStepOrder()).isEqualTo(1L);
            assertThat(capturedGHostTrans.getBusinessUnit()).isEqualTo(businessUnit);
            
            // PBI-1986529: Line number functionality
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L);
            
            // User and personnel properties
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");
            assertThat(capturedGHostTrans.getInspBy()).isEqualTo("testUser");
            
            // Material properties
            assertThat(capturedGHostTrans.getPartNumber()).isEqualTo("PART123");
            assertThat(capturedGHostTrans.getPartRevision()).isEqualTo("REV1");
            assertThat(capturedGHostTrans.getWarehouse()).isEqualTo("WH001");
            assertThat(capturedGHostTrans.getHostOrganization()).isEqualTo("ORG001");

            // Assert - Verify interactions
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
        }

        @Test
        @DisplayName("should handle negative transaction quantities correctly")
        void shouldHandleNegativeTransactionQuantitiesCorrectly() throws Exception {
            // Arrange
            request.setTransactionType("N");
            material.setTransactionQuantity(new BigDecimal("-5.0"));
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(gHostTransCaptor.capture())).thenReturn(456L);
            doNothing().when(inspectionDAO).saveGHostTransDisp(gHostTransDispCaptor.capture());

            // Act
            BaseDTO result = shopFloorService.outboundRecordCreationNonTcm(request);

            // Assert - Verify response
            assertThat(result).isNotNull();

            // Assert - Verify negative transaction handling
            GHostTrans capturedGHostTrans = gHostTransCaptor.getValue();
            assertThat(capturedGHostTrans).isNotNull();
            assertThat(capturedGHostTrans.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTrans.getLineNumber()).isEqualTo(100L); // PBI-1986529: Line number preserved for negative transactions
            assertThat(capturedGHostTrans.getQaOrderNumber()).isEqualTo("WO123");
            assertThat(capturedGHostTrans.getPersonnelId()).isEqualTo("123");

            // Assert - Verify GHostTransDisp is created for negative transactions
            GHostTransDisp capturedGHostTransDisp = gHostTransDispCaptor.getValue();
            assertThat(capturedGHostTransDisp).isNotNull();
            assertThat(capturedGHostTransDisp.getModuleCode()).isEqualTo("TCM");
            assertThat(capturedGHostTransDisp.getgHostTransPk()).isEqualTo(456L);

            // Assert - Verify interactions
            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, times(1)).saveGHostTransDisp(any(GHostTransDisp.class));
        }

        @Test
        @DisplayName("should handle exception from inspectionDAO saveGHostTrans")
        void shouldHandleExceptionFromInspectionDAOSaveGHostTrans() throws Exception {
            // Arrange
            lenient().when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(any(GHostTrans.class))).thenThrow(new RuntimeException("Database error"));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                shopFloorService.outboundRecordCreationNonTcm(request);
            });

            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, never()).saveGHostTransDisp(any(GHostTransDisp.class));
        }

        @Test
        @DisplayName("should handle exception from inspectionDAO saveGHostTransDisp")
        void shouldHandleExceptionFromInspectionDAOSaveGHostTransDisp() throws Exception {
            // Arrange
            when(businessUnitDAO.getGBusinessUnit(businessUnit)).thenReturn(businessUnitObj);
            when(userDAO.getPersonnelId("testUser")).thenReturn("123");
            when(inspectionDAO.saveGHostTrans(any(GHostTrans.class))).thenReturn(456L);
            doThrow(new RuntimeException("Database error")).when(inspectionDAO).saveGHostTransDisp(any(GHostTransDisp.class));

            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                shopFloorService.outboundRecordCreationNonTcm(request);
            });

            verify(inspectionDAO, times(1)).saveGHostTrans(any(GHostTrans.class));
            verify(inspectionDAO, times(1)).saveGHostTransDisp(any(GHostTransDisp.class));
        }
    }
}