package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardAssignedUsersDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.dto.DashboardActionCountDTO;
import com.tiptech.tipqaservices.dto.DashboardCountRequestDTO;
import com.tiptech.tipqaservices.dto.DashboardCountResponseDTO;
import jakarta.persistence.Tuple;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.junit.Before;
import org.junit.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.*;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

public class DashboardServiceTest {

    @Mock
    private SessionFactory sessionFactory;

    @Mock
    private AccessControlDAO accessControlDAO;

    @Mock
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Mock
    private GDashboardAssignedUsersDAO gDashboardAssignedUsersDAO;

    @InjectMocks
    private DashboardService dashboardService;

    @Mock
    private Session mockSession;

    @Before
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        when(sessionFactory.getCurrentSession()).thenReturn(mockSession);
    }

    @Test
    public void testGetActionCounts_shouldAggregateCountsFromMultipleDataSources() {
        // Arrange
        DashboardCountRequestDTO request = new DashboardCountRequestDTO();
        request.setLoginid("testUser");
        request.setBusinessUnit("BU1");
        request.setViewSupervised(true);

        List<String> supervisedLogins = Arrays.asList("testUser", "user2");
        List<AcIds> users = Arrays.asList(
                createAcIds("testUser", "Test User"),
                createAcIds("user2", "User Two")
        );
        List<AcIdsBum> acIdsBums = Arrays.asList(
                createAcIdsBum("BU1", "testUser", "T"),
                createAcIdsBum("BU2", "testUser", "T"),
                createAcIdsBum("BU1", "user2", "T")
        );

        // Set up mock responses for various DAO calls
        when(accessControlDAO.getSupervisedLogins(any(Session.class), eq("testUser"))).thenReturn(supervisedLogins);
        when(accessControlDAO.getLoginIdRecords(any(Session.class), eq(supervisedLogins))).thenReturn(users);
        when(accessControlDAO.getAcidsBum(supervisedLogins)).thenReturn(acIdsBums);

        // Manufacturing plan counts
        List<Tuple> approvalListForPlan = new ArrayList<>();
        Tuple planTuple = mock(Tuple.class);
        when(planTuple.get("businessUnit", String.class)).thenReturn("BU1");
        when(planTuple.get("loginId", String.class)).thenReturn("testUser");
        when(planTuple.get("planCount", Number.class)).thenReturn(5);
        approvalListForPlan.add(planTuple);
        when(manufacturingPlanDAO.getManufacturingPlanForDashBoard(supervisedLogins)).thenReturn(approvalListForPlan);

        // Work order counts
        List<Tuple> approvalListForWorkOrder = new ArrayList<>();
        Tuple woTuple = mock(Tuple.class);
        when(woTuple.get("businessUnit", String.class)).thenReturn("BU1");
        when(woTuple.get("loginId", String.class)).thenReturn("testUser");
        when(woTuple.get("woCount", Number.class)).thenReturn(3);
        approvalListForWorkOrder.add(woTuple);
        when(manufacturingPlanDAO.getGPlanApprovalList(supervisedLogins)).thenReturn(approvalListForWorkOrder);

        // NC assigned counts
        Map<String, Map<String, Integer>> ncAssignedMap = new HashMap<>();
        Map<String, Integer> ncUserMap = new HashMap<>();
        ncUserMap.put("testUser", 4);
        ncAssignedMap.put("BU1", ncUserMap);
        when(gDashboardAssignedUsersDAO.getAssignedNcCounts(any(Session.class), eq(supervisedLogins))).thenReturn(ncAssignedMap);

        // NC approval counts
        Map<String, Map<String, Integer>> ncApprMap = new HashMap<>();
        Map<String, Integer> ncApprUserMap = new HashMap<>();
        ncApprUserMap.put("testUser", 2);
        ncApprMap.put("BU1", ncApprUserMap);
        when(gDashboardAssignedUsersDAO.getApprNcCounts(any(Session.class), eq(supervisedLogins))).thenReturn(ncApprMap);

        // CA assigned counts
        Map<String, Map<String, Integer>> caAssignedMap = new HashMap<>();
        Map<String, Integer> caUserMap = new HashMap<>();
        caUserMap.put("user2", 7);
        caAssignedMap.put("BU1", caUserMap);
        when(gDashboardAssignedUsersDAO.getAssignedCaCounts(any(Session.class), eq(supervisedLogins))).thenReturn(caAssignedMap);

        // Mock other method calls to return empty maps
        when(gDashboardAssignedUsersDAO.getAssignedToNcTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprCaCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedToCaTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedChCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprChCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedAmCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedDmCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprDmCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedToDMTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedApqCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprAPQCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedToApqTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedRskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprRskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedToRskTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedFmeCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprFmeCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedToFmeTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedCmCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getApprCmCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getAssignedToCmTaskCounts(any(Session.class), any())).thenReturn(Collections.emptyMap());
        when(gDashboardAssignedUsersDAO.getActionItemCounts(any(Session.class), any(), anyBoolean())).thenReturn(Collections.emptyMap());

        // Act
        DashboardCountResponseDTO response = dashboardService.getActionCounts(request);

        // Assert
        assertNotNull(response);
        List<DashboardActionCountDTO> resultList = response.getDashboardAssignedToCountList();
        assertNotNull(resultList);

        // Find the testUser entry by loginid instead of assuming it's the first in the list
        DashboardActionCountDTO testUserDto = resultList.stream()
                .filter(dto -> "testUser".equals(dto.getLoginid()) && "BU1".equals(dto.getBusinessUnit()))
                .findFirst()
                .orElse(null);
        
        assertNotNull("testUser entry should be in the result list", testUserDto);
        assertEquals("BU1", testUserDto.getBusinessUnit());
        assertEquals("testUser", testUserDto.getLoginid());
        assertEquals("Test User", testUserDto.getName());
        assertEquals(5, testUserDto.getManufacturingPlanCount());
        assertEquals(3, testUserDto.getWorkOrderCount());
        assertEquals(4, testUserDto.getNcAssignedCount());
        assertEquals(2, testUserDto.getNcApprCount());

        // Check if user2's counts are also correctly aggregated
        DashboardActionCountDTO user2Dto = resultList.stream()
                .filter(dto -> "user2".equals(dto.getLoginid()) && "BU1".equals(dto.getBusinessUnit()))
                .findFirst()
                .orElse(null);
        assertNotNull("user2 entry should be in the result list", user2Dto);
        assertEquals("User Two", user2Dto.getName());
        assertEquals(7, user2Dto.getCaAssignedCount());

        // Verify all DAOs were called with correct parameters
        verify(accessControlDAO).getSupervisedLogins(any(Session.class), eq("testUser"));
        verify(accessControlDAO).getLoginIdRecords(any(Session.class), eq(supervisedLogins));
        verify(manufacturingPlanDAO).getManufacturingPlanForDashBoard(supervisedLogins);
        verify(manufacturingPlanDAO).getGPlanApprovalList(supervisedLogins);
        verify(gDashboardAssignedUsersDAO).getAssignedNcCounts(any(Session.class), eq(supervisedLogins));
        verify(gDashboardAssignedUsersDAO).getApprNcCounts(any(Session.class), eq(supervisedLogins));
        verify(gDashboardAssignedUsersDAO).getAssignedCaCounts(any(Session.class), eq(supervisedLogins));
    }

    @Test
    public void testGetActionCountsAggregatesAcrossBusinessUnits() {
        // Mock data
        DashboardCountRequestDTO request = new DashboardCountRequestDTO();
        request.setLoginid("testUser");
        request.setBusinessUnit("BU1");
        request.setViewSupervised(false);

        // Setup mocks
        List<AcIds> users = new ArrayList<>();
        AcIds user = new AcIds();
        user.setLoginid("testUser");
        user.setFirstname("Test User");
        users.add(user);

        List<String> logins = Collections.singletonList("testUser");
        when(accessControlDAO.getLoginIdRecords(mockSession, logins)).thenReturn(users);

        List<AcIdsBum> acIdsBums = new ArrayList<>();
        AcIdsBum bum1 = new AcIdsBum();
        bum1.setBusinessUnit("BU1");
        bum1.setLoginid("testUser");
        bum1.setAllowBuAccess("T");
        AcIdsBum bum2 = new AcIdsBum();
        bum2.setBusinessUnit("BU2");
        bum2.setLoginid("testUser");
        bum2.setAllowBuAccess("T");
        acIdsBums.add(bum1);
        acIdsBums.add(bum2);
        when(accessControlDAO.getAcidsBum(logins)).thenReturn(acIdsBums);

        // Mock data for manufacturing plans
        List<Tuple> planData = new ArrayList<>();
        Tuple planTuple1 = mock(Tuple.class);
        when(planTuple1.get("businessUnit", String.class)).thenReturn("BU1");
        when(planTuple1.get("loginId", String.class)).thenReturn("testUser");
        when(planTuple1.get("planCount", Number.class)).thenReturn(5);
        planData.add(planTuple1);

        Tuple planTuple2 = mock(Tuple.class);
        when(planTuple2.get("businessUnit", String.class)).thenReturn("BU2");
        when(planTuple2.get("loginId", String.class)).thenReturn("testUser");
        when(planTuple2.get("planCount", Number.class)).thenReturn(3);
        planData.add(planTuple2);

        when(manufacturingPlanDAO.getManufacturingPlanForDashBoard(logins)).thenReturn(planData);

        // Mock empty work order data
        when(manufacturingPlanDAO.getGPlanApprovalList(logins)).thenReturn(new ArrayList<>());

        // Mock NC data for multiple business units
        Map<String, Map<String, Integer>> ncAssignedMap = new HashMap<>();
        Map<String, Integer> bu1Map = new HashMap<>();
        bu1Map.put("testUser", 2);
        Map<String, Integer> bu2Map = new HashMap<>();
        bu2Map.put("testUser", 3);
        ncAssignedMap.put("BU1", bu1Map);
        ncAssignedMap.put("BU2", bu2Map);
        
        when(gDashboardAssignedUsersDAO.getAssignedNcCounts(mockSession, logins)).thenReturn(ncAssignedMap);
        
        // Mock
    }

    /**
     * Helper method to create AcIds test objects
     */
    private AcIds createAcIds(String loginId, String fullName) {
        AcIds acIds = new AcIds();
        acIds.setLoginid(loginId);
        acIds.setFirstname(fullName);
        return acIds;
    }

    /**
     * Helper method to create AcIdsBum test objects
     */
    private AcIdsBum createAcIdsBum(String businessUnit, String loginId, String allowBuAccess) {
        AcIdsBum acIdsBum = new AcIdsBum();
        acIdsBum.setBusinessUnit(businessUnit);
        acIdsBum.setLoginid(loginId);
        acIdsBum.setAllowBuAccess(allowBuAccess);
        return acIdsBum;
    }
}