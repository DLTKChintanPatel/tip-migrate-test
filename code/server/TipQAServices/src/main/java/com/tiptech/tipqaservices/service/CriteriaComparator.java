// LINT_TAG 88779DD31F68D7BA087981DF6062147F72F6A520B556B5C8AB5D0DCD664F0FA6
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
