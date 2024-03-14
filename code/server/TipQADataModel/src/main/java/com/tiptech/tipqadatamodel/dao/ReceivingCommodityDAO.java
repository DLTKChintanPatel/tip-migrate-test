//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ReceivingCommodityDAO")
@Transactional
public class ReceivingCommodityDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrCommodityStatus> getReceivingCommodities(String supplier, List<String> businessUnits){
        try {
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT SR_COMMODITY_STATUS.* FROM SR_COMMODITY_STATUS WHERE SUPPLIER_NUMBER = :SUPPLIER AND (BUSINESS_UNIT in :BUSINESS_UNITS) ORDER BY COMM_REF_NUM ASC");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());

            //Define what to map query to:
            query.addEntity(SrCommodityStatus.class);

            //Set up SQL bindings:
            query.setParameter("SUPPLIER", supplier);
            query.setParameterList("BUSINESS_UNITS", businessUnits);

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
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "supplierStatus", supplierStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<SrCommodityStatus> commodityStatus = queryList(SrCommodityStatus.class, conditions, session);

        return commodityStatus;
    }
}
