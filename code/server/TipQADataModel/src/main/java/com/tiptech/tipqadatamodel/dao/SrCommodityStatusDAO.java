// LINT_TAG 6F52FAC7B8F390118B0D8DCEA1FDF89D56184C2956B19F94BDB06A610BDC48E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorCommodityStatus;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusResponseDTO;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.type.DateType;
import org.hibernate.type.LongType;
import org.hibernate.type.StringType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;

/**
 * @author jmc
 */
@Repository(value = "SrCommodityStatusDAO")
@Transactional
public class SrCommodityStatusDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(SrCommodityStatusDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public SrCommodityStatusDAO() {
    }

    @Override
    public Boolean saveOrUpdate(Object object) {
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(object);

//            SrCommodityStatusAudit audit = new SrCommodityStatusAudit();
//            BeanUtils.copyProperties(object, audit);
//            audit.setWhoModified("SYSTEM");
//            audit.setDateModified(new Date());
//
//            session.save(audit);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    @Override
    public Boolean saveObject(Object object) {
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(object);
//            SrCommodityStatusAudit audit = new SrCommodityStatusAudit();
//            BeanUtils.copyProperties(object, audit);
//            audit.setWhoModified("SYSTEM");
//            audit.setDateModified(new Date());
//
//            session.save(audit);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public Boolean saveOrUpdateSingleObject(Object object) {
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            session.saveOrUpdate(object);
            isSuccess = true;
        } catch (Exception e) {
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public SrCommodityStatus getCommodityStatus(String commRefNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrCommodityStatus.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        try {
            return (SrCommodityStatus) cr.uniqueResult();
        } catch (Exception e) {
            throw e;
        }
    }

    public SrCommodityStatus getCommodityStatus(String commRefNum, String supplierNumber, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrCommodityStatus.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("siteCode", siteCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        SrCommodityStatus srCommodityStatus = (SrCommodityStatus) cr.uniqueResult();
        return srCommodityStatus;
    }

    public Boolean saveCommodityStatus(SrCommodityStatus srCommodityStatus) throws SQLException {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(srCommodityStatus);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public List<SrCommodityStatusResponseDTO> getCommodityStatusList(String businessUnit, String supplierNumber, String siteCode) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select s.supplier_number,  \n");
        sql.append("       s.site_code,  \n");
        sql.append("       s.comm_ref_num,  \n");
        sql.append("       g.comm_desc,  \n");
        sql.append("       s.supplier_status, \n");
        sql.append("       s.who_modified,  \n");
        sql.append("       s.date_modified,  \n");
        sql.append("       s.business_unit,  \n");
        sql.append("       s.sr_commodity_status_pk  \n");
        sql.append("from sr_commodity_status s \n");
        sql.append("left join g_comm_code g on g.business_unit = s.business_unit \n");
        sql.append("    and g.comm_ref_num = s.comm_ref_num  \n");
        sql.append("where s.business_unit = :businessUnit  \n");
        sql.append("and s.supplier_number = :supplierNumber  \n");
        sql.append("and s.site_code = :siteCode ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString())
                .addScalar("SUPPLIER_NUMBER", StringType.INSTANCE)
                .addScalar("SITE_CODE", StringType.INSTANCE)
                .addScalar("COMM_REF_NUM", StringType.INSTANCE)
                .addScalar("COMM_DESC", StringType.INSTANCE)
                .addScalar("SUPPLIER_STATUS", StringType.INSTANCE)
                .addScalar("WHO_MODIFIED", StringType.INSTANCE)
                .addScalar("DATE_MODIFIED", DateType.INSTANCE)
                .addScalar("BUSINESS_UNIT", StringType.INSTANCE)
                .addScalar("SR_COMMODITY_STATUS_PK", LongType.INSTANCE);

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("siteCode", siteCode);

        List<Object[]> queryResponse = query.list();
        List<SrCommodityStatusResponseDTO> response = new ArrayList();
        for (Object item[] : queryResponse) {
            SrCommodityStatusResponseDTO commodityStatus = new SrCommodityStatusResponseDTO();

            commodityStatus.setSupplierNumber((String) item[0]);
            commodityStatus.setSiteCode((String) item[1]);
            commodityStatus.setCommDesc((String) item[3]);
            commodityStatus.setCommRefNum((String) item[2]);
            commodityStatus.setSupplierStatus((String) item[4]);
            commodityStatus.setWhoModified((String) item[5]);
            commodityStatus.setDateModified((Date) item[6]);
            commodityStatus.setBusinessUnit((String) item[7]);
            commodityStatus.setSrCommodityStatusPk((Long) item[8]);
            response.add(commodityStatus);
        }

        return response;
    }

    public List<SrCommodityStatus> getCommodityStatuses(String supplierNumber, String siteCode, String businessUnit) { 
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrCommodityStatus.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteCode", siteCode));
        List response = cr.list();
        return response;
    }
    
    public boolean migrateCommodityStatus(Session session, String supplierNumber, String defaultSiteCode, String siteCode, String businessUnit, List<SrCommodityStatus> commodityStatuses, List<String> commRefList) {
        
        boolean response = false;
        try {
            for (SrCommodityStatus commodityStatus : commodityStatuses) {
                String commRefNum = commodityStatus.getCommRefNum();
                if (!commRefList.contains(commRefNum)) {
                    SrCommodityStatus commodityStatusWithSite = new SrCommodityStatus();
                    BeanUtils.copyProperties(commodityStatus, commodityStatusWithSite);
                    commodityStatusWithSite.setSiteCode(siteCode);
                    session.save(commodityStatusWithSite);
                }
            }
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        
        return response;
    }

    private GHostVendorCommodityStatus getGHostVendorCommodityStatus(String businessUnit, String supplier, String site, String commRef) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorCommodityStatus.class);
        cr.add(Restrictions.eq("commRefNum", commRef));
        cr.add(Restrictions.eq("supplierNumber", supplier));
        cr.add(Restrictions.eq("siteCode", site));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GHostVendorCommodityStatus gHost = (GHostVendorCommodityStatus) cr.uniqueResult();
        return gHost;
    }

    public Boolean deleteGHostVendorCommodityStatus(String businessUnit, String supplier, String site, String commRef) {
        Boolean isSuccess = false;
        GHostVendorCommodityStatus gHost = getGHostVendorCommodityStatus(businessUnit, supplier, site, commRef);
        if (gHost != null) {
            gHost.setTransType("D");
            Transaction tx = null;
            Session session = sessionFactory.openSession();

            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.saveOrUpdate(gHost);
                tx.commit();
                isSuccess = true;
            } catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                isSuccess = false;
                throw e;
            } finally {
                session.close();
            }
        }
        return isSuccess;
    }

    public Boolean updateGHostVendorCommodityStatus(String businessUnit, String supplier, String supStat, String site, String commRef){
        return updateGHostVendorCommodityStatus(businessUnit, supplier, supStat, site, commRef, null, "");
    }

    public Boolean updateGHostVendorCommodityStatus(String businessUnit, String supplier, String supStat, String site, String commRef, String mrpType, String hostOrganization) {
        Boolean isSuccess = false;

        GHostVendorCommodityStatus gHost = getGHostVendorCommodityStatus(businessUnit, supplier, site, commRef);

        if (gHost != null) {
            if (gHost.getSupplierStatus() != null && gHost.getSupplierStatus().equals(supStat)) {
                return true;
            }
            gHost.setTransType("U");
        } else {
            gHost = new GHostVendorCommodityStatus();

            ZNextId tId = getNext("G_HOST_VENDOR_COMMODITY_STATUS", businessUnit, "TRANS_ID");
            gHost.setTransId(tId.getNextId());
            gHost.setBusinessUnit(businessUnit);
            gHost.setSupplierNumber(supplier);
            gHost.setSiteCode(site);
            gHost.setCommRefNum(commRef);
            gHost.setTransType("A");
        }
        gHost.setTranstat("R");
        gHost.setSupplierStatus(supStat);
        gHost.setHostOrganizationVendor(hostOrganization);
        gHost.setHostMrpType(mrpType);

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gHost);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }

        return isSuccess;
    }


}
