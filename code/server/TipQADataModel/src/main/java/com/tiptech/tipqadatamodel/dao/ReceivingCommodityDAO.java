//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ReceivingCommodityDAO")
@Transactional
public class ReceivingCommodityDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrCommodityStatus> getReceivingCommodities(String supplier, String businessUnit, String masterBusinessUnit){
        try {
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT * FROM SR_COMMODITY_STATUS WHERE SUPPLIER_NUMBER = :SUPPLIER AND (BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU)) ORDER BY COMM_REF_NUM ASC");
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Define what to map query to:
            query.addEntity(SrCommodityStatus.class);
            //Set up SQL bindings:
            query.setParameter("SUPPLIER", supplier);
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("MBU", masterBusinessUnit);
            //Get the query:
            List commodities = query.list();
            return commodities;
        }
        catch (Exception e){
            throw e;
        }
    }
    
    public List<SrCommodityStatus> getSupplierPartNumberStatus(String supplierStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrCommodityStatus.class);
        cr.add(Restrictions.eq("supplierStatus", supplierStatus));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<SrCommodityStatus> commodityStatus = cr.list();
        return commodityStatus;
    }
}
