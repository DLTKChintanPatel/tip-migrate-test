package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.DispositionManagerRequestDTO;
import com.tiptech.tipqaservices.dto.NcDispositionManagerSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDispositionManagerDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import java.util.List;
import javax.servlet.http.HttpServletRequest;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class NonconformanceDispositionManagerControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testGetDispositionManagerData = "testGetDispositionManagerData";
    private final String testGetDispositionManagerAuditData = "testGetDispositionManagerAuditData";
    private final String testInsertDispositionManagerData = "testInsertDispositionManagerData";
    private final String testSaveDispositionManagerData = "testSaveDispositionManagerData";
    private final String testCleanup = "testCleanup";
    private final String testUpdateDispositionLine = "testUpdateDispositionLine";
    private final String testInsertDisposition = "testInsertDisposition";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public NonconformanceDispositionManagerControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getDispositionManagerData method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testGetDispositionManagerData_NullRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = null;
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            List<NonconformanceDispositionManagerDTO> expResult = null;

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.getDispositionManagerData(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDispositionManagerData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDispositionManagerData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDispositionManagerData method, of class
     * NonconformanceDispositionManagerController.
     */
    @Ignore
    @Test
    public void testGetDispositionManagerData_EmptyRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = new NonconformanceGetRequestDTO();
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.getDispositionManagerData(aRequest);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDispositionManagerData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDispositionManagerData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDispositionManagerAuditData method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testGetDispositionManagerAuditData_NullRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = null;
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            List<NonconformanceDispositionManagerDTO> expResult = null;

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.getDispositionManagerAuditData(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetDispositionManagerAuditData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDispositionManagerAuditData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getDispositionManagerAuditData method, of class
     * NonconformanceDispositionManagerController.
     */
    @Ignore
    @Test
    public void testGetDispositionManagerAuditData_EmptyRequest() {
        try {
            //Arrange
            NonconformanceGetRequestDTO aRequest = new NonconformanceGetRequestDTO();
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.getDispositionManagerAuditData(aRequest);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetDispositionManagerAuditData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetDispositionManagerAuditData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of insertDispositionManagerData method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testInsertDispositionManagerData_NullRequest() {
        try {
            //Arrange
            NcDispositionManagerSaveRequestDTO aRequest = null;
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            List<NonconformanceDispositionManagerDTO> expResult = null;

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.insertDispositionManagerData(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testInsertDispositionManagerData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testInsertDispositionManagerData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of insertDispositionManagerData method, of class
     * NonconformanceDispositionManagerController.
     */
    @Ignore
    @Test
    public void testInsertDispositionManagerData_EmptyRequest() {
        try {
            //Arrange
            NcDispositionManagerSaveRequestDTO aRequest = new NcDispositionManagerSaveRequestDTO();
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.insertDispositionManagerData(aRequest);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testInsertDispositionManagerData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testInsertDispositionManagerData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveDispositionManagerData method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testSaveDispositionManagerData_NullRequest() {
        try {
            //Arrange
            DispositionManagerRequestDTO aRequest = null;
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            List<NonconformanceDispositionManagerDTO> expResult = null;

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.saveDispositionManagerData(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSaveDispositionManagerData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveDispositionManagerData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of saveDispositionManagerData method, of class
     * NonconformanceDispositionManagerController.
     */
    @Ignore
    @Test
    public void testSaveDispositionManagerData_EmptyRequest() {
        try {
            //Arrange
            DispositionManagerRequestDTO aRequest = new DispositionManagerRequestDTO();
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.saveDispositionManagerData(aRequest);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSaveDispositionManagerData + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSaveDispositionManagerData + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of cleanup method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testCleanup_NullRequest() {
        try {
            //Arrange
            DispositionManagerRequestDTO aRequest = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            List<NonconformanceDispositionManagerDTO> expResult = null;

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.cleanup(aRequest, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of cleanup method, of class
     * NonconformanceDispositionManagerController.
     */
    @Ignore
    @Test
    public void testCleanup_EmptyRequest() {
        try {
            //Arrange
            DispositionManagerRequestDTO aRequest = new DispositionManagerRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.cleanup(aRequest, request);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testCleanup + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testCleanup + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateDispositionLine method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testUpdateDispositionLine_NullRequest() {
        try {
            //Arrange
            NcDispositionManagerSaveRequestDTO aRequest = null;
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            List<NonconformanceDispositionManagerDTO> expResult = null;

            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.updateDispositionLine(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateDispositionLine + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateDispositionLine + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateDispositionLine method, of class
     * NonconformanceDispositionManagerController.
     */
    @Ignore
    @Test
    public void testUpdateDispositionLine_EmptyRequest() {
        try {
            //Arrange
            NcDispositionManagerSaveRequestDTO aRequest = new NcDispositionManagerSaveRequestDTO();
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            //Act
            List<NonconformanceDispositionManagerDTO> result = instance.updateDispositionLine(aRequest);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateDispositionLine + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateDispositionLine + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of insertDisposition method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testInsertDisposition_NullRequest() {
        try {
            //Arrange
            NcDispositionManagerSaveRequestDTO aRequest = null;
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();
            Boolean expResult = null;
            //Act
            Boolean result = instance.insertDisposition(aRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testInsertDisposition + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testInsertDisposition + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of insertDisposition method, of class
     * NonconformanceDispositionManagerController.
     */
    //@Ignore
    @Test
    public void testInsertDisposition_EmptyRequest() {
        try {
            //Arrange
            NcDispositionManagerSaveRequestDTO aRequest = new NcDispositionManagerSaveRequestDTO();
            NonconformanceDispositionManagerController instance = new NonconformanceDispositionManagerController();

            //Act
            Boolean result = instance.insertDisposition(aRequest);
            //resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testInsertDisposition + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testInsertDisposition + emptyRequest + testFailed + e);
        }
    }

}
