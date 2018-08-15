// LINT_TAG F54F7B0EF010424A20AFA3F1E80429B8294CDD8251E9120E6462ACC89623EB06
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiSkipLotHist;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ItemDAO")
@Transactional
public class ItemDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(ItemDAO.class);

    public List<SnUpperLevel> getSnUpperLevelList(ItemApprovalRequest itemApprovalRequest) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", itemApprovalRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("workOrder", itemApprovalRequest.getOrderNum()));
        cr.add(Restrictions.in("ulSerialNumber", itemApprovalRequest.getSerials()));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("deviceApproved", "T"));

        List approvalList = cr.list();

        return approvalList;
    }

    public SnUpperLevel getSnUpperLevel(String businessUnit, String partNumber, String serialNumber, String traceBySerialNumber, String workOrder, String substWorkOrder, Boolean aIsSerialized, String ulLotCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulPartNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));
        boolean isSerialized = aIsSerialized != null && aIsSerialized;// linter forced a change. used to be: isNull(aIsSerialized) ? false : aIsSerialized;
        if (isSerialized) {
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
                            cr.addOrder(Order.asc("ulSerialNumber"));
                        }
                    }
                }
            }
        } else {
            if (ulLotCode != null) {
                cr.add(Restrictions.eq("ulLotCode", ulLotCode));
                cr.addOrder(Order.asc("ulLotCode"));
            }
        }
        cr.addOrder(Order.asc("ulPartNumber"));
        SnUpperLevel snUpperLevel = null;
        List<SnUpperLevel> snUpperLevelList = cr.list();
        if (!snUpperLevelList.isEmpty()) {
            snUpperLevel = snUpperLevelList.get(0); //Return first record in list. 
            if (snUpperLevelList.size() > 1) {
                logger.debug("getSnUpperLevel found " + snUpperLevelList.size() + " upper level records.");
            }
        } else {
            logger.debug("getSnUpperLevel found no matching upper level SN records.");
        }        
        return snUpperLevel;
    }

    //For part replacement - njp
    public SnUpperLevel getPnBySnUpperLevel(String businessUnit, String serialNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("ulSerialNumber", serialNumber));

        SnUpperLevel snUpperLevel = (SnUpperLevel) cr.uniqueResult();

        return snUpperLevel;
    }

    public SnLowerLevel getPnBySnLowerLevel(String businessUnit, String serialNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnLowerLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("llSerialNumber", serialNumber));
        SnLowerLevel snlowerLevel = (SnLowerLevel) cr.uniqueResult();

        return snlowerLevel;
    }

    public SnUpperLevel getSnUpperLevelDrillUp(String businessUnit, String partNumber, String serialNumber, String traceBySerialNumber, String workOrder, String substWorkOrder, String ulLotCode) {
        StringBuilder sb = new StringBuilder(2048);
//        sb.append("SELECT SN_UPPER_LEVEL.ULSN, SN_UPPER_LEVEL.UL_REV, SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_PART_NUMBER, ");
//        sb.append(" SN_UPPER_LEVEL.UL_OPERATION, SN_UPPER_LEVEL.IS_CONFIG_COMPLETE, SN_UPPER_LEVEL.DEVICE_APPROVED, SN_UPPER_LEVEL.WHO_MODIFIED, ");
//        sb.append(" SN_UPPER_LEVEL.UL_CONFIG_MTSN, SN_UPPER_LEVEL.ATTACHMENT_GRP ");
        sb.append("SELECT SN_UPPER_LEVEL.* ");
        sb.append(" FROM SN_UPPER_LEVEL, SN_LOWER_LEVEL ");
        sb.append(" WHERE (SN_UPPER_LEVEL.BUSINESS_UNIT =:BUSINESS_UNIT) ");
        sb.append(" AND (SN_UPPER_LEVEL.R_STATUS = 'A') ");
        sb.append(" AND (SN_UPPER_LEVEL.ULSN = SN_LOWER_LEVEL.LL_ULSN) ");
        sb.append(" AND (SN_UPPER_LEVEL.UL_REV = SN_LOWER_LEVEL.UL_REV) ");
        sb.append(" AND (SN_UPPER_LEVEL.BUSINESS_UNIT = SN_LOWER_LEVEL.BUSINESS_UNIT) ");
        sb.append(" AND (SN_LOWER_LEVEL.LL_PART_NUMBER = :PART_NUMBER) ");

        boolean snAdded = false;
        boolean workOrderAdded = false;
        boolean lotCodeAdded = false;

        if (!StringUtils.isEmpty(serialNumber)) {
            sb.append(" AND (SN_LOWER_LEVEL.LL_SERIAL_NUMBER = :SERIAL_NUMBER) ");
            snAdded = true;
        } else {
            if ("F".equals(traceBySerialNumber)) {
//                sb.append(" AND (UL_SERIAL_NUMBER IS NULL) ");                
            }
            if ("T".equals(traceBySerialNumber) && !substWorkOrder.equals(workOrder)) {
                sb.append(" AND (SN_LOWER_LEVEL.WORK_ORDER = :WORK_ORDER) ");
                workOrderAdded = true;
            }
            if (ulLotCode != null) {
                sb.append(" AND (SN_LOWER_LEVEL.LOT_CODE = :ulLotCode) ");
                lotCodeAdded = true;
            }
        }
        sb.append("ORDER BY UL_PART_NUMBER, UL_SERIAL_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnUpperLevel.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("PART_NUMBER", partNumber);
        if (snAdded) {
            query.setParameter("SERIAL_NUMBER", serialNumber);
        }
        if (workOrderAdded) {
            query.setParameter("WORK_ORDER", workOrder);
        }
        if (lotCodeAdded) {
            query.setParameter("ulLotCode", ulLotCode);
        }
        SnUpperLevel snUpperLevel = null;
        List<SnUpperLevel> snUpperLevelList = query.list();
        if (!snUpperLevelList.isEmpty()) {
            snUpperLevel = snUpperLevelList.get(0); //Return first record in list. 
            if (snUpperLevelList.size() > 1) {
                logger.debug("Drill up found " + snUpperLevelList.size() + " upper level records.");
            }
        } else {
            logger.debug("Drill up found no matching upper level SN records.");
        }

        return snUpperLevel;
    }

    public SnUpperLevel getSnUpperLevel(String businessUnit, Long ulsn, BigDecimal ulRev) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulsn", ulsn));
        cr.add(Restrictions.eq("ulRev", ulRev));
        SnUpperLevel snUpperLevel = (SnUpperLevel) cr.uniqueResult();
        return snUpperLevel;
    }
    
    public SnUpperLevel getSnUpperLevel(String businessUnit, Long ulsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulsn", ulsn));
        cr.add(Restrictions.eq("RStatus", "A"));
        SnUpperLevel snUpperLevel = (SnUpperLevel) cr.uniqueResult();
        return snUpperLevel;
    }
    
    private StringBuilder getLowerLevelResponseSelect() {
        StringBuilder sb = new StringBuilder(512);
        sb.append(" SELECT SN_LOWER_LEVEL.LL_ULSN, SN_LOWER_LEVEL.LL_SERIAL_NUMBER, SN_LOWER_LEVEL.LL_PART_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.LL_CUST_CODE, SN_LOWER_LEVEL.LLSN, SN_LOWER_LEVEL.LL_PART_REVISION, ");
        sb.append(" SN_LOWER_LEVEL.UL_REV, SN_LOWER_LEVEL.RISN, SN_LOWER_LEVEL.LL_CUST_MTSN, SN_LOWER_LEVEL.LL_REF_DESIGNATOR, ");
        sb.append(" SN_LOWER_LEVEL.BUSINESS_UNIT, SN_LOWER_LEVEL.LL_ORDER, SN_LOWER_LEVEL.ATTACHMENT_GRP, SN_LOWER_LEVEL.LOT_CODE, ");
        sb.append(" SN_LOWER_LEVEL.DATE_CODE, SN_LOWER_LEVEL.RECEIVER_NUMBER, SN_LOWER_LEVEL.TRACE_BY_SERIAL_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_LOT_CODE, SN_LOWER_LEVEL.TRACE_BY_DATE_CODE, SN_LOWER_LEVEL.TRACE_BY_RECEIVER_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.HEAT_CODE, SN_LOWER_LEVEL.TRACE_CODE, SN_LOWER_LEVEL.TRACE_BY_HEAT_CODE, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_TRACE_CODE, SN_LOWER_LEVEL.UID_CONFIRMED, SN_LOWER_LEVEL.DATE_CONFIRMED, ");
        sb.append(" SN_LOWER_LEVEL.WHO_CONFIRMED, SN_LOWER_LEVEL.STORED_UID, SN_LOWER_LEVEL.LL_QUANTITY, ");
        sb.append(" SN_LOWER_LEVEL.LL_QTY_TYPE, SN_LOWER_LEVEL.LL_COMPONENT_FIND_NUMBER, SN_LOWER_LEVEL.LL_COMPONENT_LN_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.LL_COMPONENT_TYPE, SN_LOWER_LEVEL.LL_MAKE_BUY, SN_LOWER_LEVEL.LL_EFFECT_START_DATE, ");
        sb.append(" SN_LOWER_LEVEL.LL_EFFECT_END_DATE, SN_LOWER_LEVEL.LL_COMPONENT_RELEASE, ");
        sb.append(" SN_LOWER_LEVEL.LL_COMPONENT_RELEASE_DATE, SN_LOWER_LEVEL.LL_COMPONENT_BOM_CONFIG_ID, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_UID, SN_LOWER_LEVEL.RAW_UID, SN_LOWER_LEVEL.CONCATENATED_UID, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_WORK_ORDER, SN_LOWER_LEVEL.WORK_ORDER, SN_LOWER_LEVEL.LL_DESIGN_REVISION, ");
        sb.append(" SN_LOWER_LEVEL.ALLOW_REV_DIFFERENCE, SN_LOWER_LEVEL.TRACE_BY_SHELF_LIFE, ");
        sb.append(" SN_LOWER_LEVEL.LIFE_CYCLE_DURATION, SN_LOWER_LEVEL.TIME_CONTROLLED_ITEM, SN_LOWER_LEVEL.SOFTWARE_REQUIRED, ");
        sb.append(" SN_LOWER_LEVEL.ITEM_TYPE, SN_LOWER_LEVEL.SOFTWARE_TYPE, SN_LOWER_LEVEL.SOFTWARE_CSC_NAME, ");
        sb.append(" SN_LOWER_LEVEL.SOFTWARE_VERSION, SN_LOWER_LEVEL.REMOVED_LL_SERIAL_NUMBER, SN_LOWER_LEVEL.BUILD_COMMENT, ");
        sb.append(" SN_LOWER_LEVEL.LINE_REPLACEABLE_UNIT, SN_LOWER_LEVEL.COMPONENT_ID, SN_LOWER_LEVEL.COMPONENT_REV, ");
        sb.append(" SN_LOWER_LEVEL.WHO_MODIFIED, SN_LOWER_LEVEL.DATE_MODIFIED, SN_LOWER_LEVEL.QA_CONFIRMED, ");
        sb.append(" SN_LOWER_LEVEL.DATE_QA_CONFIRMED, SN_LOWER_LEVEL.WHO_QA_CONFIRMED, SN_LOWER_LEVEL.DRAWING_REV, ");
        sb.append(" SN_LOWER_LEVEL.DRAWING_NUMBER, SN_LOWER_LEVEL.SUPPLIER, SN_LOWER_LEVEL.FAI_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.CUSTOMER_REPORTABLE, SN_LOWER_LEVEL.LL_PART_PLANNER, SN_LOWER_LEVEL.PHANTOM_NEXT_ASSEMBLY, ");
        sb.append(" SN_LOWER_LEVEL.ECP_NUMBER, SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK, G_ITEM_MASTER.PART_DESC, SN_LOWER_LEVEL.TOTAL_QUANTITY, ");
        sb.append(" G_ITEM_MASTER.PART_CRITICALITY_CODE, G_ITEM_MASTER.EXTERNALLY_MANAGED, ");
        sb.append(" SN_TRANS_CURR.LAST_OPERATION, SN_TRANS_CURR.STEP_ORDER, SN_TRANS_CURR.STEP_ORDER_SUB  ");
        sb.append(" FROM SN_LOWER_LEVEL  ");
        sb.append(" LEFT JOIN G_ITEM_MASTER ");
        sb.append("        ON (SN_LOWER_LEVEL.LL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)  ");
        sb.append("        AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST))   ");
        sb.append(" LEFT JOIN SN_TRANS_CURR ");
        sb.append("        ON (SN_TRANS_CURR.PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER) " );
        sb.append("        AND (SN_TRANS_CURR.SERIALNUM = SN_LOWER_LEVEL.LL_SERIAL_NUMBER) " );
        sb.append("        AND (SN_TRANS_CURR.BUSINESS_UNIT = SN_LOWER_LEVEL.BUSINESS_UNIT) " );
        return sb;
    }
    
    public List<LowerLevelResponseDTO> getSnLowerAudit(String businessUnit, Long ulsn, String partNumber, List<String> businessUnitList ) {
        StringBuilder sb = getLowerLevelResponseSelect();
        
        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :ulsn  ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :bu ");
        sb.append("   AND SN_LOWER_LEVEL.LL_PART_NUMBER = :part ");
        sb.append(" ORDER BY SN_LOWER_LEVEL.UL_REV DESC ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("bu", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("ulsn", ulsn);
        query.setParameter("part", partNumber);

        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseDTO> lowerLevelResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseDTO.add(new LowerLevelResponseDTO(queryResponse));
        }
        return lowerLevelResponseDTO;
    }

         public List<LowerLevelResponseDTO> getTraceableConfigurationLowerLevelAuditTrail(String businessUnit, Long ulsn, BigDecimal ulRev, List<String> businessUnitList) {
        StringBuilder sb = getLowerLevelResponseSelect();
        
        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :LL_ULSN  ");
        sb.append("   AND SN_LOWER_LEVEL.UL_REV = :UL_REV ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append(" ORDER BY SN_LOWER_LEVEL.LL_ORDER ASC ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("LL_ULSN", ulsn);
        query.setParameter("UL_REV", ulRev);

        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseDTO> lowerLevelResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseDTO.add(new LowerLevelResponseDTO(queryResponse));
        }
        return lowerLevelResponseDTO;
    }
         
    public List<LowerLevelResponseDTO> getSnLowerLevel(String businessUnit, Long ulsn, BigDecimal ulRev, List<String> businessUnitList) {
        StringBuilder sb = getLowerLevelResponseSelect();
        
        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :LL_ULSN  ");
        sb.append("   AND SN_LOWER_LEVEL.UL_REV = :UL_REV ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append(" ORDER BY SN_LOWER_LEVEL.LL_ORDER DESC ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("LL_ULSN", ulsn);
        query.setParameter("UL_REV", ulRev);

        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseDTO> lowerLevelResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseDTO.add(new LowerLevelResponseDTO(queryResponse));
        }
        return lowerLevelResponseDTO;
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

    public GItemMaster getItemMasterWithMatchingWorkOrder(String workOrder, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(256);
        sb.append("select * ");
        sb.append("from G_ITEM_MASTER gim ");
        sb.append("where gim.BUSINESS_UNIT in :BUSINESS_UNITS ");
        sb.append("and gim.PART_NUMBER = (select PART_NUMBER  ");
        sb.append("		        from G_WORK_ORDERS  gwo");
        sb.append("		        where gwo.WORK_ORDER = :WORK_ORDER  ");
        sb.append("			  and gwo.BUSINESS_UNIT in :BUSINESS_UNITS) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GItemMaster.class);
        query.setParameterList("BUSINESS_UNITS", businessUnits);
        query.setParameter("WORK_ORDER", workOrder);

        GItemMaster gItemMaster = (GItemMaster) query.uniqueResult();
        return gItemMaster;
    }
    
    public GItemMaster getItemMaster(String partNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMaster( partNumber, businessUnits, session);
    }

    public GItemMaster getItemMaster(String partNumber, List<String> businessUnits, Session session) {
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));

        GItemMaster gItemMaster = (GItemMaster) cr.uniqueResult();
        return gItemMaster;
    }

    public void updateItemMaster(GItemMaster itemMaster) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.update(itemMaster);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }                
    }
    
    public List<GAltItem> getAtlItem(String partNumber, String mfgPartNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GAltItem.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("mfgPartNumber", mfgPartNumber));
        cr.add(Restrictions.eq("RStatus", "A"));

        List<GAltItem> gAtlItem = cr.list();
        return gAtlItem;
    }
    
    public List<GAltItem> getAltItemList(List<String> businessUnits, String partNumber, String preferredPart, String supplier, String supplierPartNumber, String supplierPartRev, String manufacturer, String mfgPartNumber, String mfgPartRev){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAltItem.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(partNumber)){
           if(partNumber.contains("%") || partNumber.contains("_")){
               cr.add(Restrictions.like("partNumber", partNumber));
           }else{
               cr.add(Restrictions.eq("partNumber", partNumber));
           }
        }
        if(!StringHelper.isNullorEmpty(preferredPart)){
           if(preferredPart.contains("%") || preferredPart.contains("_")){
               cr.add(Restrictions.like("preferredPart", preferredPart));
           }else{
               cr.add(Restrictions.eq("preferredPart", preferredPart));
           }
        }
        if(!StringHelper.isNullorEmpty(supplier)){
           if(supplier.contains("%") || supplier.contains("_")){
               cr.add(Restrictions.like("supplier", supplier));
           }else{
               cr.add(Restrictions.eq("supplier", supplier));
           }
        }
        if(!StringHelper.isNullorEmpty(supplierPartNumber)){
           if(supplierPartNumber.contains("%") || supplierPartNumber.contains("_")){
               cr.add(Restrictions.like("supplierPartNumber", supplierPartNumber));
           }else{
               cr.add(Restrictions.eq("supplierPartNumber", supplierPartNumber));
           }
        }
        if(!StringHelper.isNullorEmpty(supplierPartRev)){
           if(supplierPartRev.contains("%") || supplierPartRev.contains("_")){
               cr.add(Restrictions.like("supplierPartRev", supplierPartRev));
           }else{
               cr.add(Restrictions.eq("supplierPartRev", supplierPartRev));
           }
        }
        if(!StringHelper.isNullorEmpty(manufacturer)){
           if(manufacturer.contains("%") || manufacturer.contains("_")){
               cr.add(Restrictions.like("manufacturer", manufacturer));
           }else{
               cr.add(Restrictions.eq("manufacturer", manufacturer));
           }
        }
        if(!StringHelper.isNullorEmpty(mfgPartNumber)){
           if(mfgPartNumber.contains("%") || mfgPartNumber.contains("_")){
               cr.add(Restrictions.like("mfgPartNumber", mfgPartNumber));
           }else{
               cr.add(Restrictions.eq("mfgPartNumber", mfgPartNumber));
           }
        }
        if(!StringHelper.isNullorEmpty(mfgPartRev)){
           if(mfgPartRev.contains("%") || mfgPartRev.contains("_")){
               cr.add(Restrictions.like("mfgPartRev", mfgPartRev));
           }else{
               cr.add(Restrictions.eq("mfgPartRev", mfgPartRev));
           }
        }
        List<GAltItem> gAtlItem = cr.list();
        return gAtlItem;
    }

    public BigDecimal getSnUpperLevelSumUlQuantity(String workOrder, String businessUnit) {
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
//        BigDecimal configCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
//        BigDecimal configCount = new BigDecimal(result.toString());
        BigDecimal configCount = new BigDecimal(((result == null) ? "0" : result.toString()));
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
//        BigDecimal configCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal configCount = new BigDecimal(result.toString());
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
        sb.append("    from G_SERIAL_ASSIGN  ");
        sb.append("    where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("    and WORK_ORDER = :WORK_ORDER)  ");
        sb.append("and UL_SERIAL_NUMBER not in (Select SERIALNUM  ");
        sb.append("    from SN_TRANS_HIST  ");
        sb.append("    where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("    and OPERATION = :SCRAP_OPERATION) ");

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
//        BigDecimal configCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal configCount = new BigDecimal(result.toString());
        return configCount;
    }

    public List<GWorkOrdersPickList> getPickListValues( String workOrder, String llPartNumber, String llComponentBomConfigID, List<String> businessUnits) {
        logger.debug("workOrder: " + workOrder);
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("component", llPartNumber));
        if(!StringHelper.isNullorEmpty(llComponentBomConfigID)) {
            cr.add(Restrictions.eq("llComponentBomConfigId", llComponentBomConfigID));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GWorkOrdersPickList> gWorkOrdersPickListList = cr.list();
        return gWorkOrdersPickListList;
    }

    public List<SnUpperLevel> getLevels(String businessUnit, String serialNumber, Long ulsn, String partNumber) {
        StringBuilder sb = new StringBuilder(200);
        sb.append(" SELECT * ");
        sb.append(" FROM SN_UPPER_LEVEL U, SN_LOWER_LEVEL L ");
        sb.append(" WHERE (L.LL_SERIAL_NUMBER = :llSerialNumber) ");
        sb.append("   AND (U.ULSN = L.LL_ULSN) ");
        sb.append("   AND (U.UL_REV = L.UL_REV) ");
        sb.append("   AND (U.BUSINESS_UNIT = L.BUSINESS_UNIT) ");
        sb.append("   AND (U.ULSN <> :ulsn) ");
        sb.append("   AND (U.BUSINESS_UNIT = :businessUnit) ");
        sb.append("   AND (U.R_STATUS = 'A') ");
        if (StringUtils.isNotBlank(partNumber)) {
            sb.append(" AND (L.LL_PART_NUMBER = :llPartNumber) ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnUpperLevel.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("llSerialNumber", serialNumber);
        query.setParameter("ulsn", ulsn);
        if (StringUtils.isNotBlank(partNumber)) {
            query.setParameter("llPartNumber", partNumber);
        }

        List<SnUpperLevel> snUpperLevelList = query.list();
        return snUpperLevelList;
    }

    public BigDecimal getUlLlDupCount(String serialNumber, String businessUnit, String partNumber, long ulsn) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT COUNT(*) AS QTY ");
        sb.append(" FROM SN_UPPER_LEVEL U, SN_LOWER_LEVEL L  ");
        sb.append(" WHERE (LL_SERIAL_NUMBER = :llSerialNumber) ");
        sb.append("  AND (U.ULSN = L.LL_ULSN)  ");
        sb.append("  AND (U.UL_REV = L.UL_REV)  ");
        sb.append("  AND (U.BUSINESS_UNIT = L.BUSINESS_UNIT)  ");
        sb.append("  AND (U.BUSINESS_UNIT = :businessUnit)  ");
        sb.append("  AND (U.R_STATUS = 'A')  ");
        sb.append("  AND (LL_PART_NUMBER = :llPartNumber) ");
        sb.append("  AND (U.ULSN <> :ulsn) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("llSerialNumber", serialNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("llPartNumber", partNumber);
        query.setParameter("ulsn", ulsn);
//        BigDecimal dupCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal dupCount = new BigDecimal(result.toString());
        return dupCount;
    }

    public void saveSnUpperLevel(SnUpperLevel snUpperLevel) throws Exception {

        if (snUpperLevel.getUlsn() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_UPPER_LEVEL", snUpperLevel.getBusinessUnit(), "ULSN");
            snUpperLevel.setUlsn(zNextIdSnUpperLevel.getNextId());
        }
        
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snUpperLevel);
            tx.commit();
        } catch (IllegalArgumentException e) {
            if (tx != null) {
                tx.rollback();
            }
            throw new Exception(e);
        } finally {
            session.close();
        }
    }
    
    public void saveSnLowerLevel(SnLowerLevel snLowerLevel) throws Exception {

        if (snLowerLevel.getLlsn() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_LOWER_LEVEL", snLowerLevel.getBusinessUnit(), "LLSN");
            snLowerLevel.setLlsn(zNextIdSnUpperLevel.getNextId());
        }
        
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snLowerLevel);
            tx.commit();
        } catch (IllegalArgumentException e) {
            if (tx != null) {
                tx.rollback();
            }
            throw new Exception(e);
        } finally {
            session.close();
        }
    }
    
    public Boolean isPhantomPart(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT ITEM_TYPE FROM G_ITEM_MASTER ");
        sql.append("where PART_NUMBER = :PART_NUMBER and BUSINESS_UNIT = :BUSINESS_UNIT ");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Object[] o = (Object[]) query.uniqueResult();
        return ((o != null) && ("P".equals((String) o[1])));
    }

    public List<Object[]> getRecordsToChangePart(String businessUnit, String ulPartNumber, String ulSerialNumber, String llPartNumber, String llSerialNumber) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
