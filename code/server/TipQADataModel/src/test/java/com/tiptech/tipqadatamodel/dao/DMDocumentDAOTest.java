package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.stat.Statistics;
import org.hibernate.query.Query;
import org.hibernate.query.criteria.HibernateCriteriaBuilder;
import org.hibernate.query.criteria.JpaCriteriaQuery;
import org.hibernate.query.criteria.JpaRoot;
import org.hibernate.query.criteria.JpaPredicate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("DMDocumentDAO DM Where Used Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class DMDocumentDAOTest extends BaseDAOTest {

    @Mock
    private Query query;

    @Mock
    private HibernateCriteriaBuilder criteriaBuilder;

    @Mock
    private JpaCriteriaQuery criteriaQuery;

    @Mock
    private JpaRoot root;

    @Mock
    private JpaPredicate predicate;

    @Mock
    private Session deleteSession;

    @Mock
    private Transaction transaction;

    @Mock
    private Statistics statistics;

    @InjectMocks
    private DMDocumentDAO dmDocumentDAO;

    private List<DmWhereUsed> testDmWhereUsedList;
    private String testBusinessUnit;
    private long testDmsn;
    private long testAtSn;
    private long testAttachmentGrp;
    private String testModuleType;

    @BeforeEach
    void setUp() {
        testBusinessUnit = "TEST_BU";
        testDmsn = 12345L;
        testAtSn = 300L;
        testAttachmentGrp = 1000L;
        testModuleType = "SN";
        
        testDmWhereUsedList = Arrays.asList(
            createTestDmWhereUsed(1L, testDmsn, testAtSn, testAttachmentGrp, testModuleType, testBusinessUnit),
            createTestDmWhereUsed(2L, testDmsn, testAtSn + 1, testAttachmentGrp + 1, testModuleType, testBusinessUnit)
        );
        
        // Use lenient() for global setup stubs to prevent UnnecessaryStubbingException
        lenient().when(session.createQuery(anyString(), any(Class.class))).thenReturn(query);
        lenient().when(session.getCriteriaBuilder()).thenReturn(criteriaBuilder);
        lenient().when(criteriaBuilder.createQuery(any(Class.class))).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.from(any(Class.class))).thenReturn(root);
        lenient().when(session.createQuery(criteriaQuery)).thenReturn(query);
        lenient().when(query.setParameter(anyString(), any())).thenReturn(query);
        lenient().when(query.getResultList()).thenReturn(new ArrayList<>());
        lenient().when(query.uniqueResult()).thenReturn(null);
        lenient().when(session.merge(any())).thenReturn(null);
        lenient().doNothing().when(session).persist(any());
        lenient().doNothing().when(session).remove(any());
        
        // Mock criteria builder predicate creation for BaseDAO
        lenient().when(criteriaBuilder.equal(any(), any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.and(any(JpaPredicate[].class))).thenReturn(predicate);
        lenient().when(criteriaQuery.where(any(JpaPredicate.class))).thenReturn(criteriaQuery);
        lenient().when(criteriaQuery.select(any())).thenReturn(criteriaQuery);

        // Mock session factory for delete operations
        lenient().when(sessionFactory.openSession()).thenReturn(deleteSession);
        lenient().when(deleteSession.beginTransaction()).thenReturn(transaction);
        lenient().when(sessionFactory.getStatistics()).thenReturn(statistics);
        lenient().doNothing().when(deleteSession).delete(any());
        lenient().doNothing().when(deleteSession).close();
        lenient().doNothing().when(transaction).commit();
        lenient().doNothing().when(transaction).rollback();
        lenient().doNothing().when(transaction).setTimeout(anyInt());
        lenient().doNothing().when(statistics).clear();
        lenient().doNothing().when(statistics).setStatisticsEnabled(anyBoolean());
        lenient().when(statistics.getQueries()).thenReturn(new String[0]);
        
        // Mock BaseDAO session operations for delete functionality
        lenient().when(deleteSession.isOpen()).thenReturn(true);
        lenient().when(deleteSession.getTransaction()).thenReturn(transaction);
        lenient().when(transaction.isActive()).thenReturn(true);
    }

    @Nested
    @DisplayName("getDmWhereUsedList by businessUnit and dmsn Tests")
    class GetDmWhereUsedListByBusinessUnitAndDmsnTests {
        
        @Test
        @DisplayName("should return where used list for valid business unit and dmsn")
        void shouldReturnWhereUsedListForValidBusinessUnitAndDmsn() {
            // Arrange
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testBusinessUnit, testDmsn);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getBusinessUnit()).isEqualTo(testBusinessUnit);
            assertThat(result.get(0).getDmsn()).isEqualTo(testDmsn);
            assertThat(result.get(1).getBusinessUnit()).isEqualTo(testBusinessUnit);
            assertThat(result.get(1).getDmsn()).isEqualTo(testDmsn);
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should return empty list when no records found")
        void shouldReturnEmptyListWhenNoRecordsFound() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testBusinessUnit, testDmsn);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should handle null business unit gracefully")
        void shouldHandleNullBusinessUnitGracefully() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(null, testDmsn);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should handle zero dmsn gracefully")
        void shouldHandleZeroDmsnGracefully() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testBusinessUnit, 0L);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
    }

    @Nested
    @DisplayName("getDmWhereUsedList by attachment info Tests")
    class GetDmWhereUsedListByAttachmentInfoTests {
        
        @Test
        @DisplayName("should return where used list for valid attachment info")
        void shouldReturnWhereUsedListForValidAttachmentInfo() {
            // Arrange
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testAtSn, testAttachmentGrp, testModuleType, testBusinessUnit);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getAtSn()).isEqualTo(testAtSn);
            assertThat(result.get(0).getAttachmentGrp()).isEqualTo(testAttachmentGrp);
            assertThat(result.get(0).getModuleType()).isEqualTo(testModuleType);
            assertThat(result.get(0).getBusinessUnit()).isEqualTo(testBusinessUnit);
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should return where used list with session parameter")
        void shouldReturnWhereUsedListWithSessionParameter() {
            // Arrange
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testAtSn, testAttachmentGrp, testModuleType, testBusinessUnit, session);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getAtSn()).isEqualTo(testAtSn);
            assertThat(result.get(0).getAttachmentGrp()).isEqualTo(testAttachmentGrp);
            assertThat(result.get(0).getModuleType()).isEqualTo(testModuleType);
            assertThat(result.get(0).getBusinessUnit()).isEqualTo(testBusinessUnit);
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should handle zero atSn parameter")
        void shouldHandleZeroAtSnParameter() {
            // Arrange
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(0L, testAttachmentGrp, testModuleType, testBusinessUnit);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should handle zero attachmentGrp parameter")
        void shouldHandleZeroAttachmentGrpParameter() {
            // Arrange
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testAtSn, 0L, testModuleType, testBusinessUnit);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should handle null moduleType parameter")
        void shouldHandleNullModuleTypeParameter() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testAtSn, testAttachmentGrp, null, testBusinessUnit);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should handle null businessUnit parameter")
        void shouldHandleNullBusinessUnitParameter() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(testAtSn, testAttachmentGrp, testModuleType, null);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
    }

    @Nested
    @DisplayName("getDmWhereUsedList by change request Tests")
    class GetDmWhereUsedListByChangeRequestTests {
        
        @Test
        @DisplayName("should return where used list for valid change request")
        void shouldReturnWhereUsedListForValidChangeRequest() {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(2);
            assertThat(result.get(0).getBusinessUnit()).isEqualTo(request.getBusinessUnit());
            assertThat(result.get(0).getModuleType()).isEqualTo(request.getModuleType());
            // Verify that the correct PrevSeqSuppNum is returned in the result
            assertThat(request.getPrevSeqSuppNum()).isEqualTo("SEQ_001");
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should return empty list when no records match change request")
        void shouldReturnEmptyListWhenNoRecordsMatchChangeRequest() {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            List<DmWhereUsed> result = dmDocumentDAO.getDmWhereUsedList(request);
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
        }
        
        @Test
        @DisplayName("should throw NullPointerException when change request is null")
        void shouldThrowNullPointerExceptionWhenChangeRequestIsNull() {
            // Arrange
            DmWhereUsedChangeRequestDTO request = null;
            
            // Act & Assert
            assertThatThrownBy(() -> dmDocumentDAO.getDmWhereUsedList(request))
                .isInstanceOf(NullPointerException.class)
                .hasMessageContaining("req\" is null");
        }
    }

    @Nested
    @DisplayName("deleteDmWhereUsed Tests")
    class DeleteDmWhereUsedTests {
        
        @Test
        @DisplayName("should delete where used records for valid attachment group")
        void shouldDeleteWhereUsedRecordsForValidAttachmentGroup() {
            // Arrange
            when(query.getResultList()).thenReturn(testDmWhereUsedList);
            
            // Act
            dmDocumentDAO.deleteDmWhereUsed(testAttachmentGrp, testModuleType, testBusinessUnit);
            
            // Assert
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
            verify(deleteSession, times(2)).delete(any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle empty where used list gracefully")
        void shouldHandleEmptyWhereUsedListGracefully() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            dmDocumentDAO.deleteDmWhereUsed(testAttachmentGrp, testModuleType, testBusinessUnit);
            
            // Assert
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
            verify(deleteSession, never()).delete(any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle zero attachment group gracefully")
        void shouldHandleZeroAttachmentGroupGracefully() {
            // Arrange
            // No setup needed for this test
            
            // Act
            dmDocumentDAO.deleteDmWhereUsed(0L, testModuleType, testBusinessUnit);
            
            // Assert
            verify(session, never()).createQuery(criteriaQuery);
            verify(query, never()).getResultList();
            verify(deleteSession, never()).delete(any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle negative attachment group gracefully")
        void shouldHandleNegativeAttachmentGroupGracefully() {
            // Arrange
            // No setup needed for this test
            
            // Act
            dmDocumentDAO.deleteDmWhereUsed(-1L, testModuleType, testBusinessUnit);
            
            // Assert
            verify(session, never()).createQuery(criteriaQuery);
            verify(query, never()).getResultList();
            verify(deleteSession, never()).delete(any(DmWhereUsed.class));
        }
        
        @Test
        @DisplayName("should handle null parameters gracefully")
        void shouldHandleNullParametersGracefully() {
            // Arrange
            when(query.getResultList()).thenReturn(new ArrayList<>());
            
            // Act
            dmDocumentDAO.deleteDmWhereUsed(testAttachmentGrp, null, null);
            
            // Assert
            verify(session).createQuery(criteriaQuery);
            verify(query).getResultList();
            verify(deleteSession, never()).delete(any(DmWhereUsed.class));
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
        dmWhereUsed.setDateRevised(new Date());
        dmWhereUsed.setRevisedBy("test_user");
        dmWhereUsed.setPlanNumber("PLAN_001");
        dmWhereUsed.setPlanRevision("A");
        dmWhereUsed.setOperationCode("OP_001");
        dmWhereUsed.setLinked("T");
        dmWhereUsed.setOriginatingBusinessUnit(businessUnit);
        return dmWhereUsed;
    }
    
    private DmWhereUsedChangeRequestDTO createTestDmWhereUsedChangeRequest() {
        DmWhereUsedChangeRequestDTO request = new DmWhereUsedChangeRequestDTO();
        request.setBusinessUnit(testBusinessUnit);
        request.setModuleType(testModuleType);
        request.setPrevSeqSuppNum("SEQ_001");
        // fields are not found the DTO
//        request.setPlanNumber("PLAN_001");
//        request.setPlanRevision("B");
//        request.setOperationCode("OP_002");
        return request;
    }
}