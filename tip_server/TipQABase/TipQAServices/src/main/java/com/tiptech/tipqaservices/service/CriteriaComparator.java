package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import java.util.Comparator;
 
//import org.apache.commons.lang3.builder.CompareToBuilder;
/**
 *
 * @author jpc
 */

//Sort order is : Crit_Group_Order;Crit_Code_Order;Crit_Code;Crit_SN
public class CriteriaComparator implements Comparator<InspectionCriteriaDTO> {
    public int compare(InspectionCriteriaDTO c1, InspectionCriteriaDTO c2) {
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
