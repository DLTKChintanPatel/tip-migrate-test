// LINT_TAG 6B783D67A6D2BFD09EDC4CBDD1F0D337CB9D61A8C8E56DD28BEE68BDEEAE11BA
package com.tiptech.tipqadatamodel.util;

//import java.math.BigDecimal;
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
    public void testBigDecimalEqual() {
        System.out.println("bigDecimalEqual");
//        BigDecimal one = null;
//        BigDecimal two = null;
//        assertTrue(TipUtils.bigDecimalEqual(one, two));
//        one = new BigDecimal("4.0");
//        assertFalse(TipUtils.bigDecimalEqual(one, two));
//        assertFalse(TipUtils.bigDecimalEqual(two, one));
//        two = new BigDecimal("4.0");
//        assertTrue(TipUtils.bigDecimalEqual(one, two));
//        two = new BigDecimal("4.00");
//        assertTrue(TipUtils.bigDecimalEqual(one, two));
    }
    
    @Test
    public void testLongEqual() {
        System.out.println("longEqual");
//        Long one = null;
//        Long two = null;
//        assertTrue(TipUtils.longEqual(one, two));
//        one = new Long("4");
//        assertFalse(TipUtils.longEqual(one, two));
//        assertFalse(TipUtils.longEqual(two, one));
//        two = new Long("4");
//        assertTrue(TipUtils.longEqual(one, two));
//        two = new Long("5");
//        assertFalse(TipUtils.longEqual(one, two));
    }
    
    @Test
    public void testIsApprovalGroup() {
        System.out.println("isApprovalGroup");
        String up = "ABC";
        String mix = "ABc";
        String low = "abc";
        String num = "123";
        
       assertTrue("upper", TipUtils.isApprovalGroup(up));
       assertFalse("mixed case", TipUtils.isApprovalGroup(mix));
       assertFalse("lower case", TipUtils.isApprovalGroup(low));
       assertFalse("numeric", TipUtils.isApprovalGroup(num));
    }
    
}
