// LINT_TAG E1E0825C482F04060148B24F8F21CE75813CBEC2A00AC53E77BE7F7062E14E0F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcCritAttach;
import com.tiptech.tipqadatamodel.domain.AcGrpToAttach;
import com.tiptech.tipqadatamodel.domain.AmCritAttach;
import com.tiptech.tipqadatamodel.domain.AmGrpToAttach;
import com.tiptech.tipqadatamodel.domain.CaCritAttach;
import com.tiptech.tipqadatamodel.domain.CaGrpToAttach;
import com.tiptech.tipqadatamodel.domain.ChCritAttach;
import com.tiptech.tipqadatamodel.domain.ChGrpToAttach;
import com.tiptech.tipqadatamodel.domain.DmCritAttach;
import com.tiptech.tipqadatamodel.domain.DmGrpToAttach;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.GCritAttach;
import com.tiptech.tipqadatamodel.domain.GGrpToAttach;
import com.tiptech.tipqadatamodel.domain.GtCritAttach;
import com.tiptech.tipqadatamodel.domain.GtGrpToAttach;
import com.tiptech.tipqadatamodel.domain.IpCritAttach;
import com.tiptech.tipqadatamodel.domain.IpGrpToAttach;
import com.tiptech.tipqadatamodel.domain.NcCritAttach;
import com.tiptech.tipqadatamodel.domain.NcGrpToAttach;
import com.tiptech.tipqadatamodel.domain.RiCritAttach;
import com.tiptech.tipqadatamodel.domain.RiGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SnCritAttach;
import com.tiptech.tipqadatamodel.domain.SnGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SpcCritAttach;
import com.tiptech.tipqadatamodel.domain.SpcGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SrCritAttach;
import com.tiptech.tipqadatamodel.domain.SrGrpToAttach;
import com.tiptech.tipqadatamodel.domain.TcmCritAttach;
import com.tiptech.tipqadatamodel.domain.TcmGrpToAttach;
import com.tiptech.tipqadatamodel.domain.TmCritAttach;
import com.tiptech.tipqadatamodel.domain.TmGrpToAttach;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMAttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentDTO;
import com.tiptech.tipqadatamodel.dto.ListDMDocumentsRequestDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.interfaces.CritAttach;
import com.tiptech.tipqadatamodel.interfaces.GrpToAttach;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */

@Repository(value = "AttachmentsDAO")
public class AttachmentsDAO extends BaseDAO {

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private NextIdGeneratorFactory idFactory;
    
//    @Autowired
//    private DateUtils dateUtils;

    private Map<String, Class> attachTableMap = new HashMap();

    final static Logger logger = LogManager.getLogger(AttachmentsDAO.class);

