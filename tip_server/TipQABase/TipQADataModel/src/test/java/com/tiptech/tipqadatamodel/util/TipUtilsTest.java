/*
 */
package com.tiptech.tipqadatamodel.util;

import org.junit.After;
import org.junit.AfterClass;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;

/**
 *
 * @author Paul
 */
public class TipUtilsTest {

    public TipUtilsTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    @Before
    public void setUp() {
    }

    @After
    public void tearDown() {
    }

    @Test
    public void testRevEquals() {
        System.out.println("revEquals");

        assertTrue("null", TipUtils.revEquals(null, null, true));
        assertTrue("null/empty1", TipUtils.revEquals(null, "", true));
        assertTrue("null/empty2", TipUtils.revEquals("", null, true));
        assertTrue("empty", TipUtils.revEquals("", "", true));
        assertFalse("null/val", TipUtils.revEquals(null, "A", true));
        assertFalse("null/val2", TipUtils.revEquals(null, "A", false));
        assertFalse("val/null", TipUtils.revEquals("A", null, true));
        assertFalse("val/null2", TipUtils.revEquals("A", null, false));
        assertFalse("empty/val", TipUtils.revEquals("", "A", true));
        assertFalse("empty/val2", TipUtils.revEquals("", "A", false));
        assertFalse("val/empty", TipUtils.revEquals("A", "", true));
        assertFalse("val/empty2", TipUtils.revEquals("A", "", false));
        assertTrue("plainA", TipUtils.revEquals("A", "A", false));
        assertTrue("plainA2", TipUtils.revEquals("A", "A", true));
        assertTrue("plainAA", TipUtils.revEquals("AA", "AA", true));
        assertTrue("num", TipUtils.revEquals("12", "12", false));
        assertTrue("num2", TipUtils.revEquals("12", "12", true));
        assertTrue("A+", TipUtils.revEquals("A+", "A", true));
        assertTrue("A+2", TipUtils.revEquals("A+", "B", true));
        assertTrue("B+", TipUtils.revEquals("B+", "B", true));
        assertTrue("B+2", TipUtils.revEquals("B+", "D", true));
        assertFalse("B+3", TipUtils.revEquals("B+", "A", true));
        assertTrue("num+", TipUtils.revEquals("21+", "102", true));
        //assertTrue("B-", TipUtils.revEquals("B-", "A", true));
        //assertTrue("B-2", TipUtils.revEquals("B-", "B", true));
        //assertFalse("B-3", TipUtils.revEquals("B-", "C", true));
        //assertTrue("-+1", TipUtils.revEquals("-+", "-", true));
        //assertTrue("-+2", TipUtils.revEquals("-+", "A", true));
        //assertTrue("num-", TipUtils.revEquals("21-", "3", true));
        //assertTrue("num-2", TipUtils.revEquals("102-", "35", true));
        //assertFalse("num-3", TipUtils.revEquals("10-", "101", true));
        //assertTrue("num-4", TipUtils.revEquals("10-", "10", true));
        assertTrue("num+2", TipUtils.revEquals("10+", "10", true));
    }

}
