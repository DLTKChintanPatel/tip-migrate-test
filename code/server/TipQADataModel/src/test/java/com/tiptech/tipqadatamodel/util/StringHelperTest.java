// LINT_TAG 37B3654E397EA0D559B7FB73E72544DFABA2552C69C5A6CC433FECE2A99DF7E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.util.ArrayList;
import java.util.List;
import org.junit.After;
import org.junit.AfterClass;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;


/**
 *
 * @author lgh
 */
public class StringHelperTest {
    
    public StringHelperTest() {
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

    /**
     * Test of IncRevLetter method, of class StringHelper.
     */
    @Test
    public void testIncRevLetter() {
        System.out.println("IncRevLetter");
        assertEquals("A", StringHelper.IncRevLetter(""));
        assertEquals("B", StringHelper.IncRevLetter("A"));
        assertEquals("AA", StringHelper.IncRevLetter("Z"));
        assertEquals("DF", StringHelper.IncRevLetter("DE"));
        assertEquals("BA", StringHelper.IncRevLetter("AZ"));
        assertEquals("  ", StringHelper.IncRevLetter("ZZ"));  
    }

    /**
     * Test of booleanToSimpleString method, of class StringHelper.
     */
    @Test
    public void testBooleanToSimpleString() {
        System.out.println("booleanToSimpleString");
        assertEquals("T", StringHelper.booleanToSimpleString(true));
        assertEquals("F", StringHelper.booleanToSimpleString(false));
    }

    /**
     * Test of isNullorEmpty method, of class StringHelper.
     */
    @Test
    public void testIsNullorEmpty() {
        System.out.println("isNullorEmpty");
        String test = new String();
        assertEquals(true, StringHelper.isNullorEmpty(null));
        assertEquals(true, StringHelper.isNullorEmpty(""));
        assertEquals(true, StringHelper.isNullorEmpty(test));
        assertEquals(false, StringHelper.isNullorEmpty("A String"));
    }
    
    @Test
    public void testAreEqual() {
        System.out.println("areEqual");
        String one = new String("one");
        String two = new String("one");
        assertTrue(StringHelper.areEqual(one, two));
        assertFalse(StringHelper.areEqual(null, two));
        assertFalse(StringHelper.areEqual(one, null));
        assertFalse(StringHelper.areEqual("", two));
        assertFalse(StringHelper.areEqual(one, ""));
        assertFalse(StringHelper.areEqual("one", "two"));
    }
    
    @Test
    public void testStringListToSQLString() {
        System.out.println("stringListToSQLString");
        List<String> tlist = null;
        assertEquals("", StringHelper.stringListToSQLString(tlist));
        tlist = new ArrayList();
        assertEquals("", StringHelper.stringListToSQLString(tlist));
        tlist.add("wit's");
        assertEquals( "'wit''s'", StringHelper.stringListToSQLString(tlist));
        tlist.add(0, "Some");
        assertEquals("'Some', 'wit''s'", StringHelper.stringListToSQLString(tlist) );
        tlist.add("cat.");
        assertEquals("'Some', 'wit''s', 'cat.'", StringHelper.stringListToSQLString(tlist) );
        tlist.add("\"Quoted\"");
        assertEquals("'Some', 'wit''s', 'cat.', '\"Quoted\"'", StringHelper.stringListToSQLString(tlist) );
        tlist = new ArrayList();
        tlist.add("What's just won't");
        assertEquals("Double apostrophe", "'What''s just won''t'", StringHelper.stringListToSQLString(tlist));
    }
    
    @Test
    public void testStringToSQLString() {
        System.out.println("stringToSQLString");
        assertEquals("''", StringHelper.stringToSQLString(""));
        assertEquals("'bob'", StringHelper.stringToSQLString("bob"));
        assertEquals("'bob''s'", StringHelper.stringToSQLString("bob's"));
        assertEquals("'bobs'''", StringHelper.stringToSQLString("bobs'"));
        assertEquals("'Paul''s and Jane''s'", StringHelper.stringToSQLString("Paul's and Jane's"));
    }
    
    @Test
    public void testIsUpperCase() {
        String a = "ABRPQZ98";
        String b = "ALL GOOD BOYs.";
        String c = "123456789F";
        
        assertTrue( StringHelper.isUpperCase( a ) );
        assertFalse( StringHelper.isUpperCase( b ) );
        assertTrue( StringHelper.isUpperCase( c ) );
                
    }
    
    @Test
    public void testGetConcatenatedString() {
        String a = "ABRPQZ98";
        String b = "ALL GOOD BOYs.";
        String c = "123456789F";
        String delim = ":";
        
        List<String> list = new ArrayList<>();
        list.add(a);
        list.add(b);
        list.add(c);
        assertEquals("ABRPQZ98:ALL GOOD BOYs.:123456789F", StringHelper.getConcatenatedString(list, delim));
        
        list = new ArrayList<>();
        list.add(a);
        list.add(null);
        list.add(c);
        assertEquals("ABRPQZ98:123456789F", StringHelper.getConcatenatedString(list, delim));
        
        list = new ArrayList<>();
        list.add(a);
        list.add(b);
        assertEquals("ABRPQZ98:ALL GOOD BOYs.", StringHelper.getConcatenatedString(list, delim));
        
        list = new ArrayList<>();
        list.add(a);
        list.add(null);
        assertEquals("ABRPQZ98", StringHelper.getConcatenatedString(list, delim));
        
        list = new ArrayList<>();
        list.add(null);
        list.add(b);
        assertEquals("ALL GOOD BOYs.", StringHelper.getConcatenatedString(list, delim));
    }
    
    @Test
    public void testExtractEndingNumber() {
        String a = "RI000000046";
        String b = "WERTG0001";
        String c = "BUSYBEESAREGOOD000";
        String d = "12345670";
        
        assertEquals("46", StringHelper.extractEndingNumber(a));
        assertEquals("1", StringHelper.extractEndingNumber(b));
        assertNull("", StringHelper.extractEndingNumber(c));
        assertEquals("12345670", StringHelper.extractEndingNumber(d));
        
    }
}
