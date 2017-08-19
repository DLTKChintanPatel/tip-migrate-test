/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.domain.SrVendorRateActivity;
import com.tiptech.tipqadatamodel.domain.SrVendorRateCc;
import com.tiptech.tipqadatamodel.domain.SrVendorRateExtn;
import com.tiptech.tipqadatamodel.domain.SrVendorRatePn;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceDAO")
@Transactional
public class SupplierPerformanceDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SpSupplierSearch> getSuppliersForRating(SupplierPerformanceRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);

        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contains("%"));

        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append("SELECT DISTINCT V.V_NUMBER as supplier, null as distributionGroup, null as partNumber, null as commodity ");
            sql.append("FROM G_VENDOR V ");
            sql.append("WHERE (1=1) ");
        }
        else {
            sql.append("SELECT DISTINCT V.V_NUMBER as supplier, R.LETTER_GROUP as disributionGroup, null as partNumber, null as commodity ");
            sql.append("FROM G_VENDOR V, G_VENDOR_REPORT_SETUP R ");
            sql.append("WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        if (bySupplier) {
            sql.append("AND (V.V_NUMBER = :SUPPLIER) ");
        }
        else {
            sql.append("AND (V.V_NUMBER IS NOT NULL) ");
        }
        
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append("AND R.LETTER_GROUP = :LETTER_GROUP ");
        }

        sql.append(" AND (V.R_STATUS = 'A') ");
        sql.append(" AND (V.V_STATUS <> 'D') ");    //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sql.append(" AND (V.BUSINESS_UNIT = :BU) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (bySupplier) {
            query.setParameter("SUPPLIER", request.getSupplier());
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }
        query.setParameter("BU", request.getBusinessUnit());

        List<Object[]> qryResponseList = query.list();
        List<SpSupplierSearch> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            SpSupplierSearch supplierMap = new SpSupplierSearch();
            supplierMap.setSupplier((String)qryResponse[0]);
            if (!isNull(qryResponse[1])) {
                supplierMap.setDistributionGroup((String)qryResponse[1]);
            }
            if (!isNull(qryResponse[2])) {
                supplierMap.setPartNumber((String)qryResponse[2]);
            }
            if (!isNull(qryResponse[3])) {
                supplierMap.setCommodity((String)qryResponse[3]);
            }
            response.add(supplierMap);
        }
        return response;
    }

    public long saveSrVendorRate(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            BaseVendorRate baseVendorRate) throws Exception {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long rateFk = 0L;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            switch (calcType) {
                case PART_NUMBER:
                    session.save((SrVendorRatePn)baseVendorRate);
                    rateFk = ((SrVendorRatePn)baseVendorRate).getSrVendorRatePnPk()+1;
                    tx.commit();
                    break;
                case COMMODITY:
                    session.save((SrVendorRateCc)baseVendorRate);
                    rateFk = ((SrVendorRateCc)baseVendorRate).getSrVendorRateCcPk()+1;
                    tx.commit();
                    break;
                default :   //SUPPLIER
                    SrVendorRate vr = new SrVendorRate();
                    BeanUtils.copyProperties(baseVendorRate, vr);
                    session.save(vr);
                    rateFk = vr.getSrVendorRatePk()+1;
//                    session.save((SrVendorRate)baseVendorRate);
//                    rateFk = ((SrVendorRate)baseVendorRate).getSrVendorRatePk()+1;
                    tx.commit();
                    break;
            }
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return rateFk;
    } 
    
    public void saveSrVendorRateExtn(SrVendorRateExtn srVendorRateExtn) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(srVendorRateExtn);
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
    
    public void saveSrVendorRateActivity(SrVendorRateActivity srVendorRateActivity) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(srVendorRateActivity);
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
