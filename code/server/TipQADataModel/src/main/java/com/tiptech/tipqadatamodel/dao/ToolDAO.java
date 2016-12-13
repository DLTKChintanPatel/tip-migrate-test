package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHistTools;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ToolDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(ToolDAO.class);
    
    public GtMaster getToolNumber(String toolNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNumber));
        GtMaster gtMaster = (GtMaster) cr.uniqueResult();
        return gtMaster;        
    }
    
    public GtStatus getToolStatus(String gtStatusCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStatus.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("gtStatusCode", gtStatusCode));
        GtStatus gtStatus = (GtStatus) cr.uniqueResult();
        return gtStatus;  
    }
    
    public GtType getGtType(String gtype, String businessUnit, String masterBusinessUnit) {  
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList)); 
        cr.add(Restrictions.eq("gtype", gtype));
        GtType gtType = (GtType) cr.uniqueResult();
        return gtType; 
    }
    
    public GtType getGtType(String gtype, String stockRoom, String businessUnit, String masterBusinessUnit) {
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList)); 
        cr.add(Restrictions.eq("gtype", gtype));
        cr.add(Restrictions.eq("defaultStockRoom", stockRoom));
        GtType gtType = (GtType) cr.uniqueResult();
        return gtType; 
    }

    public GtMaster getGtMaster(String toolNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("RStatus", "A"));
        GtMaster gtMaster = (GtMaster) cr.uniqueResult();
        return gtMaster;         
    }
    
    public GtPreventMaintenance getGtPM(String toolNum, String businessUnit) {
        String PMTYPE = "Uses";
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtPreventMaintenance.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("pmType", PMTYPE));
        GtPreventMaintenance gtPreventMaintenance = (GtPreventMaintenance) cr.uniqueResult();
        return gtPreventMaintenance;     
    }
    
    public void saveGtMasterUsage(GtMasterUsage gtMasterUsage) throws Exception {
        ZNextId zNextId = null;
        
        if (gtMasterUsage.getGtUsageSn()== 0) {
            zNextId = getNext("GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
            gtMasterUsage.setGtUsageSn(zNextId.getNextId());
        }         
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gtMasterUsage);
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
    
    public void saveGtMaster(GtMaster gtMaster) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            GtMasterHist gtMasterHist = new GtMasterHist();
            BeanUtils.copyProperties(gtMasterHist, gtMaster);
            session.saveOrUpdate(gtMaster);
            session.save(gtMasterHist);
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
    
    public void saveGtPM(GtPreventMaintenance gtPM) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gtPM);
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
    
    public void saveToolUsage(SnTransHistTools snTransHistTools) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(snTransHistTools);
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
