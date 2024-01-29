// LINT_TAG EC66691FD2F0E14A10ABEA945CFED70120D112CA859A34C0B9C7E1A59F0C9508
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.junit.After;
import org.junit.AfterClass;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;

/**
 *
 * @author pkk
 */
public class QueryProcessTest {
    
    public QueryProcessTest() {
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
     * Test of buildOptions method, of class QueryProcess.
     */
    @Test
    public void testBuildOptions() {
        System.out.println("buildOptions");
        /*
        String input = "{" +
                        "\"queryName\": \"S\",\n" +
                        "	\"queryCondition\": [{\n" +
                        "			\"columnValue\": 2,\n" +
                        "			\"operationValue\": 2,\n" +
                        "			\"criteriaValue\": \"S\"\n" +
                        "		}\n" +
                        "	]\n" +
                        "}";
        assertEquals("AND G_VENDOR.V_NUMBER LIKE '%S%' ", QueryProcess.buildOptions(input).getCriteria().get(0));
        input = "{\n" +
"	\"queryName\": \"S\",\n" +
"	\"queryCondition\": [{\n" +
"			\"columnValue\": 2,\n" +
"			\"operationValue\": 2,\n" +
"			\"criteriaValue\": \"S\"\n" +
"		},{\n" +
"			\"columnValue\" : 1,\n" +
"			\"operationValue\" : 4\n" +
"		}\n" +
"	]\n" +
"}";
        assertEquals("AND G_VENDOR.V_NUMBER LIKE '%S%' ", QueryProcess.buildOptions(input).getCriteria().get(0));
        assertEquals("AND (G_VENDOR.V_NAME IS NULL or G_VENDOR.V_NAME = '') ", QueryProcess.buildOptions(input).getCriteria().get(1));
        input = "{\"queryName\":\"blank\",\"queryCondition\":[{\"columnValue\":1,\"operationValue\":4}]}";
        assertEquals("AND (G_VENDOR.V_NAME IS NULL or G_VENDOR.V_NAME = '') ", QueryProcess.buildOptions(input).getCriteria().get(0));
        */
    }

    
}
