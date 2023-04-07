// LINT_TAG 46569F86A67FF0588E8455F1C520455EA9832A4B874E6990F16F7716E3CA8941
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.QueryDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.QueryDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedRequestDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class QueryControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetQuerySetup = "testGetQuerySetup";
    private final String testGetUserSavedQueries = "testGetUserSavedQueries";
    private final String testSaveUserQuery = "testSaveUserQuery";
    private final String testDeleteUserQuery = "testDeleteUserQuery";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";

    // </editor-fold>
    public QueryControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getQuerySetup method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testGetQuerySetup() {
        try {
            //Arrange
            QuerySetupRequestDTO req = null;
            QueryController instance = new QueryController();
            QuerySetupResponseDTO expResult = null;

            //Act
            QuerySetupResponseDTO result = instance.getQuerySetup(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetQuerySetup + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetQuerySetup + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getQuerySetup method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testGetQuerySetup_EmptyRequest() {
        try {
            //Arrange
            QuerySetupRequestDTO req = new QuerySetupRequestDTO();
            QueryController instance = new QueryController();

            //Act
            QuerySetupResponseDTO result = instance.getQuerySetup(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetQuerySetup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetQuerySetup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getUserSavedQueries method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testGetUserSavedQueries() {
        try {
            //Arrange
            QueryUserSavedRequestDTO req = null;
            QueryController instance = new QueryController();
            QueryUserSavedResponseDTO expResult = null;

            //Act
            QueryUserSavedResponseDTO result = instance.getUserSavedQueries(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetUserSavedQueries + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserSavedQueries + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getUserSavedQueries method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testGetUserSavedQueries_EmptyRequest() {
        try {
            //Arrange
            QueryUserSavedRequestDTO req = new QueryUserSavedRequestDTO();
            QueryController instance = new QueryController();

            //Act
            QueryUserSavedResponseDTO result = instance.getUserSavedQueries(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetUserSavedQueries + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetUserSavedQueries + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUserQuery method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testSaveUserQuery() {
        try {
            //Arrange
            QuerySaveRequestDTO req = null;
            QueryController instance = new QueryController();
            QuerySaveResponseDTO expResult = null;

            //Act
            QuerySaveResponseDTO result = instance.saveUserQuery(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveUserQuery + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUserQuery + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of saveUserQuery method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testSaveUserQuery_EmptyRequest() {
        try {
            //Arrange
            QuerySaveRequestDTO req = new QuerySaveRequestDTO();
            QueryController instance = new QueryController();

            //Act
            QuerySaveResponseDTO result = instance.saveUserQuery(req);
            

            //Assert
            assertNotNull(result);
            System.out.println(testSaveUserQuery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveUserQuery + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteUserQuery method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testDeleteUserQuery() {
        try {
            //Arrange
            QueryDeleteRequestDTO req = null;
            QueryController instance = new QueryController();
            QueryDeleteResponseDTO expResult = null;

            //Act
            QueryDeleteResponseDTO result = instance.deleteUserQuery(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteUserQuery + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteUserQuery + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteUserQuery method, of class QueryController.
     */
    //@Ignore
    @Test
    public void testDeleteUserQuery_EmptyRequest() {
        try {
            //Arrange
            QueryDeleteRequestDTO req = new QueryDeleteRequestDTO();
            QueryController instance = new QueryController();

            //Act
            QueryDeleteResponseDTO result = instance.deleteUserQuery(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteUserQuery + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteUserQuery + emptyRequest + testFailed + e);
        }
    }

}
