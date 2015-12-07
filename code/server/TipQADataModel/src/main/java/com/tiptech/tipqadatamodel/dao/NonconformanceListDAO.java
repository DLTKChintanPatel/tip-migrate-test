//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.NonconformanceDTO;
import java.util.List;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class NonconformanceListDAO {
    
    public List<NonconformanceDTO> getNonconformanceList(String businessUnit, String masterBusinessUnit, String serials, String orderNum, String operation, String stepOrder, String subStepOrder, String partNum) throws Exception{
        return null;
    }
}
