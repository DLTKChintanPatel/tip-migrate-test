//package com.tiptech.tipqaweb.controller;
//
//import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
//import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
//import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
//import jakarta.servlet.http.HttpServletRequest;
//import org.junit.AfterClass;
//import org.junit.BeforeClass;
//import org.junit.Test;
//import static org.junit.Assert.*;
//import org.junit.Ignore;
//import org.springframework.mock.web.MockHttpServletRequest;
//
///**
// *
// * @author Benjamin Holewinski<benh@tiptech.com>
// */
//@Ignore
//public class SFEQueryControllerTest {
//    
//    // <editor-fold defaultstate="collapsed" desc="My variables">
//    private String resultValue;
//    private final String expValue = "request expects a value for the following";
//    
//    private final String testGetSetup = "testGetSetup";
//    private final String testSaveUserQuery = "testSaveUserQuery";
//    private final String testDeleteUserQuery = "testDeleteUserQuery";
//    private final String testSaveMachineQuery = "testSaveMachineQuery";
//    private final String testDeleteMachineQuery = "testDeleteMachineQuery";
//    private final String testGetSavedQueries = "testGetSavedQueries";
//    
//    private final String nullRequest = "_NullRequest";
//    private final String emptyRequest = "_EmptyRequest";
//    
//    private final String testPassed = " Test Passed!";
//    private final String testFailed = " Test Failed! Message: ";
//    // </editor-fold>
//    
//    public SFEQueryControllerTest() {
//    }
//    
//    @BeforeClass
//    public static void setUpClass() {
//    }
//    
//    @AfterClass
//    public static void tearDownClass() {
//    }
//
//    /**
//     * Test of getSetup method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testGetSetup_NullRequest() {
//        try {
//            //Arrange
//            MockHttpServletRequest request = new MockHttpServletRequest();
//            request.setRemoteHost("test");
//        SFEQueryController instance = new SFEQueryController();
//        SFQuerySetupResponseDTO expResult = null;
//
//            //Act
//            SFQuerySetupResponseDTO result = instance.getSetup(request);
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testGetSetup + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetSetup + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of getSetup method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testGetSetup_EmptyRequest() {
//        try {
//            //Arrange
//            MockHttpServletRequest request = new MockHttpServletRequest();
//            request.setRemoteHost("test");
//        SFEQueryController instance = new SFEQueryController();
//        SFQuerySetupResponseDTO expResult = null;
//
//            //Act
//            SFQuerySetupResponseDTO result = instance.getSetup(request);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testGetSetup + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetSetup + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of saveUserQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testSaveUserQuery_NullRequest() {
//        try {
//            //Arrange
//            SFQuerySaveUserRequestDTO req = null;
//        SFEQueryController instance = new SFEQueryController();
//        SFQuerySaveUserResponseDTO expResult = null;
//
//            //Act
//            SFQuerySaveUserResponseDTO result = instance.saveUserQuery(req);
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testSaveUserQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testSaveUserQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of saveUserQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testSaveUserQuery_EmptyRequest() {
//        try {
//            //Arrange
//            SFQuerySaveUserRequestDTO req = new SFQuerySaveUserRequestDTO();
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQuerySaveUserResponseDTO result = instance.saveUserQuery(req);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testSaveUserQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testSaveUserQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of deleteUserQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testDeleteUserQuery_NullRequest() {
//        try {
//            //Arrange
//            SFQueryDeleteUserRequestDTO req = null;
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQueryDeleteUserResponseDTO result = instance.deleteUserQuery(req);
//            SFQueryDeleteUserResponseDTO expResult = null;
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testDeleteUserQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testDeleteUserQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of deleteUserQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testDeleteUserQuery_EmptyRequest() {
//        try {
//            //Arrange
//            SFQueryDeleteUserRequestDTO req = new SFQueryDeleteUserRequestDTO();
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQueryDeleteUserResponseDTO result = instance.deleteUserQuery(req);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testDeleteUserQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testDeleteUserQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of saveMachineQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testSaveMachineQuery_NullRequest() {
//        try {
//            //Arrange
//            SFQuerySaveMachineRequestDTO req = null;
//        HttpServletRequest request = null;
//        SFEQueryController instance = new SFEQueryController();
//        SFQuerySaveMachineResponseDTO expResult = null;
//
//            //Act
//            SFQuerySaveMachineResponseDTO result = instance.saveMachineQuery(req, request);
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testSaveMachineQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testSaveMachineQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of saveMachineQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testSaveMachineQuery_EmptyRequest() {
//        try {
//            //Arrange
//            SFQuerySaveMachineRequestDTO req = new SFQuerySaveMachineRequestDTO();
//            MockHttpServletRequest request = new MockHttpServletRequest();
//            request.setRemoteHost("test");
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQuerySaveMachineResponseDTO result = instance.saveMachineQuery(req, request);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testSaveMachineQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testSaveMachineQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of deleteMachineQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testDeleteMachineQuery_NullRequest() {
//        try {
//            //Arrange
//            SFQueryDeleteMachineRequestDTO req = null;
//        HttpServletRequest request = null;
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQueryDeleteMachineResponseDTO result = instance.deleteMachineQuery(req, request);
//            SFQueryDeleteMachineResponseDTO expResult = null;
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testDeleteMachineQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testDeleteMachineQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of deleteMachineQuery method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testDeleteMachineQuery_EmptyRequest() {
//        try {
//            //Arrange
//            SFQueryDeleteMachineRequestDTO req = new SFQueryDeleteMachineRequestDTO();
//        HttpServletRequest request = null;
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQueryDeleteMachineResponseDTO result = instance.deleteMachineQuery(req, request);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testDeleteMachineQuery + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testDeleteMachineQuery + emptyRequest + testFailed + e);
//        }
//    }
//
//    /**
//     * Test of getSavedQueries method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testGetSavedQueries_NullRequest() {
//        try {
//            //Arrange
//            MockHttpServletRequest request = new MockHttpServletRequest();
//            request.setRemoteHost("test");
//        SFEQueryController instance = new SFEQueryController();
//        SFQueryGetSavedResponseDTO expResult = null;
//
//            //Act
//            SFQueryGetSavedResponseDTO result = instance.getSavedQueries(request);
//
//            //Assert
//            assertEquals(expResult, result);
//            System.out.println(testGetSavedQueries + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetSavedQueries + emptyRequest + testFailed + e);
//        }
//    }
//    
//    /**
//     * Test of getSavedQueries method, of class SFEQueryController.
//     */
//    @Ignore
//    @Test
//    public void testGetSavedQueries_EmptyRequest() {
//        try {
//            //Arrange
//            MockHttpServletRequest request = new MockHttpServletRequest();
//            request.setRemoteHost("test");
//        SFEQueryController instance = new SFEQueryController();
//
//            //Act
//            SFQueryGetSavedResponseDTO result = instance.getSavedQueries(request);
//            resultValue = result.getMessage();
//
//            //Assert
//            assertTrue(resultValue.contains(expValue));
//            System.out.println(testGetSavedQueries + emptyRequest + testPassed);
//        } catch (AssertionError e) {
//            fail(testGetSavedQueries + emptyRequest + testFailed + e);
//        }
//    }
//    
//}
