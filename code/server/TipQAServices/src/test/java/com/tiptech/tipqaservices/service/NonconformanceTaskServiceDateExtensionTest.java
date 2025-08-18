package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.NcTaskPlanDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.NotificationTemplateService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * Unit tests for NonconformanceTaskService focusing on Task Plan Date Extension functionality
 * Tests the business logic for reasonDateExtended field and modal dialog workflow for PBI 1984419
 */
@DisplayName("Nonconformance Task Service - Date Extension Tests")
class NonconformanceTaskServiceDateExtensionTest extends BaseServiceTest {

    @Mock
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Mock
    private NonconformanceDAO nonconformanceDAO;
    
    @Mock
    private MemosDAO memosDAO;
    
    @Mock
    private NcTypeDAO ncTypeDAO;
    
    @Mock
    private DateUtils dateUtils;
    
    @Mock
    private BusinessUnitService businessUnitService;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private MemoService memoService;
    
    @Mock
    private NonconformanceService nonconformanceService;
    
    @Mock
    private NextDateInRange nextDateInRange;
    
    @Mock
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Mock
    private NotificationTemplateService notificationTemplateService;
    
    @InjectMocks
    private NonconformanceTaskService nonconformanceTaskService;
    
    private NcTaskPlanUpdateDTO taskPlanUpdateRequest;
    private NcTypeHistDTO mockNcTypeHist;
    private Nonconform mockNcRecord;
    private List<NcTaskPlan> mockTaskPlansFromDb;
    private Date testDate;
    
    @BeforeEach
    void setUp() throws Exception {
        testDate = new Date();
        setupTestData();
        setupMocks();
    }
    
    private void setupTestData() {
        taskPlanUpdateRequest = new NcTaskPlanUpdateDTO();
        taskPlanUpdateRequest.setBusinessUnit(getTestBusinessUnit());
        taskPlanUpdateRequest.setNcsn(12345L);
        taskPlanUpdateRequest.setLetters(Arrays.asList("A", "B"));
        taskPlanUpdateRequest.setLineNumbers(new long[]{1L, 2L});
        taskPlanUpdateRequest.setLoginId(getTestLoginId());
        taskPlanUpdateRequest.setNcTaskPlans(createMockTaskPlanDTOs());
        
        mockNcTypeHist = createMockNcTypeHist();
        mockNcRecord = createMockNcRecord();
        mockTaskPlansFromDb = createMockTaskPlansFromDb();
    }
    
    private void setupMocks() throws Exception {
        lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);
        lenient().when(userInfo.getLoginId()).thenReturn(getTestLoginId());
        
        lenient().when(nonconformanceDAO.getNonconformance(anyLong(), anyString()))
                .thenReturn(mockNcRecord);
        
        lenient().when(ncTypeDAO.getNcTypeHistForBu(anyString(), anyLong(), anyString()))
                .thenReturn(mockNcTypeHist);
        
        lenient().when(nonconformanceTaskDAO.getNcTaskPlansFromDb(anyString(), anyLong(), anyList(), any(long[].class)))
                .thenReturn(mockTaskPlansFromDb);
        
        lenient().when(nonconformanceTaskDAO.saveNcTaskPlan(any(NcTaskPlan.class)))
                .thenReturn(true);
        
