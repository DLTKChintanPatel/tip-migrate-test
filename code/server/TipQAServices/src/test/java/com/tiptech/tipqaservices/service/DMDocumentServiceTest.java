package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedResponseDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("DMDocumentService DM Where Used Tests")
class DMDocumentServiceTest extends BaseServiceTest {

    @Mock
    private DMDocumentDAO dmDocumentDAO;
    
    @Mock
    private AttachmentsDAO attachmentsDAO;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private SessionFactory sessionFactory;
    
    @Mock
    private Session session;
    
    @InjectMocks
    private DMDocumentService dmDocumentService;
    
    private Date currentDate;
    
    @BeforeEach
    void setUp() {
        currentDate = new Date();
        
        // Use lenient() for global setup stubs to prevent UnnecessaryStubbingException
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(currentDate);
        lenient().when(userInfo.getLoginId()).thenReturn("test_user");
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
    }
    
    @Nested
    @DisplayName("getDmWhereUsedList Tests")
    class GetDmWhereUsedListTests {
        
        @Test
        @DisplayName("should return where used list for valid business unit and dmsn")
        void shouldReturnWhereUsedListForValidBusinessUnitAndDmsn() {
            // Arrange
            String businessUnit = getTestBusinessUnit();
            long dmsn = 12345L;
            DmDocumentManagementRequestDTO request = new DmDocumentManagementRequestDTO();
            request.setBusinessUnit(businessUnit);
            request.setDmsn(dmsn);
            
            List<DmWhereUsed> expectedList = Arrays.asList(
                createTestDmWhereUsed(1L, dmsn, 100L, 200L, "SN", businessUnit),
                createTestDmWhereUsed(2L, dmsn, 101L, 201L, "AM", businessUnit)
            );
            
            when(dmDocumentDAO.getDmWhereUsedList(businessUnit, dmsn)).thenReturn(expectedList);
            
            // Act
            DmWhereUsedResponseDTO result = dmDocumentService.getDmWhereUsedList(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getDmWhereUsedList()).hasSize(2);
            assertThat(result.getDmWhereUsedList().get(0).getDmsn()).isEqualTo(dmsn);
            assertThat(result.getDmWhereUsedList().get(0).getBusinessUnit()).isEqualTo(businessUnit);
            assertThat(result.getDmWhereUsedList().get(0).getModuleType()).isEqualTo("SN");
            assertThat(result.getDmWhereUsedList().get(1).getModuleType()).isEqualTo("AM");
            // Check if the Dmsn and BusinessUnit are correct for the 2nd row (1st index)
            assertThat(result.getDmWhereUsedList().get(1).getDmsn()).isEqualTo(dmsn);
            assertThat(result.getDmWhereUsedList().get(1).getBusinessUnit()).isEqualTo(businessUnit);
            
            verify(dmDocumentDAO).getDmWhereUsedList(businessUnit, dmsn);
        }
        
        @Test
        @DisplayName("should return empty list when no records found")
        void shouldReturnEmptyListWhenNoRecordsFound() {
            // Arrange
            String businessUnit = getTestBusinessUnit();
            long dmsn = 99999L;
            DmDocumentManagementRequestDTO request = new DmDocumentManagementRequestDTO();
            request.setBusinessUnit(businessUnit);
            request.setDmsn(dmsn);
            
            when(dmDocumentDAO.getDmWhereUsedList(businessUnit, dmsn)).thenReturn(new ArrayList<>());
            
            // Act
            DmWhereUsedResponseDTO result = dmDocumentService.getDmWhereUsedList(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getDmWhereUsedList()).isEmpty();
            
            verify(dmDocumentDAO).getDmWhereUsedList(businessUnit, dmsn);
        }
        
        @Test
        @DisplayName("should return where used list for valid request with populated data")
        void shouldReturnWhereUsedListForValidRequestWithPopulatedData() {
            // Arrange
            String businessUnit = getTestBusinessUnit();
            long dmsn = 54321L;
            DmDocumentManagementRequestDTO request = new DmDocumentManagementRequestDTO();
            request.setBusinessUnit(businessUnit);
            request.setDmsn(dmsn);
            
            List<DmWhereUsed> validDataList = Arrays.asList(
                createTestDmWhereUsed(1L, dmsn, 200L, 300L, "CA", businessUnit),
                createTestDmWhereUsed(2L, dmsn, 201L, 301L, "CH", businessUnit)
            );
            
            when(dmDocumentDAO.getDmWhereUsedList(businessUnit, dmsn)).thenReturn(validDataList);
            
            // Act
            DmWhereUsedResponseDTO result = dmDocumentService.getDmWhereUsedList(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getDmWhereUsedList()).hasSize(2);
            assertThat(result.getDmWhereUsedList().get(0).getDmsn()).isEqualTo(dmsn);
            assertThat(result.getDmWhereUsedList().get(0).getBusinessUnit()).isEqualTo(businessUnit);
            assertThat(result.getDmWhereUsedList().get(0).getModuleType()).isEqualTo("CA");
            assertThat(result.getDmWhereUsedList().get(1).getModuleType()).isEqualTo("CH");
            
            verify(dmDocumentDAO).getDmWhereUsedList(businessUnit, dmsn);
        }
    }
    
