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
        if (isNull(c1) || isNull(c1.getCritGroupOrder()) || isNull(c1.getCritCodeOrder()) || isNull(c1.getCritCode()) || isNull(c1.getCritSN())) {
            throw new IllegalArgumentException(DebugUtility.objToString(c1, InspectionCriteriaDTO.class));
        }
        if (isNull(c2) || isNull(c2.getCritGroupOrder()) || isNull(c2.getCritCodeOrder()) || isNull(c2.getCritCode()) || isNull(c2.getCritSN())){
            throw new IllegalArgumentException(DebugUtility.objToString(c2, InspectionCriteriaDTO.class));
        }
        int value1 = c1.getCritGroupOrder().compareTo(c2.getCritGroupOrder());
        if (value1 == 0) {
            int value2 = c1.getCritCodeOrder().compareTo(c2.getCritCodeOrder());
            if (value2 == 0) {
                int value3 = c1.getCritCode().compareTo(c2.getCritCode());
                if (value3 == 0) {
                    return c1.getCritSN().compareTo(c2.getCritSN());
                } else
                    return value3;                
            } else
                return value2;
        }
        return value1;
    }
}
