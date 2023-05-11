// LINT_TAG 3F9D1E15E44A7EA70A486BFCF09093BC2EA60EEF34BCD748874DAA26076CA40D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rjw
 */
@Repository(value = "GBinLocationCodesDAO")
@Transactional
public class GBinLocationCodesDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public GBinLocationCodes getBinLocationCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "binLocationCode", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        
        GBinLocationCodes binLocationCode = querySingle(session, GBinLocationCodes.class, conditions);
        return binLocationCode;
    }
    
    public GBinLocationCodes getBinLocation(String binLocation, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "binLocationCode", binLocation));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        GBinLocationCodes gBinLocationCode = querySingle(session, GBinLocationCodes.class, conditions);
        return gBinLocationCode;
    }
    
    public List<GBinLocationCodes> getBinLocationCodes(String binLocationCode, String binLocationCodeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(binLocationCode)){
            if(binLocationCode.contains("%") || binLocationCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "binLocationCode", binLocationCode));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "binLocationCode", binLocationCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(binLocationCodeDesc)){
            if(binLocationCodeDesc.contains("%") || binLocationCodeDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "binLocationCodeDesc", binLocationCodeDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "binLocationCodeDesc", binLocationCodeDesc));
            }
        }
     
        List<GBinLocationCodes> binCodes = queryList(GBinLocationCodes.class, conditions, session);
        
        return binCodes;
    } 
    
    public void updateSaveBinLocation(GBinLocationCodes binCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                binCode.setRStatus("A");
                session.save(binCode);
            }
            else{
                session.update(binCode);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
}
