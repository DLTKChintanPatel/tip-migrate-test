package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.junit.jupiter.api.AfterEach;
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

@DisplayName("GDashboardApprovalGroupUsersDAO Count Methods Tests")
@SuppressWarnings({"unchecked", "rawtypes"})
class GDashboardApprovalGroupUsersDAOTest extends BaseDAOTest {

    @Mock
    private NativeQuery<Object> nativeQuery;

    @InjectMocks
    private GDashboardApprovalGroupUsersDAO gdashboardApprovalGroupUsersDAO;

    @BeforeEach
    void setUp() {
        // Initialize ConnectionStats.USED_DATABASE to prevent NullPointerException
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;

        lenient().when(session.createNativeQuery(anyString())).thenReturn((NativeQuery) nativeQuery);
        lenient().when(nativeQuery.setParameter(anyString(), any())).thenReturn(nativeQuery);
        lenient().when(nativeQuery.setParameterList(anyString(), any(List.class))).thenReturn(nativeQuery);
        lenient().when(nativeQuery.list()).thenReturn(Arrays.asList());
    }

    @AfterEach
    void tearDown() {
        // Reset ConnectionStats to ORACLE to prevent test pollution
        ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.ORACLE;
    }

    @Nested
    @DisplayName("NC (Non-Conformance) Count Tests")
    class NonConformanceCountTests {

