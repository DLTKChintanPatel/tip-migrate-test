package com.tiptech.tipqaweb.controller;

import java.io.BufferedReader;
import javax.servlet.ServletInputStream;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
@Ignore
public class MultipleReadHttpRequestTest {
    
    public MultipleReadHttpRequestTest() {
    }
    
    @BeforeClass
    public static void setUpClass() {
    }
    
    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of getInputStream method, of class MultipleReadHttpRequest.
     */
    @Ignore
    @Test
    public void testGetInputStream() throws Exception {
        System.out.println("getInputStream");
        MultipleReadHttpRequest instance = null;
        ServletInputStream expResult = null;
        ServletInputStream result = instance.getInputStream();
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }

    /**
     * Test of getReader method, of class MultipleReadHttpRequest.
     */
    @Ignore
    @Test
    public void testGetReader() throws Exception {
        System.out.println("getReader");
        MultipleReadHttpRequest instance = null;
        BufferedReader expResult = null;
        BufferedReader result = instance.getReader();
        assertEquals(expResult, result);
        // TODO review the generated test code and remove the default call to fail.
        fail("The test case is a prototype.");
    }
    
}