    public AttachmentsDAO() {
        attachTableMap.put("AC_GRP_TO_ATTACH", AcGrpToAttach.class);
        attachTableMap.put("AC_CRIT_ATTACH", AcCritAttach.class);
        attachTableMap.put("AM_GRP_TO_ATTACH", AmGrpToAttach.class);
        attachTableMap.put("AM_CRIT_ATTACH", AmCritAttach.class);
        attachTableMap.put("CA_GRP_TO_ATTACH", CaGrpToAttach.class);
        attachTableMap.put("CA_CRIT_ATTACH", CaCritAttach.class);
        attachTableMap.put("CH_GRP_TO_ATTACH", ChGrpToAttach.class);
        attachTableMap.put("CH_CRIT_ATTACH", ChCritAttach.class);
        attachTableMap.put("DM_GRP_TO_ATTACH", DmGrpToAttach.class);
        attachTableMap.put("DM_CRIT_ATTACH", DmCritAttach.class);
        attachTableMap.put("G_CRIT_ATTACH", GCritAttach.class);
        attachTableMap.put("G_GRP_TO_ATTACH", GGrpToAttach.class);
        attachTableMap.put("GT_CRIT_ATTACH", GtCritAttach.class);
        attachTableMap.put("GT_GRP_TO_ATTACH", GtGrpToAttach.class);
        attachTableMap.put("IP_GRP_TO_ATTACH", IpGrpToAttach.class);
        attachTableMap.put("IP_CRIT_ATTACH", IpCritAttach.class);
        attachTableMap.put("NC_GRP_TO_ATTACH", NcGrpToAttach.class);
        attachTableMap.put("NC_CRIT_ATTACH", NcCritAttach.class);
        attachTableMap.put("RI_GRP_TO_ATTACH", RiGrpToAttach.class);
        attachTableMap.put("RI_CRIT_ATTACH", RiCritAttach.class);
        attachTableMap.put("SN_CRIT_ATTACH", SnCritAttach.class);
        attachTableMap.put("SN_GRP_TO_ATTACH", SnGrpToAttach.class);
        attachTableMap.put("SPC_GRP_TO_ATTACH", SpcGrpToAttach.class);
        attachTableMap.put("SPC_CRIT_ATTACH", SpcCritAttach.class);
        attachTableMap.put("SR_GRP_TO_ATTACH", SrGrpToAttach.class);
        attachTableMap.put("SR_CRIT_ATTACH", SrCritAttach.class);
        attachTableMap.put("TM_GRP_TO_ATTACH", TmGrpToAttach.class);
        attachTableMap.put("TM_CRIT_ATTACH", TmCritAttach.class);
        attachTableMap.put("TCM_GRP_TO_ATTACH", TcmGrpToAttach.class);
        attachTableMap.put("TCM_CRIT_ATTACH", TcmCritAttach.class);
        
    }
    private boolean isSupportedAttachmentModuleType(String moduleType) {
        boolean isSupported = false;
        if(moduleType != null) {
            isSupported = EnumTypes.SUPPORTED_ATTACHMENT_MODULETYPES.isSupported(moduleType);
        }
        return isSupported;
        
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
    @Transactional
    public List<AttachmentResponseDTO> getAttachmentList(AttachmentRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAttachmentList(session, aRequest);
    }
    
    public List<AttachmentResponseDTO> getAttachmentList(Session session, AttachmentRequestDTO aRequest) throws SQLException {
        if(!isSupportedAttachmentModuleType(aRequest.getModuleType())) {
            throw new IllegalArgumentException("Attachments are not supported for this module type :"+ aRequest.getModuleType());
        }
        StringBuilder sql = new StringBuilder(200);
        String grpTableName = aRequest.getModuleType() + "_GRP_TO_ATTACH";
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";
        String critPkFieldName = aRequest.getModuleType() + "_CRIT_ATTACH_PK";

        sql.append("SELECT att.AT_SN, att.AT_REV, att.FILENAME, att.STORE_FILE, \n");
        sql.append("att.BUSINESS_UNIT, att.STORE_DOC, att.DMSN, att.PROPRIETARY, \n");
        sql.append("att.DMSN_BUSINESS_UNIT, att.DOC_REV, att.DOC_VIEWED, att.").append(critPkFieldName).append(" \n");
        sql.append("FROM ").append(grpTableName).append(" rel \n");
        sql.append("INNER JOIN ").append(critTableName).append(" att ");
        sql.append("ON att.AT_SN = rel.AT_SN AND att.AT_REV = rel.AT_REV and rel.BUSINESS_UNIT = att.BUSINESS_UNIT \n");
        sql.append("WHERE (rel.ATTACHMENT_GRP = :ATTACHMENT_GRP) \n");
        sql.append("  AND (rel.R_STATUS = :R_STATUS) \n");
        sql.append("  AND (rel.BUSINESS_UNIT = :BUSINESS_UNIT) \n");
        
        logger.debug(sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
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
    
    @Transactional
    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAttachment(session, aRequest);
    }

    public AttachmentResponseDTO getAttachment(Session session, AttachmentRequestDTO aRequest) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        if(!isSupportedAttachmentModuleType(aRequest.getModuleType())) {
            throw new IllegalArgumentException("Attachments are not supported for this module type :"+ aRequest.getModuleType());
        }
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

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("AT_SN", aRequest.getAtSn());
        query.setParameter("AT_REV", aRequest.getAtRev());
        
        logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
        logger.log(Level.DEBUG, 
                " BUSINESS_UNIT ==>" + aRequest.getBusinessUnit() + " AT_SN ==>" + aRequest.getAtSn() + " AT_REV==>"+ aRequest.getAtRev());
        List<Object[]> resultList = query.list();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (!resultList.isEmpty()) {
            Object[] attachment = resultList.get(0);
            responseDTO.setAtSn((BigDecimal) attachment[0]);
            responseDTO.setAtRev((BigDecimal) attachment[1]);
            responseDTO.setFilename((String) attachment[2]);
            responseDTO.setStoreFile((String) attachment[3]);
            Object obj = attachment[4];
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                responseDTO.setAttachment((Blob) obj);
            }else{
                responseDTO.setAttachment((byte[]) obj);
            } 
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
    
    @Transactional
    public List<DMDocumentDTO> listDMDocuments(List<String> businessUnits, ListDMDocumentsRequestDTO req) {
        StringBuilder sql = new StringBuilder(1000);
        sql.append("SELECT d.DMSN, ");
        sql.append("d.DOC_TITLE, ");
        sql.append("d.DOC_REV, ");
        sql.append("d.FILENAME, ");
        sql.append("d.DM_CATEGORY, ");
        sql.append("d.DM_TYPE_CODE, ");
        sql.append("d.DM_REFERENCE_DOC, ");
        sql.append("d.FACTORY_CODE, ");
        sql.append("d.LOCATION, ");
        sql.append("d.DMRSN, ");
        sql.append("d.BUSINESS_UNIT, ");
        sql.append("d.DM_STATUS, ");
        sql.append("d.DOCUMENT_IDENTIFIER, ");
        sql.append("d.PARENT_DOCUMENT, ");
        sql.append("d.DOCUMENT_REVISION, ");
        sql.append("d.WHO_RESP, ");
        sql.append("d.DOC_AUTHOR, ");
        sql.append("d.OWNER, ");
        sql.append("d.DEPT_NUMBER, ");
        sql.append("d.DOC_SUPERSEDED, ");
        sql.append("d.DOC_REVIEW_DATE, ");
        sql.append("d.DATE_CREATE, ");
        sql.append("d.CONTRACT, ");
        sql.append("d.PROJECT, ");
        sql.append("d.PRIORITY_RATING, ");
        sql.append("d.DATE_RELEASED, ");       
        sql.append("dr.DOCUMENT_STORED_AS, ");        
        sql.append("d.PROGRAM_CODE "); 
        sql.append("FROM DM_DOCUMENT d, DM_TYPE t, DM_RELEASED dr ");
        sql.append("WHERE d.DM_STATUS = 'REL' ");
        sql.append("  AND dr.DMSN = d.DMSN ");
        sql.append("  AND dr.BUSINESS_UNIT = d.BUSINESS_UNIT ");
        sql.append("  AND dr.DOC_REV = d.DOC_REV ");
        sql.append("  AND t.DM_TYPE_CODE = d.DM_TYPE_CODE ");
        sql.append("  AND t.BUSINESS_UNIT IN :businessUnits ");
        sql.append("  AND d.DM_TYPE_CODE NOT IN ");
        sql.append("      (SELECT DM_TYPE_CODE ");
        sql.append("       FROM G_SEC_TO_DM_TYPE ");
        sql.append("       WHERE SECURITY_GROUP IN ");
        sql.append("             (SELECT SECURITY_GROUP ");
        sql.append("              FROM AC_ID_SECGRP_REL ");
        sql.append("              WHERE LOGINID = :loginId ");
        sql.append("                AND BUSINESS_UNIT = d.BUSINESS_UNIT) ");
        sql.append("         AND BUSINESS_UNIT = d.BUSINESS_UNIT ");
        sql.append("         AND DENY_VIEW_EDIT = 'T')");
        sql.append("  AND (d.DM_STATUS <> 'OBS') ");
        sql.append("  AND (d.DM_STATUS <> 'VD') ");
        sql.append("  AND ((t.ALW_VIEW_EXP_REVIEW_DATE_DOC <> 'P') ");
        sql.append("        OR (d.DOC_REVIEW_DATE < CURRENT_TIMESTAMP)) ");
        sql.append("  AND ((t.ALW_VIEW_SUPERSEDED_DOC <> 'P') OR (d.DOC_SUPERSEDED = 'F')) ");
        sql.append("  AND (d.BUSINESS_UNIT IN :businessUnits) ");
        if(req.getDmsn() != null) {
            sql.append("  AND (D.DMSN = :dmsn) ");
        }
        if(!StringHelper.isNullorEmpty(req.getTitle())) {
            sql.append("  AND (D.DOC_TITLE LIKE :title) ");
        }
        if(!StringHelper.isNullorEmpty(req.getDmType())) {
            sql.append("  AND (D.DM_TYPE_CODE LIKE :dmType) ");
        }
        if(!StringHelper.isNullorEmpty(req.getDmCategoryCode())) {
            sql.append("  AND (D.DM_CATEGORY LIKE :dmCategoryCode) ");
        }
        if(!StringHelper.isNullorEmpty(req.getReferenceDocument())) {
            sql.append("  AND (D.DM_REFERENCE_DOC LIKE :referenceDocument) ");
        }
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            sql.append("  AND (D.FACTORY_CODE LIKE :factoryCode) ");
        }
        if(!StringHelper.isNullorEmpty(req.getLocationCode())) {
            sql.append("  AND (D.LOCATION LIKE :locationCode) ");
        }
        if(!StringHelper.isNullorEmpty(req.getKeyword())) {
            sql.append("  AND d.DMSN IN ");
            sql.append("      (SELECT DMSN ");
            sql.append("       FROM DM_DOCUMENT_TO_KEYWORD ");
            sql.append("       WHERE (KEYWORD LIKE :keyword) ");
            sql.append("         AND BUSINESS_UNIT = d.BUSINESS_UNIT) ");
        }
        if(req.isFindFillInTemplates()) {
            sql.append("  AND d.IS_FILL_IN_TEMPLATE = 'T' ");
        } else {
            sql.append("  AND d.IS_FILL_IN_TEMPLATE <> 'T' ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getIdentifier())) {
            sql.append(" AND d.DOCUMENT_IDENTIFIER LIKE :identifier ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getDepartmentNumber())) {
            sql.append(" AND d.DEPT_NUMBER LIKE :departmentNumber ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())) {
            sql.append(" AND d.PROGRAM_CODE LIKE :programCode "); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())) {
            sql.append(" AND d.WHO_RESP LIKE :assignedTo ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getAuthor())) {
            sql.append(" AND d.DOC_AUTHOR LIKE :author ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getOwner())) {
            sql.append(" AND d.OWNER LIKE :owner ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getContract())) {
            sql.append(" AND d.CONTRACT LIKE :contract ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getProject())) {
            sql.append(" AND d.PROJECT LIKE :project ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getPriorityRating())) {
            sql.append(" AND d.PRIORITY_RATING LIKE :priorityRating ");
        }
        
        if(!isNull(req.getDateCreatedTo())){
            sql.append(" and d.DATE_CREATE <= :dateCreatedTo \n");
        }
        if(!isNull(req.getDateCreatedFrom())){
            sql.append(" and d.DATE_CREATE >= :dateCreatedFrom \n");
        }
        
        if(!isNull(req.getDateReleasedTo())){
            sql.append(" and d.DATE_RELEASED <= :dateReleasedTo \n");
        }
        if(!isNull(req.getDateReleasedFrom())){
            sql.append(" and d.DATE_RELEASED >= :dateReleasedFrom \n");
        }
        
        if(!isNull(req.getDatePeriodicReviewTo())){
            sql.append(" and d.DOC_REVIEW_DATE <= :datePeriodicReviewTo \n");
        }
        if(!isNull(req.getDatePeriodicReviewFrom())){
            sql.append(" and d.DOC_REVIEW_DATE >= :datePeriodicReviewFrom \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())) {
            sql.append("  AND d.DMSN IN ");
            sql.append("      (SELECT DMSN ");
            sql.append("       FROM G_DM_ITEM_MASTER_REL ");
            sql.append("       WHERE (PART_NUMBER LIKE :partNumber) ");
            sql.append("         AND BUSINESS_UNIT = d.BUSINESS_UNIT) ");
        }
        
        if(!StringHelper.isNullorEmpty(req.getCustomer())) {
            sql.append("  AND d.DMSN IN ");
            sql.append("      (SELECT DD.DMSN ");
            sql.append("       FROM G_DM_CUSTOMER_REL DCL, DM_DOCUMENT DD, G_CUSTOMER GC ");
            sql.append("       WHERE DCL.G_CUSTOMER_PK in ");
            sql.append("         (SELECT G_CUSTOMER_PK ");
            sql.append("         FROM G_CUSTOMER ");
            sql.append("         WHERE CUSTOMER_NUMBER = :customer ");
            sql.append("         AND  BUSINESS_UNIT = d.BUSINESS_UNIT) ");
            sql.append("       AND DD.DM_DOCUMENT_PK = DCL.DM_DOCUMENT_PK) ");
        }
            
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("loginId", req.getLoginId());
        if(req.getDmsn() != null) {
            query.setParameter("dmsn", req.getDmsn());
        }
        if(!StringHelper.isNullorEmpty(req.getTitle())) {
            query.setParameter("title", req.getTitle());
        }
        if(!StringHelper.isNullorEmpty(req.getDmType())) {
            query.setParameter("dmType", req.getDmType());
        }
        if(!StringHelper.isNullorEmpty(req.getDmCategoryCode())) {
            query.setParameter("dmCategoryCode", req.getDmCategoryCode());
        }
        if(!StringHelper.isNullorEmpty(req.getReferenceDocument())) {
            query.setParameter("referenceDocument", req.getReferenceDocument());
        }
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            query.setParameter("factoryCode", req.getFactoryCode());
        }
        if(!StringHelper.isNullorEmpty(req.getLocationCode())) {
            query.setParameter("locationCode", req.getLocationCode());
        }
        if(!StringHelper.isNullorEmpty(req.getKeyword())) {
            query.setParameter("keyword", req.getKeyword());
        }
        
        if(!StringHelper.isNullorEmpty(req.getIdentifier())) {
            query.setParameter("identifier", req.getIdentifier());
        }
        
        if(!StringHelper.isNullorEmpty(req.getDepartmentNumber())) {
            query.setParameter("departmentNumber", req.getDepartmentNumber());
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())) {
            query.setParameter("programCode", req.getProgramCode()); 
        }
        
        if(!StringHelper.isNullorEmpty(req.getAssignedTo())) {
            query.setParameter("assignedTo", req.getAssignedTo());
        }
        
        if(!StringHelper.isNullorEmpty(req.getAuthor())) {
            query.setParameter("author", req.getAuthor());
        }
        
        if(!StringHelper.isNullorEmpty(req.getOwner())) {
            query.setParameter("owner", req.getOwner());
        }
        
        if(!StringHelper.isNullorEmpty(req.getContract())) {
            query.setParameter("contract", req.getContract());
        }
        
        if(!StringHelper.isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }
        
        if(!StringHelper.isNullorEmpty(req.getPriorityRating())) {
            query.setParameter("priorityRating", req.getPriorityRating());
        }
        
        if(req.getDateCreatedTo() != null) {
            query.setParameter("dateCreatedTo", dateUtils.addDay(req.getDateCreatedTo(), 1));
        }
        
        if(req.getDateCreatedFrom() != null) {
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
        }
        
        if(req.getDateReleasedTo() != null) {
            query.setParameter("dateReleasedTo", dateUtils.addDay(req.getDateReleasedTo(), 1));
        }
        
        if(req.getDateReleasedFrom() != null) {
            query.setParameter("dateReleasedFrom", req.getDateReleasedFrom());
        }
        
        if(req.getDatePeriodicReviewTo() != null) {
            query.setParameter("datePeriodicReviewTo", dateUtils.addDay(req.getDatePeriodicReviewTo(), 1));
        }
        
        if(req.getDatePeriodicReviewFrom() != null) {
            query.setParameter("datePeriodicReviewFrom", req.getDatePeriodicReviewFrom());
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        
        if(!StringHelper.isNullorEmpty(req.getCustomer())) {
            query.setParameter("customer", req.getCustomer());
        }
        
        List<Object[]> resultList = query.list();
        List<DMDocumentDTO> response = new ArrayList<>();
        for(Object[] row : resultList) {
            DMDocumentDTO entry = new DMDocumentDTO();
            entry.setDmsn((BigDecimal)row[0]);
            entry.setDocTitle((String)row[1]);
            entry.setDocRev((String)row[2]);
            entry.setFilename((String)row[3]);
            entry.setDmCategory((String)row[4]);
            entry.setDmTypeCode((String)row[5]);
            entry.setDmReferenceDoc((String)row[6]);
            entry.setFactoryCode((String)row[7]);
            entry.setLocation((String)row[8]);
            entry.setDmrsn((BigDecimal)row[9]);
            entry.setBusinessUnit((String)row[10]);
            entry.setDmStatus((String)row[11]);
            response.add(entry);
        }
        return response;
    }
    
    @Transactional
    public AttachmentResponseDTO getDMAttachment(
            DMAttachmentRequestDTO aRequest) throws SQLException {
        StringBuilder sql = new StringBuilder(1000);
        
        sql.append(" SELECT S.DOCUMENT AS ATTACHMENT ");
        sql.append(" FROM DM_RELEASED R, DM_DOCUMENT_HIST D, DM_TYPE T, DM_REPOSITORY S ");
        sql.append(" WHERE R.DMSN = D.DMSN AND R.BUSINESS_UNIT = D.BUSINESS_UNIT ");
        sql.append(" AND R.DOC_REV = D.DOC_REV AND ");
        sql.append(" D.REVISION = ( SELECT MAX(REVISION) FROM DM_DOCUMENT_HIST X "
                + "WHERE X.DOC_REV = R.DOC_REV AND X.DMSN = D.DMSN "
                + "AND X.BUSINESS_UNIT = D.BUSINESS_UNIT) ");
        if (aRequest.getAtRev() != 0) {
            sql.append(" AND ((T.ALW_VIEW_OBS_DOC <> 'P') OR (D.DM_STATUS <> 'VD'))  ");
            sql.append(" AND ((T.ALW_VIEW_EXP_REVIEW_DATE_DOC <> 'P') OR "
                    + "(D.DOC_REVIEW_DATE < CURRENT_TIMESTAMP)) ");
            sql.append(" AND ((T.ALW_VIEW_SUPERSEDED_DOC <> 'P') OR (D.DOC_SUPERSEDED = 'F')) ");
        } else {
            sql.append(" AND R.DOC_REV_INDEX = ( SELECT MAX(DOC_REV_INDEX) FROM "
                    + "DM_RELEASED X WHERE X.DMSN = R.DMSN AND X.BUSINESS_UNIT = R.BUSINESS_UNIT ) ");
            sql.append(" AND T.DM_TYPE_CODE = D.DM_TYPE_CODE AND T.BUSINESS_UNIT IN (:BU, :MBU) "
                    + "AND S.DMRSN = R.DMRSN AND S.BUSINESS_UNIT = R.BUSINESS_UNIT ");
            sql.append(" AND D.DM_TYPE_CODE NOT IN ( SELECT DM_TYPE_CODE FROM G_SEC_TO_DM_TYPE "
                    + "WHERE SECURITY_GROUP IN ( SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL "
                    + "WHERE LOGINID = :LOGINID AND BUSINESS_UNIT = D.BUSINESS_UNIT ) "
                    + "AND BUSINESS_UNIT = D.BUSINESS_UNIT AND DENY_VIEW_EDIT = 'T' ) ");
            sql.append(" AND ((T.ALW_VIEW_OBS_DOC <> 'P') OR (D.DM_STATUS <> 'OBS') "
                    + "OR (D.DM_STATUS <> 'VD')) AND ((T.ALW_VIEW_EXP_REVIEW_DATE_DOC <> 'P') "
                    + "OR (D.DOC_REVIEW_DATE < CURRENT_TIMESTAMP)) AND "
                    + "((T.ALW_VIEW_SUPERSEDED_DOC <> 'P') OR (D.DOC_SUPERSEDED = 'F')) ");
            //AND R.DOC_REV = :DOC_REV 
        }
        sql.append(" AND R.DMSN =:DMSN AND R.FILENAME = :FILENAME AND R.BUSINESS_UNIT IN (:BU, :MBU) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("BU", aRequest.getBusinessUnit());
        query.setParameter("MBU", aRequest.getMasterBusinessUnit());
        query.setParameter("LOGINID", aRequest.getLoginId());
        //query.setParameter("DOC_REV", aRequest.getDocRev());
        query.setParameter("DMSN", aRequest.getDmsn());
        query.setParameter("FILENAME", aRequest.getFilename());

        List<Object> resultList = query.list();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (!resultList.isEmpty()) {
            //Object[] attachment = resultList.get(0);
            //responseDTO.setAttachment((Blob) attachment[0]);
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                responseDTO.setAttachment((Blob) resultList.get(0));
            }else{
                responseDTO.setAttachment((byte[]) resultList.get(0));
            } 
            responseDTO.setMessage("Success: ");
        } else {
            responseDTO.setMessage("Failure: Attachment not found");
        }
        return responseDTO;
    }
    
    @Transactional
    public AttachmentResponseDTO getDMDocumentFile(long dmsn, String businessUnit, boolean useDmDocument) throws SQLException {
        return getDMDocumentFileByRev(dmsn, "", businessUnit, useDmDocument);
    }
    
    @Transactional
    public AttachmentResponseDTO getDMDocumentFileByRev(long dmsn, String docRev, String businessUnit, boolean useDmDocument) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getDMDocumentFileByRev(session, dmsn, docRev, businessUnit, useDmDocument);
    }
    
    @Transactional
    public AttachmentResponseDTO getDMDocumentFileByRev(Session session, long dmsn, String docRev, String businessUnit, boolean useDmDocument) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        
        sql.append("select * ");
        sql.append(" from DM_REPOSITORY ");
        sql.append(" where ((DMRSN = (select DMRSN from DM_DOCUMENT where ");
        sql.append(" DMSN = :DMSN "); 
        if(!StringHelper.isNullorEmpty(docRev)) {
            sql.append(" AND DOC_REV = :DOC_REV ");
        }
        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT))");
        sql.append(" or (DMRSN = (select MAX(DMRSN) as DMRSN from DM_RELEASED where ");
        sql.append(" DMSN = :DMSN "); 
        if(!StringHelper.isNullorEmpty(docRev)) {
            sql.append(" AND DOC_REV = :DOC_REV ");
        }
        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT)))");
        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
        
//        sql.append("select * ");
//        sql.append(" from DM_REPOSITORY ");
//        if(useDmDocument) {
//            sql.append(" where (DMRSN = (select DMRSN from DM_DOCUMENT where ");
//        } else {
//            sql.append(" where (DMRSN = (select MAX(DMRSN) as DMRSN from DM_RELEASED where ");
//        }
//        sql.append(" DMSN = :DMSN "); 
//        if(!StringHelper.isNullorEmpty(docRev)) {
//            sql.append(" AND DOC_REV = :DOC_REV ");
//        }
//        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT))");
//        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(DmRepository.class);
        query.setParameter("DMSN", dmsn);
        
        if(!StringHelper.isNullorEmpty(docRev)) {
            query.setParameter("DOC_REV", docRev);
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
                
        List<DmRepository> resultList = query.list();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (!resultList.isEmpty()) {
            DmRepository row = resultList.get(0);
            responseDTO.setFilename(row.getFilename());
            responseDTO.setAttachment(row.getDocument());                
            responseDTO.setBusinessUnit(businessUnit);
            responseDTO.setDmsn(dmsn);
            responseDTO.setDmsnBusinessUnit(businessUnit);

            return responseDTO;
        } else {
            responseDTO.setMessage("Failure: Attachment not found");
        }
        return responseDTO;
    }
		
    @Transactional
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        if (aRequest.getReuseAttachGrp() == true) {
                return updateAttachment(aRequest, aRequest.getAttachmentGrp());
        } else {
                return updateAttachment(aRequest, 0);
        }
    }

    @Transactional
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, long anAttachGrp) throws SQLException {
        AttachmentResponseDTO responseDTO;
        if(!isSupportedAttachmentModuleType(aRequest.getModuleType())) {
            throw new IllegalArgumentException("Attachments are not supported for this module type :"+ aRequest.getModuleType());
        }
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";
        String relTableName = aRequest.getModuleType() + "_GRP_TO_ATTACH";
//        String histTableName = aRequest.getModuleType() + "_ATTACH_HIST";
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
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("ATTACHMENT_GRP", aRequest.getAttachmentGrp());
        query.setParameter("R_STATUS", "A");
        
        boolean canContinue;
        
        //TODO lgh - 2/8/2016: this can end up with CanContinue as false if the attachment group passed in is not zero and has all records set to R_STATUS of 'D'
        //JPC 3/10/16 ID#31955  The condition that lgh describes above happens quite often. If the row count is zero but the operation is insert or moveGroup then do continue. 
        if (aRequest.getAttachmentGrp() != 0) {
            if (aRequest.getReuseAttachGrp() == true) {
                canContinue = (aRequest.getUpdateKind() == UpdateKind.Insert) || (aRequest.getUpdateKind() == UpdateKind.Update);
            } else {
                int rowCount = query.executeUpdate();
                canContinue = (rowCount != 0) || (aRequest.getUpdateKind() == UpdateKind.Insert || aRequest.getUpdateKind() == UpdateKind.MoveGroup);
            }
        } else {
            canContinue = (aRequest.getUpdateKind() == UpdateKind.Insert || aRequest.getUpdateKind() == UpdateKind.MoveGroup);
        }

        if (canContinue) {
            switch (aRequest.getUpdateKind()) {
                case Update:
                    responseDTO = modifyAttachment(aRequest, critTableName, /* histTableName, */ attachGrp);
                    if (responseDTO.getAtSn() != 0) {
                        sql.setLength(0);
                        sql.append("update ");
                        sql.append(relTableName);
                        sql.append(" set AT_REV =:NEWREV where (AT_SN = :AT_SN) ");
                        sql.append(" and (AT_REV = :AT_REV) and (ATTACHMENT_GRP = :ATTACHMENT_GRP)");
                        sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
                        NativeQuery qryUpd = session.createNativeQuery(sql.toString());
                        qryUpd.setParameter("NEWREV", responseDTO.getAtRev());
                        qryUpd.setParameter("AT_SN", aRequest.getAtSn());
                        qryUpd.setParameter("AT_REV", aRequest.getAtRev());
                        qryUpd.setParameter("ATTACHMENT_GRP", attachGrp);
                        qryUpd.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
                        qryUpd.executeUpdate();
                    }
                    break;
                case Insert:
                    responseDTO = insertAttachment(aRequest, critTableName, /* histTableName, */ attachGrp);
                    if (responseDTO.getAtSn() != 0) {
                        StringBuilder sqlInsert = new StringBuilder(200);
                        sqlInsert.append(sqlBase.toString());
                        sqlInsert.append(" values (:ATTACHMENT_GRP, :AT_SN, :AT_REV, :R_STATUS, :BUSINESS_UNIT) ");
                        NativeQuery qryIns = session.createNativeQuery(sqlInsert.toString());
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

    @Transactional
    protected AttachmentResponseDTO modifyAttachment(AttachmentUpdateRequestDTO aRequest, String critTableName, /* String histTableName, */ long attachGrp) throws SQLException {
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
        NativeQuery maxQuery = session.createNativeQuery(sql.toString());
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

        NativeQuery query = session.createNativeQuery(sql.toString());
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
//            sql = new StringBuilder(200);
//            sql.append("INSERT INTO ");
//            sql.append(histTableName);
//            sql.append(" (AT_SN, FILENAME, STORE_FILE, ATTACHMENT,  ");
//            sql.append(" BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, ");
//            sql.append(" DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED, R_STATUS, ");
//            sql.append(" ATTACHMENT_GRP, DATE_MODIFIED, WHO_MODIFIED) ");
//            sql.append(" values (:AT_SN, :FILENAME, :STORE_FILE, :ATTACHMENT, ");
//            sql.append("   :BUSINESS_UNIT, :STORE_DOC, :DMSN, :PROPRIETARY,  ");
//            sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED, 'A', ");
//            sql.append("   :ATTACHMENT_GRP, :DATE_MODIFIED, :WHO_MODIFIED) ");
//
//            query = session.createNativeQuery(sql.toString());
//            query.setParameter("AT_SN", aRequest.getAtSn());
//            query.setParameter("FILENAME", aRequest.getFilename());
//            query.setParameter("STORE_FILE", aRequest.getStoreFile());
//            query.setParameter("ATTACHMENT", aRequest.getAttachment());
//            query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
//            query.setParameter("STORE_DOC", aRequest.getStoreDoc());
//            query.setParameter("DMSN", aRequest.getDmsn());
//            query.setParameter("PROPRIETARY", aRequest.getProprietary());
//            query.setParameter("DMSN_BUSINESS_UNIT", aRequest.getDmsnBusinessUnit());
//            query.setParameter("DOC_REV", aRequest.getDocRev());
//            query.setParameter("DOC_VIEWED", aRequest.getDocViewed());
//            query.setParameter("ATTACHMENT_GRP", attachGrp);
//            query.setParameter("DATE_MODIFIED", dateUtils.getCurrentDBDate());
//            query.setParameter("WHO_MODIFIED", aRequest.getLoginId());
//            rowCount = query.executeUpdate();
//            if (rowCount == 1) {
                responseDTO.setMessage("Success: Update " + critTableName);
                responseDTO.setAttachmentGrp(attachGrp);
                responseDTO.setAtSn(aRequest.getAtSn());
                responseDTO.setAtRev(newAtRev);
//            } else {
//                responseDTO.setMessage("Failure: Update " + critTableName);
//            }
        } else {
            responseDTO.setMessage("Failure: Update " + critTableName);
        }
        return responseDTO;
    }

    @Transactional
    protected AttachmentResponseDTO insertAttachment(AttachmentUpdateRequestDTO aRequest, String critTableName, /* String histTableName, */ long attachGrp) throws SQLException {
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
        NativeQuery query = session.createNativeQuery(sql.toString());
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
//            sql = new StringBuilder(200);
//            sql.append("INSERT INTO ");
//            sql.append(histTableName);
//            sql.append(" (AT_SN, FILENAME, STORE_FILE, ATTACHMENT,  ");
//            sql.append(" BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, ");
//            sql.append(" DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED, R_STATUS, ");
//            sql.append(" ATTACHMENT_GRP, DATE_MODIFIED, WHO_MODIFIED) ");
//            sql.append(" values (:AT_SN, :FILENAME, :STORE_FILE, :ATTACHMENT, ");
//            sql.append("   :BUSINESS_UNIT, :STORE_DOC, :DMSN, :PROPRIETARY,  ");
//            sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED, 'A', ");
//            sql.append("   :ATTACHMENT_GRP, :DATE_MODIFIED, :WHO_MODIFIED) ");
//
//            query = session.createNativeQuery(sql.toString());
//            query.setParameter("AT_SN", newAtSn);
//            query.setParameter("FILENAME", aRequest.getFilename());
//            query.setParameter("STORE_FILE", aRequest.getStoreFile());
//            query.setParameter("ATTACHMENT", aRequest.getAttachment());
//            query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
//            query.setParameter("STORE_DOC", aRequest.getStoreDoc());
//            query.setParameter("DMSN", aRequest.getDmsn());
//            query.setParameter("PROPRIETARY", aRequest.getProprietary());
//            query.setParameter("DMSN_BUSINESS_UNIT", aRequest.getDmsnBusinessUnit());
//            query.setParameter("DOC_REV", aRequest.getDocRev());
//            query.setParameter("DOC_VIEWED", aRequest.getDocViewed());
//            query.setParameter("ATTACHMENT_GRP", attachGrp);
//            query.setParameter("DATE_MODIFIED", dateUtils.getCurrentDBDate());
//            query.setParameter("WHO_MODIFIED", aRequest.getLoginId());
//            rowCount = query.executeUpdate();
//            if (rowCount == 1) {
                responseDTO.setMessage("Success: Insert " + critTableName);
                responseDTO.setAttachmentGrp(attachGrp);
                responseDTO.setAtSn(newAtSn);
                responseDTO.setAtRev(newAtRev);
//            } else {
//                responseDTO.setMessage("Failure: Insert " + critTableName);
//            }
        } else {
            responseDTO.setMessage("Failure: Insert " + critTableName);
        }
        return responseDTO;
    }

    @Transactional
    protected AttachmentResponseDTO deleteAttachment(AttachmentUpdateRequestDTO aRequest, String relTableName, long attachGrp) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        sql.append("UPDATE ");
        sql.append(relTableName);
        sql.append(" SET R_STATUS = :R_STATUS");
        sql.append("   WHERE (ATTACHMENT_GRP = :ATTACHMENT_GRP) ");
        sql.append("   AND (AT_SN = :AT_SN) and (AT_REV = :AT_REV) ");
        sql.append("   AND (BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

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
    
    @Transactional
    public void deleteDmAttachment( String tableName, Long tbsn, String poNumber, Long poLine, Long releaseNum, List<String> businessUnits, Long dmsn){
        StringBuilder sql = new StringBuilder(200);
        sql.append(" UPDATE ");
        sql.append(tableName);
        sql.append(" SET R_STATUS = 'D' ");
        sql.append(" WHERE     BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" AND ATTACHMENT_GRP IN (SELECT ATTACHMENT_GRP ");
        if("AM_GRP_TO_ATTACH".equals(tableName)){
            sql.append(" FROM AM_RECORD ");
            sql.append(" WHERE BUSINESS_UNIT IN (:businessUnits) AND AMSN = :tbsn ) ");
        }
        if("RI_GRP_TO_ATTACH".equals(tableName)){
            if(!StringHelper.isNullorEmpty(poNumber)){
                sql.append(" RI_PO_LINE_ITEM ");
                sql.append(" WHERE BUSINESS_UNIT IN (:businessUnits) AND PO_NUMBER = :poNumber AND RELEASE_NUM = :releaseNum AND PO_LINE = :poLine ) ");
            } else {
                sql.append(" FROM RI_RECORD ");
                sql.append(" WHERE BUSINESS_UNIT IN (:businessUnits) AND RISN = :tbsn ) "); 
            }
            
        }
        sql.append(" AND AT_SN IN (SELECT AT_SN ");
        if("AM_GRP_TO_ATTACH".equals(tableName)){
            sql.append(" FROM AM_CRIT_ATTACH ");
        }
        if("RI_GRP_TO_ATTACH".equals(tableName)){
            sql.append(" FROM RI_CRIT_ATTACH ");
        }
        
        sql.append(" WHERE BUSINESS_UNIT IN (:businessUnits) AND DMSN = :dmsn ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("dmsn", dmsn);
        if("AM_GRP_TO_ATTACH".equals(tableName)){
            query.setParameter("tbsn", tbsn);
        } 
        if("RI_GRP_TO_ATTACH".equals(tableName)){
            if(!StringHelper.isNullorEmpty(poNumber)){
                query.setParameter("poNumber", poNumber);
                query.setParameter("poLine", poLine);
                query.setParameter("releaseNum", releaseNum);
            } else {
                query.setParameter("tbsn", tbsn);
            }
            
        }
        query.executeUpdate();
    }
            
            
    @Transactional
    public boolean insertEmailAttachment(long messageId, byte[] attachment, String fileName, String businessUnit){
        boolean success = false;
        ZNextId zNextIdEmailAttach = null;
        zNextIdEmailAttach = getNext("G_EMAIL_ATTACH", businessUnit, "ATTACH_ID");
        
        StringBuilder sql = new StringBuilder(200);
        sql.append("INSERT INTO G_EMAIL_ATTACH ");
        sql.append(" (ATTACH_ID, MSG_ID, ATTACHMENT, BUSINESS_UNIT, FILENAME) ");
        sql.append(" values (:ATTACH_ID, :MSG_ID, :ATTACHMENT, :BUSINESS_UNIT, :FILENAME)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ATTACH_ID", zNextIdEmailAttach.getNextId());
        query.setParameter("MSG_ID", messageId);
        query.setParameter("ATTACHMENT", attachment);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("FILENAME", fileName);
        int rowCount = query.executeUpdate();
        if (rowCount == 1) {
            success = true;
        }
        return success;
    }
    
    public boolean insertEmailAttachment(Session session, long messageId, byte[] attachment, String fileName, String businessUnit){
        boolean success = false;
        ZNextId zNextIdEmailAttach = null;
        zNextIdEmailAttach = getNext("G_EMAIL_ATTACH", businessUnit, "ATTACH_ID");
        
        StringBuilder sql = new StringBuilder(200);
        sql.append("INSERT INTO G_EMAIL_ATTACH ");
        sql.append(" (ATTACH_ID, MSG_ID, ATTACHMENT, BUSINESS_UNIT, FILENAME) ");
        sql.append(" values (:ATTACH_ID, :MSG_ID, :ATTACHMENT, :BUSINESS_UNIT, :FILENAME)");

        session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ATTACH_ID", zNextIdEmailAttach.getNextId());
        query.setParameter("MSG_ID", messageId);
        query.setParameter("ATTACHMENT", attachment);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("FILENAME", fileName);
        int rowCount = query.executeUpdate();
        if (rowCount == 1) {
            success = true;
        }
        return success;
    }
    
    @Transactional
    public long copyAttachmentGroup(String srcModule, long srcAttachmentGrp, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return copyAttachmentGroup(session, srcModule, srcAttachmentGrp, srcBusinessUnit, dstModule, dstBusinessUnit);
        
    }
    
    private CritAttach getAttachmentCrit(Session session, Class myClass, long atSn, long atRev, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CritAttach> criteria = builder.createQuery(myClass);
        Root<CritAttach> root = criteria.from(myClass);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("atSn"), atSn),
                builder.equal(root.get("atRev"), atRev)
        );
        List<CritAttach> critList = session.createQuery(criteria).getResultList();
        if (!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }
    
    public long copyAttachmentGroup(Session session, String srcModule, long srcAttachmentGrp, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        String dstGrpTable = dstModule + "_GRP_TO_ATTACH";
        String dstCritTable = dstModule + "_CRIT_ATTACH";
        
        String sname = srcModule.toLowerCase();
        String srcName = sname.substring(0,1).toUpperCase() + sname.substring(1);
        String dname = dstModule.toLowerCase();
        String dstName = dname.substring(0,1).toUpperCase() + dname.substring(1);
        
        String srcGrpClassName = "com.tiptech.tipqadatamodel.domain." + srcName + "GrpToAttach";
        Class srcGrpClass = Class.forName(srcGrpClassName);
        String dstGrpClassName = "com.tiptech.tipqadatamodel.domain." + dstName + "GrpToAttach";
        Class dstGrpClass = Class.forName(dstGrpClassName);
        
        String srcCritClassName = "com.tiptech.tipqadatamodel.domain." + srcName + "CritAttach";
        Class srcCritClass = Class.forName(srcCritClassName);
        String dstCritClassName = "com.tiptech.tipqadatamodel.domain." + dstName + "CritAttach";
        Class dstCritClass = Class.forName(dstCritClassName);
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GrpToAttach> criteria = builder.createQuery(srcGrpClass);
        Root<GrpToAttach> root = criteria.from(srcGrpClass);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), srcBusinessUnit),
                builder.equal(root.get("attachmentGrp"), srcAttachmentGrp),
                builder.equal(root.get("rStatus"), "A")
        );
        List<GrpToAttach> grpList = session.createQuery(criteria).getResultList();
        
        long newAtGrp = getNextAttachmentGrp(dstGrpTable, dstBusinessUnit);
        
        for (GrpToAttach item : grpList) {
            if (item.getAtSn() == 0) {
                continue;
            }
            long newAtSn = getNextAtSn(dstCritTable, dstBusinessUnit);
            CritAttach srcCrit = getAttachmentCrit(session, srcCritClass, item.getAtSn(), item.getAtRev(), item.getBusinessUnit());
            CritAttach newCrit = (CritAttach)dstCritClass.newInstance();
            newCrit.setAtRev(1L);
            newCrit.setAtSn(newAtSn);
            newCrit.setBusinessUnit(dstBusinessUnit);
            newCrit.setDmsn(srcCrit.getDmsn());
            newCrit.setDmsnBusinessUnit(srcCrit.getDmsnBusinessUnit());
            newCrit.setDocRev(srcCrit.getDocRev());
            newCrit.setDocViewed(srcCrit.getDocViewed());
            newCrit.setFilename(srcCrit.getFilename());
            newCrit.setProprietary(srcCrit.getProprietary());
            newCrit.setStoreDoc(srcCrit.getStoreDoc());
            newCrit.setStoreFile(srcCrit.getStoreFile());
            newCrit.setAttachment(srcCrit.getAttachment());
            session.save(newCrit);
            
            GrpToAttach newGrp = (GrpToAttach)dstGrpClass.newInstance();
            newGrp.setAttachmentGrp(newAtGrp);
            newGrp.setAtRev(1L);
            newGrp.setAtSn(newAtSn);
            newGrp.setBusinessUnit(dstBusinessUnit);
            newGrp.setrStatus("A");
            session.save(newGrp);
        }
        return newAtGrp;
    }
    
    public int deleteHardAttachments(Session session, String moduleType, long attachGrp, String businessUnit) {
        if(!isSupportedAttachmentModuleType(moduleType)) {
            return 0;
        }
        String grpTableName = moduleType + "_GRP_TO_ATTACH";
        String critTableName = moduleType + "_CRIT_ATTACH";
        String grpPkFieldName = moduleType + "_GRP_TO_ATTACH_PK";

        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT AT_SN, AT_REV, ").append(grpPkFieldName).append(" \n");
        sql.append("FROM ").append(grpTableName).append(" \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("AND ATTACHMENT_GRP = :ag ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("ag", attachGrp);
        List<Object[]> attachments = query.list();
        
        String sqlBase = "DELETE FROM " + critTableName + " WHERE BUSINESS_UNIT = :busUnit AND AT_SN = :atsn AND AT_REV = :atrev";
        logger.debug(sqlBase);
        NativeQuery query2 = session.createNativeQuery(sqlBase);
        query2.setParameter("busUnit", businessUnit);
        
        String sqlRun = "DELETE FROM " + grpTableName + " WHERE " + grpPkFieldName + " = :gpk";
        logger.debug(sqlRun);
        NativeQuery query3 = session.createNativeQuery(sqlRun);
        
        int cnt = 0;
        if(attachments != null) {
            for(Object[] item : attachments) {
                Long at_sn = ((BigDecimal) item[0]).longValue();
                Long at_rev = ((BigDecimal) item[1]).longValue();
                Long grpPk = ((BigDecimal) item[2]).longValue();
                
                query2.setParameter("atsn", at_sn);
                query2.setParameter("atrev", at_rev);
                
                cnt = query2.executeUpdate();
                logger.debug(cnt + critTableName + " record removed: " + at_sn + ", " + at_rev);
                
                query3.setParameter("gpk", grpPk);
                cnt = query3.executeUpdate();
                logger.debug(cnt + grpTableName + " record removed: " + grpPk);
            }
            
            cnt = attachments.size();
        }
        
        return cnt;
    }

    public long instantiateAttachments(Session session, String module, String busUnit, long oldGrpId) throws Exception {

        CriteriaBuilder builder = session.getCriteriaBuilder();

        Class  c = Class.forName(module + "GrpToAttach");
        CriteriaQuery<GrpToAttach> criteria = builder.createQuery(c);
        Root<GrpToAttach> root = criteria.from(c);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("attachmentGrp"), oldGrpId));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GrpToAttach> rlist = session.createQuery(criteria).getResultList();
        long newGrpId = 0;
        if (!rlist.isEmpty()) {
            String relName = module.toUpperCase() + "_GRP_TO_ATTACH";
            String atName = module.toUpperCase() + "_CRIT_ATTACH";
            // new grp #
            newGrpId = getNextId(relName, busUnit, "ATTACHMENT_GRP");
            // copy/etc
            CriteriaBuilder b2 = session.getCriteriaBuilder();
            Class  c2 = Class.forName(module + "CritAttach");
            CriteriaQuery<CritAttach> crit2 = b2.createQuery(c2);
            Root<CritAttach> r2 = crit2.from(c2);
            Predicate[] preds = new Predicate[3];
            preds[0] = b2.equal(r2.get("businessUnit"), busUnit);
            for ( GrpToAttach oldGrp : rlist) {
                preds[1] = b2.equal(r2.get("atSn"), oldGrp.getAtSn());
                preds[2] = b2.equal(r2.get("atRev"), oldGrp.getAtRev());
                crit2.select(r2).where(builder.and(preds));
                List<CritAttach> ilist = session.createQuery(crit2).getResultList();
                if(!ilist.isEmpty()) {
                    CritAttach oldAt = ilist.get(0);

                    GrpToAttach newGrp = (GrpToAttach) c.getDeclaredConstructor().newInstance();
                    newGrp.setAttachmentGrp(newGrpId);
                    newGrp.setBusinessUnit(oldGrp.getBusinessUnit());
                    newGrp.setrStatus("A");
                    if (oldAt.getDmsn() == null || oldAt.getDmsn() == 0) {
                        newGrp.setAtSn(oldAt.getAtSn());
                        newGrp.setAtRev(oldAt.getAtRev());
                    } else {
                        CritAttach newAt = (CritAttach) c2.getDeclaredConstructor().newInstance();
                        newAt.setAtSn(getNextAtSn(atName, oldAt.getBusinessUnit()));
                        newAt.setAtRev(0);
                        newAt.setBusinessUnit(oldAt.getBusinessUnit());
                        newAt.setDocViewed("F");
                        newAt.setFilename(oldAt.getFilename());
                        newAt.setProprietary(oldAt.getProprietary());
                        newAt.setStoreDoc(oldAt.getStoreDoc());
                        newAt.setStoreFile(oldAt.getStoreFile());
                        newAt.setDmsn(oldAt.getDmsn());
                        newAt.setDmsnBusinessUnit(oldAt.getDmsnBusinessUnit());

                        String docRev = dmDocumentDAO.getLatestReleasedDocRev (session, oldAt.getDmsnBusinessUnit(), oldAt.getDmsn());
                        newAt.setDocRev(docRev);
                        session.save(newAt);
                    }
                    session.save(newGrp);
                }
            }
        }
        return newGrpId;
    }
}
