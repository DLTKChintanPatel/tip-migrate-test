// LINT_TAG 9AA01874952939E8F54D7E0E08A841CEF67E246ED273B5252BB010CB77DB93E2
/*
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import java.util.Comparator;

/**
 *
 * @author Paul
 * This returns an ordering for implementing the copy wizard, may not be useful for anything else
 */
public class AcModuleSortModuleMenuGt implements Comparator<AcModuleAccess> {
    
    public AcModuleSortModuleMenuGt() {}
    
    public int compare(AcModuleAccess a, AcModuleAccess b) 
    { 
        if ( a == null && b == null ) {
            return 0;
        }
        if ( a == null ) {
            return 1;
        }
        if ( b == null ) {
            return -1;
        }
        int temp = a.getModuleType().compareTo(b.getModuleType());
        if (temp != 0) {
            return temp;
        }
        temp = (int)a.getMenuId() - (int)b.getMenuId();
        if (temp != 0) {
            return temp;
        }
        temp = (int)a.getAcGtsn() - (int)b.getAcGtsn();
        return temp;
    } 
}
