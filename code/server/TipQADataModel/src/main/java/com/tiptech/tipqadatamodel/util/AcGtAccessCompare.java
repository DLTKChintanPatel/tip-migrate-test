// LINT_TAG B68BECDD96813331158EE88E6879CDDF01DA44DC30768599629D38CA1BCCE0F8
/*
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import java.util.Comparator;

/**
 *
 * @author Paul This returns an ordering for implementing the copy wizard, may
 * not be useful for anything else
 */
public class AcGtAccessCompare implements Comparator<AcGtAccess> {

    public AcGtAccessCompare() {
    }

    public int compare(AcGtAccess a, AcGtAccess b) {
        if(a == null && b == null) {
            return 0;
        }
        if(a == null) {
            return 1;
        }
        if(b == null) {
            return -1;
        }
        int temp = a.getGtype().compareTo(b.getGtype());
        if(temp != 0) {
            return temp;
        }
        temp = a.getStockRoom().compareTo(b.getStockRoom());
        return temp;
    }
}
