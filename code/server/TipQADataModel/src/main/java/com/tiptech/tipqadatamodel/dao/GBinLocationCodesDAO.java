// LINT_TAG 2F00019BE1A8A5D101251ED2D71B10B1988EE9A96644788EDD095849F06FD1D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        Criteria cr = session.createCriteria(GBinLocationCodes.class);
        cr.add(Restrictions.eq("binLocationCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        GBinLocationCodes gBinLocationCodes = (GBinLocationCodes) cr.uniqueResult();   
        return gBinLocationCodes;        
    }
    
    public List<GBinLocationCodes> getBinLocationCodes(String binLocationCode, String binLocationCodeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBinLocationCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(binLocationCode)){
            if(binLocationCode.contains("%") || binLocationCode.contains("_")){
                cr.add(Restrictions.like("binLocationCode", binLocationCode));
            }else{
                cr.add(Restrictions.eq("binLocationCode", binLocationCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(binLocationCodeDesc)){
            if(binLocationCodeDesc.contains("%") || binLocationCodeDesc.contains("_")){
                cr.add(Restrictions.like("binLocationCodeDesc", binLocationCodeDesc));
            }else{
                cr.add(Restrictions.eq("binLocationCodeDesc", binLocationCodeDesc));
            }
        }
     
        List<GBinLocationCodes> binCodes = cr.list();
        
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
