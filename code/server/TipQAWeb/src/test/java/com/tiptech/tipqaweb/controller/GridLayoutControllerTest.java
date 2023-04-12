// LINT_TAG E2E242C046E82EE7FB37AFF8F959A402620342FDBCFAA0822B1C1241C2867736
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GetGridLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.GridConfigDTO;
import com.tiptech.tipqaservices.dto.GridConfigDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.GridConfigDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.GridConfigListDTO;
import com.tiptech.tipqaservices.dto.GridConfigUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GridLayoutDTO;
import com.tiptech.tipqaservices.dto.SetGridLayoutResponseDTO;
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
@Ignore
public class GridLayoutControllerTest {
    
    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testDeleteGridConfig = "testDeleteGridConfig";
    private final String testSetGridLayout = "testSetGridLayout";
    private final String testGetGridLayout = "testGetGridLayout";
    private final String testGetGridConfigList = "testGetGridConfigList";
    private final String testUpdateGridLayout = "testUpdateGridLayout";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public GridLayoutControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getGridLayout method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testGetGridLayout() {
        try {
            //Arrange
            GetGridLayoutRequestDTO req = null;
            GridLayoutController instance = new GridLayoutController();
            GridLayoutDTO expResult = null;

            //Act
            GridLayoutDTO result = instance.getGridLayout(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetGridLayout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGridLayout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getGridLayout method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testGetGridLayout_EmptyRequest() {
        try {
            //Arrange
            GetGridLayoutRequestDTO req = new GetGridLayoutRequestDTO();
            GridLayoutController instance = new GridLayoutController();

            //Act
            GridLayoutDTO result = instance.getGridLayout(req);
            resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetGridLayout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGridLayout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setGridLayout method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testSetGridLayout() {
        try {
            //Arrange
            GridLayoutDTO layout = null;
            GridLayoutController instance = new GridLayoutController();
            SetGridLayoutResponseDTO expResult = null;

            //Act
            SetGridLayoutResponseDTO result = instance.setGridLayout(layout);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetGridLayout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetGridLayout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of setGridLayout method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testSetGridLayout_EmptyRequest() {
        try {
            //Arrange
            GridLayoutDTO layout = new GridLayoutDTO();
            GridLayoutController instance = new GridLayoutController();

            //Act
            SetGridLayoutResponseDTO result = instance.setGridLayout(layout);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetGridLayout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetGridLayout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getGridConfigList method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testGetGridConfigList() {
        try {
            //Arrange
            GetGridLayoutRequestDTO req = null;
            GridLayoutController instance = new GridLayoutController();
            GridConfigListDTO expResult = null;

            //Act
            GridConfigListDTO result = instance.getGridConfigList(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetGridConfigList + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGridConfigList + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getGridConfigList method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testGetGridConfigList_EmptyRequest() {
        try {
            //Arrange
            GetGridLayoutRequestDTO req = new GetGridLayoutRequestDTO();
            GridLayoutController instance = new GridLayoutController();

            //Act
            GridConfigListDTO result = instance.getGridConfigList(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetGridConfigList + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetGridConfigList + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteGridConfig method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testDeleteGridConfig() {
        try {
            //Arrange
            GridConfigDeleteRequestDTO req = null;
            GridLayoutController instance = new GridLayoutController();
            GridConfigDeleteResponseDTO expResult = null;

            //Act
            GridConfigDeleteResponseDTO result = instance.deleteGridConfig(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testDeleteGridConfig + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteGridConfig + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of deleteGridConfig method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testDeleteGridConfig_EmptyRequest() {
        try {
            //Arrange
            GridConfigDeleteRequestDTO req = new GridConfigDeleteRequestDTO();
            GridLayoutController instance = new GridLayoutController();

            //Act
            GridConfigDeleteResponseDTO result = instance.deleteGridConfig(req);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testDeleteGridConfig + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testDeleteGridConfig + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateGridLayout method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testUpdateGridLayout() {
        try {
            //Arrange
            GridConfigDTO request = null;
            GridLayoutController instance = new GridLayoutController();
            GridConfigUpdateResponseDTO expResult = null;

            //Act
            GridConfigUpdateResponseDTO result = instance.updateGridLayout(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateGridLayout + nullRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateGridLayout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateGridLayout method, of class GridLayoutController.
     */
    //@Ignore
    @Test
    public void testUpdateGridLayout_EmptyRequest() {
        try {
            //Arrange
            GridConfigDTO request = new GridConfigDTO();
            GridLayoutController instance = new GridLayoutController();

            //Act
            GridConfigUpdateResponseDTO result = instance.updateGridLayout(request);

            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateGridLayout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateGridLayout + emptyRequest + testFailed + e);
        }
    }

}