//        sql.append("Select SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_PART_NUMBER, SN_LOWER_LEVEL.LL_PART_NUMBER, SN_LOWER_LEVEL.LL_SERIAL_NUMBER, SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK from SN_LOWER_LEVEL INNER JOIN SN_UPPER_LEVEL ON SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT ");
//        sql.append("WHERE SN_UPPER_LEVEL.UL_SERIAL_NUMBER =  :ulSerialNumber ");
//        sql.append("AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");
//        sql.append("AND SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit ");
//        sql.append("AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
//        sql.append("AND SN_LOWER_LEVEL.LL_SERIAL_NUMBER = :llSerialNumber ");
//        sql.append("AND SN_LOWER_LEVEL.LL_PART_NUMBER = :llPartNumber ");

        sql.append("with THIS(COMPUTEDLEVEL, BUSINESS_UNIT, UL_PART_NUMBER, UL_SERIAL_NUMBER, SN_UPPER_LEVEL_PK, LL_PART_NUMBER, LL_SERIAL_NUMBER,  SN_LOWER_LEVEL_PK ) \n"
                + "as\n"
                + "(\n"
                + "select \n"
                + "0, \n"
                + "UL.BUSINESS_UNIT,      \n"
                + "UL.UL_PART_NUMBER, \n"
                + "UL.UL_SERIAL_NUMBER, \n"
                + "UL.SN_UPPER_LEVEL_PK, \n"
                + "LL.LL_PART_NUMBER, \n"
                + "LL.LL_SERIAL_NUMBER, \n"
                + "LL.SN_LOWER_LEVEL_PK\n"
                + "from            \n"
                + "SN_UPPER_LEVEL as UL full outer join\n"
                + "SN_LOWER_LEVEL as LL on UL.ULSN = LL.LL_ULSN \n"
                + "and UL.ULSN = LL.LL_ULSN \n"
                + "and UL.UL_REV = LL.UL_REV \n"
                + "and UL.BUSINESS_UNIT = LL.BUSINESS_UNIT\n"
                + "where UL.R_STATUS = 'A'\n"
                + "and UL.BUSINESS_UNIT = :businessUnit     \n"
                + //BU
                "and LL.LL_PART_NUMBER = :llPartNumber    \n"
                + //Lower level part number
                "and LL.LL_SERIAL_NUMBER = :llSerialNumber \n"
                + //Lower level serial number
                "\n"
                + "union all\n"
                + "\n"
                + "select  \n"
                + "COMPUTEDLEVEL + 1,  \n"
                + "LL.BUSINESS_UNIT,\n"
                + "UL.UL_PART_NUMBER, \n"
                + "UL.UL_SERIAL_NUMBER, \n"
                + "UL.SN_UPPER_LEVEL_PK, \n"
                + "LL.LL_PART_NUMBER, \n"
                + "LL.LL_SERIAL_NUMBER, \n"
                + "LL.SN_LOWER_LEVEL_PK\n"
                + "from            \n"
                + "SN_UPPER_LEVEL as UL   join\n"
                + "SN_LOWER_LEVEL as LL on UL.ULSN = LL.LL_ULSN \n"
                + "and  UL.UL_REV = LL.UL_REV \n"
                + "and  UL.BUSINESS_UNIT = LL.BUSINESS_UNIT\n"
                + "join  THIS as YUP on  YUP.UL_PART_NUMBER  = LL.LL_PART_NUMBER \n"
                + "and YUP.UL_SERIAL_NUMBER = LL.LL_SERIAL_NUMBER\n"
                + "and YUP.BUSINESS_UNIT = LL.BUSINESS_UNIT\n"
                + ")\n"
                + "\n"
                + "select  \n"
                + "* \n"
                + "from \n"
                + "THIS \n"
                + "where COMPUTEDLEVEL = (select max(COMPUTEDLEVEL) from THIS)");

        SQLQuery query = session.createSQLQuery(sql.toString());
