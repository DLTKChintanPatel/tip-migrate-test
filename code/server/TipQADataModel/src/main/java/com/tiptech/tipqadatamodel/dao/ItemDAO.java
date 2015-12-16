package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ItemDAO extends BaseDAO {

    public List<SnUpperLevel> getItemApprovalResponse(ItemApprovalRequest itemApprovalRequest) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", itemApprovalRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("workOrder", itemApprovalRequest.getOrderNum()));
        cr.add(Restrictions.eq("ulPartNumber", itemApprovalRequest.getPartNum()));
        cr.add(Restrictions.in("ulSerialNumber", itemApprovalRequest.getSerials()));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("deviceApproved", "T"));

        List approvalList = cr.list();

        return approvalList;
    }

    public List<SnUpperLevel> getSnUpperLevelList(String businessUnit, String partNumber, String serialNumber, String traceBySerialNumber, String workOrder, String substWorkOrder) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulPartNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));
        if (!StringUtils.isEmpty(serialNumber)) {
            cr.add(Restrictions.eq("ulSerialNumber", serialNumber));
        } else {
            if ("T".equals(traceBySerialNumber)) {
                cr.add(Restrictions.isNull("ulSerialNumber"));
            } else {
                if ("F".equals(traceBySerialNumber)) {
                    if (!StringUtils.isEmpty(workOrder)) {
                        cr.add(Restrictions.eq("workOrder", workOrder));
                    } else if (!StringUtils.isEmpty(substWorkOrder)) {
                        cr.add(Restrictions.eq("workOrder", substWorkOrder));
                    }
                }
            }
        }
        cr.addOrder(Order.asc("ulPartNumber"));
        cr.addOrder(Order.asc("ulSerialNumber"));

        List<SnUpperLevel> snUpperLevelList = cr.list();

        return snUpperLevelList;
    }

    public SnSetup getSnSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT * ");
        sb.append("from SN_SETUP  ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
        sb.append("        	      from SN_SETUP  ");
        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        SnSetup snSetup = (SnSetup) query.uniqueResult();
        return snSetup;
    }

    public GItemMaster getItemMasterWithMatchingWorkOrder(String workOrder, String businessUnit) {
        StringBuilder sb = new StringBuilder(256);
        sb.append("Select * ");
        sb.append("from G_ITEM_MASTER  gim ");
        sb.append("where gim.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append("and gim.PART_NUMBER = (Select PART_NUMBER  ");
        sb.append("		        from G_WORK_ORDERS  gwo");
        sb.append("		        where gwo.WORK_ORDER = :WORK_ORDER  ");
        sb.append("			  and gwo.BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GItemMaster.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        GItemMaster gItemMaster = (GItemMaster) query.uniqueResult();
        return gItemMaster;
    }

    public GItemMaster getItemMaster(String partNumber, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));

        GItemMaster gItemMaster = (GItemMaster) cr.uniqueResult();
        return gItemMaster;
    }

    public Long getSnUpperLevelSumUlQuantity(String workOrder, String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT SUM(UL_QUANTITY)  ");
        sb.append("from SN_UPPER_LEVEL  ");
        sb.append("where (WORK_ORDER = :WORK_ORDER)  ");
        sb.append("and ((UL_SERIAL_NUMBER IS NULL) or (UL_SERIAL_NUMBER = '')) ");
        sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and (R_STATUS = 'A') ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        Long configCount = (Long) query.uniqueResult();

        if (configCount == null) {
            configCount = 0L;
        }
        return configCount;
    }

    public BigDecimal getSnUpperLevelConfigCount(String workOrder, String businessUnit, String isConfigComplete, String deviceApproved) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT count(*)  ");
        sb.append("from SN_UPPER_LEVEL  ");
        sb.append("where (WORK_ORDER = :WORK_ORDER)  ");
        sb.append("and ((UL_SERIAL_NUMBER IS NULL) or (UL_SERIAL_NUMBER = ''))  ");
        sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and (R_STATUS = 'A') ");

        if (isConfigComplete.length() > 0) {
            sb.append("and (IS_CONFIG_COMPLETE = '" + isConfigComplete + "') ");
        }

        if (deviceApproved.length() > 0) {
            sb.append("and (DEVICE_APPROVED = '" + deviceApproved + "') ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        BigDecimal configCount = (BigDecimal) query.uniqueResult();

        return configCount;
    }

    public BigDecimal getSnUpperLevelConfigScrapCount(String workOrder, String businessUnit, String ulPartNumber, String scrapOperation, String isConfigComplete, String deviceApproved) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT count(*) ");
        sb.append("from SN_UPPER_LEVEL  ");
        sb.append("where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("and (R_STATUS = 'A')  ");
        sb.append("and (UL_PART_NUMBER = :UL_PART_NUMBER)  ");
        sb.append("and UL_SERIAL_NUMBER in (SELECT SERIALNUM  ");
        sb.append("				from G_SERIAL_ASSIGN  ");
        sb.append("				where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("				and WORK_ORDER = :WORK_ORDER)  ");
        sb.append("				and UL_SERIAL_NUMBER not in (Select SERIALNUM  ");
        sb.append("                						from SN_TRANS_HIST  ");
        sb.append("								where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("								and OPERATION = :SCRAP_OPERATION) ");

        if (isConfigComplete.length() > 0) {
            sb.append("and (IS_CONFIG_COMPLETE = '" + isConfigComplete + "') ");
        }

        if (deviceApproved.length() > 0) {
            sb.append("and (DEVICE_APPROVED = '" + deviceApproved + "') ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("UL_PART_NUMBER", ulPartNumber);
        query.setParameter("SCRAP_OPERATION", scrapOperation);
        BigDecimal configCount = (BigDecimal) query.uniqueResult();

        return configCount;
    }
}
