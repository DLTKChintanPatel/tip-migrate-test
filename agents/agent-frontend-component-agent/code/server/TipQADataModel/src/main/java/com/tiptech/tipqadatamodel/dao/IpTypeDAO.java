// LINT_TAG 7B445B3E811C1A0F2C40989DC26FBA35959A884E4A4A8169D00E0AA5FD72A511
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpType;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "IpTypeDAO")
@Transactional
public class IpTypeDAO {
    
    final static Logger logger = LogManager.getLogger(IpTypeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public void saveUpdateDeleteIpType ( IpType ipType, IpType oldIpType, boolean isNew, boolean isDelete) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if(isDelete){
                session.update( ipType );
            }
            else if(isNew){
                session.save( ipType );
            }
            else{
                session.save( ipType );
                session.update( oldIpType );
            }
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public IpType getIpTypeRecord(String typeCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpType> criteria = builder.createQuery(IpType.class);
        Root<IpType> root = criteria.from(IpType.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("RStatus"), "A"),
                builder.equal(root.get("typeCode"), typeCode)
        );
        IpType ipType = session.createQuery(criteria).uniqueResult();
        
        return ipType;
    }
    
    public List<IpType> getIpTypeRecordHistory(String typeCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpType> criteria = builder.createQuery(IpType.class);
        Root<IpType> root = criteria.from(IpType.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("typeCode"), typeCode)
        );
        
        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<IpType> ipTypeList = session.createQuery(criteria).getResultList();
        
        return ipTypeList;
    }

    public IpType getSingleIpTypeRecFromHistory(String typeCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpType> criteria = builder.createQuery(IpType.class);
        Root<IpType> root = criteria.from(IpType.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("typeCode"), typeCode)
        );

        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<IpType> ipTypeList = session.createQuery(criteria).getResultList();
        if(ipTypeList != null && ipTypeList.size() > 0) {
            return ipTypeList.get(0);
        }
        return null;

    }

    public List<IpType> getLatestIpTypes(List<String> typeCodeList, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT MAIN_TABLE.* FROM IP_TYPE MAIN_TABLE\n")
                .append(" INNER JOIN (\n")
                .append("  SELECT MAX(TYPE_REV) TYPE_REV, TYPE_CODE, BUSINESS_UNIT\n")
                .append("  FROM IP_TYPE\n")
                .append("  WHERE TYPE_CODE IN :typeCodeList\n")
                .append("  AND BUSINESS_UNIT IN :buList\n")
                .append("  GROUP BY TYPE_CODE, BUSINESS_UNIT\n")
                .append("  ) MAX_REV_TABLE\n")
                .append(" ON MAIN_TABLE.TYPE_CODE = MAX_REV_TABLE.TYPE_CODE\n")
                .append(" AND MAIN_TABLE.TYPE_REV = MAX_REV_TABLE.TYPE_REV\n")
                .append(" AND MAIN_TABLE.BUSINESS_UNIT = MAX_REV_TABLE.BUSINESS_UNIT\n")
                .append("WHERE MAIN_TABLE.TYPE_CODE IN :typeCodeList\n")
                .append(" AND MAIN_TABLE.BUSINESS_UNIT IN :buList");
        NativeQuery<IpType> query = session.createNativeQuery(sb.toString(), IpType.class);
        query.setParameterList("typeCodeList", typeCodeList);
        query.setParameterList("buList", buList);
        return query.list();
    }

    public Map<String, IpType> getLatestIpTypeMap(List<String> typeCodeList, List<String> buList) {
        List<IpType> typeList = getLatestIpTypes(typeCodeList, buList);
        Map<String, IpType> typeMap = new HashMap<>();
        for(IpType ipType: typeList) {
            typeMap.put(ipType.getTypeCode(), ipType);
        }
        return typeMap;
    }

}
