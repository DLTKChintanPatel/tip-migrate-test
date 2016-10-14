package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtType;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ToolDAO")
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
    
    public GtStatus getToolStatus(String toolNumber, String businessUnit) {
        return null;
    }
    
    public GtType getGtType(String gtype, String businessUnit) {
        return null;
    }
}
