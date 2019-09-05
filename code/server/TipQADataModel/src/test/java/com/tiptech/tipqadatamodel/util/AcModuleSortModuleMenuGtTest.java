// LINT_TAG E8D8713B6DF3195A874B6A35ABF591E9486124DE2D363BB2EAF3A2560A1E60AB
/*
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import static org.junit.Assert.assertTrue;
import org.junit.Test;

/**
 *
 * @author Paul
 */
public class AcModuleSortModuleMenuGtTest {
    
    @Test
    public void testCompare() {
        
        AcModuleAccess a = new AcModuleAccess();
        a.setModuleType("AC");
        a.setMenuId(4);
        a.setAcGtsn(0);
        AcModuleAccess b = new AcModuleAccess();
        b.setModuleType("AC");
        b.setMenuId(4);
        b.setAcGtsn(1);
        AcModuleAccess c = new AcModuleAccess();
        c.setModuleType("AC");
        c.setMenuId(5);
        c.setAcGtsn(0);
        AcModuleAccess d = new AcModuleAccess();
        d.setModuleType("AM");
        d.setMenuId(4);
        d.setAcGtsn(0);
        AcModuleAccess e = new AcModuleAccess();
        e.setModuleType("AC");
        e.setMenuId(4);
        e.setAcGtsn(0);
        AcModuleAccess f = null;
        
        AcModuleSortModuleMenuGt comp = new AcModuleSortModuleMenuGt();
        
        assertTrue("a and b", comp.compare(a,b) < 0);
        assertTrue("b and a", comp.compare(b,a) > 0);
        assertTrue("a and c", comp.compare(a,c) < 0);
        assertTrue("c and a", comp.compare(c,a) > 0);
        assertTrue("a and d", comp.compare(a,d) < 0);
        assertTrue("d and a", comp.compare(d,a) > 0);
        assertTrue("a and e", comp.compare(a,e) == 0);
        assertTrue("e and a", comp.compare(e,a) == 0);
        assertTrue("a and f", comp.compare(a,f) < 0);
        assertTrue("f and a", comp.compare(f,a) > 0);
    }
}
