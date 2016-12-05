//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TestInspectValidationDAO {

    final static Logger logger = LogManager.getLogger(TestInspectValidationDAO.class);
    
    public Long getKClassDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit) {
        return null; //placeholder.
    }

    public Boolean countDefectIfExecssiveDelidding(String defectCode, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
    }

     public Long getDeliddingDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
     }

     public Boolean countDefectIfExecssiveRework(String defectCode, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
     }

    public Long getReworkDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
    }
}
