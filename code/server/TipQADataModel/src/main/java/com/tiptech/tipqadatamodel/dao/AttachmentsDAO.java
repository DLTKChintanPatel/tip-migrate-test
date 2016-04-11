package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpCritAttach;
import com.tiptech.tipqadatamodel.domain.IpGrpToAttach;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Map;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.hibernate.Query;
import org.hibernate.StatelessSession;

/**
 *
 * @author rjw
 */

@Repository
@Transactional
public class AttachmentsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private NextIdGeneratorFactory idFactory;

    private Map<String, Class> attachTableMap = new HashMap();

    public AttachmentsDAO() {
        attachTableMap.put("IP_GRP_TO_ATTACH", IpGrpToAttach.class);
        attachTableMap.put("IP_CRIT_ATTACH", IpCritAttach.class);
    }

    private long getNextId(String tableName, String businessUnit, String fieldName) {
        NextIdGenerator nidg = idFactory.getNextIdGenerator(tableName, businessUnit, fieldName);
        StatelessSession session = sessionFactory.openStatelessSession();
        return nidg.getNext(session, 1).getNextId();
    }

    private long getNextAttachmentGrp(String tableName, String businessUnit) {
        return getNextId(tableName, businessUnit, "ATTACHMENT_GRP");
    }

    private long getNextAtSn(String tableName, String businessUnit) {
        return getNextId(tableName, businessUnit, "ATTACHMENT");
    }

    // List should not include the actual attachment itself, that could be 
    //  very large (mutiple mb each)
    public List<AttachmentResponseDTO> getAttachmentList(AttachmentRequestDTO aRequest) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        String grpTableName = aRequest.getModuleType() + "_GRP_TO_ATTACH";
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";
        String critPkFieldName = aRequest.getModuleType() + "_CRIT_ATTACH_PK";

        sql.append("select att.AT_SN, att.AT_REV, att.FILENAME, att.STORE_FILE, ");
        sql.append("att.BUSINESS_UNIT, att.STORE_DOC, att.DMSN, att.PROPRIETARY, ");
        sql.append("att.DMSN_BUSINESS_UNIT, att.DOC_REV, att.DOC_VIEWED, att.");
        sql.append(critPkFieldName);
        sql.append("  from ");
        sql.append(grpTableName);
        sql.append(" rel, ");
        sql.append(critTableName);
        sql.append(" att ");
        sql.append("  where (att.AT_SN = rel.AT_SN) and (att.AT_REV = rel.AT_REV) ");
        sql.append("  and (rel.ATTACHMENT_GRP = :ATTACHMENT_GRP) ");
        sql.append("  and (rel.R_STATUS = :R_STATUS) ");
        sql.append("  and (att.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append("  and (rel.BUSINESS_UNIT = att.BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("ATTACHMENT_GRP", aRequest.getAttachmentGrp());
        query.setParameter("R_STATUS", aRequest.getrStatus());

        List<Object[]> resultList = query.list();
        List<AttachmentResponseDTO> responseList = new ArrayList(resultList.size());
        resultList.stream().map((attachment) -> {
            AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
            responseDTO.setAttachmentGrp(aRequest.getAttachmentGrp());
            responseDTO.setAtSn((BigDecimal) attachment[0]);
            responseDTO.setAtRev((BigDecimal) attachment[1]);
            responseDTO.setFilename((String) attachment[2]);
            responseDTO.setStoreFile((String) attachment[3]);
            responseDTO.setBusinessUnit((String) attachment[4]);
            responseDTO.setStoreDoc((String) attachment[5]);
            responseDTO.setDmsn((BigDecimal) attachment[6]);
            responseDTO.setProprietary((String) attachment[7]);
            responseDTO.setDmsnBusinessUnit((String) attachment[8]);
            responseDTO.setDocRev((String) attachment[9]);
            responseDTO.setDocViewed((String) attachment[10]);
            responseDTO.setCritAttachPk((BigDecimal) attachment[11]);
            return responseDTO;
        }).forEach((responseDTO) -> {
            responseList.add(responseDTO);
        });
        return responseList;
    }

    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";
        String critPkFieldName = aRequest.getModuleType() + "_CRIT_ATTACH_PK";

        sql.append("select AT_SN, AT_REV, FILENAME, STORE_FILE, ");
        sql.append("  ATTACHMENT, BUSINESS_UNIT, ");
        sql.append("  STORE_DOC, DMSN, PROPRIETARY, DMSN_BUSINESS_UNIT, ");
        sql.append("  DOC_REV, DOC_VIEWED, ");
        sql.append(critPkFieldName);
        sql.append("  from ");
        sql.append(critTableName);
        sql.append("  where (AT_SN = :AT_SN) ");
        sql.append("  and (AT_REV = :AT_REV) ");
        sql.append("  and (BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("AT_SN", aRequest.getAtSn());
        query.setParameter("AT_REV", aRequest.getAtRev());
        
        List<Object[]> resultList = query.list();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (resultList.size() != 0) {
            Object[] attachment = resultList.get(0);
            responseDTO.setAtSn((BigDecimal) attachment[0]);
            responseDTO.setAtRev((BigDecimal) attachment[1]);
            responseDTO.setFilename((String) attachment[2]);
            responseDTO.setStoreFile((String) attachment[3]);
            responseDTO.setAttachment((Blob) attachment[4]);
            responseDTO.setBusinessUnit((String) attachment[5]);
            responseDTO.setStoreDoc((String) attachment[6]);
            responseDTO.setDmsn((BigDecimal) attachment[7]);
            responseDTO.setProprietary((String) attachment[8]);
            responseDTO.setDmsnBusinessUnit((String) attachment[9]);
            responseDTO.setDocRev((String) attachment[10]);
            responseDTO.setDocViewed((String) attachment[11]);
            responseDTO.setCritAttachPk((BigDecimal) attachment[12]);
            responseDTO.setMessage("Success: ");
            return responseDTO;
        } else {
            responseDTO.setMessage("Failure: Attachment not found");
        }
        return responseDTO;
    }
    
    public AttachmentResponseDTO getDMAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        
        sql.append("select ''F'' as store_file, r.filename, s.document as Attachment, d.dm_status, r.doc_superseded ");
        sql.append("from dm_released r, dm_document_hist d, dm_type t, dm_repository s ");
        sql.append("where r.dmsn = d.dmsn and r.business_unit = d.business_unit and r.doc_rev = d.doc_rev ");
        sql.append("and d.revision = (select max(revision) from dm_document_hist x where ");
        sql.append("x.doc_rev = r.doc_rev and x.dmsn = d.dmsn and x.business_unit = d.business_unit) ");
        if(aRequest.getAtRev() != 0){
            sql.append("and ((t.alw_view_obs_doc <> ''P'') or (d.dm_status <> ''VD'')) "); 
            sql.append("and ((t.alw_view_exp_review_date_doc <> ''P'') or (d.doc_review_date < :NOW)) ");
            sql.append("and ((t.alw_view_superseded_doc <> ''P'') or (d.doc_superseded = ''F'')) ");
        }else{
            sql.append("and r.doc_rev_index = (select max(doc_rev_index) from dm_released x where ");
            sql.append("x.dmsn = r.dmsn and x.business_unit = r.business_unit) ");
            sql.append("and t.dm_type_code = d.dm_type_code and t.business_unit in (:BU, :MBU) ");
            sql.append("and s.dmrsn = r.dmrsn and s.business_unit = r.business_unit ");
            sql.append("and d.dm_type_code not in (select dm_type_code from g_sec_to_dm_type where ");
            sql.append("security_group in (select security_group from ac_id_secgrp_rel where ");
            sql.append("loginid = :LOGINID and business_unit = d.business_unit) ");
            sql.append("and business_unit = d.business_unit and deny_view_edit = ''T'') ");
            sql.append("and ((t.alw_view_obs_doc <> ''P'') or (d.dm_status <> ''OBS'') or (d.dm_status <> ''VD'')) ");
            sql.append("and ((t.alw_view_exp_review_date_doc <> ''P'') or (d.doc_review_date < :NOW)) ");
            sql.append("and ((t.alw_view_superseded_doc <> ''P'') or (d.doc_superseded = ''F'')) ");
            sql.append("and r.doc_rev = :DOC_REV ");
        }
        sql.append("and r.dmsn =:DMSN and r.filename = :FILENAME ");
        sql.append("and r.business_unit in (:BU, :MBU) ");
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("DMSN", aRequest.getAtSn());
        //query.setParameter("FILENAME", aRequest.getFilename());
        query.setParameter("BU", aRequest.getBusinessUnit());
        //query.setParameter("MBU", aRequest.getMasterBusinessUnit());
        //query.setParameter("NOW", aRequest.GetCurrentDate());
        if(aRequest.getAtRev() != 0){
            query.setParameter("AT_REV", aRequest.getAtRev());
        }else{
        //  query.setParameter("LOGINID", aRequest.getUser());    
        }
        
        List<Object[]> resultList = query.list();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (resultList.size() != 0) {
            Object[] attachment = resultList.get(0);
            responseDTO.setAtSn((BigDecimal) attachment[0]);
            responseDTO.setAtRev((BigDecimal) attachment[1]);
            responseDTO.setFilename((String) attachment[2]);
            responseDTO.setStoreFile((String) attachment[3]);
            responseDTO.setAttachment((Blob) attachment[4]);
            responseDTO.setBusinessUnit((String) attachment[5]);
            responseDTO.setStoreDoc((String) attachment[6]);
            responseDTO.setDmsn((BigDecimal) attachment[7]);
            responseDTO.setProprietary((String) attachment[8]);
            responseDTO.setDmsnBusinessUnit((String) attachment[9]);
            responseDTO.setDocRev((String) attachment[10]);
            responseDTO.setDocViewed((String) attachment[11]);
            responseDTO.setCritAttachPk((BigDecimal) attachment[12]);
            responseDTO.setMessage("Success: ");
            return responseDTO;
        } else {
            responseDTO.setMessage("Failure: Attachment not found");
        }
        return responseDTO;
    }
    
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        return updateAttachment(aRequest, 0);
    }
    
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, long anAttachGrp) throws SQLException {
        AttachmentResponseDTO responseDTO;
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";
        String relTableName = aRequest.getModuleType() + "_GRP_TO_ATTACH";
        String businessUnit = aRequest.getBusinessUnit();
        
        long attachGrp;
        
        if (anAttachGrp == 0) {
            attachGrp = getNextAttachmentGrp(relTableName, businessUnit);
        } else {
            attachGrp = anAttachGrp;
        }

        StringBuilder sqlBase = new StringBuilder(200);
        sqlBase.append("INSERT INTO ");
        sqlBase.append(relTableName);
        sqlBase.append(" (ATTACHMENT_GRP, AT_SN, AT_REV, R_STATUS, BUSINESS_UNIT) ");

        StringBuilder sql = new StringBuilder(200);
        sql.append(sqlBase.toString());
        sql.append(" select ");
        sql.append(attachGrp);
        sql.append(", AT_SN, AT_REV, R_STATUS, BUSINESS_UNIT ");
        sql.append("from ").append(relTableName).append(" where BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("and ATTACHMENT_GRP = :ATTACHMENT_GRP and R_STATUS = :R_STATUS");

        Session session = sessionFactory.getCurrentSession();
        Query query = session.createSQLQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("ATTACHMENT_GRP", aRequest.getAttachmentGrp());
        query.setParameter("R_STATUS", "A");
        
        boolean canContinue;
        
        //TODO lgh - 2/8/2016: this can end up with CanContinue as false if the attachment group passed in is not zero and has all records set to R_STATUS of 'D'
        //JPC 3/10/16 ID#31955  The condition that lgh describes above happens quite often. If the row count is zero but the operation is insert or moveGroup then do continue. 
        if (aRequest.getAttachmentGrp() != 0) {
            int rowCount = query.executeUpdate();
            canContinue = (rowCount != 0) || (aRequest.getUpdateKind() == UpdateKind.Insert || aRequest.getUpdateKind() == UpdateKind.MoveGroup);
        } else {
            canContinue = (aRequest.getUpdateKind() == UpdateKind.Insert || aRequest.getUpdateKind() == UpdateKind.MoveGroup);
        }

        if (canContinue) {
            switch (aRequest.getUpdateKind()) {
                case Update:
                    responseDTO = modifyAttachment(aRequest, critTableName, attachGrp);
                    if (responseDTO.getAtSn() != 0) {
                        sql.setLength(0);
                        sql.append("update ");
                        sql.append(relTableName);
                        sql.append(" set AT_REV =:NEWREV where (AT_SN = :AT_SN) ");
                        sql.append(" and (AT_REV = :AT_REV) and (ATTACHMENT_GRP = :ATTACHMENT_GRP)");
                        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
                        Query qryUpd = session.createSQLQuery(sql.toString());
                        qryUpd.setParameter("NEWREV", responseDTO.getAtRev());
                        qryUpd.setParameter("AT_SN", aRequest.getAtSn());
                        qryUpd.setParameter("AT_REV", aRequest.getAtRev());
                        qryUpd.setParameter("ATTACHMENT_GRP", attachGrp);
                        qryUpd.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
                        qryUpd.executeUpdate();
                    }
                    break;
                case Insert:
                    responseDTO = insertAttachment(aRequest, critTableName, attachGrp);
                    if (responseDTO.getAtSn() != 0) {
                        StringBuilder sqlInsert = new StringBuilder(200);
                        sqlInsert.append(sqlBase.toString());
                        sqlInsert.append(" values (:ATTACHMENT_GRP, :AT_SN, :AT_REV, :R_STATUS, :BUSINESS_UNIT) ");
                        Query qryIns = session.createSQLQuery(sqlInsert.toString());
                        qryIns.setParameter("ATTACHMENT_GRP", attachGrp);
                        qryIns.setParameter("AT_SN", responseDTO.getAtSn());
                        qryIns.setParameter("AT_REV", responseDTO.getAtRev());
                        qryIns.setParameter("R_STATUS", "A");
                        qryIns.setParameter("BUSINESS_UNIT", businessUnit);
                        qryIns.executeUpdate();
                    }
                    break;
                case Delete:
                    responseDTO = deleteAttachment(aRequest, relTableName, attachGrp);
                    //TODO lgh 2/8/2016: we should probably check to see if there are no more attachments active in the group and return an attachmentGrp of zero in that case. Currently catching it on the client side.
                    break;
                case MoveGroup:    
                    responseDTO = new AttachmentResponseDTO();
                    responseDTO.setAttachmentGrp(attachGrp);
                    break;
                default:
                    throw new IllegalStateException("Unsupported UpdateKind: " + aRequest.getUpdateKind());
            }
        } else {
            responseDTO = new AttachmentResponseDTO();
            responseDTO.setMessage("Failed: Insert " + relTableName);
        }
        return responseDTO;
    }

    private AttachmentResponseDTO modifyAttachment(AttachmentUpdateRequestDTO aRequest, String critTableName, long attachGrp) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        // rjw - added this comment from existing for reference on why we query for rev:
        //  mob ats #15486 2/8/08: Update AT_REV as the (Max of AT_REV) + 1; 
        //  this is done due to an attachment can be modified in two place independently after
        //  being referenced from one place to the other.  e.g. course-purpose 
        //  attachment in course-template and class-purpose attachment in training-class.
        sql.append("select Max(AT_REV) as MaxRev from ");
        sql.append(critTableName);
        sql.append(" where (AT_SN = :AT_SN) AND (BUSINESS_UNIT = :BUSINESS_UNIT)");
        SQLQuery maxQuery = session.createSQLQuery(sql.toString());
        maxQuery.setParameter("AT_SN", aRequest.getAtSn());
        maxQuery.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        Object obj = maxQuery.uniqueResult();
        long newAtRev = Integer.parseInt(obj.toString()) + 1;

        sql.setLength(0);
        sql.append("INSERT INTO ");
        sql.append(critTableName);
        sql.append(" (AT_SN, AT_REV, FILENAME, STORE_FILE, ATTACHMENT,  ");
        sql.append(" BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, ");
        sql.append(" DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED) ");
        sql.append(" values (:AT_SN, :AT_REV, :FILENAME, :STORE_FILE, :ATTACHMENT, ");
        sql.append("   :BUSINESS_UNIT, :STORE_DOC, :DMSN, :PROPRIETARY,  ");
        sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED)");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("AT_SN", aRequest.getAtSn());
        query.setParameter("AT_REV", newAtRev);
        query.setParameter("FILENAME", aRequest.getFilename());
        query.setParameter("STORE_FILE", aRequest.getStoreFile());
        query.setParameter("ATTACHMENT", aRequest.getAttachment());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("STORE_DOC", aRequest.getStoreDoc());
        query.setParameter("DMSN", aRequest.getDmsn());
        query.setParameter("PROPRIETARY", aRequest.getProprietary());
        query.setParameter("DMSN_BUSINESS_UNIT", aRequest.getDmsnBusinessUnit());
        query.setParameter("DOC_REV", aRequest.getDocRev());
        query.setParameter("DOC_VIEWED", aRequest.getDocViewed());
        int rowCount = query.executeUpdate();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (rowCount == 1) {
            responseDTO.setMessage("Success: Update " + critTableName);
            responseDTO.setAttachmentGrp(attachGrp);
            responseDTO.setAtSn(aRequest.getAtSn());
            responseDTO.setAtRev(newAtRev);
        } else {
            responseDTO.setMessage("Failure: Update " + critTableName);
        }
        return responseDTO;
    }

    private AttachmentResponseDTO insertAttachment(AttachmentUpdateRequestDTO aRequest, String critTableName, long attachGrp) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        sql.append("INSERT INTO ");
        sql.append(critTableName);
        sql.append(" (AT_SN, AT_REV, FILENAME, STORE_FILE, ATTACHMENT,  ");
        sql.append(" BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, ");
        sql.append(" DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED) ");
        sql.append(" values (:AT_SN, :AT_REV, :FILENAME, :STORE_FILE, :ATTACHMENT, ");
        sql.append("   :BUSINESS_UNIT, :STORE_DOC, :DMSN, :PROPRIETARY,  ");
        sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED)");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        Long newAtSn = getNextAtSn(critTableName, aRequest.getBusinessUnit());
        Long newAtRev = 0L;
        query.setParameter("AT_SN", newAtSn);
        query.setParameter("AT_REV", newAtRev);
        query.setParameter("FILENAME", aRequest.getFilename());
        query.setParameter("STORE_FILE", aRequest.getStoreFile());
        query.setParameter("ATTACHMENT", aRequest.getAttachment());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("STORE_DOC", aRequest.getStoreDoc());
        query.setParameter("DMSN", aRequest.getDmsn());
        query.setParameter("PROPRIETARY", aRequest.getProprietary());
        query.setParameter("DMSN_BUSINESS_UNIT", aRequest.getDmsnBusinessUnit());
        query.setParameter("DOC_REV", aRequest.getDocRev());
        query.setParameter("DOC_VIEWED", aRequest.getDocViewed());
        int rowCount = query.executeUpdate();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (rowCount == 1) {
            responseDTO.setMessage("Success: Insert " + critTableName);
            responseDTO.setAttachmentGrp(attachGrp);
            responseDTO.setAtSn(newAtSn);
            responseDTO.setAtRev(newAtRev);
        } else {
            responseDTO.setMessage("Failure: Insert " + critTableName);
        }
        return responseDTO;
    }

    private AttachmentResponseDTO deleteAttachment(AttachmentUpdateRequestDTO aRequest, String relTableName, long attachGrp) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        sql.append("UPDATE ");
        sql.append(relTableName);
        sql.append(" SET R_STATUS = :R_STATUS");
        sql.append("   WHERE (ATTACHMENT_GRP = :ATTACHMENT_GRP) ");
        sql.append("   AND (AT_SN = :AT_SN) and (AT_REV = :AT_REV) ");
        sql.append("   AND (BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("R_STATUS", "D");
        query.setParameter("ATTACHMENT_GRP", attachGrp);
        query.setParameter("AT_SN", aRequest.getAtSn());
        query.setParameter("AT_REV", aRequest.getAtRev());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());

        int rowCount = query.executeUpdate();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (rowCount == 1) {
            responseDTO.setMessage("Success: Delete " + relTableName);
            responseDTO.setAttachmentGrp(attachGrp);
        } else {
            responseDTO.setMessage("Failure: Delete " + relTableName);
        }

        return responseDTO;
    }
}
