package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;

@DisplayName("GDashboardAssignedUsersDAO Count Methods Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class GDashboardAssignedUsersDAOTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object> nativeQuery;

    @InjectMocks
    private GDashboardAssignedUsersDAO gdashboardAssignedUsersDAO;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
        
        lenient().when(session.createNativeQuery(anyString())).thenReturn((NativeQuery) nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), any(List.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.list()).thenReturn(Arrays.asList());
    }

    @Nested
    @DisplayName("NC (Non-Conformance) Count Tests")
    class NonConformanceCountTests {

        @Test
        @DisplayName("should get assigned NC counts with valid parameters")
        void shouldGetAssignedNcCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("USER1", "USER2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "USER1", 5},
                new Object[]{"TEST_BU", "USER2", 3}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedNcCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, NC_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM NONCONFORM") &&
                       sqlStr.contains("WHERE NC_WHO_RESP") &&
                       sqlStr.contains("IN ( :whoRespList )") &&
                       sqlStr.contains("AND (NC_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (NC_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval NC counts with valid parameters")
        void shouldGetApprNcCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("APPROVER1", "APPROVER2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "APPROVER1", 7},
                new Object[]{"TEST_BU", "APPROVER2", 4}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprNcCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM NONCONFORM N") &&
                       sqlStr.contains("INNER JOIN NC_APPR APPR") &&
                       sqlStr.contains("WHERE APPR.PRESP") &&
                       sqlStr.contains("IN ( :whoRespList )") &&
                       sqlStr.contains("AND N.NC_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should handle MSSQL collation for NC counts")
        void shouldHandleMSSQLCollationForNcCounts() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<String> whoResp = Arrays.asList("USER1");

            // Act
            gdashboardAssignedUsersDAO.getAssignedNcCounts(session, whoResp);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COLLATE SQL_Latin1_General_Cp1_CS_AS");
            }));
        }

        @Test
        @DisplayName("should get assigned to NC task counts")
        void shouldGetAssignedToNcTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("TASK_USER1", "TASK_USER2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "TASK_USER1", 10},
                new Object[]{"TEST_BU", "TASK_USER2", 8}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToNcTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM NONCONFORM") &&
                       sqlStr.contains("INNER JOIN NC_TASK_PLAN") &&
                       sqlStr.contains("AND (NC_TASK_PLAN.TASK_COMPLETE = 'F')") &&
                       sqlStr.contains("IN ( :assignToList )");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("CA (Corrective Action) Count Tests")
    class CorrectiveActionCountTests {

        @Test
        @DisplayName("should get assigned CA counts with valid parameters")
        void shouldGetAssignedCaCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("CA_USER1", "CA_USER2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "CA_USER1", 6},
                new Object[]{"TEST_BU", "CA_USER2", 9}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedCaCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, CA_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CORRECT") &&
                       sqlStr.contains("WHERE CA_WHO_RESP") &&
                       sqlStr.contains("IN ( :whoRespList )") &&
                       sqlStr.contains("AND (CA_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (CA_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval CA counts with valid parameters")
        void shouldGetApprCaCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("CA_APPROVER1", "CA_APPROVER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprCaCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT C.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CORRECT C") &&
                       sqlStr.contains("INNER JOIN CA_APPR APPR") &&
                       sqlStr.contains("WHERE APPR.PRESP") &&
                       sqlStr.contains("AND C.CA_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get assigned to CA task counts")
        void shouldGetAssignedToCaTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("CA_TASK_USER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToCaTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CORRECT") &&
                       sqlStr.contains("INNER JOIN CA_TASK_PLAN") &&
                       sqlStr.contains("AND (CA_TASK_PLAN.VERIFIED_BY IS NULL OR CA_TASK_PLAN.VERIFIED_BY = '')");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("CH (Change) Count Tests")
    class ChangeCountTests {

        @Test
        @DisplayName("should get assigned CH counts with valid parameters")
        void shouldGetAssignedChCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("CH_USER1", "CH_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedChCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, CH_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CH_IDENTIFICATION") &&
                       sqlStr.contains("WHERE CH_WHO_RESP") &&
                       sqlStr.contains("AND (CH_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (CH_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval CH counts with valid parameters")
        void shouldGetApprChCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("CH_APPROVER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprChCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT C.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CH_IDENTIFICATION C") &&
                       sqlStr.contains("INNER JOIN CH_APPR APPR") &&
                       sqlStr.contains("AND C.CH_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }
    }

    @Nested
    @DisplayName("AM (Audit Management) Count Tests")
    class AuditManagementCountTests {

        @Test
        @DisplayName("should get assigned AM counts with valid parameters")
        void shouldGetAssignedAmCounts() {
            // Arrange
            List<String> assignTO = Arrays.asList("AM_USER1", "AM_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedAmCounts(session, assignTO);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, ASSIGNED_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM AM_RECORD") &&
                       sqlStr.contains("WHERE ASSIGNED_TO") &&
                       sqlStr.contains("IN ( :assignTOList )") &&
                       sqlStr.contains("AND (R_STATUS = 'A')") &&
                       sqlStr.contains("AND (AUDIT_STATUS <> 'C')");
            }));
            verify(nativeQuery).setParameterList("assignTOList", assignTO);
        }
    }

    @Nested
    @DisplayName("DM (Document Management) Count Tests")
    class DocumentManagementCountTests {

        @Test
        @DisplayName("should get assigned DM counts with valid parameters")
        void shouldGetAssignedDmCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("DM_USER1", "DM_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedDmCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM DM_DOCUMENT") &&
                       sqlStr.contains("WHERE WHO_RESP") &&
                       sqlStr.contains("AND (DM_STATUS IN ('WE', 'WA', 'WR') )");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval DM counts with valid parameters")
        void shouldGetApprDmCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("DM_APPROVER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprDmCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT DM.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM DM_DOCUMENT DM") &&
                       sqlStr.contains("INNER JOIN DM_APPR APPR") &&
                       sqlStr.contains("AND DM.DM_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get assigned to DM task counts")
        void shouldGetAssignedToDMTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("DM_TASK_USER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToDMTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT DM_DOCUMENT.BUSINESS_UNIT, G_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM DM_DOCUMENT") &&
                       sqlStr.contains("INNER JOIN G_TASK_PLAN") &&
                       sqlStr.contains("AND (G_TASK_PLAN.VERIFIED_BY IS NULL OR G_TASK_PLAN.VERIFIED_BY = '')");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("APQ (Audit Process Quality) Count Tests")
    class AuditProcessQualityCountTests {

        @Test
        @DisplayName("should get assigned APQ counts with valid parameters")
        void shouldGetAssignedApqCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("APQ_USER1", "APQ_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedApqCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, APQ_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM APQ_RECORD") &&
                       sqlStr.contains("WHERE APQ_WHO_RESP") &&
                       sqlStr.contains("AND (APQ_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (APQ_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval APQ counts with valid parameters")
        void shouldGetApprAPQCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("APQ_APPROVER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprAPQCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT AR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM APQ_RECORD AR") &&
                       sqlStr.contains("INNER JOIN APQ_APPR APPR") &&
                       sqlStr.contains("AND AR.APQ_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get assigned to APQ task counts")
        void shouldGetAssignedToApqTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("APQ_TASK_USER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToApqTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM APQ_RECORD") &&
                       sqlStr.contains("INNER JOIN (SELECT DISTINCT APQSN, BUSINESS_UNIT, ASSIGN_TO FROM APQ_TASK_PLAN") &&
                       sqlStr.contains("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("RSK (Risk) Count Tests")
    class RiskCountTests {

        @Test
        @DisplayName("should get assigned RSK counts with valid parameters")
        void shouldGetAssignedRskCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("RSK_USER1", "RSK_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedRskCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, RSK_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM RSK_RECORD") &&
                       sqlStr.contains("WHERE RSK_WHO_RESP") &&
                       sqlStr.contains("AND (RSK_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (RSK_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval RSK counts with valid parameters")
        void shouldGetApprRskCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("RSK_APPROVER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprRskCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT RR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM RSK_RECORD RR") &&
                       sqlStr.contains("INNER JOIN RSK_APPR APPR") &&
                       sqlStr.contains("AND RR.RSK_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get assigned to RSK task counts")
        void shouldGetAssignedToRskTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("RSK_TASK_USER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToRskTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT RSK_RECORD.BUSINESS_UNIT, RSK_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM RSK_RECORD") &&
                       sqlStr.contains("INNER JOIN (SELECT DISTINCT RSKSN, BUSINESS_UNIT, ASSIGN_TO FROM RSK_TASK_PLAN") &&
                       sqlStr.contains("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("FME (Failure Mode Effects) Count Tests")
    class FailureModeEffectsCountTests {

        @Test
        @DisplayName("should get assigned FME counts with valid parameters")
        void shouldGetAssignedFmeCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("FME_USER1", "FME_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedFmeCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, FME_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM FME_RECORD") &&
                       sqlStr.contains("WHERE FME_WHO_RESP") &&
                       sqlStr.contains("AND (FME_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (FME_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval FME counts with valid parameters")
        void shouldGetApprFmeCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("FME_APPROVER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprFmeCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT FR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM FME_RECORD FR") &&
                       sqlStr.contains("INNER JOIN FME_APPR APPR") &&
                       sqlStr.contains("AND FR.FME_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get assigned to FME task counts")
        void shouldGetAssignedToFmeTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("FME_TASK_USER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToFmeTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT FME_RECORD.BUSINESS_UNIT, FME_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM FME_RECORD") &&
                       sqlStr.contains("INNER JOIN (SELECT DISTINCT FMESN, BUSINESS_UNIT, ASSIGN_TO FROM FME_TASK_PLAN") &&
                       sqlStr.contains("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("CM (Configuration Management) Count Tests")
    class ConfigurationManagementCountTests {

        @Test
        @DisplayName("should get assigned CM counts with valid parameters")
        void shouldGetAssignedCmCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("CM_USER1", "CM_USER2");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedCmCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT, CM_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CM_RECORD") &&
                       sqlStr.contains("WHERE CM_WHO_RESP") &&
                       sqlStr.contains("AND (CM_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (CM_STATUS <> 'CLS')");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get approval CM counts with valid parameters")
        void shouldGetApprCmCounts() {
            // Arrange
            List<String> whoResp = Arrays.asList("CM_APPROVER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getApprCmCounts(session, whoResp);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT RE.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CM_RECORD RE") &&
                       sqlStr.contains("INNER JOIN CM_APPR APPR") &&
                       sqlStr.contains("AND RE.CM_STATUS = 'WA'");
            }));
            verify(nativeQuery).setParameterList("whoRespList", whoResp);
        }

        @Test
        @DisplayName("should get assigned to CM task counts")
        void shouldGetAssignedToCmTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("CM_TASK_USER1");

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getAssignedToCmTaskCounts(session, assignTo);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT CM_RECORD.BUSINESS_UNIT, CM_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CM_RECORD") &&
                       sqlStr.contains("INNER JOIN (SELECT DISTINCT CMSN, BUSINESS_UNIT, ASSIGN_TO FROM CM_TASK_PLAN") &&
                       sqlStr.contains("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }
    }

    @Nested
    @DisplayName("Action Item Count Tests")
    class ActionItemCountTests {

        @Test
        @DisplayName("should get action item counts for approval group")
        void shouldGetActionItemCountsForApprovalGroup() {
            // Arrange
            List<String> assignTo = Arrays.asList("APPR_GROUP1", "APPR_GROUP2");
            boolean actionItemForApprGroup = true;

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getActionItemCounts(session, assignTo, actionItemForApprGroup);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT ai.BUSINESS_UNIT, ai.ASSIGNED_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM ACTION_ITEM ai") &&
                       sqlStr.contains("INNER JOIN G_WORK_ORDERS gwo") &&
                       sqlStr.contains("WHERE ai.R_STATUS = 'A'") &&
                       sqlStr.contains("AND gwo.R_STATUS = 'A'") &&
                       sqlStr.contains("AND ai.STATUS <> 'CLS'") &&
                       sqlStr.contains("AND (ai.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM G_APPR_GROUPS");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }

        @Test
        @DisplayName("should get action item counts for individual users")
        void shouldGetActionItemCountsForIndividualUsers() {
            // Arrange
            List<String> assignTo = Arrays.asList("USER1", "USER2");
            boolean actionItemForApprGroup = false;

            // Act
            Map<String, Map<String, Integer>> result = gdashboardAssignedUsersDAO.getActionItemCounts(session, assignTo, actionItemForApprGroup);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT ai.BUSINESS_UNIT, ai.ASSIGNED_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM ACTION_ITEM ai") &&
                       sqlStr.contains("INNER JOIN G_WORK_ORDERS gwo") &&
                       sqlStr.contains("WHERE ai.R_STATUS = 'A'") &&
                       sqlStr.contains("AND gwo.R_STATUS = 'A'") &&
                       sqlStr.contains("AND ai.STATUS <> 'CLS'") &&
                       sqlStr.contains("AND (ai.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM");
            }));
            verify(nativeQuery).setParameterList("assignToList", assignTo);
        }

        @Test
        @DisplayName("should handle MSSQL collation for action item counts")
        void shouldHandleMSSQLCollationForActionItemCounts() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<String> assignTo = Arrays.asList("USER1");
            boolean actionItemForApprGroup = false;

            // Act
            gdashboardAssignedUsersDAO.getActionItemCounts(session, assignTo, actionItemForApprGroup);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COLLATE SQL_Latin1_General_Cp1_CS_AS");
            }));
        }
    }

    @Nested
    @DisplayName("Business Logic and Edge Cases Tests")
    class BusinessLogicAndEdgeCasesTests {

        @Test
        @DisplayName("should handle empty parameter lists")
        void shouldHandleEmptyParameterLists() {
            // Arrange
            List<String> emptyList = Arrays.asList();

            // Act & Assert - should not throw exceptions
            assertThatCode(() -> {
                gdashboardAssignedUsersDAO.getAssignedNcCounts(session, emptyList);
                gdashboardAssignedUsersDAO.getAssignedCaCounts(session, emptyList);
                gdashboardAssignedUsersDAO.getAssignedAmCounts(session, emptyList);
                gdashboardAssignedUsersDAO.getAssignedApqCounts(session, emptyList);
            }).doesNotThrowAnyException();
        }

        @Test
        @DisplayName("should verify business unit access control in all queries")
        void shouldVerifyBusinessUnitAccessControlInAllQueries() {
            // Arrange
            List<String> users = Arrays.asList("USER1");

            // Act
            gdashboardAssignedUsersDAO.getAssignedNcCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedCaCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedAmCounts(session, users);

            // Assert - all queries should include business unit access control
            verify(session, times(3)).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT BUSINESS_UNIT FROM AC_IDS_BUM") &&
                       sqlStr.contains("AND ALLOW_BU_ACCESS = 'T'");
            }));
        }

        @Test
        @DisplayName("should verify status filtering in assigned record queries")
        void shouldVerifyStatusFilteringInAssignedRecordQueries() {
            // Arrange
            List<String> users = Arrays.asList("USER1");

            // Act
            gdashboardAssignedUsersDAO.getAssignedNcCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedCaCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedChCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedApqCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedRskCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedFmeCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedCmCounts(session, users);

            // Assert - all should exclude VD (Void) and CLS (Closed) statuses
            verify(session, times(7)).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("'VD'") && sqlStr.contains("'CLS'") && sqlStr.contains("<>");
            }));
        }

        @Test
        @DisplayName("should verify approval status filtering in approval queries")
        void shouldVerifyApprovalStatusFilteringInApprovalQueries() {
            // Arrange
            List<String> users = Arrays.asList("APPROVER1");

            // Act
            gdashboardAssignedUsersDAO.getApprNcCounts(session, users);
            gdashboardAssignedUsersDAO.getApprCaCounts(session, users);
            gdashboardAssignedUsersDAO.getApprChCounts(session, users);
            gdashboardAssignedUsersDAO.getApprDmCounts(session, users);
            gdashboardAssignedUsersDAO.getApprAPQCounts(session, users);
            gdashboardAssignedUsersDAO.getApprRskCounts(session, users);
            gdashboardAssignedUsersDAO.getApprFmeCounts(session, users);
            gdashboardAssignedUsersDAO.getApprCmCounts(session, users);

            // Assert - all approval queries should filter for WA (Waiting Approval) status
            verify(session, times(8)).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("= 'WA'");
            }));
        }

        @Test
        @DisplayName("should verify task completion filtering in task queries")
        void shouldVerifyTaskCompletionFilteringInTaskQueries() {
            // Arrange
            List<String> users = Arrays.asList("TASK_USER1");

            // Act
            gdashboardAssignedUsersDAO.getAssignedToApqTaskCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedToRskTaskCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedToFmeTaskCounts(session, users);
            gdashboardAssignedUsersDAO.getAssignedToCmTaskCounts(session, users);

            // Assert - all task queries should filter for incomplete tasks
            verify(session, times(4)).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COMPLETED_BY IS NULL OR COMPLETED_BY = ''");
            }));
        }

        @Test
        @DisplayName("should handle null session parameter gracefully")
        void shouldHandleNullSessionParameterGracefully() {
            // Arrange
            List<String> users = Arrays.asList("USER1");

            // Act & Assert
            assertThatThrownBy(() -> 
                gdashboardAssignedUsersDAO.getAssignedNcCounts(null, users)
            ).isInstanceOf(NullPointerException.class);
        }

        @Test
        @DisplayName("should handle null user list parameter")
        void shouldHandleNullUserListParameter() {
            // Act & Assert - should not throw exceptions but may return empty results
            assertThatCode(() -> {
                gdashboardAssignedUsersDAO.getAssignedNcCounts(session, null);
                gdashboardAssignedUsersDAO.getAssignedCaCounts(session, null);
            }).doesNotThrowAnyException();
        }
    }
}