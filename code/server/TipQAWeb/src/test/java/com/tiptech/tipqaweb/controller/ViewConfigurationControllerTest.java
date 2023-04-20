// LINT_TAG 827EF08CAB2BC892DDBD66E6FE2EDB63C026A88C651F24897831991FB89D6B9D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ViewConfigurationRequestDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationResponseDTO;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import static org.junit.Assert.fail;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class ViewConfigurationControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testViewTracableConfiguration = "testViewTracableConfiguration";

  //  private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public ViewConfigurationControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of viewTracableConfiguration method, of class
     * ViewConfigurationController.
     */
    //@Ignore
    @Test
    public void testViewTracableConfiguration_EmptyRequest() {
        try {
            //Arrange
            ViewConfigurationRequestDTO request = new ViewConfigurationRequestDTO();
            ViewConfigurationController instance = new ViewConfigurationController();

            //Act
            ViewConfigurationResponseDTO result = instance.viewTracableConfiguration(request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testViewTracableConfiguration + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testViewTracableConfiguration + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of viewTracableConfiguration method, of class
     * ViewConfigurationController.
     */
    //@Ignore
    @Test
    public void testViewTracableConfiguration_NullRequest() {
        try {
            //Arrange
            ViewConfigurationRequestDTO request = null;
            ViewConfigurationController instance = new ViewConfigurationController();
            ViewConfigurationResponseDTO expResult = null;

            //Act
            ViewConfigurationResponseDTO result = instance.viewTracableConfiguration(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testViewTracableConfiguration + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testViewTracableConfiguration + emptyRequest + testFailed + e);
        }
    }

}
