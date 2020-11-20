// LINT_TAG 98DAD3DF98C6C8459950922A69F985DE032E6F26FAA2C4A696B4E30F63FE5987
package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.io.Serializable;
import java.util.Comparator;
import static java.util.Objects.isNull;
 
//import org.apache.commons.lang3.builder.CompareToBuilder;
/**
 *
 * @author jpc
 */

//Sort order is : Crit_Group_Order;Crit_Code_Order;Crit_Code;Crit_SN
public class CriteriaComparator implements Comparator<InspectionCriteriaDTO>, Serializable {
    public int compare(InspectionCriteriaDTO c1, InspectionCriteriaDTO c2) {
        if (isNull(c1) || isNull(c1.getCritGroupOrder())) {
            throw new IllegalArgumentException(DebugUtility.objToString(c1, InspectionCriteriaDTO.class));
        }
        if (isNull(c2) || isNull(c2.getCritGroupOrder())){
            throw new IllegalArgumentException(DebugUtility.objToString(c2, InspectionCriteriaDTO.class));
        }
        int result = c1.getCritGroupOrder().compareTo(c2.getCritGroupOrder());
        if (result == 0) {
            result = isNull(c1.getCritCodeOrder()) ? 1 : isNull(c2.getCritCodeOrder()) ? -1 : c1.getCritCodeOrder().compareTo(c2.getCritCodeOrder());
            if (result == 0) {
                result = isNull(c1.getCritCode()) ? 1 : isNull(c2.getCritCode()) ? -1 : c1.getCritCode().compareTo(c2.getCritCode());
                if (result == 0) {
                    result = isNull(c1.getCritSN()) ? 1 : isNull(c2.getCritSN()) ? -1 : c1.getCritSN().compareTo(c2.getCritSN());
                }
            }
        }
        return result;
    }
   
}