//        query.setParameter("ulSerialNumber", ulSerialNumber);
//        query.setParameter("ulPartNumber", ulPartNumber);
        query.setParameter("llSerialNumber", llSerialNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("llPartNumber", llPartNumber);

        List<Object[]> queryResult = query.list();
        return queryResult;
    }

    public Boolean updateRecordsToChangePart(String businessUnit, String ulPartNumber, String ulSerialNumber, String llPartNumber, String llSerialNumber, String llPk, String newllPartNumber, String newllSerialNumber) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("UPDATE SN_LOWER_LEVEL ");
        sql.append("SET SN_LOWER_LEVEL.LL_SERIAL_NUMBER = :newllSerialNumber, SN_LOWER_LEVEL.LL_PART_NUMBER = :newllPartNumber ");
        sql.append("WHERE SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK = :llPk ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("newllSerialNumber", newllSerialNumber);
        query.setParameter("newllPartNumber", newllPartNumber);
        BigDecimal key = new BigDecimal(llPk);
        query.setParameter("llPk", key);

        int isSucess = query.executeUpdate();
        return (isSucess > 0);
    }
    
    public PartNumberResponseDTO getPartNumByPO(List<String> businessUnitList, String poNumber, long poLine, long releaseNum, String supplierNumber){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT RI.PO_NUMBER, RI.PO_LINE, RI.BUSINESS_UNIT, RI.PART_NUMBER, RI.MFG_PART_NUMBER, GI.PART_DESC, GI.COMM_REF_NUM, GI.PART_REVISION, GI.MSL_LEVEL, GI.PART_BUYER, GI.TRACE_BY_HEAT_CODE, GI.TRACE_BY_DATE_CODE, GI.TRACE_BY_LOT_CODE, GI.TRACE_BY_SERIAL_NUMBER, GI.MODEL_NUMBER, GI.PART_CRITICALITY_CODE, RI.SUPPLIER, RI.SITE_CODE  ");
        sql.append("FROM RI_PO_LINE_ITEM RI, G_ITEM_MASTER GI ");
        sql.append("WHERE RI.PART_NUMBER = GI.PART_NUMBER ");
        sql.append("AND RI.BUSINESS_UNIT = GI.BUSINESS_UNIT ");
        sql.append("AND RI.PO_NUMBER = :poNumber ");
        sql.append("AND RI.PO_LINE = :poLine ");
        sql.append("AND RI.RELEASE_NUM = :releaseNum ");
//        sql.append("AND RI.SUPPLIER = :supplierNumber ");
        sql.append("AND RI.BUSINESS_UNIT IN (:businessUnitList) ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLine);
        query.setParameter("releaseNum", releaseNum);
//        query.setParameter("supplierNumber", supplierNumber);
        query.setParameterList("businessUnitList", businessUnitList);
        Object[] queryResult = (Object[]) query.uniqueResult();
        
        PartNumberResponseDTO response = null;
        if(queryResult != null){
            response = new PartNumberResponseDTO();
            response.setPoNumber((String)queryResult[0]);
            response.setPoLine((queryResult[1] != null)?((BigDecimal)queryResult[1]).longValueExact() : 0);
            response.setBusinessUnit((String)queryResult[2]); 
            response.setPartNumber((String)queryResult[3]);
            response.setMfgPartNumber((String)queryResult[4]);
            response.setPartDesc((String)queryResult[5]);
            response.setCommRefNum((String)queryResult[6]);
            response.setPartRevision((String)queryResult[7]);
            response.setMslLevel((String)queryResult[8]);
            response.setPartBuyer((queryResult[9] != null)? (String)queryResult[9]: null);
            response.setTraceByHeatCode((String)queryResult[10]);
            response.setTraceByDateCode((String)queryResult[11]);
            response.setTraceByLotCode((String)queryResult[12]);
            response.setTraceBySerialNumber((String)queryResult[13]);
            response.setModelNumber((String)queryResult[14]);
            response.setPartCriticalityCode((String)queryResult[15]);
            response.setSupplier((String)queryResult[16]);
            response.setSiteCode((String)queryResult[17]);
        }
        return response;
      }
    
    public GItemMasterPartInfoResponseDTO getPartInfo(GItemMasterPartInfoRequestDTO request) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT PART_DESC, COMM_REF_NUM  ");
        sb.append("from G_ITEM_MASTER  ");
        sb.append("where (PART_NUMBER = :PART_NUMBER)  ");
        sb.append("and R_STATUS = 'A' ");
        sb.append("and (BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU))  ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("PART_NUMBER", request.getPartNumber());
        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        query.setParameter("MBU", request.getMasterBusinessUnit());
        
        Object[] queryResult = (Object[]) query.uniqueResult();
        GItemMasterPartInfoResponseDTO result = null;
        if(queryResult != null){
            result = new GItemMasterPartInfoResponseDTO();
            result.setPartNumberDescription((String)queryResult[0]);
            result.setCommodityCode((String)queryResult[1]);            
        }
        return result;
    }
    
    public List<GItemMaster> findPartNumberList(List<String> buList, FindPartNumberRequestDTO request) {
        String partNumber = request.getPartNumber();
        if(request.isIsTypeAhead()){
            partNumber = partNumber + "%";  //When using with auto complete text box
        }
        String commodityCode = request.getCommodityCode();
        String partGroup = request.getPartGroup();
        String routeCode = request.getRouteCode();
        String altMfgPart = request.getAltMfgPart();
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.in("businessUnit", buList));
        if(!StringHelper.isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                cr.add(Restrictions.like("partNumber", partNumber));
            }else{
                cr.add(Restrictions.eq("partNumber", partNumber));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getPartDesc())){
            if(request.getPartDesc().contains("%") || request.getPartDesc().contains("_")){
                cr.add(Restrictions.like("partDesc", request.getPartDesc()));
            }else{
                cr.add(Restrictions.eq("partDesc", request.getPartDesc()));
            }
        }
        if(!StringHelper.isNullorEmpty(commodityCode)){
            if(commodityCode.contains("%") || commodityCode.contains("_")){
                cr.add(Restrictions.like("commRefNum", commodityCode));
            }else{
                cr.add(Restrictions.eq("commRefNum", commodityCode));
            }
        }
        if(!StringHelper.isNullorEmpty(partGroup)){
            if(partGroup.contains("%") || partGroup.contains("_")){
                cr.add(Restrictions.like("partGroup", partGroup));
            }else{
                cr.add(Restrictions.eq("partGroup", partGroup));
            }
        }
        if(!StringHelper.isNullorEmpty(routeCode) ){
            if(routeCode.contains("%") || routeCode.contains("_")){
                cr.add(Restrictions.like("routeCodeSn", routeCode));
            }else{
                cr.add(Restrictions.eq("routeCodeSn", routeCode));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getItemMake()) ){
            cr.add(Restrictions.eq("itemMake", request.getItemMake()));
        }
        if(!StringHelper.isNullorEmpty(request.getItemBuy()) ){
            cr.add(Restrictions.eq("itemMake", request.getItemBuy()));
        }
        if(!StringHelper.isNullorEmpty(request.getInspRequired()) ){
            cr.add(Restrictions.eq("inspRequired", request.getInspRequired()));
        }
        if(!StringHelper.isNullorEmpty(request.getRiPlanningRequired()) ){
            cr.add(Restrictions.eq("riPlanningRequired", request.getRiPlanningRequired()));
        }
        if(!StringHelper.isNullorEmpty(request.getItemType())){
            cr.add(Restrictions.eq("itemType", request.getItemType()));
        }
        if(!StringHelper.isNullorEmpty(altMfgPart)){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GAltItem.class);
            detachedCr.add(Restrictions.in("businessUnit", buList));
            detachedCr.add(Restrictions.eq("RStatus", "A"));
            if(altMfgPart.contains("%") || altMfgPart.contains("_")){
                detachedCr.add(Restrictions.like("mfgPartNumber", altMfgPart));
            }else{
                detachedCr.add(Restrictions.eq("mfgPartNumber", altMfgPart));
            }
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("partNumber")));
            cr.add(Subqueries.propertyIn("partNumber", detachedCr));
        }
        if ( StringUtils.isNotEmpty( request.getPartFamily() ) ) {
            cr.add( Restrictions.eq( "partFamily", request.getPartFamily()));
        }
        if ( StringUtils.isNotEmpty( request.getSerialNumberUniqueness() ) ) {
            cr.add( Restrictions.eq( "serialNumberUniqueness", request.getSerialNumberUniqueness()));
        }
        cr.add(Restrictions.eq("RStatus", "A"));

        List<GItemMaster> gItemMasters = cr.list();
        return gItemMasters;
    }
    
    public List<RiMaster> getRiMaster(String partNumber, String supplier, List<String> businessUnits, String SiteCode, boolean manageSupplierBySiteCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiMaster.class);
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(manageSupplierBySiteCode){
            cr.add(Restrictions.eq("siteCode", SiteCode));
        }
        List<RiMaster> response = cr.list();
        return response;
    }
    
    public void updateRiMaster(RiMaster riMaster) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            RiSkipLotHist riSkipLotHist = new RiSkipLotHist();
            BeanUtils.copyProperties(riMaster, riSkipLotHist);
            riSkipLotHist.setWhoModified(riMaster.getSkipWhoMod());
            riSkipLotHist.setDateModified(riMaster.getSkipDateMod());
            riSkipLotHist.setRevision(riMaster.getSkipRev());
            session.saveOrUpdate(riMaster);
            session.save(riSkipLotHist);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    public List<Long> getIp(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT i.ipsn  \n");
        sb.append("FROM ip_record i, ip_transact ism  \n");
        sb.append("WHERE i.business_unit = :businessUnit  \n");
        sb.append("AND i.business_unit = ism.business_unit  \n");
        sb.append("AND i.ipsn = ism.ipsn  \n");
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND ism.serial_num = :sn  \n");  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          sb.append("AND ism.lot_code = :lotCode  \n");  
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          sb.append("AND ism.heat_code = :heatCode  \n");  
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          sb.append("AND ism.date_code = :dateCode  \n");  
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          query.setParameter("lotCode", lotCode);   
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          query.setParameter("heatCode", heatCode);   
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          query.setParameter("dateCode", dateCode);   
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }
        
        return result;
    }
    
    public List<Long> getNc(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT n.ncsn  \n");
        sb.append("FROM nonconform n, nc_serial_master nsm  \n");
        sb.append("WHERE n.business_unit = :businessUnit  \n");
        sb.append("AND n.business_unit = nsm.business_unit  \n");
        sb.append("AND  n.ncsn = nsm.ncsn  \n");
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND nsm.sn = :sn  \n");  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          sb.append("AND nsm.lot_code = :lotCode  \n");  
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          sb.append("AND nsm.heat_code = :heatCode  \n");  
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          sb.append("AND nsm.date_code = :dateCode  \n");  
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          query.setParameter("lotCode", lotCode);   
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          query.setParameter("heatCode", heatCode);   
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          query.setParameter("dateCode", dateCode);   
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }
        return result;
    }
    
    public List<Long> getRi(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT r.risn  \n");
        sb.append("FROM ri_record r, ri_transact rsm  \n");
        sb.append("WHERE r.business_unit = :businessUnit  \n");
        sb.append("AND r.business_unit = rsm.business_unit  \n");
        sb.append("AND r.receiver_num = rsm.receiver_num  \n");
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND rsm.beginning_sn = :sn  \n");  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          sb.append("AND rsm.lot_code = :lotCode  \n");  
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          sb.append("AND rsm.heat_code = :heatCode  \n");  
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          sb.append("AND rsm.date_code = :dateCode  \n");  
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          query.setParameter("lotCode", lotCode);   
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          query.setParameter("heatCode", heatCode);   
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          query.setParameter("dateCode", dateCode);   
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }
        
        return result;
    }
    
    public List<Long> getTi(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT t.snsn  \n");
        sb.append("FROM sn_trans_hist t  \n");
        sb.append("WHERE t.business_unit = :businessUnit  \n");
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND t.serialnum = :sn  \n");  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          sb.append("AND t.lot_code = :lotCode  \n");  
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          sb.append("AND t.heat_code = :heatCode  \n");  
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          sb.append("AND t.date_code = :dateCode  \n");  
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);  
        }
        if ( StringUtils.isNotEmpty( lotCode ) ) {
          query.setParameter("lotCode", lotCode);   
        } 
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          query.setParameter("heatCode", heatCode);   
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          query.setParameter("dateCode", dateCode);   
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }
        
        return result;
    }
    
        
    public List<SnBomUpper> getBomUpperLevelList(String partNumber,String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(SnBomUpper.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulPartNumber", partNumber));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("ulPartRev"));
        
        List<SnBomUpper> snBomUpper =  (List<SnBomUpper>) cr.list();
        return snBomUpper;
    }
    
    
    public SnBomUpper getsnBomUpperLevel(String partNumber,String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        String partNum = partNumber;
        String WO = workOrder;
        String BU = businessUnit;
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnBomUpper.class);
        Projection proj = Projections.max("bomRevision");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.add(Restrictions.eq("ulPartNumber", partNumber));
        maxRevisionQuery.add(Restrictions.eq("workOrder", workOrder));
        maxRevisionQuery.add(Restrictions.eq("RStatus", "A"));
        
        maxRevisionQuery.setProjection(proj);
        
        Criteria cr = session.createCriteria(SnBomUpper.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulPartNumber", partNumber));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Subqueries.propertyEq("bomRevision", maxRevisionQuery));
        
        SnBomUpper snBomUpper = (SnBomUpper) cr.uniqueResult();
 
        return snBomUpper;
    }
    
    public List<SnBomLower> getsnBomLowerList(String businessUnit, Long llUlsn, BigDecimal ulRev) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(SnBomLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("llUlsn", llUlsn));
        cr.add(Restrictions.eq("ulRev", ulRev));

        return (List<SnBomLower>)  cr.list();
    }

    public List<SnBomLower> getsnBomLower(String ulPartNumber, String llPartNumber, String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<SnBomLower> result = new ArrayList<>();
        SnBomUpper snBomUpper = getsnBomUpperLevel(ulPartNumber, workOrder, businessUnit);        
        if (!isNull(snBomUpper)) {
            Criteria cr = session.createCriteria(SnBomLower.class);
            cr.add(Restrictions.eq("llUlsn", snBomUpper.getUlsn()));
            cr.add(Restrictions.eq("ulRev", snBomUpper.getUlRev()));
            cr.add(Restrictions.eq("llPartNumber", llPartNumber));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            result = (List<SnBomLower>) cr.list();
        }
        
        return result;
    }
    
    public void insertSnUpperLevel(SnUpperLevel snUpperLevel) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.saveOrUpdate(snUpperLevel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }                
    }
    
    public void updateSnUpperLevel(SnUpperLevel snUpperLevel) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.update(snUpperLevel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }                
    }
    
    public void insertSnLowerLevel(SnLowerLevel snLowerLevel) throws Exception  {
        
        ZNextId zNext = getNext("SN_LOWER_LEVEL", snLowerLevel.getBusinessUnit(), "LLSN");
        snLowerLevel.setLlsn(zNext.getNextId());
        
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.save(snLowerLevel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }                
    }

    public List<GFracasIdentifier> getGFracasIdentifierList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFracasIdentifier.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("fracasIdentifier"));
        
        return (List<GFracasIdentifier>)  cr.list();
    }
    
    public List<GWarehouse> getGWarehouseList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWarehouse.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("warehouse"));
        
        return (List<GWarehouse>)  cr.list();
    }
     
}
