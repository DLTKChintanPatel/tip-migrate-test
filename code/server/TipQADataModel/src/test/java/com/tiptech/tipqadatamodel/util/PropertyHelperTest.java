// LINT_TAG AC750E17FEB603A57160CA2B390C0BF72D5D2C66862F2CE6CF2DF09893FE9A11
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.ArrayList;
import java.util.List;
import org.junit.After;
import org.junit.AfterClass;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;

import static org.junit.Assert.assertEquals;

/**
 *
 * @author lgh
 */
public class PropertyHelperTest {
    
    public PropertyHelperTest() {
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
     * Test of isModified method, of class PropertyHelper.
     */
    @Test
    public void testIsModified() {
        System.out.println("isModified");
        Nonconform original = new Nonconform();
        Nonconform potentiallyUpdated = new Nonconform();
        assertEquals(false, PropertyHelper.isModified(original, potentiallyUpdated, false));
        
        potentiallyUpdated.setApprovalMtsn(1L);
        assertEquals(true, PropertyHelper.isModified(original, potentiallyUpdated, false));
        original.setApprovalMtsn(1L);
        assertEquals(false, PropertyHelper.isModified(original, potentiallyUpdated, false));
        
        potentiallyUpdated.setAttachGrpAppr(1);
        assertEquals(true, PropertyHelper.isModified(original, potentiallyUpdated, false));
        assertEquals(false, PropertyHelper.isModified(original, potentiallyUpdated, false, "attachGrpAppr"));
        
        
        potentiallyUpdated.setBusinessUnit("DEM");
        assertEquals(true, PropertyHelper.isModified(original, potentiallyUpdated, true, "attachGrpAppr"));
        assertEquals(true, PropertyHelper.isModified(original, potentiallyUpdated, false, "attachGrpAppr"));
        original.setBusinessUnit("DEM");
        assertEquals(false, PropertyHelper.isModified(original, potentiallyUpdated, false, "attachGrpAppr"));
    }

    /**
     * Test of consolidateSecurityProperties method, of class PropertyHelper.
     * @throws java.lang.Exception
     */
    @Test
    public void testConsolidateSecurityProperties() throws Exception {
        System.out.println("consolidateSecurityProperties");
        NcPwadmin pwAdmin1 = new NcPwadmin();
        NcPwadmin pwAdmin2 = new NcPwadmin();
        NcPwadmin pwAdmin3 = new NcPwadmin();
        
        List<NcPwadmin> pwAdmins = new ArrayList();
        pwAdmins.add(pwAdmin1);
        pwAdmin1.setAllowCopyNc("F");
        
        pwAdmins.add(pwAdmin2);
        pwAdmins.add(pwAdmin3);
              
        pwAdmin1.setAllowCompleteBesidesAssign("F");
        pwAdmin2.setAllowCompleteBesidesAssign("T");
        pwAdmin3.setAllowCompleteBesidesAssign("F");
        
        pwAdmin1.setAllowTaskPlanWoSkill("0");
        pwAdmin2.setAllowTaskPlanWoSkill("2");
        pwAdmin3.setAllowTaskPlanWoSkill("1");
        
        NcPwadmin result = PropertyHelper.consolidateSecurityProperties(pwAdmins, NcPwadmin.class);
        assertEquals("F", result.getAllowCopyNc()); //lgh - 12/16/2015: checks for default value
        assertEquals("T", result.getAllowCompleteBesidesAssign());
        assertEquals("2", result.getAllowTaskPlanWoSkill());

    }

    /**
     * Test of checkPropertyValueByName method, of class PropertyHelper.
     */
    @Test
    public void testCheckPropertyStringValueByName() {
        System.out.println("checkPropertyStringValueByName");
        
        AcIds record = new AcIds();
        
        record.setReceiveNcEmail("T");
        
        
        String aPropertyName = "receiveNCEmail";
        String aValue = "T";
        
        boolean expResult = true;
        boolean result = PropertyHelper.checkPropertyValueByName(record, aPropertyName, aValue);
        assertEquals(expResult, result);
        
        aValue = "F";
        expResult = false;
        result = PropertyHelper.checkPropertyValueByName(record, aPropertyName, aValue);
        assertEquals(expResult, result);
    }
    
}
