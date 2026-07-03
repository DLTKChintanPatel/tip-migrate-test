// LINT_TAG 1240B80D547E6E4BF7C1F0A7F70EAE9362AE9C004E7EC24A6FA2C57D5594B0C5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcCritAttach;
import com.tiptech.tipqadatamodel.domain.AcGrpToAttach;
import com.tiptech.tipqadatamodel.domain.AmCritAttach;
import com.tiptech.tipqadatamodel.domain.AmGrpToAttach;
import com.tiptech.tipqadatamodel.domain.ApqCritAttach;
import com.tiptech.tipqadatamodel.domain.ApqGrpToAttach;
import com.tiptech.tipqadatamodel.domain.CaCritAttach;
import com.tiptech.tipqadatamodel.domain.CaGrpToAttach;
import com.tiptech.tipqadatamodel.domain.ChCritAttach;
import com.tiptech.tipqadatamodel.domain.ChGrpToAttach;
import com.tiptech.tipqadatamodel.domain.DmCritAttach;
import com.tiptech.tipqadatamodel.domain.DmGrpToAttach;
import com.tiptech.tipqadatamodel.domain.DmReleased;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.FmeCritAttach;
import com.tiptech.tipqadatamodel.domain.FmeGrpToAttach;
import com.tiptech.tipqadatamodel.domain.GCritAttach;
import com.tiptech.tipqadatamodel.domain.GGrpToAttach;
import com.tiptech.tipqadatamodel.domain.GSetup;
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
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.engine.jdbc.BlobProxy;
import org.hibernate.type.StandardBasicTypes;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.File;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Date;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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

    @Autowired
    private GSetupDAO gSetupDAO;
    
