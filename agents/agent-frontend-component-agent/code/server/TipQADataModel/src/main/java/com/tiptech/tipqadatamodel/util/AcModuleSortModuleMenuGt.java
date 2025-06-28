// LINT_TAG 356F7F76FE4C6FBCE64BBF1407970CFC6AEF0D65CE5ACF99936D7FBA4DCF4004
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

        if(a.getGtype() == null && b.getGtype() == null) {
            return 0;
        }

        if(a.getGtype() == null) {
            return 1;
        }

        if(b.getGtype() == null) {
            return -1;
        }

        temp = a.getGtype().compareTo(b.getGtype());
        if (temp != 0) {
            return temp;
        }
        temp = a.getStockRoom().compareTo(b.getStockRoom());
        return temp;


    } 
}