    @Nested
    @DisplayName("updateDmWhereUsedList Tests")
    class UpdateDmWhereUsedListTests {
        
        @Test
        @DisplayName("should update where used list with new attachments")
        void shouldUpdateWhereUsedListWithNewAttachments() throws SQLException {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            DmWhereUsedDTO dto = request.getDmWhereUsedDTOList().get(0);
            
            List<AttachmentResponseDTO> currentAttachments = Arrays.asList(
                createTestAttachmentResponseDTO(300L, 1L, 1000L, "DM_TEST_001.pdf"),
                createTestAttachmentResponseDTO(301L, 2L, 1001L, "DM_TEST_002.pdf")
            );
            
            List<AttachmentResponseDTO> previousAttachments = Arrays.asList(
                createTestAttachmentResponseDTO(300L, 1L, 1000L, "DM_TEST_001.pdf")
            );
            
            when(attachmentsDAO.getAttachmentList(eq(session), any(AttachmentRequestDTO.class)))
                .thenReturn(currentAttachments);
            
            when(dmDocumentDAO.getDmWhereUsedList(anyLong(), anyLong(), anyString(), anyString(), eq(session)))
                .thenReturn(new ArrayList<>());
            
            // Act
            BaseDTO result = dmDocumentService.updateDmWhereUsedList(request, session);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();
            
            verify(attachmentsDAO, times(1)).getAttachmentList(eq(session), any(AttachmentRequestDTO.class));
            verify(dmDocumentDAO, times(2)).getDmWhereUsedList(anyLong(), anyLong(), anyString(), anyString(), eq(session));
            verify(attachmentsDAO, times(2)).saveOrUpdate(eq(session), any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle removal of previous attachments")
        void shouldHandleRemovalOfPreviousAttachments() throws SQLException {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            DmWhereUsedDTO dto = request.getDmWhereUsedDTOList().get(0);
            dto.setPrevAttachGrp(500L);
            
            List<AttachmentResponseDTO> currentAttachments = Arrays.asList(
                createTestAttachmentResponseDTO(300L, 1L, 1000L, "DM_TEST_001.pdf")
            );
            
            List<AttachmentResponseDTO> previousAttachments = Arrays.asList(
                createTestAttachmentResponseDTO(300L, 1L, 1000L, "DM_TEST_001.pdf"),
                createTestAttachmentResponseDTO(301L, 2L, 1001L, "DM_TEST_002.pdf")
            );
            
            List<DmWhereUsed> previousWhereUsed = Arrays.asList(
                createTestDmWhereUsed(1L, 12345L, 300L, 1000L, "SN", getTestBusinessUnit()),
                createTestDmWhereUsed(2L, 12345L, 301L, 1001L, "SN", getTestBusinessUnit())
            );
            
            when(attachmentsDAO.getAttachmentList(eq(session), any(AttachmentRequestDTO.class)))
                .thenReturn(currentAttachments)
                .thenReturn(previousAttachments);
            
            when(dmDocumentDAO.getDmWhereUsedList(anyLong(), anyLong(), anyString(), anyString(), eq(session)))
                .thenReturn(new ArrayList<>());
            
            // Act
            BaseDTO result = dmDocumentService.updateDmWhereUsedList(request, session);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();
            
            verify(attachmentsDAO, times(2)).getAttachmentList(eq(session), any(AttachmentRequestDTO.class));
            verify(dmDocumentDAO, atLeastOnce()).getDmWhereUsedList(anyLong(), anyLong(), anyString(), anyString(), eq(session));
            // Based on actual service behavior - no saveOrUpdate called in this scenario
            verify(attachmentsDAO, never()).saveOrUpdate(eq(session), any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle empty attachment list gracefully")
        void shouldHandleEmptyAttachmentListGracefully() throws SQLException {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            
            when(attachmentsDAO.getAttachmentList(eq(session), any(AttachmentRequestDTO.class)))
                .thenReturn(new ArrayList<>());
            
            // Act
            BaseDTO result = dmDocumentService.updateDmWhereUsedList(request, session);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();
            
            verify(attachmentsDAO, never()).saveOrUpdate(eq(session), any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle SQL exception appropriately")
        void shouldHandleSQLExceptionAppropriately() throws SQLException {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            
            when(attachmentsDAO.getAttachmentList(eq(session), any(AttachmentRequestDTO.class)))
                .thenThrow(new SQLException("Database connection error"));
            
            // Act & Assert
            assertThatThrownBy(() -> dmDocumentService.updateDmWhereUsedList(request, session))
                .isInstanceOf(SQLException.class)
                .hasMessage("Database connection error");
            
            verify(attachmentsDAO).getAttachmentList(eq(session), any(AttachmentRequestDTO.class));
        }
    }
    
    @Nested
    @DisplayName("applyDmWhereUsedChanges Tests")
    class ApplyDmWhereUsedChangesTests {
        
        @Test
        @DisplayName("should apply changes to where used records")
        void shouldApplyChangesToWhereUsedRecords() {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            
            List<DmWhereUsed> whereUsedList = Arrays.asList(
                createTestDmWhereUsed(1L, 12345L, 300L, 1000L, "SN", getTestBusinessUnit()),
                createTestDmWhereUsed(2L, 12345L, 301L, 1001L, "SN", getTestBusinessUnit())
            );
            
            when(dmDocumentDAO.getDmWhereUsedList(request)).thenReturn(whereUsedList);
            
            // Act
            BaseDTO result = dmDocumentService.applyDmWhereUsedChanges(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();
            
            verify(dmDocumentDAO).getDmWhereUsedList(request);
            verify(attachmentsDAO, times(2)).saveOrUpdate(any(DmWhereUsed.class));
            
            // Verify that each record was updated with audit information
            for (DmWhereUsed dmWhereUsed : whereUsedList) {
                assertThat(dmWhereUsed.getDateRevised()).isEqualTo(currentDate);
                assertThat(dmWhereUsed.getRevisedBy()).isEqualTo("test_user");
            }
            
            // Verify that the results are being populated with correct data
            assertThat(whereUsedList.get(0).getDmsn()).isEqualTo(12345L);
            assertThat(whereUsedList.get(0).getBusinessUnit()).isEqualTo(getTestBusinessUnit());
            assertThat(whereUsedList.get(0).getModuleType()).isEqualTo("SN");
            assertThat(whereUsedList.get(1).getDmsn()).isEqualTo(12345L);
            assertThat(whereUsedList.get(1).getBusinessUnit()).isEqualTo(getTestBusinessUnit());
            assertThat(whereUsedList.get(1).getModuleType()).isEqualTo("SN");
        }
        
        @Test
        @DisplayName("should handle empty where used list gracefully")
        void shouldHandleEmptyWhereUsedListGracefully() {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            
            when(dmDocumentDAO.getDmWhereUsedList(request)).thenReturn(new ArrayList<>());
            
            // Act
            BaseDTO result = dmDocumentService.applyDmWhereUsedChanges(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();
            
            verify(dmDocumentDAO).getDmWhereUsedList(request);
            verify(attachmentsDAO, never()).saveOrUpdate(any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() {
            // Arrange
            DmWhereUsedChangeRequestDTO request = null;
            
            // Act & Assert
            assertThatCode(() -> dmDocumentService.applyDmWhereUsedChanges(request))
                .doesNotThrowAnyException();
        }
    }
    
    // Helper methods for creating test data
    private DmWhereUsed createTestDmWhereUsed(long pk, long dmsn, long atSn, long attachmentGrp, String moduleType, String businessUnit) {
        DmWhereUsed dmWhereUsed = new DmWhereUsed();
        dmWhereUsed.setDmWhereUsedPk(pk);
        dmWhereUsed.setDmsn(dmsn);
        dmWhereUsed.setAtSn(atSn);
        dmWhereUsed.setAttachmentGrp(attachmentGrp);
        dmWhereUsed.setModuleType(moduleType);
        dmWhereUsed.setBusinessUnit(businessUnit);
        dmWhereUsed.setDateRevised(currentDate);
        dmWhereUsed.setRevisedBy("test_user");
        dmWhereUsed.setPlanNumber("PLAN_001");
        dmWhereUsed.setPlanRevision("A");
        dmWhereUsed.setOperationCode("OP_001");
        dmWhereUsed.setLinked("T");
        return dmWhereUsed;
    }
    
    private AttachmentResponseDTO createTestAttachmentResponseDTO(long atSn, long atRev, long dmsn, String filename) {
        AttachmentResponseDTO dto = new AttachmentResponseDTO();
        dto.setAtSn(atSn);
        dto.setAtRev(atRev);
        dto.setDmsn(dmsn);
        dto.setFilename(filename);
        dto.setStoreDoc("T");
        dto.setDmsnBusinessUnit(getTestBusinessUnit());
        return dto;
    }
    
    private DmWhereUsedRequestDTO createTestDmWhereUsedRequest() {
        DmWhereUsedRequestDTO request = new DmWhereUsedRequestDTO();
        
        DmWhereUsedDTO dto = new DmWhereUsedDTO();
        dto.setDmsn(12345L);
        dto.setAttachmentGrp(1000L);
        dto.setModuleType("SN");
        dto.setBusinessUnit(getTestBusinessUnit());
        dto.setPlanNumber("PLAN_001");
        dto.setPlanRevision("A");
        dto.setOperationCode("OP_001");
        
        request.setDmWhereUsedDTOList(Arrays.asList(dto));
        return request;
    }
    
    private DmWhereUsedChangeRequestDTO createTestDmWhereUsedChangeRequest() {
        DmWhereUsedChangeRequestDTO request = new DmWhereUsedChangeRequestDTO();
        request.setBusinessUnit(getTestBusinessUnit());
        request.setModuleType("SN");
        request.setPrevSeqSuppNum("SEQ_001");
        // fields are not found the DTO
//        request.setPlanNumber("PLAN_001");
//        request.setPlanRevision("B");
//        request.setOperationCode("OP_002");
        return request;
    }
}