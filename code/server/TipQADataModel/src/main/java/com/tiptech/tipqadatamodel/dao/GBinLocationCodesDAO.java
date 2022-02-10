// LINT_TAG 4F7D436F6956BE01B82A9636F1F152478023FBE07F85360B1D12EE7CB1336AB8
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
        Criteria cr = session.createCriteria(GBinLocationCodes.class);
        cr.add(Restrictions.eq("binLocationCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));

        List<GBinLocationCodes> gBinLocationCodes = cr.list();
        GBinLocationCodes binLocationCode = !gBinLocationCodes.isEmpty() ? gBinLocationCodes.get(0) : new GBinLocationCodes();
        return binLocationCode;
    }
    
    public GBinLocationCodes getBinLocation(String binLocation, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBinLocationCodes.class);
        cr.add(Restrictions.eq("binLocationCode", binLocation));
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        GBinLocationCodes gBinLocationCode = (GBinLocationCodes) cr.uniqueResult();
        return gBinLocationCode;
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