        lenient().when(businessUnitService.getChildParentBusinessUnitList(anyString()))
                .thenReturn(Arrays.asList(getTestBusinessUnit()));
    }
    
    private List<NcTaskPlanDTO> createMockTaskPlanDTOs() {
        List<NcTaskPlanDTO> taskPlanDTOs = new ArrayList<>();
        
        NcTaskPlanDTO dto1 = new NcTaskPlanDTO();
        dto1.setTpsn(1001L);
        dto1.setBusinessUnit(getTestBusinessUnit());
        dto1.setNcsn(12345L);
        dto1.setNcLetter("A");
        dto1.setLineNumber(1L);
        dto1.setDateExtended(testDate);
        dto1.setReasonDateExtended("Extended due to supplier delays");
        dto1.setExtendedBy(getTestLoginId());
        dto1.setAssignTo("assignee1");
        dto1.setIsExistInDb(true);
        dto1.setIndex(0);
        // Required fields to avoid NullPointerException
        dto1.setTaskPlanType("A");  // Standard task plan type
        dto1.setTaskComplete("F");  // Not completed
        dto1.setInspectComplete("F"); // Inspection not completed
        dto1.setRevision(1);        // Current revision
        dto1.setIsTaskPlanTextRevised("F"); // Text not revised
        dto1.setIsResultTextRevised("F"); // Result text not revised
        
        NcTaskPlanDTO dto2 = new NcTaskPlanDTO();
        dto2.setTpsn(1002L);
        dto2.setBusinessUnit(getTestBusinessUnit());
        dto2.setNcsn(12345L);
        dto2.setNcLetter("B");
        dto2.setLineNumber(2L);
        dto2.setDateExtended(null);
        dto2.setReasonDateExtended("");
        dto2.setAssignTo("assignee2");
        dto2.setIsExistInDb(true);
        dto2.setIndex(1);
        // Required fields to avoid NullPointerException
        dto2.setTaskPlanType("B");  // Barrier task plan type (triggers completion logic)
        dto2.setTaskComplete("F");  // Not completed
        dto2.setInspectComplete("F"); // Inspection not completed
        dto2.setRevision(1);        // Current revision
        dto2.setIsTaskPlanTextRevised("F"); // Text not revised
        dto2.setIsResultTextRevised("F"); // Result text not revised
        
        taskPlanDTOs.add(dto1);
        taskPlanDTOs.add(dto2);
        
        return taskPlanDTOs;
    }
    
    private List<NcTaskPlan> createMockTaskPlansFromDb() {
        List<NcTaskPlan> taskPlans = new ArrayList<>();
        
        NcTaskPlan taskPlan1 = new NcTaskPlan();
        taskPlan1.setTpsn(1001L);
        taskPlan1.setBusinessUnit(getTestBusinessUnit());
        taskPlan1.setDateExtended(null);  // Original had no extension
        taskPlan1.setReasonDateExtended(null);
        taskPlan1.setExtendedBy("");
        taskPlan1.setAssignTo("assignee1");
        // Required fields to avoid NullPointerException
        taskPlan1.setTaskComplete("F");  // Not completed
        taskPlan1.setInspectComplete("F"); // Inspection not completed
        taskPlan1.setRevision(1);        // Current revision
        
        NcTaskPlan taskPlan2 = new NcTaskPlan();
        taskPlan2.setTpsn(1002L);
        taskPlan2.setBusinessUnit(getTestBusinessUnit());
        taskPlan2.setDateExtended(testDate);  // Original had extension
        taskPlan2.setReasonDateExtended("Original reason");
        taskPlan2.setExtendedBy("previous_user");
        taskPlan2.setAssignTo("assignee2");
        // Required fields to avoid NullPointerException
        taskPlan2.setTaskComplete("F");  // Not completed
        taskPlan2.setInspectComplete("F"); // Inspection not completed
        taskPlan2.setRevision(1);        // Current revision
        
        taskPlans.add(taskPlan1);
        taskPlans.add(taskPlan2);
        
        return taskPlans;
    }
    
    private NcTypeHistDTO createMockNcTypeHist() {
        NcTypeHistDTO ncTypeHist = new NcTypeHistDTO();
        ncTypeHist.setRequireCommentOnDateExtended("T");
        ncTypeHist.setSendTaskEmailPrior("T");
        ncTypeHist.setStatusForTaskEmail("P");
        ncTypeHist.getTaskEscNotify();
        return ncTypeHist;
    }
    
    private Nonconform createMockNcRecord() {
        Nonconform ncRecord = new Nonconform();
        ncRecord.setNcsn(12345L);
        ncRecord.setBusinessUnit(getTestBusinessUnit());
        ncRecord.setNcType("standardNC");
        ncRecord.setNcTypeRev(1L);
        ncRecord.setNcStatus("WCL");
        return ncRecord;
    }
    
    @Nested
    @DisplayName("updateTaskPlan Business Logic Tests")
    class UpdateTaskPlanBusinessLogicTests {
        
        @Test
        @DisplayName("should clear reasonDateExtended when dateExtended is set to null")
        void shouldClearReasonDateExtendedWhenDateExtendedSetToNull() throws Exception {
            // Arrange
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(null);  // Clear date extension
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getNcTaskPlans()).hasSize(2);
            
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getDateExtended()).isNull();
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("");
            assertThat(updatedTask.getExtendedBy()).isNull();
        }
        
        @Test
        @DisplayName("should preserve reasonDateExtended when dateExtended has value")
        void shouldPreserveReasonDateExtendedWhenDateExtendedHasValue() throws Exception {
            // Arrange
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended("Valid extension reason");
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getDateExtended()).isNotNull();
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("Valid extension reason");
            assertThat(updatedTask.getExtendedBy()).isEqualTo(getTestLoginId());
        }
        
        @Test
        @DisplayName("should clear reasonDateExtended when assignTo field is cleared")
        void shouldClearReasonDateExtendedWhenAssignToFieldCleared() throws Exception {
            // Arrange
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setAssignTo("");  // Clear assignment
            // Original assignTo was not empty (assignee1)
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getAssignTo()).isEqualTo("");
            assertThat(updatedTask.getDateActionDue()).isNull();
            assertThat(updatedTask.getDateExtended()).isNull();
            assertThat(updatedTask.getExtendedBy()).isEqualTo("");
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("");
        }
        
        @Test
        @DisplayName("should set extendedBy when dateExtended changes from null to value")
        void shouldSetExtendedByWhenDateExtendedChangesFromNullToValue() throws Exception {
            // Arrange - Use task that originally had no extension
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended("New extension reason");
            
            // Mock original had no extension
            mockTaskPlansFromDb.get(0).setDateExtended(null);
            mockTaskPlansFromDb.get(0).setReasonDateExtended(null);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getDateExtended()).isEqualTo(testDate);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("New extension reason");
            assertThat(updatedTask.getExtendedBy()).isEqualTo(getTestLoginId());
        }
        
        @Test
        @DisplayName("should set extendedBy when dateExtended value changes")
        void shouldSetExtendedByWhenDateExtendedValueChanges() throws Exception {
            // Arrange
            Date newDate = new Date(testDate.getTime() + 86400000L); // Next day
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(1);
            taskPlanDTO.setDateExtended(newDate);
            taskPlanDTO.setReasonDateExtended("Updated extension reason");
            
            // Mock original had different extension date
            mockTaskPlansFromDb.get(1).setDateExtended(testDate);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(1);
            assertThat(updatedTask.getDateExtended()).isEqualTo(newDate);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("Updated extension reason");
            assertThat(updatedTask.getExtendedBy()).isEqualTo(getTestLoginId());
        }
    }
    
    @Nested
    @DisplayName("Modal Dialog Workflow Tests")
    class ModalDialogWorkflowTests {
        
        @Test
        @DisplayName("should validate comment requirement when NC type requires it")
        void shouldValidateCommentRequirementWhenNcTypeRequiresIt() throws Exception {
            // Arrange
            mockNcTypeHist.setRequireCommentOnDateExtended("T");
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended("Required comment provided");
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("Required comment provided");
        }
        
        @Test
        @DisplayName("should not require comment when NC type configuration is disabled")
        void shouldNotRequireCommentWhenNcTypeConfigurationDisabled() throws Exception {
            // Arrange
            mockNcTypeHist.setRequireCommentOnDateExtended("F");
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended("");  // Empty comment allowed when not required
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getDateExtended()).isEqualTo(testDate);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("");
        }
        
        @Test
        @DisplayName("should handle default NC type configuration for comment requirement")
        void shouldHandleDefaultNcTypeConfigurationForCommentRequirement() throws Exception {
            // Arrange
            mockNcTypeHist.setRequireCommentOnDateExtended(null);  // Default configuration
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended("");
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getDateExtended()).isEqualTo(testDate);
            // Default behavior allows empty comment
        }
    }
    
    @Nested
    @DisplayName("Comment Validation Tests")
    class CommentValidationTests {
        
        @Test
        @DisplayName("should handle maximum length comments up to 255 characters")
        void shouldHandleMaximumLengthComments() throws Exception {
            // Arrange - Create 255 character comment
            StringBuilder longComment = new StringBuilder();
            for (int i = 0; i < 255; i++) {
                longComment.append("a");
            }
            String expectedComment = longComment.toString();
            
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended(expectedComment);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo(expectedComment);
            assertThat(updatedTask.getReasonDateExtended()).hasSize(255);
        }
        
        @Test
        @DisplayName("should preserve special characters in comments")
        void shouldPreserveSpecialCharactersInComments() throws Exception {
            // Arrange
            String specialComment = "Extended due to client's request & new requirements (50% change) - ticket #12345";
            
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended(specialComment);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo(specialComment);
        }
        
        @Test
        @DisplayName("should preserve multiline comments")
        void shouldPreserveMultilineComments() throws Exception {
            // Arrange
            String multilineComment = "Extended due to:\n1. Supplier delays\n2. Quality issues\n3. Customer requirements";
            
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended(multilineComment);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo(multilineComment);
        }
        
        @Test
        @DisplayName("should handle whitespace-only comments")
        void shouldHandleWhitespaceOnlyComments() throws Exception {
            // Arrange
            String whitespaceComment = "   \t\n   ";
            
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended(whitespaceComment);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo(whitespaceComment);
        }
    }
    
    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {
        
        @Test
        @DisplayName("should handle complete date extension workflow with comments")
        void shouldHandleCompleteDateExtensionWorkflowWithComments() throws Exception {
            // Arrange - Complete workflow scenario
            mockNcTypeHist.setRequireCommentOnDateExtended("T");
            
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended("Extension approved due to supplier delays and quality issues");
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getNcTaskPlans()).hasSize(2);
            
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getDateExtended()).isEqualTo(testDate);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo("Extension approved due to supplier delays and quality issues");
            assertThat(updatedTask.getExtendedBy()).isEqualTo(getTestLoginId());
            
            verify(nonconformanceTaskDAO, times(2)).saveNcTaskPlan(any(NcTaskPlan.class));
        }
        
        @Test
        @DisplayName("should handle multiple task plans with different extension scenarios")
        void shouldHandleMultipleTaskPlansWithDifferentExtensionScenarios() throws Exception {
            // Arrange
            NcTaskPlanDTO task1 = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            task1.setDateExtended(testDate);
            task1.setReasonDateExtended("Task 1 extended");
            
            NcTaskPlanDTO task2 = taskPlanUpdateRequest.getNcTaskPlans().get(1);
            task2.setDateExtended(null);  // Clear extension
            task2.setReasonDateExtended("");
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getNcTaskPlans()).hasSize(2);
            
            NcTaskPlanDTO updatedTask1 = result.getNcTaskPlans().get(0);
            assertThat(updatedTask1.getDateExtended()).isEqualTo(testDate);
            assertThat(updatedTask1.getReasonDateExtended()).isEqualTo("Task 1 extended");
            
            NcTaskPlanDTO updatedTask2 = result.getNcTaskPlans().get(1);
            assertThat(updatedTask2.getDateExtended()).isNull();
            assertThat(updatedTask2.getReasonDateExtended()).isEqualTo("");
        }
    }
    
    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {
        
        @Test
        @DisplayName("should handle DAO exceptions gracefully")
        void shouldHandleDAOExceptionsGracefully() throws Exception {
            // Arrange
            when(nonconformanceTaskDAO.getNcTaskPlansFromDb(anyString(), anyLong(), anyList(), any(long[].class)))
                    .thenThrow(new RuntimeException("Database error"));
            
            // Act & Assert
            assertThatThrownBy(() -> nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest))
                    .isInstanceOf(Exception.class);
        }
        
        @Test
        @DisplayName("should handle null task plan DTO list")
        void shouldHandleNullTaskPlanDtoList() throws Exception {
            // Arrange
            taskPlanUpdateRequest.setNcTaskPlans(null);
            
            // Act & Assert
            assertThatThrownBy(() -> nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest))
                    .isInstanceOf(Exception.class);
        }
        
        @Test
        @DisplayName("should handle empty task plan DTO list")
        void shouldHandleEmptyTaskPlanDtoList() throws Exception {
            // Arrange
            taskPlanUpdateRequest.setNcTaskPlans(new ArrayList<>());
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getNcTaskPlans()).isEmpty();
        }
    }
    
    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {
        
        @Test
        @DisplayName("should handle task plans with null TPSNs")
        void shouldHandleTaskPlansWithNullTpsns() throws Exception {
            // Arrange
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setTpsn(0L);  // Simulate new task plan
            taskPlanDTO.setIsExistInDb(false);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getNcTaskPlans()).hasSize(2);
        }
        
        @Test
        @DisplayName("should handle concurrent modification scenarios")
        void shouldHandleConcurrentModificationScenarios() throws Exception {
            // Arrange - Simulate concurrent modification
            mockTaskPlansFromDb.get(0).setRevision(5);  // Higher revision than expected
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert - Should still process successfully
            assertThat(result).isNotNull();
        }
        
        @Test
        @DisplayName("should preserve leading and trailing whitespace in comments")
        void shouldPreserveLeadingAndTrailingWhitespaceInComments() throws Exception {
            // Arrange
            String commentWithWhitespace = "  Extended due to delays  ";
            
            NcTaskPlanDTO taskPlanDTO = taskPlanUpdateRequest.getNcTaskPlans().get(0);
            taskPlanDTO.setDateExtended(testDate);
            taskPlanDTO.setReasonDateExtended(commentWithWhitespace);
            
            // Act
            NcTaskPlanListDTO result = nonconformanceTaskService.insertOrUpdateNcTaskPlan(taskPlanUpdateRequest);
            
            // Assert
            assertThat(result).isNotNull();
            NcTaskPlanDTO updatedTask = result.getNcTaskPlans().get(0);
            assertThat(updatedTask.getReasonDateExtended()).isEqualTo(commentWithWhitespace);
        }
    }
}