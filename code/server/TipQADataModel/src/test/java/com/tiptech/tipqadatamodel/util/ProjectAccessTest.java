// LINT_TAG 2ABF54A3E71090C168AB6BD007CCAE98E7D4F2CFC56DE6915B453928EE982057
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.junit.After;
import org.junit.AfterClass;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;

/**
 *
 * @author Paul
 */
public class ProjectAccessTest {
    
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
    public void testCreateProjectSQL() {
        System.out.println("CreateProjectSQL");
        String sub = "SUBSTR";
        ProjectAccess projectAccess = new ProjectAccess();
       
        //CreateProjectSQL(projectField, projectAccessType, loginId, businessUnit, 0, includeNullProjects, true)
        String ex1 = "AND (PF IN (SELECT PROJECT FROM G_PROJECT_ID_REL WHERE LOGINID = 'bob' AND BUSINESS_UNIT = 'BU'))";
        String res1 = projectAccess.CreateProjectSQL ( "PF", "A", "bob", "BU", 0, "F", sub, true );
        assertTrue("should not have substring", !res1.contains("SUB") );
        assertEquals(ex1, res1);
        
        String ex2 = "AND (PF IN (SELECT PROJECT FROM G_PROJECT_ID_REL WHERE LOGINID = :loginId AND BUSINESS_UNIT = :businessUnit))";
        String res2 = projectAccess.CreateProjectSQL ( "PF", "A", "bob", "BU", 0, "F", sub, false );
        assertEquals(ex2, res2);
        
        String ex3 = "AND (PF NOT IN (SELECT PROJECT FROM G_PROJECT_ID_REL WHERE LOGINID = :loginId AND BUSINESS_UNIT = :businessUnit))";
        String res3 = projectAccess.CreateProjectSQL ( "PF", "D", "bob", "BU", 0, "F", sub, false );
        assertEquals(ex3, res3);
        
        String ex4 = "AND (SUBSTR(PF, 1, 5) IN (SELECT SUBSTR(PROJECT, 1, 5) FROM G_PROJECT_ID_REL WHERE LOGINID = 'bob' AND BUSINESS_UNIT = 'BU'))";
        String res4 = projectAccess.CreateProjectSQL ( "PF", "A", "bob", "BU", 5, "F", sub, true );
        assertTrue("should have substring", res4.contains("SUB") );
        assertEquals(ex4, res4);
        
        String ex5 = "AND (PF NOT IN (SELECT PROJECT FROM G_PROJECT_ID_REL WHERE LOGINID = 'bob' AND BUSINESS_UNIT = 'BU') OR (PF IS NULL))";
        String res5 = projectAccess.CreateProjectSQL ( "PF", "D", "bob", "BU", 0, "T", sub, true );
        assertEquals(ex5, res5);
    }

}
