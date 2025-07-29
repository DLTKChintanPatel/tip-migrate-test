package com.tiptech.tipqaservices.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.AllCombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;

/**
 * Unit tests for AttachmentsService focusing on the new getCombinedAttachmentGrp functionality
 * for the "Carry Over Attachments when Auto-Generating NC" feature (ticket 2195200).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("AttachmentsService Tests")
class AttachmentsServiceTest extends BaseServiceTest {

    @Mock
    private AttachmentsDAO attachmentsDAO;
    
    @Mock
    private UserInfo userInfo;
    
    @InjectMocks
    private AttachmentsService attachmentsService;
    
    @BeforeEach
    void setUp() {
        // Use lenient() for global stubs that might not be used in all tests
        lenient().when(userInfo.getLoginId()).thenReturn(getTestLoginId());
        lenient().when(userInfo.getBusinessUnit()).thenReturn(getTestBusinessUnit());
    }

    @Nested
    @DisplayName("getCombinedAttachmentGrp Tests")
    class GetCombinedAttachmentGrpTests {

        @Test
        @DisplayName("should successfully combine attachments from multiple sources when valid request provided")
        void shouldSuccessfullyCombineAttachmentsWhenValidRequest() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createValidCombineAttachmentRequest();
            
            // Mock DAO responses for attachment copying using doReturn to avoid stubbing conflicts
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1001L), eq("BU001"), eq("AM"), eq("BU001"), eq(0L));
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1002L), eq("BU001"), eq("AM"), eq("BU001"), eq(2001L));
            doReturn(3001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(2001L), eq("BU001"), eq("CA"), eq("BU001"), eq(0L));
            
            doReturn(2002L).when(attachmentsDAO).copyAttachmentGroup(eq("IP"), eq(1003L), eq("BU002"), eq("IP"), eq("BU002"), eq(0L));
            doReturn(3002L).when(attachmentsDAO).copyAttachmentGroup(eq("IP"), eq(2002L), eq("BU002"), eq("NC"), eq("BU002"), eq(0L));
            
            // Act
            CombineAttachmentResponseDTO result = attachmentsService.getCombinedAttachmentGrp(request);
            
            // Assert
            assertNotNull(result, "Result should not be null");
            assertNotNull(result.getCombinedAttachmentGrpList(), "Combined attachment group list should not be null");
            assertEquals(2, result.getCombinedAttachmentGrpList().size(), "Should return 2 combined attachment groups");
            assertTrue(result.getCombinedAttachmentGrpList().contains(3001L), "Should contain AM to CA combined group");
            assertTrue(result.getCombinedAttachmentGrpList().contains(3002L), "Should contain IP to NC combined group");
            
            // Verify DAO interactions
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1001L, "BU001", "AM", "BU001", 0L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1002L, "BU001", "AM", "BU001", 2001L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 2001L, "BU001", "CA", "BU001", 0L);
            verify(attachmentsDAO).copyAttachmentGroup("IP", 1003L, "BU002", "IP", "BU002", 0L);
            verify(attachmentsDAO).copyAttachmentGroup("IP", 2002L, "BU002", "NC", "BU002", 0L);
        }

        @Test
        @DisplayName("should handle single attachment group when only one source provided")
        void shouldHandleSingleAttachmentGroupWhenOnlyOneSource() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createSingleSourceCombineRequest();
            
            // Use doReturn to avoid stubbing conflicts - need to stub both calls in the service
            // First call: within same module type (line 347-348 in service)
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1001L), eq("BU001"), eq("AM"), eq("BU001"), eq(0L));
            // Second call: to destination module type (line 350-351 in service)
            doReturn(3001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(2001L), eq("BU001"), eq("CA"), eq("BU001"), eq(0L));
            
            // Act
            CombineAttachmentResponseDTO result = attachmentsService.getCombinedAttachmentGrp(request);
            
            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.getCombinedAttachmentGrpList().size(), "Should return 1 combined attachment group");
            assertEquals(3001L, result.getCombinedAttachmentGrpList().get(0), "Should contain correct combined group ID");
            
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1001L, "BU001", "AM", "BU001", 0L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 2001L, "BU001", "CA", "BU001", 0L);
        }

        @Test
        @DisplayName("should handle multiple attachments within same combine request")
        void shouldHandleMultipleAttachmentsWithinSameCombineRequest() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createMultipleAttachmentsCombineRequest();
            
            // Mock progressive combination within the same source type using doReturn
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1001L), eq("BU001"), eq("AM"), eq("BU001"), eq(0L));
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1002L), eq("BU001"), eq("AM"), eq("BU001"), eq(2001L));
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1003L), eq("BU001"), eq("AM"), eq("BU001"), eq(2001L));
            
            // Final copy to destination
            doReturn(3001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(2001L), eq("BU001"), eq("CA"), eq("BU001"), eq(0L));
            
            // Act
            CombineAttachmentResponseDTO result = attachmentsService.getCombinedAttachmentGrp(request);
            
            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.getCombinedAttachmentGrpList().size(), "Should return 1 combined attachment group");
            assertEquals(3001L, result.getCombinedAttachmentGrpList().get(0), "Should contain correct combined group ID");
            
            // Verify all attachment groups were combined progressively
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1001L, "BU001", "AM", "BU001", 0L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1002L, "BU001", "AM", "BU001", 2001L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1003L, "BU001", "AM", "BU001", 2001L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 2001L, "BU001", "CA", "BU001", 0L);
        }

        @Test
        @DisplayName("should handle empty attachment list gracefully")
        void shouldHandleEmptyAttachmentListGracefully() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
            request.setAllAttachListToCombine(new ArrayList<>());
            
            // Act
            CombineAttachmentResponseDTO result = attachmentsService.getCombinedAttachmentGrp(request);
            
            // Assert
            assertNotNull(result, "Result should not be null");
            assertNotNull(result.getCombinedAttachmentGrpList(), "Combined attachment group list should not be null");
            assertTrue(result.getCombinedAttachmentGrpList().isEmpty(), "Should return empty list when no attachments to combine");
            
            // Verify no DAO interactions occurred
            verify(attachmentsDAO, never()).copyAttachmentGroup(any(), anyLong(), any(), any(), any(), anyLong());
        }

        @Test
        @DisplayName("should propagate exception when DAO throws exception")
        void shouldPropagateExceptionWhenDAOThrowsException() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createValidCombineAttachmentRequest();
            
            doThrow(new RuntimeException("Database connection error"))
                .when(attachmentsDAO).copyAttachmentGroup(any(), anyLong(), any(), any(), any(), anyLong());
            
            // Act & Assert
            Exception exception = assertThrows(RuntimeException.class, () -> {
                attachmentsService.getCombinedAttachmentGrp(request);
            });
            
            assertEquals("Database connection error", exception.getMessage(), "Should propagate original exception message");
        }

        @Test
        @DisplayName("should throw NullPointerException when attachment list is null")
        void shouldThrowNullPointerExceptionWhenAttachmentListIsNull() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
            CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
            combineRequest.setAttachListToCombine(null);
            combineRequest.setDestModuleType("CA");
            combineRequest.setDestBusinessUnit("BU001");
            
            List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
            combineList.add(combineRequest);
            request.setAllAttachListToCombine(combineList);
            
            // Act & Assert
            assertThrows(NullPointerException.class, () -> {
                attachmentsService.getCombinedAttachmentGrp(request);
            }, "Should throw NullPointerException when attachListToCombine is null");
        }

        @Test
        @DisplayName("should handle cross-business-unit attachment combining")
        void shouldHandleCrossBusinessUnitAttachmentCombining() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createCrossBusinessUnitCombineRequest();
            
            doReturn(2001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(1001L), eq("BU001"), eq("AM"), eq("BU001"), eq(0L));
            doReturn(3001L).when(attachmentsDAO).copyAttachmentGroup(eq("AM"), eq(2001L), eq("BU001"), eq("CA"), eq("BU002"), eq(0L));
            
            // Act
            CombineAttachmentResponseDTO result = attachmentsService.getCombinedAttachmentGrp(request);
            
            // Assert
            assertNotNull(result, "Result should not be null");
            assertEquals(1, result.getCombinedAttachmentGrpList().size(), "Should return 1 combined attachment group");
            assertEquals(3001L, result.getCombinedAttachmentGrpList().get(0), "Should contain correct combined group ID");
            
            // Verify cross-business-unit copying
            verify(attachmentsDAO).copyAttachmentGroup("AM", 1001L, "BU001", "AM", "BU001", 0L);
            verify(attachmentsDAO).copyAttachmentGroup("AM", 2001L, "BU001", "CA", "BU002", 0L);
        }
    }

    // Helper methods to create test data

    private AllCombineAttachmentRequestDTO createValidCombineAttachmentRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        // AM to CA combination
        CombineAttachmentRequestDTO amToCa = createCombineRequest("CA", "BU001", 
            createAttachmentRequest("AM", 1001L, "BU001"),
            createAttachmentRequest("AM", 1002L, "BU001"));
        combineList.add(amToCa);
        
        // IP to NC combination
        CombineAttachmentRequestDTO ipToNc = createCombineRequest("NC", "BU002",
            createAttachmentRequest("IP", 1003L, "BU002"));
        combineList.add(ipToNc);
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private AllCombineAttachmentRequestDTO createSingleSourceCombineRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        CombineAttachmentRequestDTO amToCa = createCombineRequest("CA", "BU001",
            createAttachmentRequest("AM", 1001L, "BU001"));
        combineList.add(amToCa);
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private AllCombineAttachmentRequestDTO createMultipleAttachmentsCombineRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        CombineAttachmentRequestDTO amToCa = createCombineRequest("CA", "BU001",
            createAttachmentRequest("AM", 1001L, "BU001"),
            createAttachmentRequest("AM", 1002L, "BU001"),
            createAttachmentRequest("AM", 1003L, "BU001"));
        combineList.add(amToCa);
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private AllCombineAttachmentRequestDTO createCrossBusinessUnitCombineRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        CombineAttachmentRequestDTO amToCa = createCombineRequest("CA", "BU002",
            createAttachmentRequest("AM", 1001L, "BU001"));
        combineList.add(amToCa);
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private CombineAttachmentRequestDTO createCombineRequest(String destModuleType, String destBusinessUnit, 
                                                           AttachmentRequestDTO... attachmentRequests) {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType(destModuleType);
        combineRequest.setDestBusinessUnit(destBusinessUnit);
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        for (AttachmentRequestDTO attachmentRequest : attachmentRequests) {
            attachList.add(attachmentRequest);
        }
        combineRequest.setAttachListToCombine(attachList);
        
        return combineRequest;
    }

    private AttachmentRequestDTO createAttachmentRequest(String moduleType, long attachmentGrp, String businessUnit) {
        AttachmentRequestDTO request = new AttachmentRequestDTO();
        request.setModuleType(moduleType);
        request.setAttachmentGrp(attachmentGrp);
        request.setBusinessUnit(businessUnit);
        return request;
    }
}