        @Test
        @DisplayName("should get approval group NC counts with valid parameters")
        void shouldGetApprovalGroupNCCounts() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1", "APPROVER2");
            String businessUnit = "TEST_BU";
            List<String> ncTypes = Arrays.asList("TYPE1", "TYPE2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "APPROVER1", 5},
                new Object[]{"TEST_BU", "APPROVER2", 3}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(
                session, approvers, businessUnit, ncTypes);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM NONCONFORM N") &&
                       sqlStr.contains("INNER JOIN NC_APPR APPR") &&
                       sqlStr.contains("WHERE APPR.PRESP") &&
                       sqlStr.contains("IN ( :approvers )") &&
                       sqlStr.contains("AND N.NC_TYPE IN ( :typeList )") &&
                       sqlStr.contains("AND N.NC_STATUS = 'WA'") &&
                       sqlStr.contains("GROUP BY N.BUSINESS_UNIT, APPR.PRESP");
            }));
            verify(nativeQuery).setParameterList("approvers", approvers);
            verify(nativeQuery).setParameter("bu", businessUnit);
            verify(nativeQuery).setParameterList("typeList", ncTypes);
        }

        @Test
        @DisplayName("should return empty map when ncTypes is null")
        void shouldReturnEmptyMapWhenNcTypesIsNull() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> ncTypes = null;

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(
                session, approvers, businessUnit, ncTypes);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(session, never()).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should return empty map when ncTypes is empty")
        void shouldReturnEmptyMapWhenNcTypesIsEmpty() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> ncTypes = Arrays.asList();

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(
                session, approvers, businessUnit, ncTypes);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(session, never()).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should handle MSSQL database collation")
        void shouldHandleMSSQLDatabaseCollation() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> ncTypes = Arrays.asList("TYPE1");

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(session, approvers, businessUnit, ncTypes);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COLLATE SQL_Latin1_General_Cp1_CS_AS");
            }));
        }
    }

    @Nested
    @DisplayName("NC Task Count Tests")
    class NcTaskCountTests {

        @Test
        @DisplayName("should get approval group NC task counts")
        void shouldGetApprovalGroupNcTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("USER1", "USER2");
            String businessUnit = "TEST_BU";
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "USER1", 10},
                new Object[]{"TEST_BU", "USER2", 8}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupNcTaskCounts(
                session, assignTo, businessUnit);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM NONCONFORM") &&
                       sqlStr.contains("INNER JOIN NC_TASK_PLAN") &&
                       sqlStr.contains("WHERE NC_TASK_PLAN.ASSIGN_TO") &&
                       sqlStr.contains("IN ( :logs )") &&
                       sqlStr.contains("GROUP BY NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO");
            }));
            verify(nativeQuery).setParameterList("logs", assignTo);
            verify(nativeQuery).setParameter("bu", businessUnit);
        }

        @Test
        @DisplayName("should handle MSSQL collation for NC task counts")
        void shouldHandleMSSQLCollationForNcTaskCounts() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<String> assignTo = Arrays.asList("USER1");
            String businessUnit = "TEST_BU";

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupNcTaskCounts(session, assignTo, businessUnit);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COLLATE SQL_Latin1_General_Cp1_CS_AS");
            }));
        }
    }

    @Nested
    @DisplayName("CA (Corrective Action) Count Tests")
    class CorrectiveActionCountTests {

        @Test
        @DisplayName("should get approval group CA counts with valid parameters")
        void shouldGetApprovalGroupCaCounts() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1", "APPROVER2");
            String businessUnit = "TEST_BU";
            List<String> caTypes = Arrays.asList("CA_TYPE1", "CA_TYPE2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "APPROVER1", 7},
                new Object[]{"TEST_BU", "APPROVER2", 4}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupCaCounts(
                session, approvers, businessUnit, caTypes);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CORRECT N") &&
                       sqlStr.contains("INNER JOIN CA_APPR APPR") &&
                       sqlStr.contains("WHERE APPR.PRESP") &&
                       sqlStr.contains("IN ( :approvers )") &&
                       sqlStr.contains("AND N.CA_TYPE IN ( :typeList )") &&
                       sqlStr.contains("AND N.CA_STATUS = 'WA'") &&
                       sqlStr.contains("GROUP BY N.BUSINESS_UNIT, APPR.PRESP");
            }));
            verify(nativeQuery).setParameterList("approvers", approvers);
            verify(nativeQuery).setParameter("bu", businessUnit);
            verify(nativeQuery).setParameterList("typeList", caTypes);
        }

        @Test
        @DisplayName("should return empty map when caTypes is null for CA counts")
        void shouldReturnEmptyMapWhenCaTypesIsNull() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> caTypes = null;

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupCaCounts(
                session, approvers, businessUnit, caTypes);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(session, never()).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should return empty map when caTypes is empty for CA counts")
        void shouldReturnEmptyMapWhenCaTypesIsEmpty() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> caTypes = Arrays.asList();

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupCaCounts(
                session, approvers, businessUnit, caTypes);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(session, never()).createNativeQuery(anyString());
        }
    }

    @Nested
    @DisplayName("CA Assigned Count Tests")
    class CaAssignedCountTests {

        @Test
        @DisplayName("should get approval group CA assigned counts with valid parameters")
        void shouldGetApprovalGroupCaAssignedCounts() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1", "APPROVER2");
            String businessUnit = "TEST_BU";
            List<String> caTypes = Arrays.asList("CA_TYPE1", "CA_TYPE2");
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "APPROVER1", 12},
                new Object[]{"TEST_BU", "APPROVER2", 9}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupCaAssignedCounts(
                session, approvers, businessUnit, caTypes);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT C.BUSINESS_UNIT, C.CA_WHO_RESP, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM CORRECT C") &&
                       sqlStr.contains("WHERE C.CA_WHO_RESP") &&
                       sqlStr.contains("IN ( :approvers )") &&
                       sqlStr.contains("AND C.CA_TYPE IN ( :typeList )") &&
                       sqlStr.contains("AND (C.CA_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (C.CA_STATUS <> 'CLS')") &&
                       sqlStr.contains("GROUP BY C.BUSINESS_UNIT, C.CA_WHO_RESP");
            }));
            verify(nativeQuery).setParameterList("approvers", approvers);
            verify(nativeQuery).setParameter("bu", businessUnit);
            verify(nativeQuery).setParameterList("typeList", caTypes);
        }

        @Test
        @DisplayName("should return empty map when caTypes is null for CA assigned counts")
        void shouldReturnEmptyMapWhenCaTypesIsNullForAssigned() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> caTypes = null;

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupCaAssignedCounts(
                session, approvers, businessUnit, caTypes);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
            verify(session, never()).createNativeQuery(anyString());
        }

        @Test
        @DisplayName("should handle MSSQL collation for CA assigned counts")
        void shouldHandleMSSQLCollationForCaAssignedCounts() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> caTypes = Arrays.asList("CA_TYPE1");

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupCaAssignedCounts(session, approvers, businessUnit, caTypes);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COLLATE SQL_Latin1_General_Cp1_CS_AS");
            }));
        }
    }

    @Nested
    @DisplayName("APQ Task Count Tests")
    class ApqTaskCountTests {

        @Test
        @DisplayName("should get approval group APQ task counts")
        void shouldGetApprovalGroupApqTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList("USER1", "USER2");
            String businessUnit = "TEST_BU";
            
            List mockResults = Arrays.asList(
                new Object[]{"TEST_BU", "USER1", 15},
                new Object[]{"TEST_BU", "USER2", 11}
            );
            when(nativeQuery.list()).thenReturn(mockResults);

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupApqTaskCounts(
                session, assignTo, businessUnit);

            // Assert
            assertThat(result).isNotNull();
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("SELECT APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT") &&
                       sqlStr.contains("FROM APQ_RECORD") &&
                       sqlStr.contains("INNER JOIN") &&
                       sqlStr.contains("APQ_TASK_PLAN") &&
                       sqlStr.contains("WHERE APQ_TASK_PLAN.ASSIGN_TO") &&
                       sqlStr.contains("IN ( :logs )") &&
                       sqlStr.contains("GROUP BY APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO");
            }));
            verify(nativeQuery).setParameterList("logs", assignTo);
            verify(nativeQuery).setParameter("bu", businessUnit);
        }

        @Test
        @DisplayName("should handle MSSQL collation for APQ task counts")
        void shouldHandleMSSQLCollationForApqTaskCounts() {
            // Arrange
            ConnectionStats.USED_DATABASE = ConnectionStats.SUPPORTED_DATABASES.MSSQL;
            List<String> assignTo = Arrays.asList("USER1");
            String businessUnit = "TEST_BU";

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupApqTaskCounts(session, assignTo, businessUnit);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("COLLATE SQL_Latin1_General_Cp1_CS_AS");
            }));
        }

        @Test
        @DisplayName("should handle empty assignTo list for APQ task counts")
        void shouldHandleEmptyAssignToListForApqTaskCounts() {
            // Arrange
            List<String> assignTo = Arrays.asList();
            String businessUnit = "TEST_BU";

            // Act
            Map<String, Map<String, Integer>> result = gdashboardApprovalGroupUsersDAO.getApprovalGroupApqTaskCounts(
                session, assignTo, businessUnit);

            // Assert
            assertThat(result).isNotNull();
            // Method should still execute query even with empty list
            verify(session).createNativeQuery(anyString());
            verify(nativeQuery).setParameterList("logs", assignTo);
        }
    }

    @Nested
    @DisplayName("SQL String Building Tests")
    class SqlStringBuildingTests {

        @Test
        @DisplayName("should build NC count SQL with proper table references")
        void shouldBuildNcCountSqlWithProperTableReferences() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> ncTypes = Arrays.asList("TYPE1");

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(session, approvers, businessUnit, ncTypes);

            // Assert - Verify SQL contains expected table references
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("FROM NONCONFORM N") &&
                       sqlStr.contains("INNER JOIN NC_APPR APPR") &&
                       sqlStr.contains("FROM NC_APPR APPR2");
            }));
        }

        @Test
        @DisplayName("should build CA count SQL with proper table references")
        void shouldBuildCaCountSqlWithProperTableReferences() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> caTypes = Arrays.asList("CA_TYPE1");

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupCaCounts(session, approvers, businessUnit, caTypes);

            // Assert - Verify SQL contains expected table references
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("FROM CORRECT N") &&
                       sqlStr.contains("INNER JOIN CA_APPR APPR") &&
                       sqlStr.contains("FROM CA_APPR APPR2");
            }));
        }

        @Test
        @DisplayName("should build task count SQL with proper table references")
        void shouldBuildTaskCountSqlWithProperTableReferences() {
            // Arrange
            List<String> assignTo = Arrays.asList("USER1");
            String businessUnit = "TEST_BU";

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupNcTaskCounts(session, assignTo, businessUnit);

            // Assert - Verify SQL contains expected table references
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("FROM NONCONFORM") &&
                       sqlStr.contains("INNER JOIN NC_TASK_PLAN");
            }));
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("should verify NC counts query filters for waiting approval status")
        void shouldVerifyNcCountsQueryFiltersForWaitingApproval() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> ncTypes = Arrays.asList("TYPE1");

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupNCCounts(session, approvers, businessUnit, ncTypes);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("AND N.NC_STATUS = 'WA'") &&
                       sqlStr.contains("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '')") &&
                       sqlStr.contains("AND APPR.REVISION = (SELECT MAX(REVISION)");
            }));
        }

        @Test
        @DisplayName("should verify CA counts query filters for waiting approval status")
        void shouldVerifyCaCountsQueryFiltersForWaitingApproval() {
            // Arrange
            List<String> approvers = Arrays.asList("APPROVER1");
            String businessUnit = "TEST_BU";
            List<String> caTypes = Arrays.asList("CA_TYPE1");

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupCaCounts(session, approvers, businessUnit, caTypes);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("AND N.CA_STATUS = 'WA'") &&
                       sqlStr.contains("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '')") &&
                       sqlStr.contains("AND APPR.REVISION = (SELECT MAX(REVISION)");
            }));
        }

        @Test
        @DisplayName("should verify task counts query filters for incomplete tasks")
        void shouldVerifyTaskCountsQueryFiltersForIncompleteTasks() {
            // Arrange
            List<String> assignTo = Arrays.asList("USER1");
            String businessUnit = "TEST_BU";

            // Act
            gdashboardApprovalGroupUsersDAO.getApprovalGroupNcTaskCounts(session, assignTo, businessUnit);

            // Assert
            verify(session).createNativeQuery(argThat(sql -> {
                String sqlStr = sql.toString();
                return sqlStr.contains("AND (NC_TASK_PLAN.TASK_COMPLETE = 'F')") &&
                       sqlStr.contains("AND (NONCONFORM.NC_STATUS <> 'VD')") &&
                       sqlStr.contains("AND (NONCONFORM.NC_STATUS <> 'CLS')");
            }));
        }
    }
}