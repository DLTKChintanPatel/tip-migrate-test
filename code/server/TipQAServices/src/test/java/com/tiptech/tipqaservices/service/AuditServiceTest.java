package com.tiptech.tipqaservices.service;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.junit.Before;
import org.junit.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.ViewableAuditTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.UserInfo;

public class AuditServiceTest {

    @Mock
    private AuditDAO auditDAO;
    
    @Mock
    private SecurityDAO securityDAO;
    
    @Mock
    private BusinessUnitService businessUnitService;
    
    @Mock
    private UserInfo userInfo;
    
    @InjectMocks
    private AuditService auditService;
    
    private ViewableAuditTypeListRequestDTO mockRequest;
    private List<String> mockBusinessUnits;
    private List<String> mockAmTypesToView;
    private List<AmType> mockAuditTypes;
    private List<String> mockSecurityGroups;
    private Map<String, List<String>> mockAllowDenyMap;

    @Before
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        setupMockData();
    }

    private void setupMockData() {
        mockRequest = new ViewableAuditTypeListRequestDTO();
        mockRequest.setBusinessUnit("BU001");
        mockRequest.setQueryLbu(false);
        mockRequest.setAuditTypeCode("AT001");
        mockRequest.setTypeDesc("Test Audit Type");

        mockBusinessUnits = new ArrayList<>();
        mockBusinessUnits.add("BU001");
        mockBusinessUnits.add("BU002");

        mockAmTypesToView = new ArrayList<>();
        mockAmTypesToView.add("AT001");
        mockAmTypesToView.add("AT002");

        mockSecurityGroups = new ArrayList<>();
        mockSecurityGroups.add("SG001");

        mockAllowDenyMap = new HashMap<>();

        mockAuditTypes = new ArrayList<>();
        AmType amType1 = new AmType();
        amType1.setAuditTypeCode("AT001");
        amType1.setTypeDesc("Test Audit Type 1");
        
        AmType amType2 = new AmType();
        amType2.setAuditTypeCode("AT002");
        amType2.setTypeDesc("Test Audit Type 2");
        
        mockAuditTypes.add(amType1);
        mockAuditTypes.add(amType2);
    }

    @Test
    public void testGetAvailableAmTypeForView_WithValidRequest() throws Exception {
        try {
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(mockAmTypesToView);
            when(auditDAO.getAmTypeForViewing(mockBusinessUnits, mockAmTypesToView, "AT001", "Test Audit Type"))
                .thenReturn(mockAuditTypes);

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            assertNotNull("AmTypes list should not be null", result.getAmTypes());
            assertEquals("Should return 2 audit types", 2, result.getAmTypes().size());
            assertEquals("First audit type code should match", "AT001", result.getAmTypes().get(0).getAuditTypeCode());
            assertEquals("Second audit type code should match", "AT002", result.getAmTypes().get(1).getAuditTypeCode());
            
            verify(userInfo).getAllowDenyMap();
            verify(businessUnitService).getBusinessUnitList("BU001");
            verify(securityDAO).getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups);
            verify(auditDAO).getAmTypeForViewing(mockBusinessUnits, mockAmTypesToView, "AT001", "Test Audit Type");

            System.out.println("testGetAvailableAmTypeForView_WithValidRequest: PASSED");
        } catch (AssertionError e) {
            fail("testGetAvailableAmTypeForView_WithValidRequest: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_WithQueryLbu() throws Exception {
        try {
            mockRequest.setQueryLbu(true);
            
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getChildParentBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(mockAmTypesToView);
            when(auditDAO.getAmTypeForViewing(mockBusinessUnits, mockAmTypesToView, "AT001", "Test Audit Type"))
                .thenReturn(mockAuditTypes);

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            verify(businessUnitService).getChildParentBusinessUnitList("BU001");

            System.out.println("testGetAvailableAmTypeForView_WithQueryLbu: PASSED");
        } catch (AssertionError e) {
            fail("testGetAvailableAmTypeForView_WithQueryLbu: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_WithNullBusinessUnit() throws Exception {
        try {
            mockRequest.setBusinessUnit(null);
            
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(mockAmTypesToView);
            when(auditDAO.getAmTypeForViewing(mockBusinessUnits, mockAmTypesToView, "AT001", "Test Audit Type"))
                .thenReturn(mockAuditTypes);

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            verify(businessUnitService).getBusinessUnitList("BU001");

            System.out.println("testGetAvailableAmTypeForView_WithNullBusinessUnit: PASSED");
        } catch (AssertionError e) {
            fail("testGetAvailableAmTypeForView_WithNullBusinessUnit: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_WithEmptyAmTypesToView() {
        try {
            List<String> emptyAmTypesToView = new ArrayList<>();
            
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(emptyAmTypesToView);

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            assertNotNull("AmTypes list should not be null", result.getAmTypes());
            assertEquals("Should return empty list when no types to view", 0, result.getAmTypes().size());
            
            verify(auditDAO, never()).getAmTypeForViewing(any(), any(), any(), any());

            System.out.println("testGetAvailableAmTypeForView_WithEmptyAmTypesToView: PASSED");
        } catch (Exception e) {
            fail("testGetAvailableAmTypeForView_WithEmptyAmTypesToView: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_WithNullAmTypesToView() {
        try {
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(null);

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            assertNotNull("AmTypes list should not be null", result.getAmTypes());
            assertEquals("Should return empty list when types to view is null", 0, result.getAmTypes().size());
            
            verify(auditDAO, never()).getAmTypeForViewing(any(), any(), any(), any());

            System.out.println("testGetAvailableAmTypeForView_WithNullAmTypesToView: PASSED");
        } catch (Exception e) {
            fail("testGetAvailableAmTypeForView_WithNullAmTypesToView: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_WithEmptyAuditTypes() throws Exception {
        try {
            List<AmType> emptyAuditTypes = new ArrayList<>();
            
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(mockAmTypesToView);
            when(auditDAO.getAmTypeForViewing(mockBusinessUnits, mockAmTypesToView, "AT001", "Test Audit Type"))
                .thenReturn(emptyAuditTypes);

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            assertNotNull("AmTypes list should not be null", result.getAmTypes());
            assertEquals("Should return empty list when no audit types found", 0, result.getAmTypes().size());

            System.out.println("testGetAvailableAmTypeForView_WithEmptyAuditTypes: PASSED");
        } catch (AssertionError e) {
            fail("testGetAvailableAmTypeForView_WithEmptyAuditTypes: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_WithException() {
        try {
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenThrow(new RuntimeException("Database connection error"));

            AmTypeListResponseDTO result = auditService.getAvailableAmTypeForView(mockRequest);

            assertNotNull("Result should not be null", result);
            assertNotNull("Error message should be set", result.getMessage());
            assertEquals("Error message should match exception", "Database connection error", result.getMessage());

            System.out.println("testGetAvailableAmTypeForView_WithException: PASSED");
        } catch (AssertionError e) {
            fail("testGetAvailableAmTypeForView_WithException: FAILED - " + e.getMessage());
        }
    }

    @Test
    public void testGetAvailableAmTypeForView_VerifyAllowDenyMapUpdate() throws Exception {
        try {
            when(userInfo.getBusinessUnit()).thenReturn("BU001");
            when(userInfo.getSecurityGroups()).thenReturn(mockSecurityGroups);
            when(userInfo.getAllowDenyMap()).thenReturn(mockAllowDenyMap);
            
            when(businessUnitService.getBusinessUnitList("BU001")).thenReturn(mockBusinessUnits);
            when(securityDAO.getUserAMTypesView("BU001", mockBusinessUnits, mockSecurityGroups))
                .thenReturn(mockAmTypesToView);
            when(auditDAO.getAmTypeForViewing(mockBusinessUnits, mockAmTypesToView, "AT001", "Test Audit Type"))
                .thenReturn(mockAuditTypes);

            auditService.getAvailableAmTypeForView(mockRequest);

            assertTrue("AllowDenyMap should contain AMTypesView key", mockAllowDenyMap.containsKey("AMTypesView"));
            assertEquals("AMTypesView should contain the correct list", mockAmTypesToView, mockAllowDenyMap.get("AMTypesView"));

            System.out.println("testGetAvailableAmTypeForView_VerifyAllowDenyMapUpdate: PASSED");
        } catch (AssertionError e) {
            fail("testGetAvailableAmTypeForView_VerifyAllowDenyMapUpdate: FAILED - " + e.getMessage());
        }
    }
}