// LINT_TAG 47A56D7B5B87F2D7EA7C803E4CAC9F45E689DF561F3BDE64F13B18323C61E1F1
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnCustomPopup;
import com.tiptech.tipqadatamodel.domain.SnDefectPopup;
import com.tiptech.tipqadatamodel.domain.SnTransSpecInstRel;
import com.tiptech.tipqadatamodel.dto.SnRefDesignatorDTO;
import com.tiptech.tipqadatamodel.dto.ComponentPartFromBOMDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "TestInspectDAO" )
@Transactional
public class TestInspectDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public String getWOPartRev(String serialnum, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT G_WORK_ORDERS.PART_REVISION ");
        sql.append("FROM G_SERIAL_ASSIGN, G_WORK_ORDERS ");
        sql.append("WHERE (G_SERIAL_ASSIGN.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) ");
        sql.append("AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT) ");
        sql.append("AND (G_SERIAL_ASSIGN.SERIALNUM = :serialnum) ");
        sql.append("AND (G_SERIAL_ASSIGN.PART_NUMBER = :partNumber) ");
        sql.append("AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("serialnum", serialnum);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        
        String response = (String) query.uniqueResult();
        if (isNull(response)){
            response = "";
        }
        return response;
    }
    
    public List<SnRefDesignatorDTO> getRefDesignatorList(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append("select distinct LL_PART_NUMBER, LL_REF_DESIGNATOR ");
        sql.append("FROM SN_BOM_UPPER SBU, SN_BOM_LOWER SBL WHERE (SBU.UL_PART_NUMBER = :partNumber) ");
        sql.append("and(SBU.BUSINESS_UNIT = :businessUnit) ");
        sql.append("and(SBU.R_STATUS = 'A') ");
        sql.append("and(SBL.LL_ULSN = SBU.ULSN) ");
        sql.append("and(SBL.BUSINESS_UNIT = SBU.BUSINESS_UNIT)");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> queryResponse = query.list();
        List<SnRefDesignatorDTO> response = new ArrayList<>();
        for (Object[] record : queryResponse) {
            SnRefDesignatorDTO dto = new SnRefDesignatorDTO();
            dto.setLlPartNumber((String) record[0]);
            dto.setLlRefDesignator((String) record[1]);
            response.add(dto);
        }
        return response;
    }

    public List<ComponentPartFromBOMDTO> getSnBomLowerComponents(String partNumber, String businessUnit, String partRev, String refDesignator) {
        List<ComponentPartFromBOMDTO> response = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        
        sql.append("SELECT DISTINCT SN_BOM_LOWER.LL_PART_NUMBER, SN_BOM_LOWER.LL_PN_REV ");
        sql.append("FROM SN_BOM_LOWER, SN_BOM_UPPER ");
        sql.append("WHERE (SN_BOM_UPPER.UL_PART_NUMBER = :partNumber) ");
        sql.append("AND (SN_BOM_UPPER.BUSINESS_UNIT = :businessUnit) ");
        if ("".compareTo(partRev) != 0){
            sql.append("AND (SN_BOM_UPPER.UL_PART_REV = :partRev) ");
        }
        sql.append("AND (SN_BOM_LOWER.LL_ULSN = SN_BOM_UPPER.ULSN) ");
        sql.append("AND (SN_BOM_LOWER.BUSINESS_UNIT = SN_BOM_UPPER.BUSINESS_UNIT) ");
        sql.append("AND (SN_BOM_LOWER.LL_REF_DESIGNATOR = :refDesignator)");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        if ("".compareTo(partRev) != 0){
            query.setParameter("partRev", partRev);
        }
        query.setParameter("refDesignator", refDesignator);
        
        List<Object[]> queryResponse = query.list();
        queryResponse.stream().forEach((record) -> {
            response.add(new ComponentPartFromBOMDTO(record));
        });
        
        return response;
    }

    public SupplierSiteDTO getSupplierFromReceiver(String serialnum, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append("Select SUPPLIER, SITE_CODE ");
        sql.append("from RI_RECORD ");
        sql.append("where RECEIVER_NUM = ");
        sql.append("(Select RECEIVER_NUM from RI_TRANSACT where RI_TRANSACT_SN = ");
        sql.append("(Select max (RI_TRANSACT_SN) from ");
        sql.append("RI_TRANSACT ");
        sql.append("where(BEGINNING_SN ");
        sql.append("= :serialnum) ");
        sql.append("and (PART_NUMBER = :partNumber) ");
        sql.append("and (BUSINESS_UNIT = :businessUnit)) ");
        sql.append("and (BUSINESS_UNIT = :businessUnit) ");
        sql.append(") ");
        sql.append("and (BUSINESS_UNIT = :businessUnit) ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("serialnum", serialnum);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        return new SupplierSiteDTO((Object[]) query.uniqueResult());
    }
    
    public void saveSnCustomPopup(SnCustomPopup customPopup){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(customPopup);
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
    
    public void saveSnDefectPopup(SnDefectPopup snDefectPopup){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(snDefectPopup);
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
    
    public void saveSnTransSpecInstRel(SnTransSpecInstRel snTransSpecInstRel){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(snTransSpecInstRel);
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
    
    public Boolean isNcLinkedSnTestInsp(String businessUnit, String serialNum, String partNumber, String workOrder, String operation, Long stepOrder, Long stepOrderSub) {
        if (businessUnit == null || partNumber == null || workOrder == null || operation == null || stepOrder == null || stepOrderSub == null){
            return false;
        }
        
        StringBuilder sb = new StringBuilder(200);
        sb.append("select count(*) ");
        sb.append("from SN_TRANS_HIST ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT) ");
        if (!isNull(serialNum) && !serialNum.isEmpty()) {
            sb.append("  and (SERIALNUM = :SERIALNUM) ");
        }
        sb.append("  and (PART_NUMBER = :PART_NUMBER) ");
        sb.append("  and (WORK_ORDER = :WORK_ORDER) ");
        sb.append("  and (OPERATION = :OPERATION) ");
        sb.append("  and (STEP_ORDER = :STEP_ORDER) ");
        sb.append("  and (STEP_ORDER_SUB = :STEP_ORDER_SUB) ");
        sb.append("  and (R_STATUS = 'A') ");
        sb.append("  and (NCSN > 0) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if (!isNull(serialNum) && !serialNum.isEmpty()) {
            query.setParameter("SERIALNUM", serialNum);
        }
        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", stepOrderSub);

        long result = ((Number) query.uniqueResult()).longValue();
        return result > 0;
    }

    
}
