//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.WOIPRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WONCRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WOTCRecordsDTO;
import java.util.List;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class WOStatusDAO {
    
    public List<WOIPRecordsDTO> getWOIPRecords(String businessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum){
        return null;
    }
    
    public List<WONCRecordsDTO> getWONCRecords(String businessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum){
        return null;
    }
        
    public List<WOTCRecordsDTO> getWOTCRecords(String businessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum){
        return null;
    }
}