//    @Autowired
//    private DateUtils dateUtils;

    private Map<String, Class> attachTableMap = new HashMap();

    final static Logger logger = LogManager.getLogger(AttachmentsDAO.class);

    final static String EClassPath = "com.tiptech.tipqadatamodel.domain.";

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
        attachTableMap.put("APQ_GRP_TO_ATTACH", ApqGrpToAttach.class);
        attachTableMap.put("APQ_CRIT_ATTACH", ApqCritAttach.class);
        attachTableMap.put("FME_GRP_TO_ATTACH", FmeGrpToAttach.class);
        attachTableMap.put("FME_CRIT_ATTACH", FmeCritAttach.class);
        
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

    public long getNextAttachmentGrp(String tableName, String businessUnit) {
        return getNextId(tableName, businessUnit, "ATTACHMENT_GRP");
    }

    private long getNextAtSn(String tableName, String businessUnit) {
        return getNextId(tableName, businessUnit, "ATTACHMENT");
    }

    public static String getCritToAttachTableNameForModule(String moduleType) {
        return "" + moduleType + "_CRIT_ATTACH";
    }

    private String getTableNameForCritClass(Class critClass) {
        String tableName = "";
        for(String key: attachTableMap.keySet()) {
            if(attachTableMap.get(key).equals(critClass)) {
                tableName = key;
                break;
            }
        }
        return tableName;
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
        sql.append("att.DMSN_BUSINESS_UNIT, att.DOC_REV, att.DOC_VIEWED, att.").append(critPkFieldName).append(", \n");
        sql.append("att.PAGE \n");
        sql.append("FROM ").append(grpTableName).append(" rel \n");
        sql.append("INNER JOIN ").append(critTableName).append(" att ");
        sql.append("ON att.AT_SN = rel.AT_SN AND att.AT_REV = rel.AT_REV and rel.BUSINESS_UNIT = att.BUSINESS_UNIT \n");
        sql.append("WHERE (rel.ATTACHMENT_GRP = :ATTACHMENT_GRP) \n");
        sql.append("  AND (rel.R_STATUS = :R_STATUS) \n");
        sql.append("  AND (rel.BUSINESS_UNIT = :BUSINESS_UNIT) \n");
        if (aRequest.isDmOnly()) {
            sql.append("  AND (att.DMSN > 0) \n");
        }
        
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
            responseDTO.setPage(!isNull(attachment[12]) ? ((Number)attachment[12]).longValue() : null);
            GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
            if(shouldFetchAttachmentFromFileStorage(gSetup, responseDTO) && !aRequest.isDefinitionOnly()) {
                boolean isSuccess = loadAttachmentFromFile(gSetup.getFileStoragePath(), getCritToAttachTableNameForModule(aRequest.getModuleType()), responseDTO);
                if(!isSuccess) {
                    responseDTO.setMessage("Failure: Attachment not found in file storage");
                }
            }
            return responseDTO;
        }).forEach((responseDTO) -> {
            responseList.add(responseDTO);
        });
        return responseList;
    }

    @Transactional
    public List<AttachmentResponseDTO> getFatAttachmentList(AttachmentRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getFatAttachmentList(session, aRequest);
    }

    public List<AttachmentResponseDTO> getFatAttachmentList(Session session, AttachmentRequestDTO aRequest) throws SQLException {
        if(!isSupportedAttachmentModuleType(aRequest.getModuleType())) {
            throw new IllegalArgumentException("Attachments are not supported for this module type :"+ aRequest.getModuleType());
        }
        StringBuilder sql = new StringBuilder(200);
        String grpTableName = aRequest.getModuleType() + "_GRP_TO_ATTACH";
        String critTableName = aRequest.getModuleType() + "_CRIT_ATTACH";
        String critPkFieldName = aRequest.getModuleType() + "_CRIT_ATTACH_PK";

        sql.append("SELECT att.AT_SN, att.AT_REV, att.FILENAME, att.STORE_FILE, \n");
        sql.append("att.BUSINESS_UNIT, att.STORE_DOC, att.DMSN, att.PROPRIETARY, att.ATTACHMENT, \n");
        sql.append("att.DMSN_BUSINESS_UNIT, att.DOC_REV, att.DOC_VIEWED, att.").append(critPkFieldName).append(", \n");
        sql.append("att.PAGE \n");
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
        for (Object[] attachment : resultList) {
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
            Object obj = attachment[8];
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                // Bug 2478765: Immediate Blob-to-byte[] conversion for Oracle
                Blob blob = (Blob) obj;
                byte[] bytes = FileUtils.convertBlobToBytesAndFreeBlob(blob);
                responseDTO.setAttachment(bytes);
            }else{
                responseDTO.setAttachment((byte[]) obj);
            }
            responseDTO.setDmsnBusinessUnit((String) attachment[9]);
            responseDTO.setDocRev((String) attachment[10]);
            responseDTO.setDocViewed((String) attachment[11]);
            responseDTO.setCritAttachPk((BigDecimal) attachment[12]);
            responseDTO.setPage(!isNull(attachment[13]) ? ((Number)attachment[13]).longValue() : null);
            GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
            if(shouldFetchAttachmentFromFileStorage(gSetup, responseDTO)) {
                boolean isSuccess = loadAttachmentFromFile(gSetup.getFileStoragePath(), getCritToAttachTableNameForModule(aRequest.getModuleType()), responseDTO);
                if(!isSuccess) {
                    responseDTO.setMessage("Failure: Attachment not found in file storage");
                }
            }
            responseList.add( responseDTO );
        }
        return responseList;
    }
    
    @Transactional
    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAttachment(session, aRequest);
    }

    public AttachmentResponseDTO getAttachment(Session session, AttachmentRequestDTO aRequest) throws SQLException {
        return getAttachment(session, aRequest.getModuleType(), aRequest.getBusinessUnit(), aRequest.getAtSn(), aRequest.getAtRev());
    }

    public AttachmentResponseDTO getAttachment(Session session, String module, String busUnit, long atsn, long atrev) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        if(!isSupportedAttachmentModuleType(module)) {
            throw new IllegalArgumentException("Attachments are not supported for this module type :"+ module);
        }
        String critTableName = module + "_CRIT_ATTACH";
        String critPkFieldName = module + "_CRIT_ATTACH_PK";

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
        query.setParameter("BUSINESS_UNIT", busUnit);
        query.setParameter("AT_SN", atsn);
        query.setParameter("AT_REV", atrev);
        
        logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
        logger.log(Level.DEBUG, 
                " BUSINESS_UNIT ==>" + busUnit + " AT_SN ==>" + atsn + " AT_REV==>"+ atrev);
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
                // Bug 2478765: Force immediate Blob-to-byte[] conversion for Oracle
                Blob blob = (Blob) obj;
                byte[] bytes = FileUtils.convertBlobToBytesAndFreeBlob(blob);
                responseDTO.setAttachment(bytes);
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
            GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
            if(shouldFetchAttachmentFromFileStorage(gSetup, responseDTO)) {
                boolean isSuccess = loadAttachmentFromFile(gSetup.getFileStoragePath(), getCritToAttachTableNameForModule(module), responseDTO);
                if(!isSuccess) {
                    responseDTO.setMessage("Failure: Attachment not found in file storage");
                }
            }
            return responseDTO;
        } else {
            responseDTO.setMessage("Failure: Attachment not found");
        }
        return responseDTO;
    }



    @Transactional
    public List<DMDocumentDTO> listDMDocumentsForAttachGrp(String module, String businessUnit, long attachGrp) {
        Session session = sessionFactory.getCurrentSession();
        return listDMDocumentsForAttachGrp(session, module, businessUnit, attachGrp);
    }

    public List<DMDocumentDTO> listDMDocumentsForAttachGrp(Session session, String module, String businessUnit, long attachGrp) {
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
        sql.append("d.DM_STATUS ");
        sql.append("FROM ").append(module).append("_GRP_TO_ATTACH rel, ");
        sql.append("     ").append(module).append("_CRIT_ATTACH att, ");
        sql.append("     DM_DOCUMENT d \n");
        sql.append("WHERE rel.ATTACHMENT_GRP = :ATTACHMENT_GRP ");
        sql.append("  AND rel.R_STATUS = 'A' ");
        sql.append("  AND rel.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND att.AT_SN = rel.AT_SN ");
        sql.append("  AND att.AT_REV = rel.AT_REV ");
        sql.append("  AND att.BUSINESS_UNIT = rel.BUSINESS_UNIT ");
        sql.append("  AND d.BUSINESS_UNIT = rel.BUSINESS_UNIT ");
        sql.append("  AND att.DMSN = d.DMSN ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("ATTACHMENT_GRP", attachGrp);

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
    public List<DMDocumentDTO> listDMDocumentsForRIRecords(String businessUnit, String serialNumber, String partNumber, String lotCode, String dateCode, String heatCode, String traceCode, String inventoryItemNumber) {
        Session session = sessionFactory.getCurrentSession();
        return listDMDocumentsForRIRecords(session, businessUnit, serialNumber, partNumber, lotCode, dateCode, heatCode, traceCode, inventoryItemNumber);
    }

    public List<DMDocumentDTO> listDMDocumentsForRIRecords(Session session, String businessUnit, String serialNumber, String partNumber, String lotCode, String dateCode, String heatCode, String traceCode, String inventoryItemNumber) {
        if (isNullorEmpty(serialNumber) &&
                isNullorEmpty(lotCode) &&
                isNullorEmpty(dateCode) &&
                isNullorEmpty(heatCode) &&
                isNullorEmpty(traceCode) &&
                isNullorEmpty(inventoryItemNumber)) {
            return new ArrayList<>();
        }
        StringBuilder sql = new StringBuilder(1000);
        sql.append("SELECT DISTINCT d.DMSN, ");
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
        sql.append("ri.RECEIVER_NUM ");
        sql.append("FROM RI_GRP_TO_ATTACH rel, ");
        sql.append("     RI_CRIT_ATTACH att, ");
        sql.append("     DM_DOCUMENT d, ");
        sql.append("     RI_RECORD ri, ");
        sql.append("     RI_TRANSACT rs ");
        sql.append("WHERE rel.ATTACHMENT_GRP = ri.ATTACHMENT_GRP ");
        sql.append("  AND rel.R_STATUS = 'A' ");
        sql.append("  AND rel.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND att.AT_SN = rel.AT_SN ");
        sql.append("  AND att.AT_REV = rel.AT_REV ");
        sql.append("  AND att.BUSINESS_UNIT = rel.BUSINESS_UNIT ");
        sql.append("  AND d.BUSINESS_UNIT = rel.BUSINESS_UNIT ");
        sql.append("  AND att.DMSN = d.DMSN ");
        sql.append("  AND ri.RECEIVER_NUM = rs.RECEIVER_NUM ");
        sql.append("  AND ri.R_STATUS = 'A' ");
        sql.append("  AND rs.R_STATUS = 'A' ");
        sql.append("  AND ri.BUSINESS_UNIT = rel.BUSINESS_UNIT ");
        sql.append("  AND rs.BUSINESS_UNIT = rel.BUSINESS_UNIT ");
        if (!isNullorEmpty(serialNumber)) {
            sql.append("and (rs.BEGINNING_SN = :BEGINNING_SN) ");
        }
        sql.append("and (rs.PART_NUMBER = :PART_NUMBER) ");
        if (!isNullorEmpty(lotCode)) {
            sql.append(" and (rs.LOT_CODE = :LOT_CODE) ");
        }
        if (!isNullorEmpty(dateCode)) {
            sql.append(" and (rs.DATE_CODE = :DATE_CODE) ");
        }
        if (!isNullorEmpty(heatCode)) {
            sql.append(" and (rs.HEAT_CODE = :HEAT_CODE) ");
        }
        if (!isNullorEmpty(traceCode)) {
            sql.append(" and (rs.TRACE_CODE = :TRACE_CODE) ");
        }
        if (!isNullorEmpty(inventoryItemNumber)) {
            sql.append(" and (rs.INVENTORY_ITEM_NUMBER = :INVENTORY_ITEM_NUMBER) ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);

        if(!isNullorEmpty(serialNumber)) {
            query.setParameter("BEGINNING_SN", serialNumber);
        }
        query.setParameter("PART_NUMBER", partNumber);
        if (!isNullorEmpty(lotCode)) {
            query.setParameter("LOT_CODE", lotCode);
        }
        if (!isNullorEmpty(dateCode)) {
            query.setParameter("DATE_CODE", dateCode);
        }
        if (!isNullorEmpty(heatCode)) {
            query.setParameter("HEAT_CODE", heatCode);
        }
        if (!isNullorEmpty(traceCode)) {
            query.setParameter("TRACE_CODE", traceCode);
        }
        if (!isNullorEmpty(inventoryItemNumber)) {
            query.setParameter("INVENTORY_ITEM_NUMBER", inventoryItemNumber);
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
            entry.setReceiverNum((String)row[12]);
            response.add(entry);
        }

        sql = new StringBuilder(1000);
        sql.append("SELECT DISTINCT d.DMSN, ");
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
        sql.append("ri.RECEIVER_NUM ");
        sql.append("FROM RI_GRP_TO_ATTACH rel, ");
        sql.append("     RI_CRIT_ATTACH att, ");
        sql.append("     DM_DOCUMENT d, ");
        sql.append("     RI_RECORD ri, ");
        sql.append("     RI_TRANSACT rs, ");
        sql.append("     RI_RESULT rr ");
        sql.append("WHERE rel.ATTACHMENT_GRP = rr.RESULT_ATTACHMENT_GRP ");
        sql.append("  AND rel.R_STATUS = 'A' ");
        sql.append("  AND rel.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND att.AT_SN = rel.AT_SN ");
        sql.append("  AND att.AT_REV = rel.AT_REV ");
        sql.append("  AND att.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND d.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND att.DMSN = d.DMSN ");
        sql.append("  AND ri.RECEIVER_NUM = rs.RECEIVER_NUM ");
        sql.append("  AND ri.R_STATUS = 'A' ");
        sql.append("  AND rs.R_STATUS = 'A' ");
        sql.append("  AND ri.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND rs.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  AND rr.RISN = ri.RISN ");
        sql.append("  AND rr.BUSINESS_UNIT = :BUSINESS_UNIT ");
        if (!isNullorEmpty(serialNumber)) {
            sql.append("and (rs.BEGINNING_SN = :BEGINNING_SN) ");
        }
        sql.append("and (rs.PART_NUMBER = :PART_NUMBER) ");
        if (!isNullorEmpty(lotCode)) {
            sql.append(" and (rs.LOT_CODE = :LOT_CODE) ");
        }
        if (!isNullorEmpty(dateCode)) {
            sql.append(" and (rs.DATE_CODE = :DATE_CODE) ");
        }
        if (!isNullorEmpty(heatCode)) {
            sql.append(" and (rs.HEAT_CODE = :HEAT_CODE) ");
        }
        if (!isNullorEmpty(traceCode)) {
            sql.append(" and (rs.TRACE_CODE = :TRACE_CODE) ");
        }
        if (!isNullorEmpty(inventoryItemNumber)) {
            sql.append(" and (rs.INVENTORY_ITEM_NUMBER = :INVENTORY_ITEM_NUMBER) ");
        }

        query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);

        if(!isNullorEmpty(serialNumber)) {
            query.setParameter("BEGINNING_SN", serialNumber);
        }
        query.setParameter("PART_NUMBER", partNumber);
        if (!isNullorEmpty(lotCode)) {
            query.setParameter("LOT_CODE", lotCode);
        }
        if (!isNullorEmpty(dateCode)) {
            query.setParameter("DATE_CODE", dateCode);
        }
        if (!isNullorEmpty(heatCode)) {
            query.setParameter("HEAT_CODE", heatCode);
        }
        if (!isNullorEmpty(traceCode)) {
            query.setParameter("TRACE_CODE", traceCode);
        }
        if (!isNullorEmpty(inventoryItemNumber)) {
            query.setParameter("INVENTORY_ITEM_NUMBER", inventoryItemNumber);
        }

        resultList = query.list();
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
            entry.setReceiverNum((String)row[12]);
            response.add(entry);
        }

        return response;
    }
    
    @Transactional
    public List<DMDocumentDTO> listDMDocuments(List<String> businessUnits, ListDMDocumentsRequestDTO req,String programCodeAllowDenySql) {
        StringBuilder sql = new StringBuilder(1000);
        EnumTypes.FIND_FORM_USE_CASE useCase = req.getUseCase() != null ? EnumTypes.FIND_FORM_USE_CASE.from(req.getUseCase()) : null;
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
        sql.append("d.PROGRAM_CODE, ");
        sql.append("dr.FILENAME rfn, ");
        sql.append("d.REVISION ");
        sql.append("FROM DM_DOCUMENT d \n");
        sql.append(" JOIN DM_TYPE t\n");
        sql.append(" ON t.DM_TYPE_CODE = d.DM_TYPE_CODE\n");
        sql.append(" AND t.BUSINESS_UNIT IN :businessUnits\n");
        if(useCase != null && useCase == EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT) {
            sql.append("LEFT ");
        }
        sql.append(" JOIN DM_RELEASED dr\n");
        sql.append(" ON dr.DMSN = d.DMSN\n");
        sql.append(" AND dr.BUSINESS_UNIT = d.BUSINESS_UNIT\n");
        sql.append(" AND dr.DOC_REV = d.DOC_REV\n");
        if(useCase != null && useCase == EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT) {
            sql.append(" Left JOIN DM_TYPE_EXT \n");
            sql.append(" ON DM_TYPE_EXT.DM_TYPE_PK = (select DM_TYPE.DM_TYPE_PK FROM DM_TYPE WHERE DM_TYPE.BUSINESS_UNIT IN :businessUnits AND DM_TYPE.DM_TYPE_CODE = d.DM_TYPE_CODE) \n");
        }
        sql.append("WHERE  1 = 1 \n");
        if(useCase == null || useCase != EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT) {
            //For cm type select use case, the find form should not restrict the qurey result to only released documents
            sql.append("AND d.DM_STATUS = 'REL'\n");
        }
        sql.append(" AND  d.DM_TYPE_CODE NOT IN ");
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
        sql.append("        OR (d.DOC_REVIEW_DATE < CURRENT_TIMESTAMP) ");
        sql.append("        OR ((d.DOC_REVIEW_DATE IS NULL) AND (t.REQ_REVIEW_SCHEDULED = 'F')))");
        sql.append("  AND ((t.ALW_VIEW_SUPERSEDED_DOC <> 'P') OR (d.DOC_SUPERSEDED = 'F')) ");
        sql.append("  AND (d.BUSINESS_UNIT IN :businessUnits) ");
        if(useCase != null && useCase == EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT) {
            //For cm type select use case, the application will fetch the documents which have been updated at least once
            //and do not have any cm record associated, that's why we are filtering out documents by matching doc_rev with
            // hist table's revision one record's doc rev.
            sql.append(" AND d.DOC_REV NOT IN (\n");
            sql.append(" SELECT DOC_REV\n");
            sql.append(" FROM DM_DOCUMENT_HIST d2\n");
            sql.append(" WHERE d.DMSN = d2.DMSN\n");
            sql.append(" AND d.BUSINESS_UNIT = d2.BUSINESS_UNIT\n");
            sql.append(" AND d2.REVISION = 1)\n");
            sql.append(" AND d.CM_RECORD_PK IS NULL\n");
        }
        if(req.getDmsn() != null) {
            sql.append("  AND (D.DMSN = :dmsn) ");
        }
        if(!isNullorEmpty(req.getTitle())) {
            sql.append("  AND (D.DOC_TITLE LIKE :title) ");
        }
        if(!isNullorEmpty(req.getDmType())) {
            sql.append("  AND (D.DM_TYPE_CODE LIKE :dmType) ");
        }
        if(!isNullorEmpty(req.getDmCategoryCode())) {
            sql.append("  AND (D.DM_CATEGORY LIKE :dmCategoryCode) ");
        }
        if(!isNullorEmpty(req.getReferenceDocument())) {
            sql.append("  AND (D.DM_REFERENCE_DOC LIKE :referenceDocument) ");
        }
        if(!isNullorEmpty(req.getFactoryCode())) {
            sql.append("  AND (D.FACTORY_CODE LIKE :factoryCode) ");
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            sql.append("  AND (D.LOCATION LIKE :locationCode) ");
        }
        if(!isNullorEmpty(req.getKeyword())) {
            sql.append("  AND d.DMSN IN ");
            sql.append("      (SELECT DMSN ");
            sql.append("       FROM DM_DOCUMENT_TO_KEYWORD ");
            sql.append("       WHERE (KEYWORD LIKE :keyword) ");
            sql.append("         AND BUSINESS_UNIT = d.BUSINESS_UNIT) ");
        }
        if (req.isFindFillInTemplates() != null) {
            if(req.isFindFillInTemplates()) {
                sql.append("  AND d.IS_FILL_IN_TEMPLATE = 'T' ");
            } else {
                sql.append("  AND d.IS_FILL_IN_TEMPLATE <> 'T' ");
            }
        }
        
        if(!isNullorEmpty(req.getIdentifier())) {
            sql.append(" AND d.DOCUMENT_IDENTIFIER LIKE :identifier ");
        }
        
        if(!isNullorEmpty(req.getDepartmentNumber())) {
            sql.append(" AND d.DEPT_NUMBER LIKE :departmentNumber ");
        }
        
        if(!isNullorEmpty(req.getProgramCode())) {
            sql.append(" AND d.PROGRAM_CODE LIKE :programCode "); 
        }
        
        if(!isNullorEmpty(req.getAssignedTo())) {
            sql.append(" AND d.WHO_RESP LIKE :assignedTo ");
        }
        
        if(!isNullorEmpty(req.getAuthor())) {
            sql.append(" AND d.DOC_AUTHOR LIKE :author ");
        }
        
        if(!isNullorEmpty(req.getOwner())) {
            sql.append(" AND d.OWNER LIKE :owner ");
        }
        
        if(!isNullorEmpty(req.getContract())) {
            sql.append(" AND d.CONTRACT LIKE :contract ");
        }
        
        if(!isNullorEmpty(req.getProject())) {
            sql.append(" AND d.PROJECT LIKE :project ");
        }
        
        if(!isNullorEmpty(req.getPriorityRating())) {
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
        
        if(!isNullorEmpty(req.getPartNumber())) {
            sql.append("  AND d.DMSN IN ");
            sql.append("      (SELECT DMSN ");
            sql.append("       FROM G_DM_ITEM_MASTER_REL ");
            sql.append("       WHERE (PART_NUMBER LIKE :partNumber) ");
            sql.append("         AND BUSINESS_UNIT = d.BUSINESS_UNIT) ");
        }
        
        if(!isNullorEmpty(req.getCustomer())) {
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
        if (!isNullorEmpty(programCodeAllowDenySql)) {
            sql.append(programCodeAllowDenySql);
        }
        if(useCase != null && useCase == EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT) {
            sql.append(" AND DM_TYPE_EXT.REQUIRE_COMPLETE_CM = 'T' \n");
        }
        sql.append(" ORDER BY d.DMSN ASC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("loginId", req.getLoginId());
        if(req.getDmsn() != null) {
            query.setParameter("dmsn", req.getDmsn());
        }
        if(!isNullorEmpty(req.getTitle())) {
            query.setParameter("title", req.getTitle());
        }
        if(!isNullorEmpty(req.getDmType())) {
            query.setParameter("dmType", req.getDmType());
        }
        if(!isNullorEmpty(req.getDmCategoryCode())) {
            query.setParameter("dmCategoryCode", req.getDmCategoryCode());
        }
        if(!isNullorEmpty(req.getReferenceDocument())) {
            query.setParameter("referenceDocument", req.getReferenceDocument());
        }
        if(!isNullorEmpty(req.getFactoryCode())) {
            query.setParameter("factoryCode", req.getFactoryCode());
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            query.setParameter("locationCode", req.getLocationCode());
        }
        if(!isNullorEmpty(req.getKeyword())) {
            query.setParameter("keyword", req.getKeyword());
        }
        
        if(!isNullorEmpty(req.getIdentifier())) {
            query.setParameter("identifier", req.getIdentifier());
        }
        
        if(!isNullorEmpty(req.getDepartmentNumber())) {
            query.setParameter("departmentNumber", req.getDepartmentNumber());
        }
        
        if(!isNullorEmpty(req.getProgramCode())) {
            query.setParameter("programCode", req.getProgramCode()); 
        }
        
        if(!isNullorEmpty(req.getAssignedTo())) {
            query.setParameter("assignedTo", req.getAssignedTo());
        }
        
        if(!isNullorEmpty(req.getAuthor())) {
            query.setParameter("author", req.getAuthor());
        }
        
        if(!isNullorEmpty(req.getOwner())) {
            query.setParameter("owner", req.getOwner());
        }
        
        if(!isNullorEmpty(req.getContract())) {
            query.setParameter("contract", req.getContract());
        }
        
        if(!isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }
        
        if(!isNullorEmpty(req.getPriorityRating())) {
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
        
        if(!isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        
        if(!isNullorEmpty(req.getCustomer())) {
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
            if(!isNull(row[12])) {
                entry.setDocumentIdentifier((String) row[12]);
            }
            if(!isNull(row[13])) {
                entry.setParentDocument((String) row[13]);
            }
            if(!isNull(row[14])) {
                entry.setDocumentRevision((String) row[14]);
            }
            if(!isNull(row[15])) {
                entry.setWhoResp((String) row[15]);
            }
            if(!isNull(row[16])) {
                entry.setDocAuthor((String) row[16]);
            }
            if(!isNull(row[17])) {
                entry.setOwner((String) row[17]);
            }
            if(!isNull(row[18])) {
                entry.setDeptNumber((String) row[18]);
            }
            if(!isNull(row[19])) {
                entry.setDocSuperseded((String) row[19]);
            }
            if(!isNull(row[20])) {
                entry.setDocReviewDate((Date) row[20]);
            }
            if(!isNull(row[21])) {
                entry.setDateCreate((Date) row[21]);
            }
            if(!isNull(row[22])) {
                entry.setContract((String) row[22]);
            }
            if(!isNull(row[23])) {
                entry.setProject((String) row[23]);
            }
            if(!isNull(row[24])) {
                entry.setPriorityRating((String) row[24]);
            }
            if(!isNull(row[25])) {
                entry.setDateReleased((Date) row[25]);
            }
            if(!isNull(row[26])) {
                entry.setDocumentStoredAs((String) row[26]);
            }
            if(!isNull(row[27])) {
                entry.setProgramCode((String) row[27]);
            }
            if(isNull(row[28])) {
                entry.setReleasedFileName((String) row[3]);
            } else {
                entry.setReleasedFileName((String) row[28]);
            }
            entry.setRevision(!isNull(row[29]) ? ((BigDecimal) row[29]).longValue() : 0L);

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
                    + "(D.DOC_REVIEW_DATE < CURRENT_TIMESTAMP) "
                    + "OR ((D.DOC_REVIEW_DATE IS NULL) AND (T.REQ_REVIEW_SCHEDULED = 'F'))) ");
            sql.append(" AND ((T.ALW_VIEW_SUPERSEDED_DOC <> 'P') OR (D.DOC_SUPERSEDED = 'F')) ");
        } else {
            sql.append(" AND (R.DOC_REV_INDEX = ( SELECT MAX(DOC_REV_INDEX) FROM "
                    + "DM_RELEASED X WHERE X.DMSN = R.DMSN AND X.BUSINESS_UNIT = R.BUSINESS_UNIT ) "
                    + "OR (R.DOC_REV_INDEX IS NULL OR R.DOC_REV_INDEX = ''))" );
            sql.append(" AND T.DM_TYPE_CODE = D.DM_TYPE_CODE AND T.BUSINESS_UNIT IN (:BU, :MBU) "
                    + "AND S.DMRSN = R.DMRSN AND S.BUSINESS_UNIT = R.BUSINESS_UNIT ");
            sql.append(" AND D.DM_TYPE_CODE NOT IN ( SELECT DM_TYPE_CODE FROM G_SEC_TO_DM_TYPE "
                    + "WHERE SECURITY_GROUP IN ( SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL "
                    + "WHERE LOGINID = :LOGINID AND BUSINESS_UNIT = D.BUSINESS_UNIT ) "
                    + "AND BUSINESS_UNIT = D.BUSINESS_UNIT AND DENY_VIEW_EDIT = 'T' ) ");
            sql.append(" AND ((T.ALW_VIEW_OBS_DOC <> 'P') OR (D.DM_STATUS <> 'OBS' "
                    + "AND D.DM_STATUS <> 'VD')) AND ((T.ALW_VIEW_EXP_REVIEW_DATE_DOC <> 'P') "
                    + "OR (D.DOC_REVIEW_DATE < CURRENT_TIMESTAMP) "
                    + "OR ((D.DOC_REVIEW_DATE IS NULL) AND (T.REQ_REVIEW_SCHEDULED = 'F'))) AND "
                    + "((T.ALW_VIEW_SUPERSEDED_DOC <> 'P') OR (D.DOC_SUPERSEDED = 'F')) ");
            //AND R.DOC_REV = :DOC_REV 
        }
        sql.append(" AND R.DMSN =:DMSN AND R.BUSINESS_UNIT IN (:BU, :MBU) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("BU", aRequest.getBusinessUnit());
        query.setParameter("MBU", aRequest.getMasterBusinessUnit());
        query.setParameter("LOGINID", aRequest.getLoginId());
        //query.setParameter("DOC_REV", aRequest.getDocRev());
        query.setParameter("DMSN", aRequest.getDmsn());
        //query.setParameter("FILENAME", aRequest.getFilename());

        List<Object> resultList = query.list();
        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (!resultList.isEmpty()) {
            //Object[] attachment = resultList.get(0);
            //responseDTO.setAttachment((Blob) attachment[0]);
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                // Bug 2478765: Force immediate Blob-to-byte[] conversion for Oracle
                Blob blob = (Blob) resultList.get(0);
                byte[] bytes = FileUtils.convertBlobToBytesAndFreeBlob(blob);
                responseDTO.setAttachment(bytes);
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
        return getDMDocumentFileByRev(dmsn, "", businessUnit, useDmDocument,"");
    }
    
    @Transactional
    public AttachmentResponseDTO getDMDocumentFileByRev(long dmsn, String docRev, String businessUnit, boolean useDmDocument, String documentStoredAs) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getDMDocumentFileByRev(session, dmsn, docRev, businessUnit, useDmDocument, documentStoredAs);
    }

    public AttachmentResponseDTO getDMDocumentFileByRev(Session session, long dmsn, String docRev, String businessUnit, boolean useDmDocument, String documentStoredAs) throws SQLException {
        if (isNullorEmpty(docRev)) {
            docRev = dmDocumentDAO.getLatestReleasedDocRev(session, businessUnit, dmsn);
        }
        List<DmRepository> resultList = getDMRepositoryByRev(session, dmsn, docRev, businessUnit, documentStoredAs);

        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        if (!resultList.isEmpty()) {
            DmRepository row = resultList.get(0);
            responseDTO.setFilename(row.getFilename());
            // Bug 2478765: Immediate Blob conversion for Oracle to prevent session closure issues
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                Blob blob = row.getDocument();
                byte[] bytes = FileUtils.convertBlobToBytesAndFreeBlob(blob);
                responseDTO.setAttachment(bytes);
            } else {
                responseDTO.setAttachment(row.getDocument());
            }
            responseDTO.setBusinessUnit(businessUnit);
            responseDTO.setDmsn(dmsn);
            responseDTO.setDmsnBusinessUnit(businessUnit);
            responseDTO.setDocRev(docRev);
            responseDTO.setMessage("Success: ");

            return responseDTO;
        } else {
            responseDTO.setMessage("Failure: Attachment not found");
        }
        return responseDTO;
    }

    public List<DmRepository> getDMRepositoryByRev(Session session, long dmsn, String docRev, String busUnit, String documentStoredAs) {
        StringBuilder sql = new StringBuilder(200);
        List<DmRepository> resultList = new ArrayList<>();
        if (isNullorEmpty(docRev) || "null".equals(docRev)) {
            docRev = dmDocumentDAO.getLatestReleasedDocRev(session, busUnit, dmsn);
        }
        if(isNullorEmpty(documentStoredAs)) {
            sql.append("select * ");
            sql.append(" from DM_REPOSITORY ");
            sql.append(" where (DMRSN = (select MAX(DMRSN) as DMRSN from DM_RELEASED where ");
            sql.append(" DMSN = :DMSN ");
            if (!isNullorEmpty(docRev)) {
                sql.append(" AND DOC_REV = :DOC_REV ");
            }
            sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT))");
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

            if (!isNullorEmpty(docRev)) {
                query.setParameter("DOC_REV", docRev);
            }
            query.setParameter("BUSINESS_UNIT", busUnit);

             resultList = query.list();
        }

        if (resultList.isEmpty() || resultList.size() == 0) {
            sql = new StringBuilder(200);
            sql.append("select * ");
            sql.append(" from DM_REPOSITORY ");
            sql.append(" where (DMRSN = ");
            if("S".equals(documentStoredAs)){
                sql.append("(select DMRSN_SECONDARY from DM_DOCUMENT where ");
            }else{
                sql.append("(select DMRSN from DM_DOCUMENT where ");
            }
            sql.append(" DMSN = :DMSN ");
            if(!isNullorEmpty(docRev)) {
                sql.append(" AND DOC_REV = :DOC_REV ");
            }
            sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT))");
            sql.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)");
            NativeQuery query2 = session.createNativeQuery(sql.toString());
            query2.addEntity(DmRepository.class);
            query2.setParameter("DMSN", dmsn);

            if(!isNullorEmpty(docRev)) {
                query2.setParameter("DOC_REV", docRev);
            }
            query2.setParameter("BUSINESS_UNIT", busUnit);

            resultList = query2.list();
        }
        return resultList;
    }
		
    @Transactional
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return updateAttachment(aRequest, session);
    }

    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, Session session) throws SQLException {
        if (aRequest.getReuseAttachGrp() == true) {
                return updateAttachment(aRequest, aRequest.getAttachmentGrp(), session);
        } else {
                return updateAttachment(aRequest, 0, session);
        }
    }

    @Transactional
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, long anAttachGrp) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return updateAttachment(aRequest, anAttachGrp, session);
    }

    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, long anAttachGrp, Session session) throws SQLException {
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
                    responseDTO = modifyAttachment(aRequest, critTableName, /* histTableName, */ attachGrp, session);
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
                    responseDTO = insertAttachment(aRequest, critTableName, /* histTableName, */ attachGrp, session);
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
                    responseDTO = deleteAttachment(aRequest, relTableName, attachGrp, session);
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
    protected AttachmentResponseDTO modifyAttachment(AttachmentUpdateRequestDTO aRequest, String critTableName, /* String histTableName, */ long attachGrp, Session session) throws SQLException {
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

        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();

        GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
        if(shouldUseFileStorage(gSetup)
                && (aRequest.getAttachment() != null || aRequest.getAttachmentStream() != null)
        ) {
            boolean saved;
            if (aRequest.getAttachmentStream() != null) {
                saved = FileUtils.saveAttachmentToFileFromStream(gSetup.getFileStoragePath(),
                        aRequest.getBusinessUnit(),
                        critTableName,
                        FileUtils.getFileNameInFileStorage(aRequest.getAtSn(), newAtRev, aRequest.getFilename()),
                        aRequest.getAttachmentStream());
            } else {
                saved = insertAttachmentToFileStorageWithDifferentRevision(gSetup.getFileStoragePath(), critTableName, aRequest, newAtRev);
            }
            if (!saved) {
                responseDTO.setMessage("Failure: Upload in File Storage");
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return responseDTO;
            } else {
                aRequest.setAttachment(null);
                aRequest.setAttachmentStream(null);
            }
        }

        sql.setLength(0);
        sql.append("INSERT INTO ");
        sql.append(critTableName);
        sql.append(" (AT_SN, AT_REV, FILENAME, STORE_FILE, ATTACHMENT,  ");
        sql.append(" BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, ");
        sql.append(" DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED, PAGE) ");
        sql.append(" values (:AT_SN, :AT_REV, :FILENAME, :STORE_FILE, :ATTACHMENT, ");
        sql.append("   :BUSINESS_UNIT, :STORE_DOC, :DMSN, :PROPRIETARY,  ");
        sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED,");
        if (aRequest.getPage() != null) {
            sql.append(" :PAGE)");
        } else {
            sql.append(" NULL)");
        }


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("AT_SN", aRequest.getAtSn());
        query.setParameter("AT_REV", newAtRev);
        query.setParameter("FILENAME", aRequest.getFilename());
        query.setParameter("STORE_FILE", aRequest.getStoreFile());
        if (aRequest.getAttachmentStream() != null && aRequest.getAttachment() == null) {
            // Bind with an explicit BLOB type: Hibernate 6 cannot infer a JDBC mapping for a
            // dynamically-generated BlobProxy in a native query, which throws
            // "No JDBC mapping could be inferred for parameter". The typed overload avoids inference.
            query.setParameter("ATTACHMENT", BlobProxy.generateProxy(aRequest.getAttachmentStream(), aRequest.getAttachmentStreamSize()), StandardBasicTypes.BLOB);
        } else {
            query.setParameter("ATTACHMENT", aRequest.getAttachment());
        }
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("STORE_DOC", aRequest.getStoreDoc());
        query.setParameter("DMSN", aRequest.getDmsn());
        query.setParameter("PROPRIETARY", aRequest.getProprietary());
        query.setParameter("DMSN_BUSINESS_UNIT", aRequest.getDmsnBusinessUnit());
        query.setParameter("DOC_REV", aRequest.getDocRev());
        query.setParameter("DOC_VIEWED", aRequest.getDocViewed());
        if (aRequest.getPage() != null) {
        query.setParameter("PAGE", aRequest.getPage());
        }
        int rowCount = query.executeUpdate();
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
//            query.setParameter("DATE_MODIFIED", dateUtils.getCurrentUTCDate());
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
    protected AttachmentResponseDTO insertAttachment(AttachmentUpdateRequestDTO aRequest, String critTableName, long attachGrp, Session session) throws SQLException {
        AttachmentResponseDTO responseDTO;
        responseDTO = insertAttachment(session, aRequest, critTableName);
        responseDTO.setAttachmentGrp(attachGrp);
        return responseDTO;
    }

    protected AttachmentResponseDTO insertAttachment(Session session, AttachmentUpdateRequestDTO aRequest, String critTableName) throws SQLException {

        AttachmentResponseDTO responseDTO = new AttachmentResponseDTO();
        GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
        Long newAtSn = getNextAtSn(critTableName, aRequest.getBusinessUnit());
        Long newAtRev = 0L;

        if (shouldUseFileStorage(gSetup)
                && (aRequest.getAttachment() != null || aRequest.getAttachmentStream() != null)
        ) {
            boolean saved;
            if (aRequest.getAttachmentStream() != null) {
                saved = FileUtils.saveAttachmentToFileFromStream(gSetup.getFileStoragePath(),
                        aRequest.getBusinessUnit(),
                        critTableName,
                        FileUtils.getFileNameInFileStorage(newAtSn, newAtRev, aRequest.getFilename()),
                        aRequest.getAttachmentStream());
            } else {
                saved = FileUtils.saveAttachmentToFile(gSetup.getFileStoragePath(),
                        aRequest.getBusinessUnit(),
                        critTableName,
                        FileUtils.getFileNameInFileStorage(newAtSn, newAtRev, aRequest.getFilename()),
                        aRequest.getAttachment());
            }
            if (!saved) {
                responseDTO.setMessage("Failure: Upload in File Storage " + gSetup.getFileStoragePath());
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return responseDTO;
            } else {
                aRequest.setAttachment(null);
                aRequest.setAttachmentStream(null);
            }
        }

        StringBuilder sql = new StringBuilder(200);

        sql.append("INSERT INTO ");
        sql.append(critTableName);
        sql.append(" (AT_SN, AT_REV, FILENAME, STORE_FILE, ATTACHMENT,  ");
        sql.append(" BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, ");
        sql.append(" DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED, PAGE) ");
        sql.append(" values (:AT_SN, :AT_REV, :FILENAME, :STORE_FILE, :ATTACHMENT, ");
        sql.append("   :BUSINESS_UNIT, :STORE_DOC, :DMSN, :PROPRIETARY,  ");

        if(!isNull(aRequest.getPage())) {
            sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED, :PAGE)");
        } else {
            sql.append("   :DMSN_BUSINESS_UNIT, :DOC_REV, :DOC_VIEWED, NULL)");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("AT_SN", newAtSn);
        query.setParameter("AT_REV", newAtRev);
        query.setParameter("FILENAME", aRequest.getFilename());
        query.setParameter("STORE_FILE", aRequest.getStoreFile());
        if (aRequest.getAttachmentStream() != null && aRequest.getAttachment() == null) {
            // Bind with an explicit BLOB type: Hibernate 6 cannot infer a JDBC mapping for a
            // dynamically-generated BlobProxy in a native query, which throws
            // "No JDBC mapping could be inferred for parameter". The typed overload avoids inference.
            query.setParameter("ATTACHMENT", BlobProxy.generateProxy(aRequest.getAttachmentStream(), aRequest.getAttachmentStreamSize()), StandardBasicTypes.BLOB);
        } else {
            query.setParameter("ATTACHMENT", aRequest.getAttachment());
        }
        query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());
        query.setParameter("STORE_DOC", aRequest.getStoreDoc());
        query.setParameter("DMSN", aRequest.getDmsn());
        query.setParameter("PROPRIETARY", aRequest.getProprietary());
        query.setParameter("DMSN_BUSINESS_UNIT", aRequest.getDmsnBusinessUnit());
        query.setParameter("DOC_REV", aRequest.getDocRev());
        query.setParameter("DOC_VIEWED", aRequest.getDocViewed());
        if (!isNull(aRequest.getPage())) {
            query.setParameter("PAGE", aRequest.getPage());
        }
        int rowCount = query.executeUpdate();
        if (rowCount == 1) {
            responseDTO.setMessage("Success: Insert " + critTableName);
            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            responseDTO.setAtSn(newAtSn);
            responseDTO.setAtRev(newAtRev);
            responseDTO.setBusinessUnit(aRequest.getBusinessUnit());
        } else {
            responseDTO.setMessage("Failure: Insert " + critTableName);
            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return responseDTO;
    }

    @Transactional
    protected AttachmentResponseDTO deleteAttachment(AttachmentUpdateRequestDTO aRequest, String relTableName, long attachGrp, Session session) throws SQLException {
        StringBuilder sql = new StringBuilder(200);
        sql.append("UPDATE ");
        sql.append(relTableName);
        sql.append(" SET R_STATUS = :R_STATUS");
        sql.append("   WHERE (ATTACHMENT_GRP = :ATTACHMENT_GRP) ");
        sql.append("   AND (AT_SN = :AT_SN) and (AT_REV = :AT_REV) ");
        sql.append("   AND (BUSINESS_UNIT = :BUSINESS_UNIT) ");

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
            if(!isNullorEmpty(poNumber)){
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
            if(!isNullorEmpty(poNumber)){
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

    @Transactional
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
    
    public CritAttach getAttachmentCrit(Session session, Class myClass, long atSn, long atRev, String businessUnit) {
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
            String tableName = getTableNameForCritClass(myClass);
            CritAttach critAttach = critList.get(0);
            if(!isNullorEmpty(tableName)) {
                GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
                if(shouldFetchAttachmentFromFileStorage(gSetup, critAttach.getDmsn(), critAttach.getStoreFile(), critAttach.getAttachment() == null)) {
                    getAttachmentAsBlobFromFile(gSetup.getFileStoragePath(), tableName, critAttach.getAtSn(), critAttach.getAtRev(), critAttach.getFilename(), critAttach.getBusinessUnit());
                }
            }
            session.detach(critAttach); // to prevent persistence
            return critAttach;
        }
        return null;
    }

    public long copyAttachmentGroup(Session session, String srcModule, long srcAttachmentGrp, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        return copyAttachmentGroup(session, srcModule, srcAttachmentGrp, srcBusinessUnit, dstModule, dstBusinessUnit, 0);
    }

    @Transactional
    public long copyAttachmentGroup(String srcModule, long srcAttachmentGrp, String srcBusinessUnit, String dstModule, String dstBusinessUnit, long dstAttachmentGrp) throws Exception {
        return copyAttachmentGroup(sessionFactory.getCurrentSession(), srcModule, srcAttachmentGrp, srcBusinessUnit, dstModule, dstBusinessUnit, dstAttachmentGrp);
    }

    public long copyAttachmentGroup(Session session, String srcModule, long srcAttachmentGrp, String srcBusinessUnit, String dstModule, String dstBusinessUnit, long dstAttachmentGrp) throws Exception {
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
                builder.equal(root.get("RStatus"), "A")
        );
        List<GrpToAttach> grpList = session.createQuery(criteria).getResultList();
        
        long newAtGrp = dstAttachmentGrp == 0 ? getNextAttachmentGrp(dstGrpTable, dstBusinessUnit): dstAttachmentGrp;

        GSetup gSetup= gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);
        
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
            newCrit.setPage(srcCrit.getPage());
            if(shouldFetchAttachmentFromFileStorage(gSetup, srcCrit.getDmsn(), srcCrit.getStoreFile(), srcCrit.getAttachment() == null)) {
                byte[] attachment = FileUtils.convertBlobToBytesAndFreeBlob(srcCrit.getAttachment());
                FileUtils.saveAttachmentToFile(gSetup.getFileStoragePath(),
                        dstBusinessUnit,
                        dstCritTable,
                        FileUtils.getFileNameInFileStorage(newAtSn, newCrit.getAtRev(), newCrit.getFilename()),
                        attachment);
                newCrit.setAttachment(null);
            } else {
                newCrit.setAttachment(srcCrit.getAttachment());
            }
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

    @Transactional
    public int deleteHardAttachments(String moduleType, long attachGrp, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return deleteHardAttachments(session, moduleType, attachGrp, businessUnit);
    }

    public int deleteHardAttachments(Session session, String moduleType, long attachGrp, String businessUnit) {
        if(!isSupportedAttachmentModuleType(moduleType)) {
            return 0;
        }

        GSetup gSetup = gSetupDAO.getGSetup(session, TipUtils.TIPWEB_IDENTIFIER);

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

        String critAttachWhereSql = " WHERE BUSINESS_UNIT = :busUnit AND AT_SN = :atsn AND AT_REV = :atrev";

        String critSql = "SELECT FILENAME FROM " + critTableName + critAttachWhereSql;
        NativeQuery selectCritAttachQuery =  session.createNativeQuery(critSql);
        selectCritAttachQuery.setParameter("busUnit", businessUnit);
        
        String sqlBase = "DELETE FROM " + critTableName + critAttachWhereSql;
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

                selectCritAttachQuery.setParameter("atsn", at_sn);
                selectCritAttachQuery.setParameter("atrev", at_rev);
                List<Object> fileNameList = selectCritAttachQuery.list();
                String filename = "";
                if(fileNameList != null && !fileNameList.isEmpty()) {
                    filename = String.valueOf(fileNameList.get(0));
                }
                if(shouldUseFileStorage(gSetup)) {
                    logger.debug("Deleting file from file storage");
                    boolean deleteSuccess = hardDeleteAttachmentFromFileStorage(gSetup.getFileStoragePath(),
                            businessUnit,
                            critTableName,
                            at_sn,
                            at_rev,
                            filename);
                    if(!deleteSuccess) {
                        logger.debug("Error occurred while Deleting file from file storage");
                        continue;
                    }
                }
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

    @Transactional
    public long instantiateAttachments(String module, String busUnit, long oldGrpId) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return instantiateAttachments(session, module, busUnit, busUnit, oldGrpId);
    }

    public long instantiateAttachments(Session session, String module, String busUnit, long oldGrpId) throws Exception {
        return instantiateAttachments(session, module, busUnit, busUnit, oldGrpId);
    }

    @Transactional
    public long instantiateAttachments(String module, String srcBusinessUnit, String destBusinessUnit, long oldGrpId) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return instantiateAttachments(session, module, srcBusinessUnit, destBusinessUnit, oldGrpId);
    }

    // Bug 2521530: Copy attachments from the criteria's source BU into a NEW attachment
    // group under the destination BU. srcBusinessUnit is where the original IP/RI/AM/GT
    // attachment grp lives (the Common Criteria's owning BU); destBusinessUnit is the BU
    // that the new inspection/audit/cal record is being created in.
    public long instantiateAttachments(Session session, String module,
                                       String srcBusinessUnit, String destBusinessUnit,
                                       long oldGrpId) throws Exception {

        if (isNullorEmpty(srcBusinessUnit) || isNullorEmpty(destBusinessUnit)) {
            throw new IllegalArgumentException(
                "instantiateAttachments requires non-empty srcBusinessUnit and destBusinessUnit");
        }

        CriteriaBuilder builder = session.getCriteriaBuilder();

        Class  c = Class.forName(EClassPath + module + "GrpToAttach");
        CriteriaQuery<GrpToAttach> criteria = builder.createQuery(c);
        Root<GrpToAttach> root = criteria.from(c);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), srcBusinessUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("attachmentGrp"), oldGrpId));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GrpToAttach> rlist = session.createQuery(criteria).getResultList();
        long newGrpId = 0;
        if (!rlist.isEmpty()) {
            String relName = module.toUpperCase() + "_GRP_TO_ATTACH";
            String atName = module.toUpperCase() + "_CRIT_ATTACH";
            // new grp # is generated under the destination BU's sequence
            newGrpId = getNextId(relName, destBusinessUnit, "ATTACHMENT_GRP");

            for ( GrpToAttach oldGrp : rlist) {
                AttachmentResponseDTO oldAt = getAttachment(session, module.toUpperCase(), oldGrp.getBusinessUnit(), oldGrp.getAtSn(), oldGrp.getAtRev());

                if (oldAt != null && oldAt.getMessage().startsWith("Success")) {

                    AttachmentUpdateRequestDTO ur = new AttachmentUpdateRequestDTO();
                    ur.setBusinessUnit(destBusinessUnit);
                    ur.setDocViewed("F");
                    ur.setFilename(oldAt.getFilename());
                    ur.setProprietary(oldAt.getProprietary());
                    ur.setStoreDoc(oldAt.getStoreDoc());
                    ur.setStoreFile(oldAt.getStoreFile());
                    ur.setAttachment(oldAt.getAttachment());
                    ur.setDmsn(oldAt.getDmsn() != null ? oldAt.getDmsn() : 0L);
                    ur.setDmsnBusinessUnit(oldAt.getDmsnBusinessUnit());

                    Long dmsn = oldAt.getDmsn();
                    if (dmsn != null && dmsn != 0) {
                        String docRev = dmDocumentDAO.getLatestReleasedDocRev(session, oldAt.getDmsnBusinessUnit(), dmsn);
                        ur.setDocRev(docRev);
                    }

                    AttachmentResponseDTO res = insertAttachment(session, ur, atName);
                    if (StringUtils.isNotEmpty(res.getMessage()) && EnumTypes.MESSAGE_TYPE.ERROR == res.getMessageType()) {
                        throw new IllegalStateException(res.getMessage());
                    }

                    GrpToAttach newGrp = (GrpToAttach) c.getDeclaredConstructor().newInstance();
                    newGrp.setAttachmentGrp(newGrpId);
                    newGrp.setBusinessUnit(destBusinessUnit);
                    newGrp.setrStatus("A");
                    newGrp.setAtSn(res.getAtSn());
                    newGrp.setAtRev(res.getAtRev());
                    session.save(newGrp);
                } else if ( oldAt != null ){
                    logger.debug(" instantiateAttachments[1743]" + oldAt.getMessage()) ;
                }
            }
        }
        return newGrpId;
    }

    public boolean markAttachmentAsViewed(Session session, String module, String busUnit, long atSn, long atRev) {
        boolean retval = false;
        String atName = module.toUpperCase() + "_CRIT_ATTACH";

        StringBuilder sqlBase = new StringBuilder(200);
        sqlBase.append("UPDATE ");
        sqlBase.append(atName);
        sqlBase.append(" \n");
        sqlBase.append("SET DOC_VIEWED = 'T' \n");
        sqlBase.append("WHERE BUSINESS_UNIT = :bu AND AT_SN = :atSn AND AT_REV = :atRev ");

        logger.debug(sqlBase.toString());

        NativeQuery qryUpd = session.createNativeQuery(sqlBase.toString());
        qryUpd.setParameter("atSn", atSn);
        qryUpd.setParameter("atRev", atRev);
        qryUpd.setParameter("bu", busUnit);
        int res = qryUpd.executeUpdate();
        logger.debug("Number of rows updated: " + res);
        if (res == 1) {
            retval = true;
        }
        return retval;
    }

    public boolean insertAttachmentToFileStorage(String fileStoragePath,
                                                      String tableName,
                                               AttachmentUpdateRequestDTO aRequest) {
        return FileUtils.saveAttachmentToFile(fileStoragePath,
                aRequest.getBusinessUnit(),
                tableName,
                FileUtils.getFileNameInFileStorage(aRequest.getAtSn(), aRequest.getAtRev(), aRequest.getFilename()),
                aRequest.getAttachment());
    }

    public boolean insertAttachmentToFileStorageWithDifferentRevision(String fileStoragePath,
                                                      String tableName,
                                               AttachmentUpdateRequestDTO aRequest,
                                                 long atRev) {
        return FileUtils.saveAttachmentToFile(fileStoragePath,
                aRequest.getBusinessUnit(),
                tableName,
                FileUtils.getFileNameInFileStorage(aRequest.getAtSn(), atRev, aRequest.getFilename()),
                aRequest.getAttachment());
    }

    public boolean hardDeleteAttachmentFromFileStorage(String fileStoragePath,
                                                       String businessUnit,
                                                       String tableName,
                                                       long atSn,
                                                       long atRev,
                                                       String filename) {
        return FileUtils.deleteAttachmentFromFileStorage(fileStoragePath,
                businessUnit,
                tableName,
                FileUtils.getFileNameInFileStorage(atSn, atRev, filename));
    }

    public Blob getAttachmentAsBlobFromFile(String fileStoragePath, String tableName, long atSn, long atRev, String fileName, String businessUnit) {
        Blob response = null;
        AttachmentResponseDTO attachmentRequestDTO = new AttachmentResponseDTO();
        attachmentRequestDTO.setBusinessUnit(businessUnit);
        attachmentRequestDTO.setAtSn(atSn);
        attachmentRequestDTO.setAtRev(atRev);
        attachmentRequestDTO.setFilename(fileName);
        boolean isSuccess = loadAttachmentFromFile(fileStoragePath, tableName, attachmentRequestDTO);
        if(isSuccess && attachmentRequestDTO.getAttachment() != null) {
            try {
                response = FileUtils.convertBytesToBlob(attachmentRequestDTO.getAttachment());
            } catch (Exception ex) {
                ex.printStackTrace();
            }
        }
        return response;
    }
    /**
     * will read the file from fileStorage and populate the attachmentDTO.attachment with the byte array
     *
     * @param fileStoragePath the root path of the file storage, will come from GSetup
     * @param tableName XX_CRIT_ATTACH table for the attachment
     * @param attachmentDTO the attachment record exist in the database
     * @return true if file fetch is successful
     */
    public boolean loadAttachmentFromFile(String fileStoragePath, String tableName, AttachmentResponseDTO attachmentDTO) {
        boolean isSuccess = true;
        String relativePath = FileUtils.generateRelativePathForAttachment(attachmentDTO.getBusinessUnit(),
                tableName);
        String filename = FileUtils.getFileNameInFileStorage(attachmentDTO.getAtSn(), attachmentDTO.getAtRev(), attachmentDTO.getFilename());
        try {
            attachmentDTO.setAttachment(FileUtils.getAllBytesOfFile(fileStoragePath + File.separator + relativePath + File.separator + filename));
        } catch (Exception ex) {
            logger.error(ex);
            isSuccess = false;
        }
        return isSuccess;
    }

    public boolean shouldFetchAttachmentFromFileStorage(GSetup gSetup, AttachmentResponseDTO attachmentDTO) {
        return shouldFetchAttachmentFromFileStorage(gSetup, attachmentDTO.getDmsn(), attachmentDTO.getStoreFile(), attachmentDTO.getAttachment() == null);
    }
    public boolean shouldFetchAttachmentFromFileStorage(GSetup gSetup, Long dmsn, String storeFile, boolean isAttachmentNull) {
        if(gSetup == null) {
            gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        }
        return (dmsn == null || dmsn.equals(0L)) // if not a dm attachment
                && "T".equals(storeFile) // if the attachment is a file
                && isAttachmentNull // if no byte is saved in the database
                && shouldUseFileStorage(gSetup); // if setup supports file storage
    }

    public boolean shouldUseFileStorage(GSetup gSetup) {
        if(gSetup == null) {
            gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        }
        return "T".equals(gSetup.getStoreAttachmentsToFile());
    }
}
