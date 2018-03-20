package com.tiptech.tipqaweb.controller;

import javax.servlet.http.HttpServletRequest;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;
import org.springframework.web.servlet.ModelAndView;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class GlobalDefaultExceptionHandlerTest {
    
    public GlobalDefaultExceptionHandlerTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of defaultErrorHandler method, of class GlobalDefaultExceptionHandler.
     */
    @Ignore
    @Test
    public void testDefaultErrorHandler() throws Exception {
        System.out.println("defaultErrorHandler");
        HttpServletRequest req = null;
        Exception e = null;
        GlobalDefaultExceptionHandler instance = new GlobalDefaultExceptionHandler();
        ModelAndView expResult = null;
        ModelAndView result = instance.defaultErrorHandler(req, e);
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }
    
}
