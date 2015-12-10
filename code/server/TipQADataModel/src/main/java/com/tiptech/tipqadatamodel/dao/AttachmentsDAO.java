package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentListResponseDTO;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
//import com.tiptech.tipqadatamodel.util.NextIdGenerator;
//import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
//import java.io.BufferedReader;
//import java.sql.Clob;
import java.util.ArrayList;
//import java.util.HashMap;
import java.util.List;
//import java.util.Map;
//import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
//import org.hibernate.SessionFactory;
//import org.hibernate.criterion.Restrictions;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Repository;
//import org.springframework.transaction.annotation.Transactional;
/**
 *
 * @author rjw
 */

@Repository
@Transactional
public class AttachmentsDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
//
//    @Autowired
//    private NextIdGeneratorFactory idFactory;

//    private Map<String, Class> grpToAttachTableMap = new HashMap();

//    public AttachmentsDAO() {
//        grpToAttachTableMap.put("IP_GRP_TO_ATTACH", IpGrpToAttach.class);
//        grpToAttachTableMap.put("IP_CRIT_ATTACH", IpCritAttach.class);
//    }

    public List<AttachmentListResponseDTO> getAttachmentList(AttachmentListRequestDTO aRequest) {
        StringBuilder sql = new StringBuilder(200);
        String grpTableName = aRequest.getModuleType() + "_GRP_TO_ATTACH";        
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";        

        sql.append("select att.AT_SN, att.AT_REV, att.FILENAME, att.STORE_FILE, ");
        sql.append("att.STORE_DOC, att.DMSN, att.PROPRIETARY, att.DMSN_BUSINESS_UNIT, ");
        sql.append("att.DOC_REV, att.DOC_VIEWED from ");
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
        query.setParameter("R_STATUS", aRequest.getRstatus());

        List<Object[]> resultList = query.list();
        List<AttachmentListResponseDTO> responseList = new ArrayList(resultList.size());
        resultList.stream().map((attachment) -> {
            AttachmentListResponseDTO responseDTO = new AttachmentListResponseDTO();
            responseDTO.setAtSn((BigDecimal)attachment[0]);
            responseDTO.setAtRev((BigDecimal)attachment[1]);
            responseDTO.setFilename((String)attachment[2]);
            responseDTO.setStoreFile((String)attachment[3]);
            responseDTO.setStoreDoc((String)attachment[4]);
            responseDTO.setDmsn((BigDecimal)attachment[5]);
            responseDTO.setProprietary((String)attachment[6]);
            responseDTO.setDmsnBusinessUnit((String)attachment[7]);
            responseDTO.setDocRev((String)attachment[8]);
            responseDTO.setDocViewed((String)attachment[9]);
            return responseDTO;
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
        sql.append("  and (BUSINESS_UNIT = :BUSINESS_UNIT) ");
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("AT_SN", aRequest.getAtSn());

        List<Object[]> resultList = query.list();
        Object[] attachment = resultList.get(0);
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        responseDTO.setAtSn((BigDecimal)attachment[0]);
        responseDTO.setAtRev((BigDecimal)attachment[1]);
        responseDTO.setFilename((String)attachment[2]);
        responseDTO.setStoreFile((String)attachment[3]);
        responseDTO.setAttachment((Blob)attachment[4]);
        responseDTO.setBusinessUnit((String)attachment[5]);
        responseDTO.setStoreDoc((String)attachment[6]);
        responseDTO.setDmsn((BigDecimal)attachment[7]);
        responseDTO.setProprietary((String)attachment[8]);
        responseDTO.setDmsnBusinessUnit((String)attachment[9]);
        responseDTO.setDocRev((String)attachment[10]);
        responseDTO.setDocViewed((String)attachment[11]);
        return responseDTO;        
    }    
    
}
