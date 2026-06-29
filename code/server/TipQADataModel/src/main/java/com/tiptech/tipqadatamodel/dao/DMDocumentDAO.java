// LINT_TAG AF3B989957D2F980509FC0E054E9A8641C3741D50F215E8F284DC3C4F1121202
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.DmAging;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmChildDocs;
import com.tiptech.tipqadatamodel.domain.DmChildDocsHist;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import com.tiptech.tipqadatamodel.domain.DmDocumentToKeyword;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmReleased;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.DmSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectIdRel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMLowerLevelDocumentResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomersDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmItemDTO;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionDTO;
import com.tiptech.tipqadatamodel.dto.DmSupplierDTO;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDmNumberRecordDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDmNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationDmDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.DmDocumentColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.ProgramAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Path;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static java.util.Objects.isNull;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GCustomer;



/**
 *
 * @author jmc
 */
@Repository( value = "DMDocumentDAO" )
@Transactional

public class DMDocumentDAO extends BaseDAO {

     final static Logger logger = LogManager.getLogger(DMDocumentDAO.class);

    private static final String COMMA_DELIMITER = ",";
    private static final String NEW_LINE_SEPARATOR = "\n";
     
    @Autowired
    private AgingDAO agingDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private SessionFactory sessionFactory;
    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private ProgramAccess programAccess;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;


    public String majorRev(String docRev) {
        int len = docRev.length();
        int idx = 0;
        for( ; idx < len; idx++ ) {
            if ( !Character.isDigit(docRev.charAt(idx)) ) {
                break;
            }
        }
        String result = "";
        if (idx > 0) {
            result = docRev.substring(0, idx);
        }
        return result;
    }

    public static String getSQLForReleasesDocumentForPortal(String businessUnitParam, String extraSelects, boolean isFromDMDocument, List<String> allowedDmTypes) {
        StringBuilder sql = new StringBuilder(  );
        sql.append( "SELECT DM_DOCUMENT.DMSN, \n" );
        sql.append( "  DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n" );
        sql.append( "  DM_DOCUMENT.DOC_TITLE, \n" );
        sql.append( "  DM_DOCUMENT.DOC_REV, \n" );
        sql.append( "  DM_DOCUMENT.DM_STATUS, \n" );
        sql.append( "  DM_DOCUMENT.DM_TYPE_CODE, \n" );
        sql.append( "  DM_DOCUMENT.DM_CATEGORY, \n" );
        sql.append( "  DM_DOCUMENT.DEPT_NUMBER, \n" );
        sql.append( "  DM_DOCUMENT.DOC_AUTHOR, \n" );
        sql.append( "  DM_DOCUMENT.OWNER, \n" );
        sql.append( "  DM_DOCUMENT.DATE_MODIFIED, \n" );
        sql.append( "  DM_DOCUMENT.FILENAME, \n" );
        sql.append( "  DM_DOCUMENT.DOC_REVIEW_DATE, \n" );
        sql.append( "  DM_DOCUMENT.DMRSN \n" );
        if (isFromDMDocument) {
            sql.append(",");
            sql.append( "  DM_DOCUMENT.ALLOW_VIEW_FROM_PORTAL, \n" );
            sql.append( "  G_DM_VENDOR_REL.SUPPLIER, \n" );
            sql.append( "  DM_DOCUMENT.PO_LINE, \n" );
            sql.append( "  DM_DOCUMENT.PO_NUMBER, \n" );
            sql.append( "  DM_DOCUMENT.RELEASE_NUM, \n" );
            sql.append( "  DM_DOCUMENT.DMRSN_SECONDARY, \n" );
            sql.append( "  DM_DOCUMENT.FILENAME_SECONDARY, \n" );
            sql.append( "  DM_DOCUMENT.ALW_RELEASE_SECD_ONLY, \n" );
            sql.append( "  DM_DOCUMENT.BUSINESS_UNIT \n" );
        }

        if(!StringHelper.isNullorEmpty(extraSelects)) {
            sql.append(",").append(extraSelects);
        }
        sql.append( " FROM DM_DOCUMENT \n" );
        if (isFromDMDocument) {
            sql.append( "LEFT JOIN G_DM_VENDOR_REL ON G_DM_VENDOR_REL.DMSN = DM_DOCUMENT.DMSN \n" );
            sql.append( "    AND G_DM_VENDOR_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n" );
        }
        sql.append( "INNER JOIN DM_RELEASED ON DM_RELEASED.DMSN = DM_DOCUMENT.DMSN \n" );
        sql.append( "  AND DM_RELEASED.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n" );
        sql.append( "WHERE DM_DOCUMENT.BUSINESS_UNIT IN (:").append(businessUnitParam).append(") \n" );
        sql.append( "  AND DM_DOCUMENT.ALLOW_VIEW_FROM_PORTAL = 'T' \n" );
        if(allowedDmTypes != null) {
            sql.append( "AND DM_DOCUMENT.DM_TYPE_CODE IN (:allowedDmTypes) \n" );
        }

        return sql.toString();
    }
    
    public List<DmDocumentResultDTO> getDmDocumentList (String businessUnit, String supplier, String siteCode,
                                                         String loginId, List<String> allowedDmTypes) throws SQLException {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        return getDmDocumentList(businessUnit, supplier, siteCode, loginId, allowedDmTypes, businessUnits);
    }

    public List<DmDocumentResultDTO> getDmDocumentList (String businessUnit, String supplier, String siteCode,
                                                         String loginId, List<String> allowedDmTypes, List<String> businessUnits) throws SQLException {
        StringBuilder sql = new StringBuilder( 1024 );
        sql.append( "SELECT DM_DOCUMENT.DMSN, \n" );
        sql.append( "       DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n" );
        sql.append( "       DM_DOCUMENT.DOC_TITLE, \n" );
        sql.append( "       DM_DOCUMENT.DOC_REV, \n" );
        sql.append( "       DM_DOCUMENT.DM_STATUS, \n" );
        sql.append( "       DM_DOCUMENT.DM_TYPE_CODE, \n" );
        sql.append( "       DM_DOCUMENT.DM_CATEGORY, \n" );
        sql.append( "       DM_DOCUMENT.DEPT_NUMBER, \n" );
        sql.append( "       DM_DOCUMENT.DOC_AUTHOR, \n" );
        sql.append( "       DM_DOCUMENT.OWNER, \n" );
        sql.append( "       DM_DOCUMENT.DATE_MODIFIED, \n" );
        sql.append( "       DM_DOCUMENT.FILENAME, \n" );
        sql.append( "       DM_DOCUMENT.DOC_REVIEW_DATE, \n" );
        sql.append( "       DM_DOCUMENT.DMRSN, \n" );
        sql.append( "       DM_DOCUMENT.ALLOW_VIEW_FROM_PORTAL, \n" );
        sql.append( "       G_DM_VENDOR_REL.SUPPLIER, \n" );
        sql.append( "       DM_DOCUMENT.PO_LINE, \n" );
        sql.append( "       DM_DOCUMENT.PO_NUMBER, \n" );
        sql.append( "       DM_DOCUMENT.RELEASE_NUM, \n" );
        sql.append( "       DM_DOCUMENT.DMRSN_SECONDARY, \n" );
        sql.append( "       DM_DOCUMENT.FILENAME_SECONDARY, \n" );
        sql.append( "       DM_DOCUMENT.ALW_RELEASE_SECD_ONLY, \n" );
        sql.append( "       DM_DOCUMENT.BUSINESS_UNIT \n" );
        sql.append( "FROM DM_DOCUMENT \n" );
        sql.append( "INNER JOIN G_DM_VENDOR_REL ON G_DM_VENDOR_REL.DMSN = DM_DOCUMENT.DMSN \n" );
        sql.append( "    AND G_DM_VENDOR_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n" );
        sql.append( "WHERE G_DM_VENDOR_REL.BUSINESS_UNIT IN (:businessUnits) \n" );
        sql.append( "AND G_DM_VENDOR_REL.SUPPLIER = :supplier \n" );
        if(allowedDmTypes != null) {
            sql.append( "AND DM_DOCUMENT.DM_TYPE_CODE IN (:allowedDmTypes) \n" );
        }
        if(siteCode != null && !siteCode.isEmpty()) {
            sql.append( "AND G_DM_VENDOR_REL.SITE_CODE = :siteCode\n" );
        }
        String programAllowDenySql = programAccess.createProgramAllowDenySQL("DM_DOCUMENT.PROGRAM_CODE", loginId, businessUnits);
        sql.append(programAllowDenySql);
        sql.append( "UNION \n" );
        sql.append(getSQLForReleasesDocumentForPortal("businessUnits", null,true, allowedDmTypes));
        sql.append(programAllowDenySql);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameterList( "businessUnits", businessUnits );
        query.setParameter( "supplier", supplier );
        if(allowedDmTypes != null) {
            query.setParameterList("allowedDmTypes", allowedDmTypes);
        }

        logger.debug(String.format("%d - LINE:", new Throwable().getStackTrace()[0].getLineNumber()));
        if(siteCode != null && !siteCode.isEmpty()) {
            query.setParameter( "siteCode", siteCode );
        }

        List<Object[]> queryResponse = query.list();
        List<DmDocumentResultDTO> response = new ArrayList();
        for ( Object item[] : queryResponse ) {

            DmDocumentResultDTO document = new DmDocumentResultDTO();

            document.setDmsn( ( (BigDecimal) item[0] ).longValueExact() );
            document.setDocumentIdentifier( (String) item[1] );
            document.setDocTitle( (String) item[2] );
            document.setDocRev( (String) item[3] );
            document.setDmStatus( (String) item[4] );
            document.setDmTypeCode( (String) item[5] );
            document.setDmCategory( (String) item[6] );
            document.setDeptNumber( (String) item[7] );
            document.setDocAuthor( (String) item[8] );
            document.setOwner( (String) item[9] );
            document.setDateModified( (Timestamp) item[10] );
            document.setDocReviewDate( (Timestamp) item[12] );

            long dmrsnSecondary = ( (BigDecimal) item[19] ).longValueExact();
            String fileNameSecondary = StringHelper.getStringValueFromQueryResult(item[20]);
            String alwReleaseSecdOnly = StringHelper.getStringValueFromQueryResult(item[21]);
            if (("T").equals(alwReleaseSecdOnly) && fileNameSecondary != null && dmrsnSecondary != 0) {
                document.setFilename( fileNameSecondary );
                document.setDmrsn( dmrsnSecondary );
            } else {
                document.setFilename( (String) item[11] );
                document.setDmrsn( ( (BigDecimal) item[13] ).longValueExact() );
            }
            document.setAllowViewFromPortal( (String) item[14]);
            document.setAssociatedSupplier((String) item[15]);
            document.setPoLine(item[16] != null ? ((BigDecimal)item[16]).longValueExact() : null);
            document.setPoNumber(StringHelper.getStringValueFromQueryResult(item[17]));
            document.setReleaseNum(item[18] != null ? ((BigDecimal)item[18]).longValueExact() : null);
            document.setBusinessUnit((String) item[22]);
            response.add( document );
        }

        return response;
    }

    public DmDocumentResultDTO getDmDocument ( long dmsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        DmDocument vendor = querySingle(session, DmDocument.class, conditions);

        DmDocumentResultDTO result = new DmDocumentResultDTO();

        if ( (DmDocument) vendor == null ) {
            vendor = new DmDocument();
        }
        BeanUtils.copyProperties( vendor, result );

        if ( vendor.getFilename() != null ) {
            result.setSuccess( Boolean.TRUE );
        } else {
            result.setSuccess( Boolean.FALSE );
        }
        return result;
    }

    public DmDocumentResultDTO getMaxDmDocument ( String businessUnit ) {

        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmDocument> query = builder.createQuery(DmDocument.class);
        Root<DmDocument> root = query.from(DmDocument.class);

        Subquery<Integer> subquery = query.subquery(Integer.class);
        Root<DmDocument> subRoot = subquery.from(DmDocument.class);
        subquery.select(builder.max(subRoot.get("dmsn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("dmsn"), subquery));

        query.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        DmDocument dmDocument = session.createQuery(query).uniqueResult();
        DmDocumentResultDTO result = new DmDocumentResultDTO();
        BeanUtils.copyProperties( dmDocument, result );

        return result;
    }

    public long getNextDmsn ( String businessUnit ) {
        ZNextId zNextIdDmDocument = getNext( "DM_DOCUMENT", businessUnit, "DMSN" );
        return zNextIdDmDocument.getNextId();
    }

    public Boolean saveDmDocument ( DmDocument doc, Session session ) throws Exception {
        if ( doc.getDmsn() == 0 ) {
            doc.setDmsn( getNextDmsn( doc.getBusinessUnit() ) );
        }
        
        DmDocumentHist docHist = new DmDocumentHist();
        org.apache.commons.beanutils.BeanUtils.copyProperties( docHist, doc );

        session.saveOrUpdate( doc );

        session.save( docHist );
            
        return true;
    }
    
    public Boolean saveDmDocument ( DmDocument doc ) throws Exception {
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            
            saveDmDocument( doc, session );

            tx.commit();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public Boolean saveDmAppr ( DmAppr record, Session session ) throws Exception {
        
        session.saveOrUpdate( record );
        
        return true;
    }

    public Boolean saveDmAppr ( DmAppr record ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            
            session.saveOrUpdate( record );
            
            tx.commit();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    private String equalOrLike(String field, String val) {
        StringBuilder sb = new StringBuilder(128);
        sb.append("( ");
        sb.append(field);
        if (val.contains("%") || val.contains("_")) {
            // like
            sb.append(" like ");
        } else {
            // equal
            sb.append(" = ");
        }
        sb.append(StringHelper.stringToSQLString(val));
        sb.append(")");
        return sb.toString();
    }

    public String getDmAllowViewFromPortalSQL(boolean isAuthenticated, List<String> allowedDmTypes) {
        StringBuilder sql = new StringBuilder();
        sql.append("( SELECT dm.DMSN FROM DM_DOCUMENT dm \n");
        sql.append("INNER JOIN DM_RELEASED dmr ON dmr.DMSN = dm.DMSN \n");
        sql.append("AND dmr.BUSINESS_UNIT = dm.BUSINESS_UNIT \n");
        sql.append("WHERE dm.BUSINESS_UNIT IN (:businessUnitList) \n");
        if(allowedDmTypes != null) {
           sql.append("AND dm.DM_TYPE_CODE IN (:DM_TYPE_CODES) \n");
        }
        sql.append("AND dm.ALLOW_VIEW_FROM_PORTAL = 'T' \n");
        if( !isAuthenticated ) {
            sql.append("AND dm.DM_TYPE_CODE = t.DM_TYPE_CODE \n");
            sql.append("AND t.APPLIES_TO_DM_VIEWER = 'T' \n");
        }
        sql.append("AND dm.DM_STATUS = 'REL' )\n");
        return sql.toString();
    }

    public String getSupplierRestrictSQLForDM(Map<String, Set<String>> supplierSiteCodeMap, String tableName, String supplierColName, String siteCodeColName, boolean activeBySiteCode, boolean isAuthenticated, List<String> allowedDmTypes) {
        if(supplierSiteCodeMap == null || supplierSiteCodeMap.keySet().size() == 0) {
            return "";
        }
        StringBuilder sql = new StringBuilder();

        sql.append(" AND( ");
        sql.append(" (d.DMSN in ( \n");
        sql.append(this.getDmAllowViewFromPortalSQL(isAuthenticated, allowedDmTypes));
        sql.append(") OR (\n");
        sql.append( utilDAO.actuallyGetSupplierRestrictSQL(supplierSiteCodeMap, tableName, supplierColName, siteCodeColName, activeBySiteCode) );
        sql.append(")))");

        return sql.toString();
    }

    public List<DmDocumentResultDTO> getDmDocumentQueryList ( DMDocumentQueryRequestDTO req, List<String> businessUnits,
                                                              List<String> allowedTypes, DmPwadmin dmPwAdmin, boolean limitedTypes,String programCodeAllowDenySql, boolean activeBySiteCode ) {
        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "SELECT DISTINCT d.dmsn, \n" );
        sql.append( " d.doc_title, \n" );
        sql.append( " d.document_revision, \n" );
        sql.append( " d.date_create, \n" );
        sql.append( " d.dm_reference_doc, \n" );
        sql.append( " d.Project, \n" );
        sql.append( " d.Contract, \n" );
        sql.append( " d.priority_rating, \n" );
        sql.append( " d.Factory_code, \n" );
        sql.append( " d.location, \n" );
        sql.append( " d.program_code, \n" );
        sql.append( " d.fracas_identifier, \n" );
        sql.append( " d.product_group, \n" );
        sql.append( " d.product_subgroup, \n" );
        sql.append( " d.date_released, \n" );
        sql.append( " d.dept_number, \n" );
        sql.append( " d.dm_status, \n" );
        sql.append( " r.doc_superseded, \n" );
        sql.append( " d.document_identifier, \n" );
        sql.append( " d.who_resp, \n" );
        sql.append( " d.doc_review_date, \n" );
        sql.append( " t.type_restricted, \n" );
        sql.append( " d.doc_rev, \n" );
        sql.append( " r.doc_rev_index, \n" );
        sql.append( " r.dmrsn AS RelDmrsn, \n" );
        sql.append( " dd.filename, \n" );
        sql.append( " d.dm_category, \n" );
        sql.append( " d.dm_type_code, \n" );
        sql.append( " d.dmrsn, \n" );
        sql.append( " d.doc_author, \n" );
        sql.append( " d.owner, \n" );
        sql.append( " d.business_unit, \n" );
        sql.append( " t.alw_view_obs_doc, \n" );
        sql.append( " t.alw_view_superseded_doc, \n" );
        sql.append( " t.alw_view_exp_review_date_doc, \n" );
        sql.append( " r.document_stored_as, \n" );
        sql.append( " d.is_fill_in_template, \n");
        sql.append( " dd.dm_status as latest_dm_status, \n");
        sql.append( " dd.parent_document, \n");
        sql.append( " COALESCE(dcd.owned_by_parent, 'F') as OWNED_BY_PARENT, \n");
        sql.append( " dimr.part_number, \n");
        sql.append( " gim.country_code, \n");
        sql.append( " gim.proprietary, \n");
        sql.append( " dcd.DMSN as parentDMSN, \n");
        sql.append( " dcd.DOC_REV as parentDocRev, \n");
        sql.append( " d.PO_LINE, \n" );
        sql.append( " d.PO_NUMBER, \n" );
        sql.append( " d.RELEASE_NUM, \n" );
        sql.append( " d.revision, \n" );
        sql.append( " d.DMRSN_SECONDARY, \n" );
        sql.append( " d.FILENAME_SECONDARY, \n" );
        sql.append( " d.ALW_RELEASE_SECD_ONLY \n" );
        sql.append( "FROM DM_DOCUMENT_HIST d \n");
        sql.append( "inner join dm_document dd on dd.business_unit = d.business_unit and dd.dmsn = d.dmsn \n");
        sql.append( "left join DM_CHILD_DOCS dcd on dcd.business_unit = d.business_unit and dcd.child_dmsn = d.dmsn and dcd.owned_by_parent = 'T'\n");
        sql.append("inner join (select * from dm_type_hist ddh where revision = \n" +
                "\t (select max(revision) from dm_type_hist where dm_type_code = ddh.dm_type_code and BUSINESS_UNIT = ddh.BUSINESS_UNIT))t on \n" +
                "\t t.dm_type_code = d.dm_type_code and ");
        if (req.isAuthenticated()) {
            sql.append("(t.business_unit = d.business_unit OR t.BUSINESS_UNIT IN ( :businessUnitList ))\n");
        } else {
            sql.append("(t.business_unit = d.business_unit )\n");
        }
        if ( StringUtils.isNotEmpty(req.getKeyword())) {
            sql.append( "inner join dm_document_to_keyword k on k.dmsn = d.dmsn and k.business_unit = d.business_unit \n");
        }
        if (!"T".equals(req.getIsForAttachmentBar()) && !req.getFromDmViewer()) {
            sql.append("inner join dm_released r on r.dmsn = d.dmsn and r.business_unit = d.business_unit and r.doc_rev = d.doc_rev \n");
        } else {
            sql.append("left join dm_released r on r.dmsn = d.dmsn and r.business_unit = d.business_unit and r.doc_rev = d.doc_rev \n");
        }
        if(req.getSupplierSiteCodeMap() != null && !req.getSupplierSiteCodeMap().isEmpty()) {
            sql.append(" JOIN G_DM_VENDOR_REL RESTRICT_VEND_REL ON RESTRICT_VEND_REL.DMSN = dd.DMSN AND RESTRICT_VEND_REL.BUSINESS_UNIT = dd.BUSINESS_UNIT \n");
        }
        sql.append( " left join G_DM_ITEM_MASTER_REL dimr on dimr.dmsn = d.dmsn and dimr.business_unit = d.business_unit\n");
        sql.append( " left join G_ITEM_MASTER gim on dimr.part_number = gim.part_number and gim.business_unit = dimr.business_unit\n");
        sql.append(" WHERE d.revision \n");
        if( req.getFromDmViewer() ){
            sql.append( " IN  \n" );
        } else {
            sql.append(" =  \n");
        }
        sql.append( "  (SELECT MAX (revision)   FROM dm_document_hist x \n" );
        if (req.getFromDmViewer()) {
            if("T".equals(req.getIsDocSuperseded()) && "T".equals(req.getIsObsoleteDocument())){
                sql.append("      WHERE x.DM_STATUS IN ('OBS','REL') \n");
            }
            else if("T".equals(req.getIsObsoleteDocument())){
                sql.append("      WHERE x.DM_STATUS = 'OBS' \n");
            } else {
                sql.append("      WHERE x.DM_STATUS = 'REL' \n");
            }
            sql.append( "     AND   \n" );
        } else {
            sql.append( "     WHERE  \n" );
        }
        sql.append("  ((r.doc_rev IS NOT NULL AND x.doc_rev = r.doc_rev) OR (r.doc_rev IS NULL AND x.doc_rev = dd.doc_rev))  \n");
        sql.append( "     AND x.dmsn = d.dmsn \n" );
        sql.append( "     AND x.business_unit = d.business_unit) \n" );
        if(req.isAuthenticated()) {
            sql.append(" AND d.dm_type_code NOT IN \n");
            sql.append(" (SELECT dm_type_code \n");
            sql.append(" FROM g_sec_to_dm_type \n");
            sql.append(" WHERE     security_group IN \n");
            sql.append(" (SELECT security_group \n");
            sql.append(" FROM ac_id_secgrp_rel \n");
            sql.append(" WHERE loginid = :loginid \n");
            sql.append(" AND business_unit = d.business_unit) \n");
            sql.append(" AND deny_view_edit = 'T') \n");
        }
        if("T".equals(req.getIsForAttachmentBar())){
            sql.append( " AND (r.business_unit =  :businessUnit  OR r.business_unit IS NULL) \n" );
        } else {
            sql.append( " AND (r.business_unit IN ( :businessUnitList ) OR r.business_unit IS NULL) \n" );
        }

        // Superseded
        if (dmPwAdmin == null || "F".equals(dmPwAdmin.getAlwSupersededDocPrint()) || ("F".equals(req.getIsDocSuperseded()))) {
            if(req.getFromDmViewer()){
                sql.append(" AND ((r.doc_superseded = 'F' OR r.doc_superseded IS NULL) AND DD.DM_STATUS != 'OBS'  \n");
            } else {
                sql.append(" AND (r.doc_superseded = 'F' OR r.doc_superseded IS NULL) \n");
            }
        } else if ("T".equals(dmPwAdmin.getAlwSupersededDocPrint()) && "T".equals(req.getIsDocSuperseded())) {
                sql.append(" AND ((t.alw_view_superseded_doc <> 'P' " +
                        "AND ((r.doc_superseded = 'T') OR (r.REV_SUPERSEDES_PRE_REV = 'T' ))) \n");
        } else if (!"T".equals(req.getIsForAttachmentBar())) {
            if(req.getFromDmViewer()){
                sql.append( " AND (( (t.alw_view_superseded_doc <> 'P') OR (r.doc_superseded = 'F' OR r.doc_superseded IS NULL)) \n" );
            } else {
                sql.append( " AND ( (t.alw_view_superseded_doc <> 'P') OR (r.doc_superseded = 'F' OR r.doc_superseded IS NULL)) \n" );
            }

        } else {
            if(req.getFromDmViewer()){
                sql.append(" AND ((r.doc_superseded = 'F' OR r.doc_superseded IS NULL) \n");
            } else {
                sql.append(" AND (r.doc_superseded = 'F' OR r.doc_superseded IS NULL) \n");
            }
        }



        // current version (which may not be released yet) is obsolete
        if(req.getFromDmViewer()){
            sql.append( " OR d.dmsn IN \n" );
        } else {
            sql.append( " AND d.dmsn IN \n" );
        }

        sql.append( " (SELECT dmsn \n" );
        sql.append( " FROM dm_document \n" );
        if ( dmPwAdmin == null || "F".equals( dmPwAdmin.getAlwObsoleteDocPrint() ) || "F".equals(req.getIsObsoleteDocument())) {
            sql.append( " WHERE (dm_status NOT IN ('OBS', 'VD')) AND \n" );
        } else if ("T".equals(req.getIsObsoleteDocument())) {
            sql.append( " WHERE ((t.alw_view_obs_doc <> 'P') OR (dm_status NOT IN ('OBS', 'VD'))) AND \n" );
        } else if (!"T".equals(req.getIsForAttachmentBar())) {
            sql.append( " WHERE (dm_status NOT IN ('OBS', 'VD')) AND \n" );
        } else {
            sql.append( " WHERE ");
        }

        if ( (dmPwAdmin == null
                || "F".equals( dmPwAdmin.getAlwObsoleteDocPrint() )
                || "F".equals(req.getIsObsoleteDocument()))
                && "T".equals(req.getIsDocSuperseded())) {

            sql.append("  ((r.doc_superseded = 'T') OR (r.REV_SUPERSEDES_PRE_REV = 'T' ))  AND \n");
        }

        if ("T".equals(req.getIsObsoleteDocument()) && "T".equals(req.getIsDocSuperseded())){
            sql.append("  (((r.doc_superseded = 'T') OR (r.REV_SUPERSEDES_PRE_REV = 'T' )) OR D.dm_status IN ('OBS','VD')) AND \n");
        }

        if (dmPwAdmin == null || "F".equals(dmPwAdmin.getAlwSupersededDocPrint()) || ("F".equals(req.getIsDocSuperseded()))) {
            sql.append(" (r.doc_superseded = 'F' OR r.doc_superseded IS NULL) AND \n");
        }

        if ("T".equals(req.getIsForAttachmentBar()) || req.getFromDmViewer() || (dmPwAdmin != null && "T".equals(dmPwAdmin.getAlwSupersededDocPrint()) && "T".equals(req.getIsDocSuperseded()))) {
            sql.append(" (business_unit = d.business_unit)) \n");
        } else {
            sql.append(" (business_unit = d.business_unit) AND (revision = d.revision)) \n");
        }
        if(req.getFromDmViewer()){
            sql.append(" ) \n");
        }

        // match bus unit
        if(req.isAuthenticated()) {
            sql.append(" AND (D.BUSINESS_UNIT IN (:businessUnitList)) \n");
        } else {
            sql.append(" AND (D.BUSINESS_UNIT IN ( :businessUnitList) ) \n ");
            sql.append(" AND T.APPLIES_TO_DM_VIEWER = 'T' \n");
        }
        if ( StringUtils.isNotEmpty( req.getIsParentDocument() ) ) {
            sql.append( " AND (d.Parent_Document = :isParentDocument) \n" );
        }

        if(limitedTypes) {
            sql.append( " AND (t.TYPE_RESTRICTED = 'U') \n" );
        }

        if ( StringUtils.isNotEmpty( req.getIsOwnedByParent() ) ) {
            sql.append( " AND d.dmsn ");
            if ( "T".equals( req.getIsOwnedByParent() ) ) {
                sql.append(" IN ");
            } else {
                sql.append(" NOT IN ");
            }
            sql.append( "( select child_dmsn from dm_child_docs where business_unit = d.business_unit and OWNED_BY_PARENT = 'T' ) \n");
        }

        if ( StringUtils.isNotEmpty( req.getIsFillInTemplate() ) ) {
            sql.append( " AND (D.IS_FILL_IN_TEMPLATE = :isFillInTemplate) \n" );
        }
        if (StringUtils.isNotEmpty(req.getDmsn())) {
            sql.append("AND ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append(equalOrLike("TO_CHAR(D.DMSN)", req.getDmsn()));
            } else {
                sql.append(equalOrLike("CAST(D.DMSN as CHAR)", req.getDmsn()));
            }
            sql.append(" \n");
        }
        if ( StringUtils.isNotEmpty( req.getDocTitle() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("UPPER (D.DOC_TITLE)", req.getDocTitle().toUpperCase()));
            sql.append(" \n");
        }
        if ( StringUtils.isNotEmpty( req.getDmTypeCode() )  ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.DM_TYPE_CODE", req.getDmTypeCode()));
            sql.append(" \n");
        }
        if ( StringUtils.isNotEmpty( req.getDocAuthor() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.DOC_AUTHOR", req.getDocAuthor()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getOwner() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.OWNER", req.getOwner()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getDocumentIdentifier() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.DOCUMENT_IDENTIFIER", req.getDocumentIdentifier()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getDmCategory()) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.dm_category", req.getDmCategory()));
            sql.append(" \n" );
        }
        
        if ( !isNull( req.getDateCreateFrom()) ) {
            sql.append( " AND ( d.date_create >= :dateCreateFrom ) \n" );
        }
        if ( !isNull( req.getDateCreateTo()) ) {
            sql.append( " AND ( d.date_create < :dateCreateTo ) \n" );
        }
        
        if ( !isNull( req.getDateReleasedFrom()) ) {
            sql.append( " AND ( d.date_released >= :dateReleasedFrom ) \n" );
        }
        if ( !isNull( req.getDateReleasedTo()) ) {
            sql.append( " AND ( d.date_released < :dateReleasedTo ) \n" );
        }
        
        if ( !isNull( req.getDocReviewDateFrom()) ) {
            sql.append( " AND ( d.doc_review_date >= :docReviewDateFrom ) \n" );
        }
        if ( !isNull( req.getDocReviewDateTo()) ) {
            sql.append( " AND ( d.doc_review_date <= :docReviewDateTo ) \n" );
        }

        if ( StringUtils.isNotEmpty( req.getKeyword()) ) {
            sql.append("AND ");
            sql.append(equalOrLike("k.keyword", req.getKeyword()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getAssignedTo()) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.who_resp", req.getAssignedTo()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getDeptNumber() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.DEPT_NUMBER", req.getDeptNumber()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getDmReferenceDoc() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.DM_REFERENCE_DOC", req.getDmReferenceDoc()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getFactoryCode() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.FACTORY_CODE", req.getFactoryCode()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getLocation() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.LOCATION", req.getLocation()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getProgramCode() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.PROGRAM_CODE", req.getProgramCode()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getPriorityRating() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.PRIORITY_RATING", req.getPriorityRating()));
            sql.append(" \n" );
            sql.append( " AND (D.PRIORITY_RATING = :priorityRating) \n" );
        }
        if ( StringUtils.isNotEmpty( req.getContract())) {
            sql.append("AND ");
            sql.append(equalOrLike("D.contract", req.getContract()));
            sql.append(" \n" );
        }
        if ( StringUtils.isNotEmpty( req.getProject() ) ) {
            sql.append("AND ");
            sql.append(equalOrLike("D.PROJECT", req.getProject()));
            sql.append(" \n" );
        }
        if(req.isAuthenticated()) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append(" AND ( (   SUBSTR (d.project, 1, 10) NOT IN \n");
            } else {
                sql.append(" AND ( (   SUBSTRING(d.project, 1, 10) NOT IN \n");//SQL Server database
            }
            sql.append(" (SELECT project \n");
            sql.append(" FROM G_PROJECT_ID_REL \n");
            sql.append(" WHERE (loginid = :loginid) AND (business_unit = :businessUnit)) \n");
            sql.append(" OR (d.project IS NULL))) \n");
        }
        if ( StringUtils.isNotEmpty( req.getPartNumber() ) ) {
            sql.append( " AND d.dmsn IN \n" );
            sql.append( " (SELECT dmsn \n" );
            sql.append( " FROM G_DM_ITEM_MASTER_REL \n" );
            sql.append(" WHERE ");
            sql.append(equalOrLike("PART_NUMBER", req.getPartNumber()));
            sql.append(" \n" );
            sql.append( " AND business_unit = d.business_unit) \n" );
        }
        if ( StringUtils.isNotEmpty( req.getCustomerNumber() ) ) {
            sql.append( " AND d.dmsn IN \n" );
            sql.append( " (SELECT DISTINCT DR.DMSN \n" );
            sql.append( " FROM DM_RELEASED DR, \n" );
            sql.append( " G_DM_CUSTOMER_REL  DCL, \n" );
            sql.append( " DM_DOCUMENT DD,\n" );
            sql.append( " G_CUSTOMER_SITES GCS \n" );
            sql.append( " WHERE DCL.G_CUSTOMER_PK IN \n" );
            sql.append( " (SELECT G_CUSTOMER_PK \n" );
            sql.append( " FROM G_CUSTOMER \n" );
            sql.append(" WHERE ");
            sql.append(equalOrLike("CUSTOMER_NUMBER", req.getCustomerNumber()));
            sql.append(" \n" );
            sql.append( " AND business_unit = d.business_unit \n" );
            sql.append( " AND DD.DM_DOCUMENT_PK = DCL.DM_DOCUMENT_PK \n" );
            sql.append( " AND DR.DMSN = DD.DMSN \n" );
            sql.append( " AND DR.BUSINESS_UNIT = DD.BUSINESS_UNIT)) \n" );
        }
        if(req.isAuthenticated()){
            if ( allowedTypes != null ) {
                sql.append( " AND (d.DM_TYPE_CODE IN (:DM_TYPE_CODES)) \n" );
            } else {
                sql.append(" AND (d.DM_TYPE_CODE = '999') \n");
            }
        }
        if ( StringUtils.isNotEmpty( req.getSupplier() ) ) {
            sql.append( " AND d.dmsn IN (\n" );
            sql.append( " (SELECT dmsn \n" );
            sql.append( " FROM G_DM_VENDOR_REL \n" );
            sql.append(" WHERE ");
            sql.append(equalOrLike("SUPPLIER", req.getSupplier()));
            sql.append(" \n" );
            sql.append( " AND business_unit = d.business_unit) \n" );
            sql.append(" UNION ( \n");
            sql.append(this.getDmAllowViewFromPortalSQL(req.isAuthenticated(), allowedTypes));
            sql.append(" )) \n");
        }
        if ( StringUtils.isNotEmpty( req.getSiteCode() ) ) {
            sql.append( " AND d.dmsn IN \n" );
            sql.append( " (SELECT dmsn \n" );
            sql.append( " FROM G_DM_VENDOR_REL \n" );
            sql.append(" WHERE ");
            sql.append(equalOrLike("SITE_CODE", req.getSiteCode()));
            sql.append(" \n" );
            sql.append( " AND business_unit = d.business_unit) \n" );
        }
	sql.append(this.getSupplierRestrictSQLForDM(req.getSupplierSiteCodeMap(), "RESTRICT_VEND_REL", "SUPPLIER", "SITE_CODE", activeBySiteCode, req.isAuthenticated(), allowedTypes));
        if (!StringHelper.isNullorEmpty(programCodeAllowDenySql)) {
            sql.append(programCodeAllowDenySql);
        }
        if(req.getFromDmViewer()){
            // sort query record while query perform from Dm Viewer to filterOut Duplicate Dm Record with same revision.
            sql.append("order by d.dmsn ASC, d.revision DESC");
        } else {
            sql.append("order by d.dmsn ASC, d.revision ASC");
        }

        logger.debug(sql.toString());
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        
        //Add parameters in:
        query.setParameterList( "businessUnitList", businessUnits );
        if(req.isAuthenticated()) {
            query.setParameter("businessUnit", req.getBusinessUnit());
            query.setParameter("loginid", req.getLoginId());
        }
        if ( StringUtils.isNotEmpty( req.getIsParentDocument() ) ) {
            query.setParameter( "isParentDocument", req.getIsParentDocument() );
        }
        if ( StringUtils.isNotEmpty( req.getIsFillInTemplate() ) ) {
            query.setParameter( "isFillInTemplate", req.getIsFillInTemplate() );
        }
        if ( req.isAuthenticated() && allowedTypes != null ) {
            query.setParameterList( "DM_TYPE_CODES", allowedTypes );
        }

        if ( !isNull( req.getDateCreateFrom()) ) {
            query.setParameter( "dateCreateFrom", req.getDateCreateFrom() );
        }
        if ( !isNull( req.getDateCreateTo()) ) {
            query.setParameter( "dateCreateTo", req.getDateCreateTo() );
        }
        
        if ( !isNull( req.getDateReleasedFrom()) ) {
            query.setParameter( "dateReleasedFrom", req.getDateReleasedFrom() );
        }
        if ( !isNull( req.getDateReleasedTo() ) ) {
            query.setParameter( "dateReleasedTo", req.getDateReleasedTo() );
        }
        
        if ( !isNull( req.getDocReviewDateFrom()) ) {
            query.setParameter( "docReviewDateFrom", req.getDocReviewDateFrom() );
        }    
        if ( !isNull( req.getDocReviewDateTo() ) ) {
            query.setParameter( "docReviewDateTo", req.getDocReviewDateTo() );
        }
        if ( StringUtils.isNotEmpty( req.getPriorityRating() ) ) {
            query.setParameter( "priorityRating", req.getPriorityRating() );
        }

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<DmDocumentResultDTO> response = new ArrayList<>();
        for ( Object[] element : queryResponseList ) {
            DmDocumentResultDTO record = new DmDocumentResultDTO();
            record.setDmsn( ( (BigDecimal) element[0] ).longValueExact() );
            record.setDocTitle( (String) element[1] );
            record.setDocumentRevision( (String) element[2] );
            record.setDateCreate( (Date) element[3] );
            record.setDmReferenceDoc( (String) element[4] );
            record.setProject( (String) element[5] );
            record.setContract( (String) element[6] );
            record.setPriorityRating( (String) element[7] );
            record.setFactoryCode( (String) element[8] );
            record.setLocation( (String) element[9] );
            record.setProgramCode( (String) element[10] );
            record.setFracasIdentifier( (String) element[11] );
            record.setProductGroup( (String) element[12] );
            record.setProductSubgroup( (String) element[13] );
            record.setDateReleased( (Date) element[14] );
            record.setDeptNumber( (String) element[15] );
            record.setDmStatus( (String) element[16] );
            record.setDocSuperseded( (String) element[17] );
            record.setDocumentIdentifier( (String) element[18] );
            record.setWhoResp( (String) element[19] );
            record.setDocReviewDate( (Date) element[20] );
            record.setTypeRestricted( (String) element[21] );
            record.setDocRev( (String) element[22] );
            record.setDocRevIndex( (String) element[23] );
//            record.setDmrsn( ( (BigDecimal) element[24] ).longValueExact() );
            record.setDmCategory( (String) element[26] );
            record.setDmTypeCode( (String) element[27] );
            record.setDocAuthor( (String) element[29] );
            record.setOwner( (String) element[30] );
            record.setBusinessUnit( (String) element[31] );
            record.setAlwViewObsDoc( (String) element[32] );
            record.setAlwViewSupersededDoc( (String) element[33] );
            record.setAlwViewExpReviewDateDoc( (String) element[34] );
            record.setDocumentStoredAs( (String) element[35] );
            record.setIsFillInTemplate( (String) element[36] );
            record.setLatestDmStatus( (String) element[37] );
            record.setParentDocument(StringHelper.getStringValueFromQueryResult(element[38]));
            record.setOwnedByParent(StringHelper.getStringValueFromQueryResult(element[39]));
            record.setPartNumber(StringHelper.getStringValueFromQueryResult(element[40]));
            record.setCountryCode(StringHelper.getStringValueFromQueryResult(element[41]));
            record.setProprietary(StringHelper.getStringValueFromQueryResult(element[42]));
            if (element[43] != null) {
                record.setParentDmsn(((BigDecimal) element[43]).longValueExact());
            }
            record.setParentDocRev(StringHelper.getStringValueFromQueryResult(element[44]));
            if (element[45] != null) {
                record.setPoLine(((BigDecimal) element[45]).longValueExact());
            }
            record.setPoNumber(StringHelper.getStringValueFromQueryResult(element[46]));
            if (element[47] != null) {
                record.setReleaseNum(((BigDecimal) element[47]).longValueExact());
            }
            record.setRevision(((BigDecimal) element[48]).longValue());

            long dmrsnSecondary = ( (BigDecimal) element[49] ).longValueExact();
            String fileNameSecondary = StringHelper.getStringValueFromQueryResult(element[50]);
            String alwReleaseSecdOnly = StringHelper.getStringValueFromQueryResult(element[51]);
            if (("T").equals(alwReleaseSecdOnly) && fileNameSecondary != null && dmrsnSecondary != 0) {
                record.setFilename( fileNameSecondary );
                record.setDmrsn( dmrsnSecondary );
            } else {
                record.setFilename( (String) element[25] );
                record.setDmrsn( ( (BigDecimal) element[28] ).longValueExact() );
            }

            response.add( record );
        }
        return response;

    }
    
    public List<DmDocumentResultDTO> getDmDocumentList(List<String> buList, List<String> dmTypes, QueryOptionsDTO qOptions,
                                                       int limit, Map<String, Set<String>> supplierSiteCodeMap, String loginid,
                                                            boolean isSupplierRestricted, boolean siteCodeActivated, String businessUnit, boolean fromDashboard) {

        List<SelectDTO> selects = qOptions.getSelects();
        
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("SELECT DISTINCT ");
        sql.append("DM_DOCUMENT.ALLOW_VIEW_FROM_PORTAL, \n");  // 0
        sql.append("DM_DOCUMENT.ALW_EDIT_PERIODIC_REVIEW_C, \n");
        sql.append("DM_DOCUMENT.ALW_RELEASE_SECD_ONLY, \n");
        sql.append("DM_DOCUMENT.APPROVAL_MTSN, \n");
        sql.append("DM_DOCUMENT.ATTACH_GRP_APPR, \n");
        sql.append("DM_DOCUMENT.ATTACH_GRP_EVAL, \n");  // 5
        sql.append("DM_DOCUMENT.ATTACH_GRP_REL, \n");
        sql.append("DM_DOCUMENT.BUSINESS_UNIT, \n");
        sql.append("DM_DOCUMENT.CHECKEDIN_BY, \n");
        sql.append("DM_DOCUMENT.CHECKEDOUT_BY, \n");
        sql.append("DM_DOCUMENT.CONTRACT, \n");  // 10
        sql.append("DM_DOCUMENT.DATE_CHECKEDIN, \n");
        sql.append("DM_DOCUMENT.DATE_CHECKEDOUT, \n");
        sql.append("DM_DOCUMENT.DATE_CREATE, \n");
        sql.append("DM_DOCUMENT.DATE_CREATE_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DATE_FILE_MODIFIED_PRIMARY, \n");  // 15
        sql.append("DM_DOCUMENT.DATE_FILE_MODIFIED_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DATE_MODIFIED, \n");
        sql.append("DM_DOCUMENT.DATE_MODIFIED_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DATE_RELEASED, \n");
        sql.append("DM_DOCUMENT.DATE_VERIFIED, \n");  // 20
        sql.append("DM_DOCUMENT.DEPT_NUMBER, \n");
        sql.append("DM_DOCUMENT.DETAIL_TASK_PLAN_REQ, \n");
        sql.append("DM_DOCUMENT.DMRSN, \n");
        sql.append("DM_DOCUMENT.DMRSN_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DMSN, \n");  // 25
        sql.append("DM_DOCUMENT.DM_CATEGORY, \n");
        sql.append("DM_DOCUMENT.DM_DOCUMENT_PK, \n");
        sql.append("DM_DOCUMENT.DM_REFERENCE_DOC, \n");
        sql.append("DM_DOCUMENT.DM_STATUS, \n");
        sql.append("DM_DOCUMENT.DM_TYPE_CODE, \n");  // 30
        sql.append("DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n");
        sql.append("DM_DOCUMENT.DOCUMENT_REVISION, \n");
        sql.append("DM_DOCUMENT.DOC_AUTHOR, \n");
        sql.append("DM_DOCUMENT.DOC_LINK_ACTIVE, \n");
        sql.append("DM_DOCUMENT.DOC_LINK_FROM, \n");  // 35
        sql.append("DM_DOCUMENT.DOC_LINK_SN, \n");
        sql.append("DM_DOCUMENT.DOC_PATH, \n");
        sql.append("DM_DOCUMENT.DOC_PATH_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DOC_REV, \n");
        sql.append("DM_DOCUMENT.DOC_REVIEW_DATE, \n");  // 40
        sql.append("DM_DOCUMENT.DOC_SUPERSEDED, \n");
        sql.append("DM_DOCUMENT.DOC_TITLE, \n");
        sql.append("DM_DOCUMENT.ESCSN, \n");
        sql.append("DM_DOCUMENT.EVAL_MTSN, \n");
        sql.append("DM_DOCUMENT.FACTORY_CODE, \n");  // 45
        sql.append("DM_DOCUMENT.FILENAME, \n");
        sql.append("DM_DOCUMENT.FILENAME_SECONDARY, \n");
        sql.append("DM_DOCUMENT.FRACAS_IDENTIFIER, \n");
        sql.append("DM_DOCUMENT.IS_APPROVAL_ATTACHMENT_REVISED, \n");
        sql.append("DM_DOCUMENT.IS_APPROVAL_TEXT_REVISED, \n");  // 50
        sql.append("DM_DOCUMENT.IS_FILL_IN_TEMPLATE, \n");
        sql.append("DM_DOCUMENT.IS_VERIFIED, \n");
        sql.append("DM_DOCUMENT.LAST_ESC_LOGINID, \n");
        sql.append("DM_DOCUMENT.LOCATION, \n");
        sql.append("DM_DOCUMENT.NCSN, \n");                       // 55
        sql.append("DM_DOCUMENT.NEXT_ESC_DATE, \n");
        sql.append("DM_DOCUMENT.OWNER, \n");
        sql.append("DM_DOCUMENT.PARENT_DOCUMENT, \n");
        sql.append("DM_DOCUMENT.PO_LINE, \n");
        sql.append("DM_DOCUMENT.PO_NUMBER, \n");            // 60
        sql.append("DM_DOCUMENT.PRIORITY_RATING, \n");
        sql.append("DM_DOCUMENT.PRODUCT_GROUP, \n");
        sql.append("DM_DOCUMENT.PRODUCT_SUBGROUP, \n");
        sql.append("DM_DOCUMENT.PROGRAM_CODE, \n");
        sql.append("DM_DOCUMENT.PROJECT, \n");             // 65
        sql.append("DM_DOCUMENT.RELEASE_NUM, \n");
        sql.append("DM_DOCUMENT.REL_MTSN, \n");
        sql.append("DM_DOCUMENT.REVISION, \n");
        sql.append("DM_DOCUMENT.REV_SUPERSEDES_PRE_REV, \n");
        sql.append("DM_DOCUMENT.STATUS_CHKOUTINUNDO, \n");          // 70
        sql.append("DM_DOCUMENT.STATUS_SECONDARY, \n");
        sql.append("DM_DOCUMENT.TASK_PLAN_READY_TO_EXECUTE, \n");
        sql.append("DM_DOCUMENT.VERIFIED_BY, \n");
        sql.append("DM_DOCUMENT.WHO_MODIFIED, \n");
        sql.append("DM_DOCUMENT.WHO_MODIFIED_SECONDARY, \n");       // 75
        sql.append("DM_DOCUMENT.WHO_RESP, \n");

//        sql.append("DM_CHILD_DOCS.OWNED_BY_PARENT, \n");
//        sql.append("DM_CHILD_DOCS.DMSN PARENT_DMSN, \n");
//        sql.append("DM_CHILD_DOCS.DOC_REV PARENT_DOC_REV, \n");   // 79

        sql.append("DM_RELEASED.DOCUMENT_STORED_AS, \n");   // 80

        sql.append("DM_DOCUMENT.CHECKEDOUT_DOC_PATH, "); // 81
        sql.append("DM_DOCUMENT.CM_RECORD_PK, "); //82
        sql.append("G_PROJECT.PROJECT_DESC"); //79

        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM DM_DOCUMENT \n");
        //Removing Child Document Join Till we have detailed view
//        sql.append("LEFT JOIN DM_CHILD_DOCS ON DM_CHILD_DOCS.CHILD_DMSN = DM_DOCUMENT.DMSN  \n");
//        sql.append("             AND DM_CHILD_DOCS.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
//        sql.append("             AND DM_CHILD_DOCS.OWNED_BY_PARENT = 'T' \n");
        sql.append("LEFT JOIN DM_RELEASED ON DM_RELEASED.DMSN = DM_DOCUMENT.DMSN  \n");
        sql.append("             AND DM_RELEASED.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        sql.append("             AND DM_RELEASED.DOC_REV = DM_DOCUMENT.DOC_REV \n");
        if(supplierSiteCodeMap != null && !supplierSiteCodeMap.isEmpty()) {
            sql.append("LEFT JOIN G_DM_VENDOR_REL RESTRICT_VEND_REL ON RESTRICT_VEND_REL.DMSN = DM_DOCUMENT.DMSN AND RESTRICT_VEND_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        }
        sql.append("LEFT JOIN G_PROJECT ON DM_DOCUMENT.PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
        
        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("WHERE DM_DOCUMENT.DM_TYPE_CODE IN ( :dmTypes ) \n");
        if(Boolean.TRUE.equals(fromDashboard)){
            sql.append("AND DM_DOCUMENT.BUSINESS_UNIT = :businessUnit\n");
        }
        else{
            sql.append("AND DM_DOCUMENT.BUSINESS_UNIT IN (:buList) \n");
        }
        
        for ( String crit : qOptions.getCriteria() ) {
            sql.append(crit);
            sql.append("\n");
        }

        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("DM_DOCUMENT", "WHO_RESP",  siteCodeActivated, loginid, businessUnit));
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("DM_DOCUMENT", "G_TASK_PLAN", "SN",
                    "ASSIGN_TO", "VERIFIED_BY", "T", siteCodeActivated, loginid, businessUnit, "DMSN"));
            sql.append(" )\n");
            sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RESTRICT_VEND_REL", "SUPPLIER", "SITE_CODE", siteCodeActivated));
        }
        sql.append(" ORDER BY DM_DOCUMENT.DMSN \n");
        
        logger.debug(sql.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        if(limit > 0L) {
            query.setMaxResults(limit);
        }

        query.setParameterList("dmTypes", dmTypes);
        query.setParameterList("buList", buList);
        if(Boolean.TRUE.equals(fromDashboard)){
            query.setParameter("businessUnit", businessUnit);
        }

        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList(key, vars.get(key));
        }
        
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter(key, dates.get(key));
        }
        
        List<DmDocumentResultDTO> response = new ArrayList<>();
        
        List<Object[]> queryResponse = query.list();
        for(Object[] item : queryResponse) {
            DmDocumentResultDTO dto = new DmDocumentResultDTO();
            int i = 0;
            dto.setAllowViewFromPortal((String)item[i]);
            i++;
            dto.setAlwEditPeriodicReviewC((String)item[i]);
            i++;
            dto.setAlwReleaseSecdOnly((String)item[i]);
            i++;
            dto.setApprovalMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setAttachGrpAppr(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setAttachGrpEval(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setAttachGrpRel(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setBusinessUnit((String)item[i]);
            i++;
            dto.setCheckedinBy((String)item[i]);
            i++;
            dto.setCheckedoutBy((String)item[i]);
            i++;
            dto.setContract((String)item[i]);
            i++;
            dto.setDateCheckedin(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateCheckedout(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateCreate(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateCreateSecondary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateFileModifiedPrimary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateFileModifiedSecondary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateModified(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateModifiedSecondary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateReleased(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateVerified(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDeptNumber((String)item[i]);
            i++;
            dto.setDetailTaskPlanReq((String)item[i]);
            i++;
            dto.setDmrsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmrsnSecondary(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmCategory((String)item[i]);
            i++;
            dto.setDmDocumentPk(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmReferenceDoc((String)item[i]);
            i++;
            dto.setDmStatus((String)item[i]);
            i++;
            dto.setDmTypeCode((String)item[i]);
            i++;
            dto.setDocumentIdentifier((String)item[i]);
            i++;
            dto.setDocumentRevision((String)item[i]);
            i++;
            dto.setDocAuthor((String)item[i]);
            i++;
            dto.setDocLinkActive((String)item[i]);
            i++;
            dto.setDocLinkFrom((String)item[i]);
            i++;
            dto.setDocLinkSn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setDocPath((String)item[i]);
            i++;
            dto.setDocPathSecondary((String)item[i]);
            i++;
            dto.setDocRev((String)item[i]);
            i++;
            dto.setDocReviewDate(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDocSuperseded((String)item[i]);
            i++;
            dto.setDocTitle((String)item[i]);
            i++;
            dto.setEscsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setEvalMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setFactoryCode((String)item[i]);
            i++;
            dto.setFilename((String)item[i]);
            i++;
            dto.setFilenameSecondary((String)item[i]);
            i++;
            dto.setFracasIdentifier((String)item[i]);
            i++;
            dto.setIsApprovalAttachmentRevised((String)item[i]);
            i++;
            dto.setIsApprovalTextRevised((String)item[i]);
            i++;
            dto.setIsFillInTemplate((String)item[i]);
            i++;
            dto.setIsVerified((String)item[i]);
            i++;
            dto.setLastEscLoginid((String)item[i]);
            i++;
            dto.setLocation((String)item[i]);
            i++;
            dto.setNcsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setNextEscDate(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setOwner((String)item[i]);
            i++;
            dto.setParentDocument((String)item[i]);
            i++;
            dto.setPoLine(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setPoNumber((String)item[i]);
            i++;
            dto.setPriorityRating((String)item[i]);
            i++;
            dto.setProductGroup((String)item[i]);
            i++;
            dto.setProductSubgroup((String)item[i]);
            i++;
            dto.setProgramCode((String)item[i]);
            i++;
            dto.setProject((String)item[i]);
            i++;
            dto.setReleaseNum(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setRelMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setRevision(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setRevSupersedesPreRev((String)item[i]);
            i++;
            dto.setStatusChkoutinundo((String)item[i]);
            i++;
            dto.setStatusSecondary((String)item[i]);
            i++;
            dto.setTaskPlanReadyToExecute((String)item[i]);
            i++;
            dto.setVerifiedBy((String)item[i]);
            i++;
            dto.setWhoModified((String)item[i]);
            i++;
            dto.setWhoModifiedSecondary((String)item[i]);
            i++;
            dto.setWhoResp((String)item[i]);
            // from dm_child_docs
//            i++;
//            dto.setOwnedByParent((String)item[i]);
//            i++;
//            dto.setParentDmsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
//            i++;
//            dto.setParentDocRev((String)item[i]);
            // from dm_released
            i++;
            dto.setDocumentStoredAs((String)item[i]);
            // from dm_document
            i++;
            dto.setCheckedoutDocPath((String)item[i]);
            i++;
            dto.setCmRecordPk(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setProjectDesc((String) item[i]);

            
            // additional fields?
            List<CustomDataDTO> addFields = new ArrayList<>();
            if (!selects.isEmpty()) {
                int z = 80;
                for ( SelectDTO s : selects ) {
                    z++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[z], dto.getBusinessUnit()));
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);
            
            response.add(dto);
        }
        
        return response;     
    }

    public DmDocument getupperLevelDocument ( String businessUnit, Long dmsn, boolean showAllDocs ) {
        Session session = sessionFactory.getCurrentSession();
        DmDocument dmDocument = this.getupperLevelDocument(session, businessUnit, dmsn, showAllDocs);
        return dmDocument;
    }
    
    public DmDocument getupperLevelDocument ( Session session, String businessUnit, Long dmsn, boolean showAllDocs ) {

        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT DM_DOCUMENT.* \n" );
        if(!showAllDocs) {
            sb.append( ", (SELECT DOCUMENT_STORED_AS  \n" );
            sb.append( "FROM DM_RELEASED  \n" );
            sb.append( "WHERE     DM_DOCUMENT.DOC_REV = DM_RELEASED.DOC_REV  \n" );
            sb.append( "AND DM_DOCUMENT.DMSN = DM_RELEASED.DMSN  \n" );
            sb.append( "AND (DM_RELEASED.BUSINESS_UNIT = :BUSINESS_UNIT)  \n" );
            sb.append( ") AS DOCUMENTSTORED \n" );       
        }
        sb.append( "FROM DM_DOCUMENT WHERE" );
        if(dmsn != null) {
            sb.append( " DMSN = :DMSN \n" );
        } else {
            sb.append( " DMSN IS NULL \n" );
        }

        sb.append( "AND BUSINESS_UNIT = :BUSINESS_UNIT \n" );
        sb.append( "AND REVISION = (SELECT MAX (REVISION) \n" );
        sb.append( "FROM DM_DOCUMENT WHERE" );
        if(dmsn != null) {
            sb.append( " DMSN = :DMSN AND \n" );
        } else {
            sb.append( " DMSN IS NULL AND \n" );
        }
        sb.append( "BUSINESS_UNIT = :BUSINESS_UNIT) \n" );
        sb.append( "ORDER BY DATE_RELEASED DESC, REVISION DESC \n");

        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( DmDocument.class );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        if (dmsn != null) {
        query.setParameter( "DMSN", dmsn );
        }
        DmDocument dmDocument = (DmDocument) query.uniqueResult();
        return dmDocument;
    }
    
    //Support multiple business units for upper level document lookup
    public DmDocument getupperLevelDocumentForBusinessUnits ( List<String> businessUnits, Long dmsn, boolean showAllDocs ) {
        Session session = sessionFactory.getCurrentSession();
        return this.getupperLevelDocumentForBusinessUnits(session, businessUnits, dmsn, showAllDocs);
    }

    public DmDocument getupperLevelDocumentForBusinessUnits ( Session session, List<String> businessUnits, Long dmsn, boolean showAllDocs ) {
        if (businessUnits == null || businessUnits.isEmpty()) {
            return null;
        }

        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT DM_DOCUMENT.* \n" );
        if(!showAllDocs) {
            sb.append( ", (SELECT DOCUMENT_STORED_AS  \n" );
            sb.append( "FROM DM_RELEASED  \n" );
            sb.append( "WHERE     DM_DOCUMENT.DOC_REV = DM_RELEASED.DOC_REV  \n" );
            sb.append( "AND DM_DOCUMENT.DMSN = DM_RELEASED.DMSN  \n" );
            sb.append( "AND (DM_RELEASED.BUSINESS_UNIT IN (:BUSINESS_UNITS))  \n" );
            sb.append( ") AS DOCUMENTSTORED \n" );
        }
        sb.append( "FROM DM_DOCUMENT WHERE" );
        if(dmsn != null) {
            sb.append( " DMSN = :DMSN \n" );
        } else {
            sb.append( " DMSN IS NULL \n" );
        }

        sb.append( "AND BUSINESS_UNIT IN (:BUSINESS_UNITS) \n" );
        sb.append( "AND REVISION = (SELECT MAX (REVISION) \n" );
        sb.append( "FROM DM_DOCUMENT WHERE" );
        if(dmsn != null) {
            sb.append( " DMSN = :DMSN AND \n" );
        } else {
            sb.append( " DMSN IS NULL AND \n" );
        }
        sb.append( "BUSINESS_UNIT IN (:BUSINESS_UNITS)) \n" );
        sb.append( "ORDER BY DATE_RELEASED DESC, REVISION DESC \n");

        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( DmDocument.class );
        query.setParameterList( "BUSINESS_UNITS", businessUnits );
        if (dmsn != null) {
            query.setParameter( "DMSN", dmsn );
        }
        DmDocument dmDocument = (DmDocument) query.uniqueResult();
        return dmDocument;
    }

    public List<DmDocumentHist> getupperLevelDocumentHistList ( String businessUnit, Long dmsn ) {
        Session session = sessionFactory.getCurrentSession();
        List<DmDocumentHist> dmDocument = this.getupperLevelDocumentHistList(session, businessUnit, dmsn);
        return dmDocument;
    }

    //Support multiple business units for document family view
    public List<DmDocumentHist> getupperLevelDocumentHistListForBusinessUnits ( List<String> businessUnits, Long dmsn ) {
        Session session = sessionFactory.getCurrentSession();
        List<DmDocumentHist> histList = new ArrayList<>();

        if (dmsn != null && businessUnits != null && !businessUnits.isEmpty()) {
            StringBuilder sb = new StringBuilder(200);
            sb.append("SELECT \n ");
            sb.append(getDMDocumentHistColumnString());
            sb.append(" FROM DM_DOCUMENT_HIST hist \n");
            sb.append("WHERE     DMSN = :DMSN \n");
            sb.append("AND BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n");
            //Bug 2478663: include obsoleted revisions so the Released Document tab stays in sync with
            //the DM viewer (red = obsolete). Obsoleting a released revision keeps the same DOC_REV but
            //writes a higher-REVISION hist row with DM_STATUS='OBS', so select the latest REL/OBS hist
            //row per DOC_REV and let its DM_STATUS drive the shading.
            sb.append("AND DM_STATUS IN ('REL', 'OBS') \n");
            sb.append("AND REVISION = ( SELECT max(REVISION) FROM DM_DOCUMENT_HIST hist2 WHERE hist2.DMSN = hist.DMSN AND hist2.DOC_REV = hist.DOC_REV AND hist2.BUSINESS_UNIT = hist.BUSINESS_UNIT AND hist2.DM_STATUS IN ('REL', 'OBS')) \n");
            sb.append("ORDER BY hist.DATE_RELEASED DESC, hist.REVISION DESC \n");

            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameterList("BUSINESS_UNIT_LIST", businessUnits);
            query.setParameter("DMSN", dmsn);

            List<Object[]> queryResponseList = query.list();
            for (Object[] element : queryResponseList) {
                DmDocumentHist record = new DmDocumentHist(element);
                histList.add(record);
            }

            //Bug 2629470: mark prior released revisions as superseded when the latest released
            //revision supersedes previous revisions (honoring the DM Type setting).
            applySupersededFlagToReleasedRevisions(histList);
        }

        return histList;
    }

    public String getLatestReleasedDocRev (Session session, String businessUnit, Long dmsn) {
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT hist.doc_rev \n" );
        sb.append( "FROM DM_DOCUMENT_HIST hist \n" );
        sb.append( "WHERE     DMSN = :DMSN \n" );
        sb.append( "AND BUSINESS_UNIT = :BUSINESS_UNIT \n" );
        sb.append( "AND DM_STATUS = 'REL' \n" );
        sb.append( "AND REVISION = ( SELECT max(REVISION) FROM DM_DOCUMENT_HIST hist2 WHERE hist2.DMSN = hist.DMSN AND hist2.DOC_REV = hist.DOC_REV" +
                " AND hist2.BUSINESS_UNIT = hist.BUSINESS_UNIT ) \n" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "DMSN", dmsn );
        List<String> revList = query.list();

        int major = 0;
        String minor = "";

        for (String docRev : revList) {
            String mx = majorRev(docRev);
            String min = docRev.substring(mx.length());
            if (StringUtils.isNotEmpty(mx)) {
                int ix = Integer.parseInt(mx);
                if ( major < ix) {
                    major = ix;
                    minor = min;
                } else if (major == ix && minor.compareTo(min) < 0) {
                    minor = min;
                }
            }
        }
        return Integer.toString(major) + minor;
    }

    private String getDMDocumentHistColumnString() {
        StringBuilder sb = new StringBuilder(1000);
        sb.append( " HIST.DMSN, ");
        sb.append( " HIST.REVISION, ");
        sb.append( " HIST.DOC_REV, ");
        sb.append( " HIST.DM_STATUS, ");
        sb.append( " HIST.WHO_RESP, ");
        sb.append( " HIST.DOC_AUTHOR, ");
        sb.append( " HIST.OWNER, ");
        sb.append( " HIST.DOC_TITLE, ");
        sb.append( " HIST.DM_CATEGORY, ");
        sb.append( " HIST.DEPT_NUMBER, ");
        sb.append( " HIST.DM_TYPE_CODE, ");
        sb.append( " HIST.DATE_CHECKEDOUT, ");
        sb.append( " HIST.CHECKEDOUT_BY, ");
        sb.append( " HIST.EVAL_MTSN, ");
        sb.append( " HIST.ATTACH_GRP_EVAL, ");
        sb.append( " HIST.REL_MTSN, ");
        sb.append( " HIST.ATTACH_GRP_REL, ");
        sb.append( " HIST.WHO_MODIFIED, ");
        sb.append( " HIST.DATE_MODIFIED, ");
        sb.append( " HIST.REV_SUPERSEDES_PRE_REV, ");
        sb.append( " HIST.DATE_VERIFIED, ");
        sb.append( " HIST.VERIFIED_BY, ");
        sb.append( " HIST.DOC_REVIEW_DATE, ");
        sb.append( " HIST.IS_VERIFIED, ");
        sb.append( " HIST.BUSINESS_UNIT, ");
        sb.append( " HIST.FILENAME, ");
        sb.append( " HIST.APPROVAL_MTSN, ");
        sb.append( " HIST.ATTACH_GRP_APPR, ");
        sb.append( " HIST.NEXT_ESC_DATE, ");
        sb.append( " HIST.LAST_ESC_LOGINID, ");
        sb.append( " HIST.DOC_PATH, ");
        sb.append( " HIST.DMRSN, ");
        sb.append( " HIST.DOC_SUPERSEDED, ");
        sb.append( " HIST.DATE_RELEASED, ");
        sb.append( " HIST.FACTORY_CODE, ");
        sb.append( " HIST.LOCATION, ");
        sb.append( " HIST.DM_REFERENCE_DOC, ");
        sb.append( " HIST.DOCUMENT_REVISION, ");
        sb.append( " HIST.Document_Identifier, ");
        sb.append( " HIST.IS_APPROVAL_TEXT_REVISED, ");
        sb.append( " HIST.IS_APPROVAL_ATTACHMENT_REVISED, ");
        sb.append( " HIST.PARENT_DOCUMENT, ");
        sb.append( " HIST.DOC_LINK_SN, ");
        sb.append( " HIST.DOC_LINK_FROM, ");
        sb.append( " HIST.DOC_LINK_ACTIVE, ");
        sb.append( " HIST.NCSN, ");
        sb.append( " HIST.PO_NUMBER, ");
        sb.append( " HIST.PO_LINE, ");
        sb.append( " HIST.DATE_CREATE, ");
        sb.append( " HIST.CONTRACT, ");
        sb.append( " HIST.PROJECT, ");
        sb.append( " HIST.PRIORITY_RATING, ");
        sb.append( " HIST.ALLOW_VIEW_FROM_PORTAL, ");
        sb.append( " HIST.IS_FILL_IN_TEMPLATE, ");
        sb.append( " HIST.PRODUCT_GROUP, ");
        sb.append( " HIST.PRODUCT_SUBGROUP, ");
        sb.append( " HIST.FRACAS_IDENTIFIER, ");
        sb.append( " HIST.PROGRAM_CODE, ");
        sb.append( " HIST.ESCSN, ");
        sb.append( " HIST.WHO_MODIFIED_SECONDARY, ");
        sb.append( " HIST.DATE_MODIFIED_SECONDARY, ");
        sb.append( " HIST.DATE_CREATE_SECONDARY, ");
        sb.append( " HIST.FILENAME_SECONDARY, ");
        sb.append( " HIST.DATE_FILE_MODIFIED_PRIMARY, ");
        sb.append( " HIST.DATE_FILE_MODIFIED_SECONDARY, ");
        sb.append( " HIST.STATUS_SECONDARY, ");
        sb.append( " HIST.ALW_RELEASE_SECD_ONLY, ");
        sb.append( " HIST.DOC_PATH_SECONDARY, ");
        sb.append( " HIST.DMRSN_SECONDARY, ");
        sb.append( " HIST.ALW_EDIT_PERIODIC_REVIEW_C, ");
        sb.append( " HIST.DATE_CHECKEDIN, ");
        sb.append( " HIST.CHECKEDIN_BY, ");
        sb.append( " HIST.STATUS_CHKOUTINUNDO, ");
        sb.append( " HIST.DM_DOCUMENT_PK, ");
        sb.append( " HIST.DM_DOCUMENT_HIST_PK, ");
        sb.append( " HIST.RELEASE_NUM, ");
        sb.append( " HIST.DETAIL_TASK_PLAN_REQ, ");
        sb.append( " HIST.TASK_PLAN_READY_TO_EXECUTE ");

        return sb.toString();
    }
    
    public List<DmDocumentHist> getupperLevelDocumentHistList ( Session session, String businessUnit, Long dmsn ) {

        List<DmDocumentHist> histList = new ArrayList<>();
        if (dmsn != null && businessUnit != null) {
            StringBuilder sb = new StringBuilder(200);
            sb.append("SELECT \n ");
            sb.append(getDMDocumentHistColumnString());
            sb.append(" FROM DM_DOCUMENT_HIST hist \n");
            sb.append("WHERE     DMSN = :DMSN \n");
            sb.append("AND BUSINESS_UNIT = :BUSINESS_UNIT \n");
            //Bug 2478663: include obsoleted revisions so the Released Document tab stays in sync with
            //the DM viewer (red = obsolete). Obsoleting a released revision keeps the same DOC_REV but
            //writes a higher-REVISION hist row with DM_STATUS='OBS', so select the latest REL/OBS hist
            //row per DOC_REV and let its DM_STATUS drive the shading.
            sb.append("AND DM_STATUS IN ('REL', 'OBS') \n");
            sb.append("AND REVISION = ( SELECT max(REVISION) FROM DM_DOCUMENT_HIST hist2 WHERE hist2.DMSN = hist.DMSN AND hist2.DOC_REV = hist.DOC_REV AND hist2.BUSINESS_UNIT = hist.BUSINESS_UNIT AND hist2.DM_STATUS IN ('REL', 'OBS')) \n");
            sb.append("ORDER BY hist.DATE_RELEASED DESC, hist.REVISION DESC \n");

            if (session == null) {
                session = sessionFactory.getCurrentSession();
            }
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DMSN", dmsn);

            //Execute query and get response:
            List<Object[]> queryResponseList = query.list();
            for (Object[] element : queryResponseList) {
                DmDocumentHist record = new DmDocumentHist(element);
                histList.add(record);
            }

            applySupersededFlagToReleasedRevisions(histList);
        }

        return histList;
    }

    /**
     * Bug 2629470: Marks prior released revisions as superseded when the latest released revision
     * supersedes previous revisions (honoring the DM Type "Revision Supersedes Previous Revisions"
     * setting), and reflects the persisted superseded flag back onto the returned history records
     * for display. Updates DM_DOCUMENT_HIST (in-memory, for the response DTO) and DM_RELEASED
     * (persisted via the session-managed entity returned by getDmReleased).
     *
     * histList must be ordered with the most recently released revision first (index 0).
     */
    private void applySupersededFlagToReleasedRevisions ( List<DmDocumentHist> histList ) {
        if (histList == null || histList.isEmpty()) {
            return;
        }

        //Update the DM_RELEASED table if we want to supersedes the prior
        for (int i = 1; i < histList.size(); i++) {
            if ("T".equals(histList.get(0).getRevSupersedesPreRev())) {
                DmDocumentHist hist = histList.get(i);
                if ("F".equals(histList.get(i).getDocSuperseded())) {
                    hist.setDocSuperseded("T");
                }
                DmReleased released = getDmReleased(hist.getBusinessUnit(), hist.getDmsn(), hist.getDocRev());
                if (released != null && "F".equals(released.getDocSuperseded())) {
                    released.setDocSuperseded("T");
                }
            }
        }

        //One we update the data then set correct flag in DmDocumentHist response dto
        for (int i = 0; i < histList.size(); i++) {
            DmDocumentHist hist = histList.get(i);
            DmReleased released = getDmReleased(hist.getBusinessUnit(), hist.getDmsn(), hist.getDocRev());
            if (released != null && "T".equals(released.getDocSuperseded())) {
                hist.setDocSuperseded("T");
            }

            if (released != null && "T".equals(hist.getAlwReleaseSecdOnly())) {
                hist.setFilename(released.getFilename());
            }
        }
    }
    
    public DmChildDocs getDMChildUseGroup ( String businessUnit, Long dmsn, String docRev ) {
        Session session = sessionFactory.getCurrentSession();

        DmChildDocs response = null;

        //List<QueryCondition> conditions = new ArrayList<>();
        //conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        //conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        //conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
        //List<DmChildDocs> dmChildDocs = queryList(DmChildDocs.class, conditions, session);

        //TODO: 2098048: Web is not setting child document docRev value correctly, so we cannot use it
        //Web is also not setting the child document CHILD_USE_GROUP value correctly.  The query below will
        //get the DM_CHILD_DOCS table records with the highest non-web default (23) value for the CHILD_USE_GROUP
        //as well as the records with the web default value of 23. We need to do this to support our legacy customers
        //until we are able to correct the way web handles child documents so we can revert back to using the docRev
        //to get the desired CHILD_USE_GROUP value.
        StringBuilder sb = new StringBuilder( 200 );
        sb.append("Select * \n");
        sb.append("From DM_CHILD_DOCS \n");
        sb.append("Where DMSN = :dmsn \n");
        sb.append("And BUSINESS_UNIT = :businessUnit \n");
        sb.append("And CHILD_USE_GROUP In \n");
        sb.append("((Select MAX(CHILD_USE_GROUP) \n");
        sb.append("From DM_CHILD_DOCS \n");
        sb.append("Where DMSN = :dmsn \n");
        sb.append("And BUSINESS_UNIT = :businessUnit \n ");
        sb.append("And CHILD_USE_GROUP <> 23), 23) \n");
        sb.append("Order By CHILD_USE_GROUP DESC ");

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( DmChildDocs.class );

        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "dmsn", dmsn );

        List<DmChildDocs> dmChildDocs = query.list();
        if(!dmChildDocs.isEmpty()) {
            response = dmChildDocs.get(0);
            DmChildDocs nonWebDefaultValue = null;
            if (response.getChildUseGroup() == 23) {
                nonWebDefaultValue = dmChildDocs.stream().filter(record -> record.getChildUseGroup() != 23).findFirst().orElse(null);
            }
            if (nonWebDefaultValue != null) {
                return nonWebDefaultValue;
            } else {
                return response;
            }
        } else {
            return response;
        }
    }

    public List<DMLowerLevelDocumentResponseDTO> getDMLowerLevelDocuments ( String businessUnit, Long dmsn, String loginId, Long dmChildUseGroup, boolean showAllDocs, List<String> businessUnitList ) {

        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT C.DMSN, \n" );
        sb.append( "C.CHILD_DMSN, \n" );
        sb.append( "C.DOC_REV, \n" );
        sb.append( "C.CHILD_DOC_REV, \n" );
        sb.append( "C.BUSINESS_UNIT, \n" );
        sb.append( "C.DATE_MODIFIED, \n" );
        sb.append( "C.WHO_MODIFIED, \n" );
        sb.append( "C.REASON_MODIFIED, \n" );
        sb.append( "C.CHILD_USE_GROUP, \n" );
        sb.append( "C.OWNED_BY_PARENT, \n" );
        sb.append( "R.DMRSN ,\n" );
        sb.append( "R.DATE_RELEASED ,\n" );
        sb.append( "R.DOC_SUPERSEDED ,\n" );
        sb.append( "R.REV_SUPERSEDES_PRE_REV ,\n" );
        sb.append( "R.FACTORY_CODE ,\n" );
        sb.append( "R.LOCATION ,\n" );
        sb.append( "R.DM_REFERENCE_DOC ,\n" );
        sb.append( "R.DOCUMENT_REVISION ,\n" );
        sb.append( "R.DOC_REV_INDEX ,\n" );
        sb.append( "R.DOCUMENT_IDENTIFIER ,\n" );
        sb.append( "R.NCSN ,\n" );
        sb.append( "R.DOCUMENT_STORED_AS ,\n" );
        sb.append( "T.ALW_VIEW_OBS_DOC, \n" );
        sb.append( "T.ALW_VIEW_SUPERSEDED_DOC, \n" );
        sb.append( "T.ALW_VIEW_EXP_REVIEW_DATE_DOC, \n" );
        sb.append( "D.DM_STATUS, \n" );
        sb.append( "D.FILENAME_SECONDARY, \n" );
        sb.append( "D.DMRSN_SECONDARY, \n" );
        sb.append( "D.DOC_TITLE, \n" );
        sb.append( "D.FILENAME, \n" );
        sb.append( "D.DOC_REVIEW_DATE, \n" );
        sb.append( "(SELECT DOCUMENT_STORED_AS \n" );
        sb.append( "FROM DM_RELEASED \n" );
        sb.append( "WHERE     D.DMSN = DM_RELEASED.DMSN \n" );
        sb.append( "AND D.DOC_REV = DM_RELEASED.DOC_REV \n" );
        sb.append( "AND (DM_RELEASED.BUSINESS_UNIT = :BUSINESS_UNIT)) \n" );
        sb.append( "AS DOCUMENTSTORED \n" );
        sb.append( "FROM DM_CHILD_DOCS C \n" );
        sb.append( "LEFT JOIN DM_RELEASED R \n" );
        sb.append( "ON (C.BUSINESS_UNIT = R.BUSINESS_UNIT AND C.CHILD_DMSN = R.DMSN AND C.CHILD_DOC_REV = R.DOC_REV )\n");
        sb.append( "AND R.DM_RELEASED_PK = \n" );
        sb.append( "(SELECT MAX (DM_RELEASED_PK) \n" );
        sb.append( "FROM DM_RELEASED x \n" );
        sb.append( "WHERE     x.DMSN = R.DMSN \n" );
        sb.append( "AND x.BUSINESS_UNIT = R.BUSINESS_UNIT \n" );
        sb.append( "AND x.DOC_REV = R.DOC_REV) \n" );
        sb.append( "LEFT JOIN DM_DOCUMENT_HIST D \n");
        sb.append( "ON (C.BUSINESS_UNIT = D.BUSINESS_UNIT AND C.CHILD_DMSN = D.DMSN AND C.CHILD_DOC_REV = D.DOC_REV ) \n");
        sb.append( "AND D.DM_DOCUMENT_HIST_PK = \n");
        sb.append( "(SELECT MAX (DM_DOCUMENT_HIST_PK) \n");
        sb.append( "FROM DM_DOCUMENT_HIST x \n");
        sb.append( "WHERE     x.DMSN = D.DMSN \n");
        sb.append( "AND x.BUSINESS_UNIT = D.BUSINESS_UNIT \n");
        sb.append( "AND x.DOC_REV = D.DOC_REV), \n");
        sb.append( "DM_TYPE  T \n" );
        sb.append( "WHERE  T.DM_TYPE_CODE = D.DM_TYPE_CODE \n" );
        sb.append( "AND T.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n" );
        sb.append( "AND D.REVISION = \n" );
        sb.append( "(SELECT MAX (REVISION) \n" );
        sb.append( "FROM DM_DOCUMENT_HIST x \n" );
        sb.append( "WHERE     x.DOC_REV = D.DOC_REV \n" );
        sb.append( "AND x.DMSN = D.DMSN \n" );
        sb.append( "AND x.BUSINESS_UNIT = D.BUSINESS_UNIT) \n" );
        if(!showAllDocs) {
            sb.append( "AND R.DM_RELEASED_PK = \n" );
            sb.append( "(SELECT MAX (DM_RELEASED_PK) \n" );
            sb.append( "FROM DM_RELEASED x \n" );
            sb.append( "WHERE     x.DMSN = R.DMSN \n" );
            sb.append( "AND x.BUSINESS_UNIT = R.BUSINESS_UNIT \n" );
            sb.append( "AND x.DOC_REV = R.DOC_REV) \n" );      
        }
        sb.append( "AND D.DM_TYPE_CODE NOT IN \n" );
        sb.append( "(SELECT DM_TYPE_CODE \n" );
        sb.append( "FROM G_SEC_TO_DM_TYPE \n" );
        sb.append( "WHERE     SECURITY_GROUP IN \n" );
        sb.append( "(SELECT SECURITY_GROUP \n" );
        sb.append( "FROM AC_ID_SECGRP_REL \n" );
        sb.append( "WHERE     LOGINID = :LOGIN_ID \n" );
        sb.append( "AND BUSINESS_UNIT = \n" );
        sb.append( "D.BUSINESS_UNIT) \n" );
        sb.append( "AND BUSINESS_UNIT = D.BUSINESS_UNIT \n" );
        sb.append( "AND DENY_VIEW_EDIT = 'T') \n" );
        sb.append( "AND ( (D.DM_STATUS <> 'VD')) \n" );
        sb.append( "AND (C.DMSN = :DMSN) \n" );
        sb.append( "AND (C.BUSINESS_UNIT = :BUSINESS_UNIT) \n" );
        //TODO 2098048: Web is not populating the CHILD_USE_GROUP correctly, so we need to get data for the passed in
        //value as well as the web default value of 23 until the data is corrected.
        sb.append( "AND (C.CHILD_USE_GROUP IN(:DM_CHILD_USE_GROUP, 23)) \n" );
        sb.append(" ORDER BY R.DATE_RELEASED DESC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "LOGIN_ID", loginId );
        query.setParameter( "DMSN", dmsn );
        query.setParameter( "BUSINESS_UNIT_LIST", businessUnitList );
        query.setParameter( "DM_CHILD_USE_GROUP", dmChildUseGroup );

        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<DMLowerLevelDocumentResponseDTO> dmLowerLevelDocumentResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for ( Object[] queryResponse : queryResponseList ) {
            dmLowerLevelDocumentResponseDTO.add( new DMLowerLevelDocumentResponseDTO( queryResponse ) );
        }
        return dmLowerLevelDocumentResponseDTO;
    }

    public void saveAgingInfo ( DmAging aging, Session session ) throws Exception {
        if ( session == null ) {
            agingDAO.saveAgingInfo( "DM", aging.getDmsn(), aging.getBeforeStat(), aging.getAfterStat(), aging.getAfterResp(),
                aging.getAfterDept(), aging.getDocRev(), aging.getActionBy(), aging.getBusinessUnit(),
                aging.getActionDate(), aging.getPrevActionDate(), aging.getAgingMtsn(), aging.getDelayMin(), aging.getAttachmentGrp() );
        } else {
            agingDAO.saveAgingInfo( "DM", aging.getDmsn(), aging.getBeforeStat(), aging.getAfterStat(), aging.getAfterResp(),
                aging.getAfterDept(), aging.getDocRev(), aging.getActionBy(), aging.getBusinessUnit(),
                aging.getActionDate(), aging.getPrevActionDate(), aging.getAgingMtsn(), aging.getDelayMin(), aging.getAttachmentGrp(), session);
        }
    }
    
    public void deleteDmDocumentToKeywordRelations(long dmsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append(" DELETE FROM DM_DOCUMENT_TO_KEYWORD WHERE DMSN = :dmsn AND BUSINESS_UNIT = :businessUnit ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("dmsn", dmsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
    
    public boolean saveOrUpdateDmDocumentToKeyword(DmDocumentToKeyword dmDocumentToKeyword) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmDocumentToKeyword);
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public DmDocumentToKeyword getDmDocumentToKeyword(long dmsn, String keyword) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        if (StringUtils.isNotEmpty(keyword)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "keyword", keyword));
        }
        DmDocumentToKeyword dmDocumentToKeyword = querySingle(session, DmDocumentToKeyword.class, conditions);
        return dmDocumentToKeyword;
    }

    public Boolean deleteDmDocumentToKeyword(String keyword,long dmsn) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_DOCUMENT_TO_KEYWORD \n"
                + "WHERE KEYWORD = :KEYWORD");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("KEYWORD", keyword);
         query.setParameter("DMSN", dmsn);
        query.executeUpdate();
        return true;
    }

    public DmDocument saveOrUpdateDmDocument(DmDocument dmDocument) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            if(dmDocument.getDmsn() == 0){
                dmDocument.setDmsn(getNextDmsn(dmDocument.getBusinessUnit()));
            }
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmDocument);
            DmDocumentHist docHist = new DmDocumentHist();
            org.apache.commons.beanutils.BeanUtils.copyProperties(docHist, dmDocument);
            session.save(docHist);
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return dmDocument;
    }

    public DmDocument getDmDocument(String businessUnit, long dmsn ) {
        Session session = sessionFactory.getCurrentSession();
        return getDmDocument(session, businessUnit, dmsn);
    }

    public List<DmDocument> documentLoadProcessedChildDocuments(List<Long> childSns, String businessUnit) {
        Session session = sessionFactory.openSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "dmsn", childSns));
        List<DmDocument> childDocs = queryList(DmDocument.class, conditions, session);
        return childDocs;

    }
    
    public DmDocument getDmDocument(Session session, String businessUnit, long dmsn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        DmDocument dmDocument = querySingle(session, DmDocument.class, conditions);
        return dmDocument;
    }
    
    public DmDocument getDmDocument(String businessUnit, long dmsn,long dmDocumentPk ,String dmType,String fileNme, String docTitle ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if (dmDocumentPk == 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        }
        if (dmDocumentPk > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmDocumentPk", dmDocumentPk));
         }
         if (StringUtils.isNotEmpty(dmType)) {
             conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmType));
         }
         if (StringUtils.isNotEmpty(fileNme)) {
             conditions.add(new QueryCondition(ConditionType.EQ, "filename", fileNme));
         }
         if (StringUtils.isNotEmpty(docTitle)) {
             conditions.add(new QueryCondition(ConditionType.EQ, "docTitle", docTitle));
         }
        DmDocument dmDocument = querySingle(session, DmDocument.class, conditions);
        return dmDocument;
    }
     
     public boolean saveOrUpdateDmChildDocument(DmChildDocs dmChildDocs) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmChildDocs);
            DmChildDocsHist childDocHist = new DmChildDocsHist();
            org.apache.commons.beanutils.BeanUtils.copyProperties(childDocHist, dmChildDocs);
            session.save(childDocHist);
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean saveOrUpdateDmChildDocument(Session session, DmChildDocs childDoc) throws Exception {
        session.saveOrUpdate(childDoc);
        DmChildDocsHist childDocHist = new DmChildDocsHist();
        org.apache.commons.beanutils.BeanUtils.copyProperties(childDocHist, childDoc);
        session.save(childDocHist);
        return true;
    }

    public DmChildDocs getDmChildDocument(long dmsn, long childDmsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDmChildDocument(session, dmsn, childDmsn, busUnit);
    }

    public DmChildDocs getDmChildDocument(Session session, long dmsn, long childDmsn, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmChildDocs> criteria = builder.createQuery(DmChildDocs.class);
        Root<DmChildDocs> root = criteria.from(DmChildDocs.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));
        predicates.add(builder.equal(root.get("childDmsn"), childDmsn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<DmChildDocs> rlist = session.createQuery(criteria).getResultList();

        DmChildDocs rec = null;
        if(!rlist.isEmpty()) {
            rec = rlist.get(0);
        }

        return rec;
    }

    public DmChildDocs getDmChildDocument(long dmsn, long childDmsn) {
        Session session = sessionFactory.getCurrentSession();
        return getDmChildDocument(session, dmsn, childDmsn);
    }

    public DmChildDocs getDmChildDocument(Session session, long dmsn, long childDmsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(dmsn>0){
            conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        }
        if (childDmsn>0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "childDmsn", childDmsn));
        }
        DmChildDocs dmChildDocs = querySingle(session, DmChildDocs.class, conditions);
        return dmChildDocs;
    }

    public DmChildDocs getDmOwningParentDocument(long childDmsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmChildDocs> criteria = builder.createQuery(DmChildDocs.class);
        Root<DmChildDocs> root = criteria.from(DmChildDocs.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("childDmsn"), childDmsn));
        predicates.add(builder.equal(root.get("ownedByParent"), "T"));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<DmChildDocs> dmChildDocumentList = session.createQuery(criteria).list();

        DmChildDocs childDoc = null;
        if (!dmChildDocumentList.isEmpty()) {
            if ( dmChildDocumentList.size() > 1 ) {
                // Error Condition, document has more than one owning parent
                throw new IllegalStateException("MORE_THAN_ONE_PARENT");
            }
            childDoc = dmChildDocumentList.get(0);
        }

        return childDoc;
    }
    
    public DmChildDocs getDmParentDocument(long chilDmsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "childDmsn", chilDmsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<DmChildDocs> dmChildDocs = queryList(DmChildDocs.class, conditions, session);
        if (dmChildDocs.size() > 0) {
            return dmChildDocs.get(0);
        } else {
            return null;
        }
    }
    
    public List<DmSubscriptionRelation> getDmSubscriptionRel(long dmsn, String loginid, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<DmSubscriptionRelation> response = queryList(DmSubscriptionRelation.class, conditions, session);
        return response;
    }
    
    public DmSubscriptionRelation getDmSubscriptionRel(long dmSubscriptionRelationPk, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmSubscriptionRelationPk", dmSubscriptionRelationPk));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        DmSubscriptionRelation response = querySingle(session, DmSubscriptionRelation.class, conditions);
        return response;
    }

    public Boolean deleteDmChildDocument(DmChildDocs request) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_CHILD_DOCS \n"
                + "WHERE CHILD_DMSN = :CHILD_DMSN AND DMSN =:DMSN ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("CHILD_DMSN", request.getChildDmsn());
         query.setParameter("DMSN", request.getDmsn());
        query.executeUpdate();
        //save the deletion to history
        DmChildDocsHist childDocHist = new DmChildDocsHist();
        org.apache.commons.beanutils.BeanUtils.copyProperties(childDocHist, request);
        session.save(childDocHist);
        return true;
    }

    public List<DmChildDocsResponseDTO> getDmChildDocsList(long dmsn, String BusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDmChildDocsList(session, dmsn, BusinessUnit);
    }

    public List<DmChildDocsResponseDTO> getDmChildDocsList(Session session, long dmsn, String BusinessUnit) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT chd.DM_CHILD_DOCS_PK, \n");
        sql.append("Chd.DMSN, \n");
        sql.append("CHD.CHILD_DMSN, \n");
        sql.append("CHD.OWNED_BY_PARENT, \n");
        sql.append("CHD.BUSINESS_UNIT, \n");
        sql.append("chd.Child_use_group, \n");
        sql.append("chd.DATE_MODIFIED, \n");
        sql.append("chd.WHO_MODIFIED, \n");
        sql.append("doc.doc_title AS PARENTTITLE, \n");
        sql.append("doc.doc_rev, \n");
        sql.append("doc.dm_status, \n");
        sql.append("d2.doc_rev as child_doc_rev, \n");
        sql.append("D2.doc_title AS CHILDTITLE, \n");
        sql.append("D2.dm_status AS CHILDdmstatus, \n");
        sql.append("d2.Filename, \n");
        sql.append("d2.dmrsn, \n");
        sql.append("CHD.REASON_MODIFIED \n");
        sql.append("FROM DM_CHILD_DOCS chd \n");
        sql.append("inner join dm_document doc on doc.dmsn = chd.dmsn and doc.business_unit = chd.business_unit \n");
        sql.append("inner join dm_document d2 on d2.dmsn = chd.child_dmsn and d2.business_unit = chd.business_unit \n");
        sql.append("WHERE chd.DMSN = :dmsn \n");
        sql.append("and chd.BUSINESS_UNIT= :bu \n");
        //TODO 2098048: Web is not populating the CHILD_USE_GROUP correctly, so we need to get the max value that is not
        // using the web default of 23 and any records with the web default of 23 until the data is corrected.
        sql.append("and chd.child_use_group in \n");
        sql.append("  ((select max(child_use_group) \n");
        sql.append("  from DM_CHILD_DOCS x \n");
        sql.append("  where x.dmsn = doc.dmsn \n");
        sql.append("  and x.business_unit = doc.business_unit and CHILD_USE_GROUP <> 23), 23) \n");
        sql.append("ORDER BY chd.DMSN \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmChildDocsResponseDTO> result = new ArrayList<>();
        query.setParameter("dmsn", dmsn);
        query.setParameter("bu", BusinessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmChildDocsResponseDTO record = new DmChildDocsResponseDTO(element);
            result.add(record);
        }
        return result;
    }
     
    public List<GProject> getContract(List<String> businessUnits, String aContract, String project, String priortyRating) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if (StringUtils.isNotEmpty(aContract)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "contract", aContract));
        }
        if (StringUtils.isNotEmpty(project)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        }
        if (StringUtils.isNotEmpty(priortyRating)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "priorityRating", priortyRating));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        return queryList(GProject.class, conditions, session);
    }
    
    public List<DmDocumentHist> getDmDocumentReleasedList ( String businessUnit, long dmsn ,boolean isReleased) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT \n " );
        sb.append(getDMDocumentHistColumnString());
        sb.append( " FROM DM_DOCUMENT_HIST hist \n" );
        sb.append( "WHERE DMSN = :DMSN \n" );
        sb.append( "AND BUSINESS_UNIT = :BUSINESS_UNIT \n" );
        if(isReleased) {
            sb.append( "AND DATE_RELEASED IS NOT NULL \n");
        }
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "DMSN", dmsn );
        List<DmDocumentHist> histList = new ArrayList<>();
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        for ( Object[] element : queryResponseList ) {
            DmDocumentHist record = new DmDocumentHist(element);
            histList.add( record );
        }
        return histList;
    }
    
    public List<DmChildDocsResponseDTO> getDmChildDocsHistList(long dmsn,long childDmsn, String BusinessUnit) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT chd.DM_CHILD_DOCS_HIST_PK,Chd.DMSN, CHD.CHILD_DMSN, CHD.OWNED_BY_PARENT, CHD.BUSINESS_UNIT,chd.Child_use_group,\n"
                + "chd.DATE_MODIFIED, chd.WHO_MODIFIED, doc.doc_title AS PARENTTITLE, doc.doc_rev, doc.dm_status, \n"
                + "d2.doc_rev as child_doc_rev, D2.doc_title AS CHILDTITLE ,D2.dm_status AS CHILDdmstatus, d2.Filename, d2.dmrsn,CHD.REASON_MODIFIED\n"
                + "FROM DM_CHILD_DOCS_HIST chd, dm_document doc, dm_document d2\n"
                + "WHERE chd.Dmsn = doc.Dmsn \n"
                + "and chd.Business_unit = doc.Business_unit\n"
                + "and chd.DMSN = :DMSN\n"
                + "and chd.child_Dmsn = :CHILD_DMSN\n"
                + "and d2.Dmsn = chd.child_Dmsn \n"
                + "and d2.Business_unit = chd.Business_unit\n"
                + "and (chd.BUSINESS_UNIT=:BU)\n"
                );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmChildDocsResponseDTO> result = new ArrayList<>();
        query.setParameter("DMSN", dmsn);
        query.setParameter("BU", BusinessUnit);
         query.setParameter("CHILD_DMSN", childDmsn);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmChildDocsResponseDTO record = new DmChildDocsResponseDTO(element);
            result.add(record);
        }
        return result;
    }
    
    public Integer processToWR(long dmsn,String  businessUnit,boolean succes) {
        Session session = sessionFactory.getCurrentSession();
        int count = 0;
        if(succes){
         String sql = "select COUNT(1) as cnt from DM_APPR "
                + "WHERE BUSINESS_UNIT = :BUSINESS_UNIT AND DMSN =:DMSN";
          NativeQuery query = session.createNativeQuery(sql).addScalar("CNT", StandardBasicTypes.INTEGER);
           query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("DMSN", dmsn);
        count = (Integer) query.uniqueResult();
        }else{
         String sql = "select COUNT(1) as cnt from DM_APPR "
                + "WHERE BUSINESS_UNIT = :BUSINESS_UNIT AND DMSN =:DMSN AND approval_status is not null ";
          NativeQuery query = session.createNativeQuery(sql).addScalar("CNT", StandardBasicTypes.INTEGER);
           query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("DMSN", dmsn);
        count = (Integer) query.uniqueResult();
        
        }
       return count;
    }
    
    public Integer processToWR(long dmsn,String  businessUnit,boolean succes, String docRev) {
        Session session = sessionFactory.getCurrentSession();
        int count = 0;
        if(succes){
            String sql = "select COUNT(1) as cnt from DM_APPR "
                + "WHERE BUSINESS_UNIT = :BUSINESS_UNIT AND DMSN =:DMSN AND DOC_REV =:DOCREV";
            NativeQuery query = session.createNativeQuery(sql).addScalar("CNT", StandardBasicTypes.INTEGER);
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DMSN", dmsn);
            query.setParameter("DOCREV", docRev);
            count = (Integer) query.uniqueResult();
        }else{
            String sql = "select COUNT(1) as cnt from DM_APPR "
                + "WHERE BUSINESS_UNIT = :BUSINESS_UNIT AND DMSN =:DMSN AND DOC_REV =:DOCREV AND approval_status is not null ";
            NativeQuery query = session.createNativeQuery(sql).addScalar("CNT", StandardBasicTypes.INTEGER);
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DMSN", dmsn);
            query.setParameter("DOCREV", docRev);
            count = (Integer) query.uniqueResult();
        
        }
       return count;
    }
    
    public List<String> getPartsByDoc(long dmsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(128);
        
        sql.append("SELECT PART_NUMBER \n");
        sql.append("FROM G_DM_ITEM_MASTER_REL \n");
        sql.append("WHERE DMSN = :dmsn \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter("dmsn", dmsn);
        query.setParameter("busUnit", busUnit);
        
        List<String> response = query.list();
        if(response == null) {
            response = new ArrayList<>();
        }
        return response;
    } 
    
    public List<DmAging> getDmDocumentActionList ( String businessUnit, long dmsn) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "actionDate"));

        List<DmAging> resList = queryList(DmAging.class, conditions, orderConditions, session);
        if ( resList == null ) {
            resList = new ArrayList<>();
        }
        return resList;
    }

    public List<FindFormDmNumberRecordDTO> getDmNumbersForFindForm(FindFormDmNumberRequestDTO request, List<String> businessUnitList, List<String> businessUnitListWithMBU) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT DM_DOCUMENT.DMSN, ");
        sql.append("                DM_DOCUMENT.DOC_TITLE, ");
        sql.append("                DM_DOCUMENT.DM_CATEGORY, ");
        sql.append("                DM_DOCUMENT.DM_TYPE_CODE, ");
        sql.append("                DM_DOCUMENT.DM_REFERENCE_DOC, ");
        sql.append("                DM_DOCUMENT.FACTORY_CODE, ");
        sql.append("                DM_DOCUMENT.LOCATION, ");
        sql.append("                DM_DOCUMENT.DOC_REV, ");
        sql.append("                DM_DOCUMENT.DM_STATUS ");
        sql.append("FROM   DM_DOCUMENT ");
        if (StringUtils.isNotEmpty(request.getKeyword())) {
            sql.append("LEFT JOIN DM_DOCUMENT_TO_KEYWORD ON DM_DOCUMENT.DMSN = DM_DOCUMENT_TO_KEYWORD.DMSN ");
            sql.append(" AND DM_DOCUMENT.BUSINESS_UNIT = DM_DOCUMENT_TO_KEYWORD.BUSINESS_UNIT ");
        }
        sql.append(" WHERE  DM_DOCUMENT.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append(" AND  DM_DOCUMENT.DM_STATUS <> 'OBS' ");

        if (request.getDmsn() != null) {
            sql.append("AND ( DM_DOCUMENT.DMSN = :dmsn)");
        }

        if (StringUtils.isNotEmpty(request.getFactoryCode())) {
            if (request.getFactoryCode().contains("%") || request.getFactoryCode().contains("_")) {
                sql.append("AND ( DM_DOCUMENT.FACTORY_CODE like :factoryCode)");
            } else {
                sql.append("AND ( DM_DOCUMENT.FACTORY_CODE = :factoryCode)");
            }
        }

        if (StringUtils.isNotEmpty(request.getLocation())) {
            if (request.getLocation().contains("%") || request.getLocation().contains("_")) {
                sql.append("AND ( DM_DOCUMENT.LOCATION like :location)");
            } else {
                sql.append("AND ( DM_DOCUMENT.LOCATION = :location)");
            }
        }

        if (StringUtils.isNotEmpty(request.getDocTitle())) {
            if (request.getDocTitle().contains("%") || request.getDocTitle().contains("_")) {
                sql.append("AND ( DM_DOCUMENT.DOC_TITLE like :docTitle)");
            } else {
                sql.append("AND ( DM_DOCUMENT.DOC_TITLE = :docTitle)");
            }
        }

        if (StringUtils.isNotEmpty(request.getDmCategory())) {
            if (request.getDmCategory().contains("%") || request.getDmCategory().contains("_")) {
                sql.append("AND ( DM_DOCUMENT.DM_CATEGORY like :dmCategory)");
            } else {
                sql.append("AND ( DM_DOCUMENT.DM_CATEGORY = :dmCategory)");
            }
        }

        if (StringUtils.isNotEmpty(request.getDmTypeCode())) {
            if (request.getDmTypeCode().contains("%") || request.getDmTypeCode().contains("_")) {
                sql.append("AND ( DM_DOCUMENT.DM_TYPE_CODE like :dmTypeCode)");
            } else {
                sql.append("AND ( DM_DOCUMENT.DM_TYPE_CODE = :dmTypeCode)");
            }
        }

        if (StringUtils.isNotEmpty(request.getDmReferenceDoc())) {
            if (request.getDmReferenceDoc().contains("%") || request.getDmReferenceDoc().contains("_")) {
                sql.append("AND ( DM_DOCUMENT.DM_REFERENCE_DOC like :dmReferenceDoc)");
            } else {
                sql.append("AND ( DM_DOCUMENT.DM_REFERENCE_DOC = :dmReferenceDoc)");
            }
        }

        if (StringUtils.isNotEmpty(request.getKeyword())) {
            if (request.getKeyword().contains("%") || request.getKeyword().contains("_")) {
                sql.append("AND ( UPPER(DM_DOCUMENT_TO_KEYWORD.KEYWORD) like :keyword)");
            } else {
                sql.append("AND ( UPPER(DM_DOCUMENT_TO_KEYWORD.KEYWORD) = :keyword)");
            }
        }

        if (StringUtils.isNotEmpty(request.getDmStatus())) {
            if (request.getDmStatus().contains("%") || request.getDmStatus().contains("_")) {
                sql.append("AND (DM_DOCUMENT.DM_STATUS like :dmStatus)");
            } else {
                sql.append("AND (DM_DOCUMENT.DM_STATUS = :dmStatus)");
            }
        }

        if (request.isFilterNullCmRecordPk()) {
            sql.append(" AND (DM_DOCUMENT.CM_RECORD_PK IS NULL)");
        }

        sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE IN (SELECT DISTINCT DM_TYPE_CODE FROM DM_TYPE_HIST WHERE BUSINESS_UNIT in (:businessUnitListWithMBU)) ");
        sql.append(" ORDER BY DM_DOCUMENT.DMSN ASC \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("businessUnitListWithMBU", businessUnitListWithMBU);

        if (request.getDmsn() != null) {
            query.setParameter("dmsn", request.getDmsn());
        }

        if (StringUtils.isNotEmpty(request.getFactoryCode())) {
            query.setParameter("factoryCode", request.getFactoryCode());
        }

        if (StringUtils.isNotEmpty(request.getLocation())) {
            query.setParameter("location", request.getLocation());
        }

        if (StringUtils.isNotEmpty(request.getDocTitle())) {
            query.setParameter("docTitle", request.getDocTitle());
        }

        if (StringUtils.isNotEmpty(request.getDmCategory())) {
            query.setParameter("dmCategory", request.getDmCategory());
        }

        if (StringUtils.isNotEmpty(request.getDmTypeCode())) {
            query.setParameter("dmTypeCode", request.getDmTypeCode());
        }

        if (StringUtils.isNotEmpty(request.getDmReferenceDoc())) {
            query.setParameter("dmReferenceDoc", request.getDmReferenceDoc());
        }

        if (StringUtils.isNotEmpty(request.getKeyword())) {
            query.setParameter("keyword", request.getKeyword());
        }

        if (StringUtils.isNotEmpty(request.getDmStatus())) {
            query.setParameter("dmStatus", request.getDmStatus());
        }
        
        List<Object[]> queryResult = query.list();
        List<FindFormDmNumberRecordDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            FindFormDmNumberRecordDTO record = new FindFormDmNumberRecordDTO(element);
            response.add(record);
        }
        return response;
    }
    
    public List<DmTypeHist> getDmTypeHistList(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmTypeHist> criteria = builder.createQuery(DmTypeHist.class);
        Root<DmTypeHist> root = criteria.from(DmTypeHist.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<DmTypeHist> dmTypeHistList = session.createQuery(criteria).getResultList();
        return dmTypeHistList;
    }
    
    public DmType getDmType(String dmTypeCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmType> criteria = builder.createQuery(DmType.class);
        Root<DmType> root = criteria.from(DmType.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("dmTypeCode"), dmTypeCode));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        DmType dmType =(DmType) session.createQuery(criteria).uniqueResult();
        return dmType;
    }
    
    public List<DmType> getDmTypeList(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmType> criteria = builder.createQuery(DmType.class);
        Root<DmType> root = criteria.from(DmType.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<DmType> dmTypeList = session.createQuery(criteria).getResultList();
        return dmTypeList;
    }
    
    public List<DmType> getDmTypeList(String dmTypeCode, String typeDesc, List<String> businessUnitList, List<String> editAllowedTypes) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmType> criteria = builder.createQuery(DmType.class);
        Root<DmType> root = criteria.from(DmType.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if (StringUtils.isNotEmpty(dmTypeCode)) {
            if (dmTypeCode.contains("%") || dmTypeCode.contains("_")) {
                predicates.add(builder.like(root.get("dmTypeCode"), dmTypeCode));
            } else {
                predicates.add(builder.equal(root.get("dmTypeCode"), dmTypeCode));
            }
        }

        if (StringUtils.isNotEmpty(typeDesc)) {
            if (typeDesc.contains("%") || typeDesc.contains("_")) {
                predicates.add(builder.like(root.get("typeDesc"), typeDesc));
            } else {
                predicates.add(builder.equal(root.get("typeDesc"), typeDesc));
            }
        }

        if(!isNull(editAllowedTypes) && !editAllowedTypes.isEmpty()) {
            predicates.add(builder.in(root.get("dmTypeCode")).value(editAllowedTypes));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("dmTypeCode")));
        List<DmType> dmTypeList = session.createQuery(criteria).getResultList();
        return dmTypeList;
    }
    
    public DmDocument getDmDocumentRecord(long dmsn, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmDocument> criteria = builder.createQuery(DmDocument.class);
        Root<DmDocument> root = criteria.from(DmDocument.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        DmDocument dmDocument =(DmDocument) session.createQuery(criteria).uniqueResult();
        return dmDocument;
    }
    
    public Predicate filterByProject(CriteriaBuilder builder, CriteriaQuery<DmDocument> criteria, Path<String> project, String loginId, String businessUnit) {
        AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBum( loginId, businessUnit);
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( businessUnit );

        if ( userBuInfo == null || busUnit == null ) {
            throw new IllegalArgumentException("Invalid loginId: " + loginId + " businessUnit: " + businessUnit + " combination");
        }
        
        if(!"T".equals(busUnit.getActivateProjAccs())) {
            return builder.and();
        }

        Long leftSignificantDigits = busUnit.getSigNumOfPrjCh();
        if ( leftSignificantDigits == null ) {
            leftSignificantDigits = Long.valueOf(0L);
        }
        
        String includeNull = busUnit.getInclNullProjects();
        String accessType = userBuInfo.getProjectAccess();

        Subquery<String> sub = criteria.subquery(String.class);
        Root<GProjectIdRel> subRoot = sub.from(GProjectIdRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("loginid"), loginId));
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));

        if (leftSignificantDigits.intValue() == 0) {
            sub.select(subRoot.get("project"));
        } else {
            sub.select(builder.substring(subRoot.get("project"), 0, leftSignificantDigits.intValue()));
        }
        sub.where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));
        if (!"A".equals(accessType)) {
            if ("T".equals(includeNull)) {
                if (leftSignificantDigits.intValue() == 0) {
                    return builder.or(builder.not(builder.in(project).value(sub)), builder.isNull(project));
                } else {
                    return builder.or(builder.not(builder.in(builder.substring(project, 0, leftSignificantDigits.intValue())).value(sub)), builder.isNull(project));
                }
            } else {
                if (leftSignificantDigits.intValue() == 0) {
                    return builder.not(builder.in(project).value(sub));
                } else {
                    return builder.not(builder.in(builder.substring(project, 0, leftSignificantDigits.intValue())).value(sub));
                }
            }
        } else {
            if ("T".equals(includeNull)) {
                if (leftSignificantDigits.intValue() == 0) {
                    return builder.or(builder.in(project).value(sub), builder.isNull(project));
                } else {
                    return builder.or(builder.in(builder.substring(project, 0, leftSignificantDigits.intValue())).value(sub), builder.isNull(project));
                }
            } else {
                if (leftSignificantDigits.intValue() == 0) {
                    return builder.in(project).value(sub);
                } else {
                    return builder.in(builder.substring(project, 0, leftSignificantDigits.intValue())).value(sub);
                }
            }
        }
    }
    
    public List<DmDocument> getDmEscalationList(Map<String, Set<String>> supplierSiteCodeMap,String dmTypeCode, Long dmsn,
                                                Date nextEscDateFrom, Date nextEscDateTo, List<String> selectedStatus,
                                                List<String> businessUnitList, String loginId, String businessUnit, List<String> viewAllowedTypeList, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(3000);
        boolean clean = false;
        sql.append(" SELECT DM_DOCUMENT.* ");
        sql.append(" FROM DM_DOCUMENT  \n");
        sql.append(" LEFT JOIN G_DM_VENDOR_REL GDVR ON DM_DOCUMENT.DMSN = GDVR.DMSN  \n");
        sql.append(" AND DM_DOCUMENT.BUSINESS_UNIT = GDVR.BUSINESS_UNIT  \n");
        sql.append(" WHERE (DM_DOCUMENT.BUSINESS_UNIT IN (:businessUnitList)) \n ");

        String cond = projectAccess.createProjectSQL("DM_DOCUMENT.PROJECT", loginId, businessUnit, clean);
        sql.append(cond);
        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap , "GDVR", "SUPPLIER", "SITE_CODE", activeBySiteCode));

        if (StringUtils.isNotEmpty(dmTypeCode)) {
            if (dmTypeCode.contains("%") || dmTypeCode.contains("_")) {
                sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE LIKE :dmTypeCode \n ");
            } else {
                sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE = :dmTypeCode \n");
            }
        }

        if(!isNull(viewAllowedTypeList)) {
            sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE IN (:viewAllowedTypeList) \n");
        }

        if (dmsn != null) {
            sql.append(" AND DM_DOCUMENT.DMSN = :dmsn \n");
        }

        if (nextEscDateFrom != null) {
            sql.append(" AND DM_DOCUMENT.NEXT_ESC_DATE >= :nextEscDateFrom \n");
        }

        if (nextEscDateTo != null) {
            sql.append(" AND DM_DOCUMENT.NEXT_ESC_DATE <= :nextEscDateTo \n");
        }

        if (selectedStatus != null && selectedStatus.size() > 0) {
            sql.append(" AND DM_DOCUMENT.DM_STATUS IN :selectedStatus \n");
        }

        List<DmTypeHist> dmTypeHistList = getDmTypeHistList(businessUnitList);
        List<String> typeList = new ArrayList<>();
        dmTypeHistList.forEach((type) -> {
            typeList.add(type.getDmTypeCode());
        });
        sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE IN :typeList \n");
        sql.append(" ORDER BY DM_DOCUMENT.DMSN \n");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(DmDocument.class);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!StringHelper.isNullorEmpty(cond) && !clean) {
            query.setParameter("businessUnit", businessUnit);
        }
        query.setParameterList("typeList", typeList);

        if (!StringHelper.isNullorEmpty(dmTypeCode)) {
            query.setParameter("dmTypeCode", dmTypeCode);
        }

        if(!isNull(viewAllowedTypeList)) {
            query.setParameterList("viewAllowedTypeList", viewAllowedTypeList);
        }

        if (dmsn != null) {
            query.setParameter("dmsn", dmsn);
        }

        if (nextEscDateFrom != null) {
            query.setParameter("nextEscDateFrom", nextEscDateFrom);
        }

        if (nextEscDateTo != null) {
            query.setParameter("nextEscDateTo", nextEscDateTo);
        }

        if (selectedStatus != null && selectedStatus.size() > 0) {
            query.setParameter("selectedStatus", selectedStatus);
        }

        if (!StringHelper.isNullorEmpty(loginId) && !StringHelper.isNullorEmpty(cond) && !clean) {
            query.setParameter("loginId", loginId);
        }

        List<DmDocument> response = query.list();
        return response;
    }
    
    public List<DmDocument> getDmVoidDocumentList(GEscalationDocumentQueryRequestDTO req, List<String> dmTypesToView, boolean activeBySiteCode) {

        StringBuilder sql = new StringBuilder(3000);
        boolean clean = false;
        sql.append(" SELECT DM_DOCUMENT.*  \n");
        sql.append(" FROM DM_DOCUMENT  \n");
        sql.append(" LEFT JOIN G_DM_VENDOR_REL GDVR ON DM_DOCUMENT.DMSN = GDVR.DMSN  \n");
        sql.append(" AND DM_DOCUMENT.BUSINESS_UNIT = GDVR.BUSINESS_UNIT  \n");
        sql.append(" WHERE (DM_DOCUMENT.BUSINESS_UNIT = (:businessUnit)) AND  DM_DOCUMENT.DM_STATUS IN :dmStatusList \n ");

        String cond = projectAccess.createProjectSQL("DM_DOCUMENT.PROJECT", req.getLoginId(), req.getBusinessUnit(), clean);
        sql.append(cond);
        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap() , "GDVR", "SUPPLIER", "SITE_CODE", activeBySiteCode));


        if (req.getDmsn() != null) {
            sql.append(" AND DM_DOCUMENT.DMSN = :dmsn \n");
        }

        if (StringUtils.isNotEmpty(req.getDocTitle())) {
            if (req.getDocTitle().contains("%") || req.getDocTitle().contains("_")) {
                sql.append(" AND DM_DOCUMENT.DOC_TITLE LIKE :docTitle \n");
            } else {
                sql.append(" AND DM_DOCUMENT.DOC_TITLE = :docTitle \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getFilename())) {
            if (req.getFilename().contains("%") || req.getFilename().contains("_")) {
                sql.append(" AND DM_DOCUMENT.FILENAME LIKE :filename \n");
            } else {
                sql.append(" AND DM_DOCUMENT.FILENAME = :filename \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getDocumentIdentifier())) {
            if (req.getDocumentIdentifier().contains("%") || req.getDocumentIdentifier().contains("_")) {
                sql.append(" AND DM_DOCUMENT.DOCUMENT_IDENTIFIER LIKE :documentIdentifier \n");
            } else {
                sql.append(" AND DM_DOCUMENT.DOCUMENT_IDENTIFIER = :documentIdentifier \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getDocAuthor())) {
            if (req.getDocAuthor().contains("%") || req.getDocAuthor().contains("_")) {
                sql.append(" AND DM_DOCUMENT.DOC_AUTHOR LIKE :docAuthor \n");
            } else {
                sql.append(" AND DM_DOCUMENT.DOC_AUTHOR = :docAuthor \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getOwner())) {
            if (req.getOwner().contains("%") || req.getOwner().contains("_")) {
                sql.append(" AND DM_DOCUMENT.OWNER LIKE :owner \n");
            } else {
                sql.append(" AND DM_DOCUMENT.OWNER = :owner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getDmCategory())) {
            if (req.getDmCategory().contains("%") || req.getDmCategory().contains("_")) {
                sql.append(" AND DM_DOCUMENT.DM_CATEGORY LIKE :dmCategory \n");
            } else {
                sql.append(" AND DM_DOCUMENT.DM_CATEGORY = :dmCategory \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getDeptNumber())) {
            if (req.getDeptNumber().contains("%") || req.getDeptNumber().contains("_")) {
                sql.append("AND DM_DOCUMENT.DEPT_NUMBER LIKE :deptNumber\n");
            } else {
                sql.append("AND DM_DOCUMENT.DEPT_NUMBER = :deptNumber\n");
            }
        }

        if (StringUtils.isNotEmpty(req.getWhoResp())) {
            if (req.getWhoResp().contains("%") || req.getWhoResp().contains("_")) {
                sql.append(" AND DM_DOCUMENT.WHO_RESP LIKE :whoResp \n");
            } else {
                sql.append(" AND DM_DOCUMENT.WHO_RESP = :whoResp \n");
            }
        }

        if((req.getDmTypeList() != null) && req.getDmTypeList().size() > 0) {
            sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE IN :dmTypeList \n");
        }
        if (!isNull(dmTypesToView) && !dmTypesToView.isEmpty()) {
            sql.append(" AND DM_DOCUMENT.DM_TYPE_CODE IN (:dmTypesToView)");
        }
        sql.append(" ORDER BY DM_DOCUMENT.DMSN ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(DmDocument.class);

        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("dmStatusList", req.getDmStatusList());

        if (req.getDmsn() != null) {
            query.setParameter("dmsn", req.getDmsn());
        }

        if (StringUtils.isNotEmpty(req.getDocTitle())) {
            query.setParameter("docTitle", req.getDocTitle());
        }

        if (StringUtils.isNotEmpty(req.getFilename())) {
            query.setParameter("filename", req.getFilename());
        }

        if (StringUtils.isNotEmpty(req.getDocumentIdentifier())) {
            query.setParameter("documentIdentifier", req.getDocumentIdentifier());
        }

        if (StringUtils.isNotEmpty(req.getDocAuthor())) {
            query.setParameter("docAuthor", req.getDocAuthor());
        }

        if (StringUtils.isNotEmpty(req.getOwner())) {
            query.setParameter("owner", req.getOwner());
        }

        if (StringUtils.isNotEmpty(req.getDmCategory())) {
            query.setParameter("dmCategory", req.getDmCategory());
        }

        if (StringUtils.isNotEmpty(req.getDeptNumber())) {
            query.setParameter("deptNumber", req.getDeptNumber());
        }

        if (StringUtils.isNotEmpty(req.getWhoResp())) {
            query.setParameter("whoResp", req.getWhoResp());
        }

        if((req.getDmTypeList() != null) && req.getDmTypeList().size() > 0) {
            query.setParameterList("dmTypeList", req.getDmTypeList());
        }

        if (!StringHelper.isNullorEmpty(req.getLoginId()) && !StringHelper.isNullorEmpty(cond) && !clean) {
            query.setParameter("loginId", req.getLoginId());
        }
        if (!isNull(dmTypesToView) && !dmTypesToView.isEmpty()) {
            query.setParameterList("dmTypesToView", dmTypesToView);
        }

        List<DmDocument> response = query.list();
        return response;
    }

    public List<DmChildDocs> getDmChildDocumentList(long dmsn, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmChildDocs> criteria = builder.createQuery(DmChildDocs.class);
        Root<DmChildDocs> root = criteria.from(DmChildDocs.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<DmChildDocs> dmChildDocumentList = session.createQuery(criteria).list();
        return dmChildDocumentList;
    }

    public List<DmChildDocs> getDmChildDocsList(long parentDmsn, List<String> businessUnitList) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT DM_CHILD_DOCS.DM_CHILD_DOCS_PK, DM_CHILD_DOCS.DMSN, \n"
                    + " DM_CHILD_DOCS.CHILD_DMSN, DM_CHILD_DOCS.DOC_REV, \n"
                    + " DM_DOCUMENT.DOC_REV AS CHILD_DOC_REV, \n" // DM_DOCUMENT.DOC_REV is child docs's revision. Using DM_DOCUMENT.DOC_REV for up-to-date revisions instead of DM_CHILD_DOCS.
                    + " DM_CHILD_DOCS.BUSINESS_UNIT, DM_CHILD_DOCS.DATE_MODIFIED, DM_CHILD_DOCS.WHO_MODIFIED, \n"
                    + " DM_CHILD_DOCS.REASON_MODIFIED, DM_CHILD_DOCS.CHILD_USE_GROUP, DM_CHILD_DOCS.OWNED_BY_PARENT \n"
                    + " FROM DM_CHILD_DOCS LEFT JOIN DM_DOCUMENT \n"
                    + " ON DM_CHILD_DOCS.CHILD_DMSN = DM_DOCUMENT.DMSN \n"
                    + " AND DM_CHILD_DOCS.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n"
                    + " WHERE DM_CHILD_DOCS.DMSN = :parentDmsn \n"
                    + " AND DM_CHILD_DOCS.BUSINESS_UNIT IN (:businessUnitList)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmChildDocs> dmChildDocsList = new ArrayList<>();
        query.setParameter("parentDmsn", parentDmsn);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmChildDocs record = new DmChildDocs(element);
            dmChildDocsList.add(record);
        }

        return dmChildDocsList;
    }

    public List<DmAppr> getDmApprovalsList ( String businessUnit, long dmsn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        List<DmAppr> list = queryList(DmAppr.class, conditions, session);
        if ( list == null ) {
            list = new ArrayList<>();




        }

        return list;
    }
   
    public List<DmCustomersDTO> getDmCustomerList(long dmPk, String customer, String businessUnit) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT G_DM_CUSTOMER_REL.DM_DOCUMENT_PK, \n"
                + " G_DM_CUSTOMER_REL.SITE_ID, \n"
                + " G_DM_CUSTOMER_REL.WHO_MODIFIED, \n"
                + " G_DM_CUSTOMER_REL.DATE_MODIFIED, \n"
                + " G_CUSTOMER.BUSINESS_UNIT, \n"
                + " G_CUSTOMER.CUSTOMER_NUMBER, \n"
                + " G_CUSTOMER.CUSTOMER_NAME, \n"
                + " G_CUSTOMER.HOST_CUSTOMER_ID, \n"
                + " G_CUSTOMER.R_STATUS, \n"
                + " G_CUSTOMER.APPLIES_TO_FRACAS, \n"
                + " G_CUSTOMER.DATE_LAST_LOGIN, \n"
                + " G_CUSTOMER.ISSUING_AGENCY_CODE, \n"
                + " G_CUSTOMER.ENTERPRISE_IDENTIFIER, \n"
                + " G_CUSTOMER.HOST_MRP_TYPE, \n"
                + " G_CUSTOMER.HOST_ORGANIZATION, \n"
                + " G_CUSTOMER.HOST_LAST_IMPORT_DATE, \n"
                + " G_CUSTOMER.G_CUSTOMER_PK, \n"
                + " G_CUSTOMER_SITES.INSTITUTION, \n"
                + " G_CUSTOMER_SITES.State, \n"
                + " G_CUSTOMER_SITES.ADDRESS1, \n"
                + " G_CUSTOMER_SITES.ADDRESS2, \n"
                + " G_CUSTOMER_SITES.ADDRESS3, \n"
                + " G_CUSTOMER_SITES.ADDRESS4, \n"
                + " G_DM_CUSTOMER_REL.NOTIFICATION \n"
                + " FROM G_DM_CUSTOMER_REL G_DM_CUSTOMER_REL \n"
                + " LEFT JOIN DM_DOCUMENT DM_DOCUMENT \n"
                + " ON (G_DM_CUSTOMER_REL.DM_DOCUMENT_PK = DM_DOCUMENT.DM_DOCUMENT_PK ) \n"
                + " LEFT JOIN G_CUSTOMER G_CUSTOMER \n"
                + " ON (G_DM_CUSTOMER_REL.G_CUSTOMER_PK = G_CUSTOMER.G_CUSTOMER_PK) \n"
                + " LEFT JOIN G_CUSTOMER_SITES G_CUSTOMER_SITES \n"
                + " ON (    G_CUSTOMER.CUSTOMER_NUMBER = \n"
                + " G_CUSTOMER_SITES.CUSTOMER_NUMBER \n"
                + " AND G_CUSTOMER.BUSINESS_UNIT = G_CUSTOMER_SITES.BUSINESS_UNIT \n"
                + " AND G_DM_CUSTOMER_REL.SITE_ID = G_CUSTOMER_SITES.SITE_ID) \n"
                + " WHERE     (G_DM_CUSTOMER_REL.DM_DOCUMENT_pk = :dmPk) \n"
                + " AND (G_DM_CUSTOMER_REL.BUSINESS_UNIT = :businessUnit) \n");
        if(!isNull(customer) && !customer.isEmpty()) {
            sql.append(" AND (G_CUSTOMER.CUSTOMER_NUMBER = :customer) \n");
        }
        sql.append(" ORDER BY G_DM_CUSTOMER_REL.DM_DOCUMENT_pk ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmCustomersDTO> result = new ArrayList<>();
        query.setParameter("dmPk", dmPk);
        query.setParameter("businessUnit", businessUnit);
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmCustomersDTO record = new DmCustomersDTO(element);
            result.add(record);
        }
        return result;
    }
        
    public List<DmSupplierDTO> getDmSupplierList(long dmsn, String businessUnit, List<String> businessUnitList) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT R.DMSN, R.SUPPLIER, R.SITE_CODE, R.BUSINESS_UNIT, R.WHO_MODIFIED, R.DATE_MODIFIED, R.DMSN_BUSINESS_UNIT, R.G_DM_VENDOR_REL_PK,  \n"
                + " V.V_NAME, \n"
                + " V.V_TYPE, \n"
                + " V.SR_CATEGORY, \n"
                + " R.NOTIFICATION \n"
                + " FROM G_DM_VENDOR_REL R, G_VENDOR V \n"
                + " WHERE     (R.SUPPLIER = V.V_NUMBER) \n"
                + " AND (R.DMSN = :dmsn) \n"
                + " AND (R.BUSINESS_UNIT = :businessUnit) \n"
                + " AND (V.BUSINESS_UNIT IN (:businessUnitList)) \n"
                + " ORDER BY R.SUPPLIER ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmSupplierDTO> result = new ArrayList<>();
        query.setParameter("dmsn", dmsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmSupplierDTO record = new DmSupplierDTO(element);
            result.add(record);
        }
        return result;
    }
    
    public List<DmItemDTO> getDmItemList(long dmsn, List<String> businessUnitList) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT \n");
        sql.append(" 	R.DMSN, \n");
        sql.append(" 	R.PART_NUMBER, \n");
        sql.append(" 	R.BUSINESS_UNIT, \n");
        sql.append(" 	R.WHO_MODIFIED, \n");
        sql.append(" 	R.DATE_MODIFIED, \n");
        sql.append(" 	R.DMSN_BUSINESS_UNIT, \n");
        sql.append(" 	R.G_DM_ITEM_MASTER_REL_PK, \n");
        sql.append(" 	ITEM.PART_DESC, \n");
        sql.append(" 	ITEM.DESIGN_AUTHORITY, \n");
        sql.append(" 	ITEM.PART_CRITICALITY_CODE, \n");
        sql.append(" 	ITEM.PART_GROUP, \n");
        sql.append(" 	ITEM.PART_BUYER, \n");
        sql.append(" 	ITEM.PART_PLANNER, \n");
        sql.append(" 	ITEM.COMM_REF_NUM \n");
        sql.append(" FROM \n");
        sql.append(" 	G_DM_ITEM_MASTER_REL R \n");
        sql.append(" LEFT JOIN G_ITEM_MASTER ITEM ON \n");
        sql.append(" 	ITEM.PART_NUMBER = R.PART_NUMBER \n");
        sql.append(" 	AND ITEM.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" WHERE \n");
        sql.append(" 	R.DMSN = :dmsn \n");
        sql.append(" 	AND R.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" ORDER BY \n");
        sql.append(" 	R.PART_NUMBER \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmItemDTO> result = new ArrayList<>();
        query.setParameter("dmsn", dmsn);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmItemDTO record = new DmItemDTO(element);
            result.add(record);
        }
        return result;
    }
        
    public DmReleased getDmReleased ( String businessUnit, long dmsn, String docRev) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
        DmReleased result = querySingle(session, DmReleased.class, conditions);
        return result;
    }
    
    public List<DmReleased> getDmReleasedList ( String businessUnit, long dmsn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        List<DmReleased> result = queryList(DmReleased.class, conditions, session);
        return result;
    }
    
    public DmDocument getDmDocumentRecord(long dmsn, String businessUnitList) {
        return getDmDocumentRecord(dmsn, businessUnitList, null, null, null, null, null, null, 0L);
    }

    public DmDocument getDmDocumentRecord(long dmsn, String businessUnit, String loginId, String programCodeAccess, String projectNumberAccess, String activateAcByProgCode, String activateProjAccs, String inclNullProjects, long leftProjectDigits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmDocument> criteria = builder.createQuery(DmDocument.class);
        Root<DmDocument> root = criteria.from(DmDocument.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));

        Predicate programCodePredicate = null;
        if(!isNull(programCodeAccess) && "T".equals(activateAcByProgCode)) {
            List<String> businessUnits = businessUnitDAO.getBusinessUnitList(businessUnit);
            Subquery<String> subquery = criteria.subquery(String.class);
            programCodePredicate = programAccess.getProgramCodeRelation(builder, root, subquery, loginId, businessUnits, programCodeAccess);
            predicates.add(programCodePredicate);
        }

        Predicate projectNumberPredicate = null;
        if(!isNull(projectNumberAccess) && "T".equals(activateProjAccs)) {
            Subquery<String> subquery = criteria.subquery(String.class);
            projectNumberPredicate = projectAccess.getProjectIdRelation(builder, root, subquery, loginId, businessUnit, projectNumberAccess, inclNullProjects, leftProjectDigits);
            predicates.add(projectNumberPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        DmDocument dmDocument =(DmDocument) session.createQuery(criteria).uniqueResult();
        return dmDocument;
    }
    
    public List<DmDocumentHist> getDmDocumentHistList ( String businessUnit, long dmsn ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT  \n " );
        sb.append(getDMDocumentHistColumnString());
        sb.append( " FROM DM_DOCUMENT_HIST hist \n" );
        sb.append( "WHERE DMSN = :DMSN \n" );
        sb.append( "AND BUSINESS_UNIT = :BUSINESS_UNIT \n" );
        sb.append( "ORDER BY hist.REVISION ASC \n");
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "DMSN", dmsn );
        List<DmDocumentHist> histList = new ArrayList<>();
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        for ( Object[] element : queryResponseList ) {
            DmDocumentHist record = new DmDocumentHist(element);
            histList.add( record );
        }
        return histList;
    }
    
    public List<DmDocumentToKeyword> getDmDocumentToKeywordList ( String businessUnit, long dmsn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        List<DmDocumentToKeyword> result = queryList(DmDocumentToKeyword.class, conditions, session);
        return result;
    }
    
    public List<DmDocument> getDmDocumentList(List<String> filename, String dmTypeCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "filename", filename));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmTypeCode));
        List<DmDocument> result = queryList(DmDocument.class, conditions, session);
        return result;
    }
    
    public List<DmTypeToCatRel> getDmDocumentCatList(String dmTypeCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmTypeCode));
        List<DmTypeToCatRel> result = queryList(DmTypeToCatRel.class, conditions, session);
        return result;
    }
    
    public List<GDepartmentToAprovals> getDmDocumentDepartToAppList(String deptNumber, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", deptNumber));
        List<GDepartmentToAprovals> result = queryList(GDepartmentToAprovals.class, conditions, session);
        return result;
    }
    
    public List<DmChildDocs> checkIfChildDoc(Long childDmsn, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "childDmsn", childDmsn));
        List<DmChildDocs> result = queryList(DmChildDocs.class, conditions, session);
        return result;
    }
    
    public List<DmNotifications> getDmNotificationsList(String docRev, String businessUnit, long dmsn ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        if(!StringHelper.isNullorEmpty(docRev)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
        }
        List<DmNotifications> result = queryList(DmNotifications.class, conditions, session);
        evictEntities(session, result);
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(businessUnit);

        if(result != null && result.size() > 0)
        {
            for(DmNotifications dm : result){
                if(dm.getSupplier() != null){
                    GVendor vendor = gVendorDAO.getGVendor(dm.getSupplier(), businessUnit);
                    if(vendor != null){
                        dm.setSupplierName(vendor.getVName());
                    }

                }else if(dm.getCustomer() != null){
                    GCustomer gcustomer = customerDAO.getCustomerRecord(dm.getCustomer(),  new ArrayList<String>() {{
                        add(businessUnit);
                    }});

                    if(gcustomer != null){
                        dm.setCustomerName(gcustomer.getCustomerName());
                    }
                }
            }
        }
        return result;
    }


    
    public List<DmChildDocsResponseDTO> getDmChildDocsForRelList(long dmsn, String BusinessUnit, Boolean linkedPc) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT chd.DM_CHILD_DOCS_PK,Chd.DMSN, CHD.CHILD_DMSN, CHD.OWNED_BY_PARENT, CHD.BUSINESS_UNIT,chd.Child_use_group,\n"
                + "chd.DATE_MODIFIED, chd.WHO_MODIFIED, doc.doc_title AS PARENTTITLE, doc.doc_rev, doc.dm_status, \n"
                + "d2.doc_rev as child_doc_rev, D2.doc_title AS CHILDTITLE ,D2.dm_status AS CHILDdmstatus, d2.Filename, d2.dmrsn,CHD.REASON_MODIFIED\n"
                + "FROM DM_CHILD_DOCS chd, dm_document doc, dm_document d2\n"
                + "WHERE chd.Dmsn = doc.Dmsn \n"
                + "and chd.Business_unit = doc.Business_unit\n"
                + "and chd.DMSN = :DMSN\n"
                + "and d2.Dmsn = chd.child_Dmsn \n"
                + "and d2.Business_unit = chd.Business_unit\n");
        if(linkedPc){
            sql.append(" and doc.dm_status IN ('WR','REL') \n");
        } else {
            sql.append(" and doc.dm_status = 'WR' \n");
        }
        sql.append("and d2.dm_status not in ('WR', 'REL') \n");
        //TODO 2098048: Web is not populating the CHILD_USE_GROUP correctly, so we need to get the max value that is not
        // using the web default of 23 and any records with the web default of 23 until the data is corrected.
        sql.append("and (chd.BUSINESS_UNIT=:BU)\n"
                + "and CHD.OWNED_BY_PARENT = 'T'"
                + "and chd.child_use_group In \n"
                + "  ((select max(child_use_group) \n"
                + "  from DM_CHILD_DOCS x \n"
                + "  where x.dmsn = doc.dmsn\n"
                + "  and x.business_unit = doc.business_unit and CHILD_USE_GROUP <> 23), 23)\n"
                + "ORDER BY chd.DMSN");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmChildDocsResponseDTO> result = new ArrayList<>();
        query.setParameter("DMSN", dmsn);
        query.setParameter("BU", BusinessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmChildDocsResponseDTO record = new DmChildDocsResponseDTO(element);
            result.add(record);
        }
        return result;
    }

    public List<DmSubscriptionDTO> getDmSubscriptionList(long dmsn, String BusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDmSubscriptionList(dmsn, BusinessUnit, session);
    }
    
    public List<DmSubscriptionDTO> getDmSubscriptionList(long dmsn, String BusinessUnit, Session session) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT sub.LOGINID, sub.BUSINESS_UNIT, sub.DATE_MODIFIED, sub.WHO_MODIFIED, \n"
                + " sub.SUBSCRIPTION_IDENT, id.PHONE, id.EMAIL, bom.PERSONNEL_TITLE, bom.DEPT_NUM, dpt.DEPT_NAME, id.FIRSTNAME, id.LASTNAME, sub.DMSN, sub.DM_SUBSCRIPTION_RELATION_PK \n"
                + " FROM DM_SUBSCRIPTION_RELATION sub \n"
                + " LEFT JOIN AC_IDS id ON (id.LOGINID = sub.LOGINID) \n"
                + " LEFT JOIN AC_IDS_BUM bom ON (bom.LOGINID = sub.LOGINID) \n"
                + " LEFT JOIN G_DEPARTMENTS dpt ON ( dpt.DEPT_NUMBER = bom.DEPT_NUM AND dpt.BUSINESS_UNIT = bom.BUSINESS_UNIT) \n"
                + " WHERE sub.DMSN = :DMSN \n"
                + " AND bom.BUSINESS_UNIT = :BU \n");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<DmSubscriptionDTO> result = new ArrayList<>();
        query.setParameter("DMSN", dmsn);
        query.setParameter("BU", BusinessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            DmSubscriptionDTO record = new DmSubscriptionDTO(element);
            result.add(record);
        }
        return result;
    }

    public DmRepository getDmRepository(String businessUnit, long dmrsn ) {
        Session session = sessionFactory.getCurrentSession();
        return getDmRepository(session, businessUnit, dmrsn);
    }
    
    public DmRepository getDmRepository(Session session, String businessUnit, long dmrsn ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmrsn", dmrsn));
        DmRepository result = querySingle(session, DmRepository.class, conditions);
        return result;
    }
    
    public List<ProcessAgentEscalationDmDTO> getDmDocList(String dmStatus, String businessUnit){
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT DM_DOCUMENT.DM_DOCUMENT_PK,  \n");
        sql.append(" DM_DOCUMENT.DMSN,  \n");
        sql.append(" DM_DOCUMENT.DM_STATUS,  \n");
        sql.append(" DM_DOCUMENT.DM_TYPE_CODE, \n");
        sql.append(" DM_DOCUMENT.WHO_RESP,  \n");
        sql.append(" DM_DOCUMENT.WHO_MODIFIED,  \n");
        sql.append(" DM_DOCUMENT.DATE_MODIFIED,  \n");
        sql.append(" DM_DOCUMENT.NEXT_ESC_DATE,   \n");
        sql.append(" DM_DOCUMENT.LAST_ESC_LOGINID,   \n");
        sql.append(" DM_DOCUMENT.BUSINESS_UNIT,  \n");
        sql.append(" DM_DOCUMENT.REVISION,  \n");
        sql.append(" DMA.ACTION_DATE  \n");
        sql.append(" FROM DM_DOCUMENT  \n");
           sql.append(" LEFT JOIN DM_AGING DMA ON DM_DOCUMENT.DMSN = DMA.DMSN  \n");
               sql.append(" AND DM_DOCUMENT.BUSINESS_UNIT = DMA.BUSINESS_UNIT  \n");
               sql.append(" AND DMA.ACTION_DATE = ( SELECT MAX(B.ACTION_DATE) FROM DM_AGING B  \n");
                           sql.append(" WHERE DMA.DMSN = B.DMSN AND DMA.BUSINESS_UNIT = B.BUSINESS_UNIT )  \n");
        sql.append(" WHERE DM_DOCUMENT.DM_STATUS = :dmStatus AND DM_DOCUMENT.BUSINESS_UNIT = :businessUnit  \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("dmStatus", dmStatus);
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> queryList = query.list();
        List<ProcessAgentEscalationDmDTO> response = new ArrayList<>();
        queryList.forEach((element) -> {
            ProcessAgentEscalationDmDTO record = new ProcessAgentEscalationDmDTO(element);
            response.add(record);
        });
        return response;
    }
    
    public Boolean saveOrUpdateDmDocumentRecord(DmDocument dmDocument) throws Exception {
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            if(dmDocument.getDmsn() == 0){
                dmDocument.setDmsn(getNextDmsn(dmDocument.getBusinessUnit()));
            }
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmDocument);
            DmDocumentHist docHist = new DmDocumentHist();
            org.apache.commons.beanutils.BeanUtils.copyProperties(docHist, dmDocument);
            session.save(docHist);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return isSuccess;
    }
    
    public Boolean saveDmReleasedRecord ( DmDocument doc) throws Exception {
        Transaction tx = null;
        DmRepository dmRepo = getDmRepository(doc.getBusinessUnit(), doc.getDmrsn());
        DmReleased dmReleased = new DmReleased();
        org.apache.commons.beanutils.BeanUtils.copyProperties(dmReleased, doc);
        if (("T").equals(doc.getAlwReleaseSecdOnly()) && doc.getFilenameSecondary() != null && doc.getDmrsnSecondary() != 0) {
            dmReleased.setDmrsn(doc.getDmrsnSecondary());
            dmReleased.setFilename(doc.getFilenameSecondary());
            // Get repository for secondary document to get correct documentStoredAs
            dmRepo = getDmRepository(doc.getBusinessUnit(), doc.getDmrsnSecondary());
        } else {
            logger.info("CONDITION NOT MET - Using primary repository");
        }

        if(!isNull(dmRepo)){
           dmReleased.setDocumentStoredAs(dmRepo.getDocumentStoredAs());
        } else {
           logger.info("dmRepo is NULL - documentStoredAs not set");
        }
        logger.info("=== About to save DmReleased: dmsn=" + dmReleased.getDmsn() +
                    ", dmrsn=" + dmReleased.getDmrsn() +
                    ", documentStoredAs=" + dmReleased.getDocumentStoredAs() + " ===");
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            
            session.save(dmReleased);

            tx.commit();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        logger.info("Release Doc commit status:"  + isSuccess.toString());
        return isSuccess;
    }
    
    public DmDocumentHist getDmDocumentHist(long dmsn, String businessUnit, Long revision) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( "SELECT \n " );
        sb.append(getDMDocumentHistColumnString());
        sb.append( " FROM DM_DOCUMENT_HIST hist \n" );
        sb.append( "WHERE DMSN = :DMSN \n" );
        sb.append( "AND BUSINESS_UNIT = :BUSINESS_UNIT \n" );
        sb.append( "AND REVISION = :REVISION \n" );
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter( "DMSN", dmsn );
        query.setParameter( "REVISION", revision );
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list(); //Since DM_DOCUMENT_HIST table has no unique index we can expect query result to be unique
        if(!queryResponseList.isEmpty()) {
            DmDocumentHist record = new DmDocumentHist(queryResponseList.get(0));
            return record;
        } else {
            return null;
        }
    }

    public List<DmDocument> getDmDocumentPerNcsnList(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        List<DmDocument> result = queryList(DmDocument.class, conditions, session);
        return result;
    }

    public int clearNcsnDmRelease(Session session, long ncsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("UPDATE DM_RELEASED SET NCSN = NULL \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND NCSN = :ncsn ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    public List<DmChildDocs> getDmOwningParentDocumentList(Session session, long childDmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "childDmsn", childDmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ownedByParent", "T"));
        return queryList(DmChildDocs.class, conditions, session);
    }

    public boolean saveOrUpdateDmChildDMList( List <DmChildDocs> childDocsList ) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        boolean isSucess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            saveOrUpdateDmChildDocumentList(session, childDocsList);
            tx.commit();
            isSucess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return isSucess;
    }

    public boolean saveOrUpdateDmChildDocumentList(Session session, List <DmChildDocs> childDocs) throws Exception {
        if (!isNull(childDocs) && !childDocs.isEmpty()) {
            for (DmChildDocs childDoc : childDocs) {
                saveOrUpdateDmChildDocument(session, childDoc);
            }
        }
        return true;
    }

    public List<DmAppr> getDmApprovals(long dmsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDmApprovals(session, dmsn, busUnit);
    }

    public List<DmAppr> getDmApprovals(Session session, long dmsn, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmAppr> criteria = builder.createQuery(DmAppr.class);
        Root<DmAppr> root = criteria.from(DmAppr.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));

        criteria.select(root).orderBy(
                builder.asc(root.get("asmntOrder"))
        );

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<DmAppr> response = session.createQuery(criteria).getResultList();

        return response;
    }

    // Support multiple business units for approval list
    public List<DmAppr> getDmApprovals(long dmsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getDmApprovals(session, dmsn, businessUnits);
    }

    // Support multiple business units for approval list
    public List<DmAppr> getDmApprovals(Session session, long dmsn, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmAppr> criteria = builder.createQuery(DmAppr.class);
        Root<DmAppr> root = criteria.from(DmAppr.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(root.get("businessUnit").in(businessUnits));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));

        criteria.select(root).orderBy(
                builder.asc(root.get("asmntOrder"))
        );

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<DmAppr> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public List<DmWhereUsed> getDmWhereUsedList(String businessUnit, long dmsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "originatingBusinessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        return queryList(DmWhereUsed.class, conditions);
    }

    public List<DmWhereUsed> getDmWhereUsedList(long atSn, long attachmentGrp, String moduleType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDmWhereUsedList(atSn, attachmentGrp, moduleType, businessUnit, session);
    }

    public List<DmWhereUsed> getDmWhereUsedList(long atSn, long attachmentGrp, String moduleType, String businessUnit,
                                                Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (atSn > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "atSn", atSn));
        }
        if (attachmentGrp > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "attachmentGrp", attachmentGrp));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType", moduleType));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(DmWhereUsed.class, conditions, session);
    }

    public List<DmWhereUsed> getDmWhereUsedList(DmWhereUsedChangeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType", req.getModuleType()));
        conditions.add(new QueryCondition(ConditionType.EQ, "seqSuppNum", req.getPrevSeqSuppNum()));
        return queryList(DmWhereUsed.class, conditions, session);
    }

    public void deleteDmWhereUsed(long attachGrp, String moduleType, String businessUnit) {
        if(attachGrp > 0) {
            List<DmWhereUsed> dmWhereUsedList = getDmWhereUsedList(0, attachGrp, moduleType, businessUnit);
            if(!isNull(dmWhereUsedList) && !dmWhereUsedList.isEmpty()) {
                deleteObjects(dmWhereUsedList);
            }
        }
    }

    public List<GDmItemMasterRel> getDmItemMasterRelByPn(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        return queryList(GDmItemMasterRel.class, conditions, session);
    }

    public List<GDmVendorRel> getDmVendorRelByPn(Long dmsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        return queryList(GDmVendorRel.class, conditions, session);
    }

    public List<Long> getDmToSkipRemovingSupplierSiteCodeAssociation(String supplier, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        sql.append("WITH FilteredParts AS (\n");
        sql.append("    SELECT DISTINCT pns.PART_NUMBER\n");
        sql.append("    FROM SR_PART_NUMBER_STATUS pns\n");
        sql.append("    INNER JOIN SR_VALID_STATUS vs ON vs.SUPPLIER_STATUS = pns.SUPPLIER_STATUS\n");
        sql.append("        AND vs.BUSINESS_UNIt = pns.BUSINESS_UNIT\n");
        sql.append("    WHERE SUPPLIER_NUMBER = :supplier\n");
        sql.append("    AND pns.SITE_CODE = :siteCode\n");
        sql.append("    AND pns.BUSINESS_UNIT = :businessUnit\n");
        sql.append("    AND vs.STATUS_CODE <> 'D'\n");
        sql.append(")\n");
        sql.append("SELECT DISTINCT vr.DMSN\n");
        sql.append("FROM G_DM_VENDOR_REL vr\n");
        sql.append("INNER JOIN G_DM_ITEM_MASTER_REL mr ON vr.DMSN = mr.DMSN AND vr.BUSINESS_UNIT = mr.BUSINESS_UNIT\n");
        sql.append("WHERE mr.PART_NUMBER IN (SELECT PART_NUMBER FROM FilteredParts)\n");
        sql.append("AND vr.SUPPLIER = :supplier\n");
        sql.append("AND vr.SITE_CODE = :siteCode\n");
        sql.append("AND vr.BUSINESS_UNIT = :businessUnit\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("supplier", supplier);
        query.setParameter("siteCode", siteCode);
        query.setParameter("businessUnit", businessUnit);

        return query.list();
    }

    public void removeSupplierSiteCodeAssociationFromDocument(List<Long> dmListToSkip, String supplier, String siteCode, String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        if(dmListToSkip.isEmpty()) {
            dmListToSkip.add(-1L);
        }

        sql.append("DELETE FROM G_Dm_Vendor_Rel\n");
        sql.append("WHERE G_DM_VENDOR_REL_PK IN (\n");
        sql.append("    SELECT vr.G_DM_VENDOR_REL_PK\n");
        sql.append("    FROM G_Dm_Vendor_Rel vr\n");
        sql.append("    INNER JOIN G_DM_ITEM_MASTER_REL mr on vr.DMSN = mr.DMSN and vr.BUSINESS_UNIT = mr.BUSINESS_UNIT\n");
        sql.append("    INNER JOIN DM_DOCUMENT dd ON vr.DMSN = dd.DMSN AND vr.DMSN_BUSINESS_UNIT = dd.BUSINESS_UNIT\n");
        sql.append("    WHERE vr.DMSN NOT IN (:dmListToSkip)\n");
        sql.append("    AND mr.PART_NUMBER = :partNumber\n");
        sql.append("    AND vr.SUPPLIER = :supplier\n");
        sql.append("    AND vr.SITE_CODE = :siteCode\n");
        sql.append("    AND vr.BUSINESS_UNIT = :businessUnit\n");
        sql.append("    AND (dd.DM_STATUS <> 'VD')\n");
        sql.append(")\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("dmListToSkip", dmListToSkip);
        query.setParameter("supplier", supplier);
        query.setParameter("siteCode", siteCode);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);

        query.executeUpdate();
    }

    public Map<Long, List<DmDocumentResultDTO>> getDmDocumentListForPagination(List<String> buList, List<String> dmTypes, QueryOptionsDTO qOptions,
                                                                               Map<String, Set<String>> supplierSiteCodeMap, String loginid,
                                                                               boolean isSupplierRestricted, boolean siteCodeActivated, String businessUnit, boolean fromDashboard, Map<String, String> loadOptions, Boolean exportingData) {
        List<SelectDTO> selects = qOptions.getSelects();
        Map<Long, List<DmDocumentResultDTO>> resultMap = new HashMap<>();

        Long skipRows = 0L;
        Long takeRows = 0L;
        String sortSelector = "";
        String sortOrder = "";
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";

        if (CollectionUtils.isNotEmpty(selects)) {
            paginationUtilDAO.updateEnumWithCustomFields(selects);
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
        }
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        Map<String, Object> filterParams = new HashMap<>();
        Map<String, Map<String,String>> columnMapping = DmDocumentColumns.toMap();
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(loadOptions.get("filter"), columnMapping);
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
        }

        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        CteQueryResponseDTO initialDmDocListCte = getBaseDmDocQuery("InitialDmDocListCte", lockString,  qOptions,
                supplierSiteCodeMap,  loginid,
         isSupplierRestricted, siteCodeActivated,  businessUnit, fromDashboard,  filterString);

        StringBuilder sql = new StringBuilder(2048);
        sql.append("WITH " + NEW_LINE_SEPARATOR);

        sql.append(initialDmDocListCte.getQueryString() +  NEW_LINE_SEPARATOR);


        final String queryAlias = "PR";
        sql.append(paginationUtilDAO.getPaginatedResultsQueryString(initialDmDocListCte.getCteName(), queryAlias));

        if (isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY " + queryAlias + ".DMSN" + " DESC");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                sortSelector = sortOptions.get(i).getLeft();
                sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = DmDocumentColumns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, queryAlias, i == 0));
                sql.append("\n");
            }
        }

        if (exportingData == null || !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }


        logger.debug(sql.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );

        query.setParameterList("dmTypes", dmTypes);
        query.setParameterList("buList", buList);
        if (exportingData == null || !exportingData) {
            query.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }
        if(Boolean.TRUE.equals(fromDashboard)){
            query.setParameter("businessUnit", businessUnit);
        }

        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList(key, vars.get(key));
        }

        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter(key, dates.get(key));
        }

        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        List<DmDocumentResultDTO> response = new ArrayList<>();

        List<Object[]> queryResponse = query.list();
        for(Object[] item : queryResponse) {
            DmDocumentResultDTO dto = new DmDocumentResultDTO();
            int i = 0;
            dto.setAllowViewFromPortal((String)item[i]);
            i++;
            dto.setAlwEditPeriodicReviewC((String)item[i]);
            i++;
            dto.setAlwReleaseSecdOnly((String)item[i]);
            i++;
            dto.setApprovalMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setAttachGrpAppr(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setAttachGrpEval(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setAttachGrpRel(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setBusinessUnit((String)item[i]);
            i++;
            dto.setCheckedinBy((String)item[i]);
            i++;
            dto.setCheckedoutBy((String)item[i]);
            i++;
            dto.setContract((String)item[i]);
            i++;
            dto.setDateCheckedin(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateCheckedout(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateCreate(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateCreateSecondary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateFileModifiedPrimary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateFileModifiedSecondary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateModified(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateModifiedSecondary(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateReleased(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDateVerified(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDeptNumber((String)item[i]);
            i++;
            dto.setDetailTaskPlanReq((String)item[i]);
            i++;
            dto.setDmrsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmrsnSecondary(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmCategory((String)item[i]);
            i++;
            dto.setDmDocumentPk(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setDmReferenceDoc((String)item[i]);
            i++;
            dto.setDmStatus((String)item[i]);
            i++;
            dto.setDmTypeCode((String)item[i]);
            i++;
            dto.setDocumentIdentifier((String)item[i]);
            i++;
            dto.setDocumentRevision((String)item[i]);
            i++;
            dto.setDocAuthor((String)item[i]);
            i++;
            dto.setDocLinkActive((String)item[i]);
            i++;
            dto.setDocLinkFrom((String)item[i]);
            i++;
            dto.setDocLinkSn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setDocPath((String)item[i]);
            i++;
            dto.setDocPathSecondary((String)item[i]);
            i++;
            dto.setDocRev((String)item[i]);
            i++;
            dto.setDocReviewDate(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setDocSuperseded((String)item[i]);
            i++;
            dto.setDocTitle((String)item[i]);
            i++;
            dto.setEscsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setEvalMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setFactoryCode((String)item[i]);
            i++;
            dto.setFilename((String)item[i]);
            i++;
            dto.setFilenameSecondary((String)item[i]);
            i++;
            dto.setFracasIdentifier((String)item[i]);
            i++;
            dto.setIsApprovalAttachmentRevised((String)item[i]);
            i++;
            dto.setIsApprovalTextRevised((String)item[i]);
            i++;
            dto.setIsFillInTemplate((String)item[i]);
            i++;
            dto.setIsVerified((String)item[i]);
            i++;
            dto.setLastEscLoginid((String)item[i]);
            i++;
            dto.setLocation((String)item[i]);
            i++;
            dto.setNcsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setNextEscDate(item[i] != null ? (Date)item[i] : null);
            i++;
            dto.setOwner((String)item[i]);
            i++;
            dto.setParentDocument((String)item[i]);
            i++;
            dto.setPoLine(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setPoNumber((String)item[i]);
            i++;
            dto.setPriorityRating((String)item[i]);
            i++;
            dto.setProductGroup((String)item[i]);
            i++;
            dto.setProductSubgroup((String)item[i]);
            i++;
            dto.setProgramCode((String)item[i]);
            i++;
            dto.setProject((String)item[i]);
            i++;
            dto.setReleaseNum(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setRelMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setRevision(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
            i++;
            dto.setRevSupersedesPreRev((String)item[i]);
            i++;
            dto.setStatusChkoutinundo((String)item[i]);
            i++;
            dto.setStatusSecondary((String)item[i]);
            i++;
            dto.setTaskPlanReadyToExecute((String)item[i]);
            i++;
            dto.setVerifiedBy((String)item[i]);
            i++;
            dto.setWhoModified((String)item[i]);
            i++;
            dto.setWhoModifiedSecondary((String)item[i]);
            i++;
            dto.setWhoResp((String)item[i]);
            // from dm_child_docs
//            i++;
//            dto.setOwnedByParent((String)item[i]);
//            i++;
//            dto.setParentDmsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
//            i++;
//            dto.setParentDocRev((String)item[i]);
            // from dm_released
            i++;
            dto.setDocumentStoredAs((String)item[i]);
            // from dm_document
            i++;
            dto.setCheckedoutDocPath((String)item[i]);
            i++;
            dto.setCmRecordPk(item[i] != null ? ((BigDecimal)item[i]).longValue() : null);
            i++;
            dto.setProjectDesc((String) item[i++]);


            // additional fields?
            List<CustomDataDTO> addFields = new ArrayList<>();
            if (!selects.isEmpty()) {
                for ( SelectDTO s : selects ) {
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i++], dto.getBusinessUnit()));
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);
            totalCount = ((Number) item[i]).longValue();

            response.add(dto);
        }

        resultMap.put(totalCount, response);
        return resultMap;
    }

    public CteQueryResponseDTO getBaseDmDocQuery(String cteName, String lockString,  QueryOptionsDTO qOptions, Map<String, Set<String>> supplierSiteCodeMap,
                                                 String loginid, boolean isSupplierRestricted, boolean siteCodeActivated,
                                                 String businessUnit, boolean fromDashboard,  String filterString) {
        List<SelectDTO> selects = qOptions.getSelects();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");
        getSelectQueryForDmDoc(sql);
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM DM_DOCUMENT " + lockString + "  \n");
        //Removing Child Document Join Till we have detailed view
//        sql.append("LEFT JOIN DM_CHILD_DOCS ON DM_CHILD_DOCS.CHILD_DMSN = DM_DOCUMENT.DMSN  \n");
//        sql.append("             AND DM_CHILD_DOCS.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
//        sql.append("             AND DM_CHILD_DOCS.OWNED_BY_PARENT = 'T' \n");
        sql.append("LEFT JOIN DM_RELEASED " + lockString + "  ON DM_RELEASED.DMSN = DM_DOCUMENT.DMSN  \n");
        sql.append("             AND DM_RELEASED.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        sql.append("             AND DM_RELEASED.DOC_REV = DM_DOCUMENT.DOC_REV \n");
        if(supplierSiteCodeMap != null && !supplierSiteCodeMap.isEmpty()) {
            sql.append("LEFT JOIN G_DM_VENDOR_REL RESTRICT_VEND_REL  " + lockString + "  ON RESTRICT_VEND_REL.DMSN = DM_DOCUMENT.DMSN AND RESTRICT_VEND_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        }
        sql.append("LEFT JOIN G_PROJECT  " + lockString + "  ON DM_DOCUMENT.PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");

        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("WHERE DM_DOCUMENT.DM_TYPE_CODE IN ( :dmTypes ) \n");
        if(Boolean.TRUE.equals(fromDashboard)){
            sql.append("AND DM_DOCUMENT.BUSINESS_UNIT = :businessUnit\n");
        }
        else{
            sql.append("AND DM_DOCUMENT.BUSINESS_UNIT IN (:buList) \n");
        }

        for ( String crit : qOptions.getCriteria() ) {
            sql.append(crit);
            sql.append("\n");
        }

        if (!filterString.isEmpty()) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }

        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("DM_DOCUMENT", "WHO_RESP",  siteCodeActivated, loginid, businessUnit));
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("DM_DOCUMENT", "G_TASK_PLAN", "SN",
                    "ASSIGN_TO", "VERIFIED_BY", "T", siteCodeActivated, loginid, businessUnit, "DMSN"));
            sql.append(" )\n");
            sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RESTRICT_VEND_REL", "SUPPLIER", "SITE_CODE", siteCodeActivated));
        }

        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public void getSelectQueryForDmDoc(StringBuilder sql) {
        sql.append("SELECT DISTINCT ");
        sql.append("DM_DOCUMENT.ALLOW_VIEW_FROM_PORTAL, \n");  // 0
        sql.append("DM_DOCUMENT.ALW_EDIT_PERIODIC_REVIEW_C, \n");
        sql.append("DM_DOCUMENT.ALW_RELEASE_SECD_ONLY, \n");
        sql.append("DM_DOCUMENT.APPROVAL_MTSN, \n");
        sql.append("DM_DOCUMENT.ATTACH_GRP_APPR, \n");
        sql.append("DM_DOCUMENT.ATTACH_GRP_EVAL, \n");  // 5
        sql.append("DM_DOCUMENT.ATTACH_GRP_REL, \n");
        sql.append("DM_DOCUMENT.BUSINESS_UNIT, \n");
        sql.append("DM_DOCUMENT.CHECKEDIN_BY, \n");
        sql.append("DM_DOCUMENT.CHECKEDOUT_BY, \n");
        sql.append("DM_DOCUMENT.CONTRACT, \n");  // 10
        sql.append("DM_DOCUMENT.DATE_CHECKEDIN, \n");
        sql.append("DM_DOCUMENT.DATE_CHECKEDOUT, \n");
        sql.append("DM_DOCUMENT.DATE_CREATE, \n");
        sql.append("DM_DOCUMENT.DATE_CREATE_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DATE_FILE_MODIFIED_PRIMARY, \n");  // 15
        sql.append("DM_DOCUMENT.DATE_FILE_MODIFIED_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DATE_MODIFIED, \n");
        sql.append("DM_DOCUMENT.DATE_MODIFIED_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DATE_RELEASED, \n");
        sql.append("DM_DOCUMENT.DATE_VERIFIED, \n");  // 20
        sql.append("DM_DOCUMENT.DEPT_NUMBER, \n");
        sql.append("DM_DOCUMENT.DETAIL_TASK_PLAN_REQ, \n");
        sql.append("DM_DOCUMENT.DMRSN, \n");
        sql.append("DM_DOCUMENT.DMRSN_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DMSN, \n");  // 25
        sql.append("DM_DOCUMENT.DM_CATEGORY, \n");
        sql.append("DM_DOCUMENT.DM_DOCUMENT_PK, \n");
        sql.append("DM_DOCUMENT.DM_REFERENCE_DOC, \n");
        sql.append("DM_DOCUMENT.DM_STATUS, \n");
        sql.append("DM_DOCUMENT.DM_TYPE_CODE, \n");  // 30
        sql.append("DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n");
        sql.append("DM_DOCUMENT.DOCUMENT_REVISION, \n");
        sql.append("DM_DOCUMENT.DOC_AUTHOR, \n");
        sql.append("DM_DOCUMENT.DOC_LINK_ACTIVE, \n");
        sql.append("DM_DOCUMENT.DOC_LINK_FROM, \n");  // 35
        sql.append("DM_DOCUMENT.DOC_LINK_SN, \n");
        sql.append("DM_DOCUMENT.DOC_PATH, \n");
        sql.append("DM_DOCUMENT.DOC_PATH_SECONDARY, \n");
        sql.append("DM_DOCUMENT.DOC_REV, \n");
        sql.append("DM_DOCUMENT.DOC_REVIEW_DATE, \n");  // 40
        sql.append("DM_DOCUMENT.DOC_SUPERSEDED, \n");
        sql.append("DM_DOCUMENT.DOC_TITLE, \n");
        sql.append("DM_DOCUMENT.ESCSN, \n");
        sql.append("DM_DOCUMENT.EVAL_MTSN, \n");
        sql.append("DM_DOCUMENT.FACTORY_CODE, \n");  // 45
        sql.append("DM_DOCUMENT.FILENAME, \n");
        sql.append("DM_DOCUMENT.FILENAME_SECONDARY, \n");
        sql.append("DM_DOCUMENT.FRACAS_IDENTIFIER, \n");
        sql.append("DM_DOCUMENT.IS_APPROVAL_ATTACHMENT_REVISED, \n");
        sql.append("DM_DOCUMENT.IS_APPROVAL_TEXT_REVISED, \n");  // 50
        sql.append("DM_DOCUMENT.IS_FILL_IN_TEMPLATE, \n");
        sql.append("DM_DOCUMENT.IS_VERIFIED, \n");
        sql.append("DM_DOCUMENT.LAST_ESC_LOGINID, \n");
        sql.append("DM_DOCUMENT.LOCATION, \n");
        sql.append("DM_DOCUMENT.NCSN, \n");                       // 55
        sql.append("DM_DOCUMENT.NEXT_ESC_DATE, \n");
        sql.append("DM_DOCUMENT.OWNER, \n");
        sql.append("DM_DOCUMENT.PARENT_DOCUMENT, \n");
        sql.append("DM_DOCUMENT.PO_LINE, \n");
        sql.append("DM_DOCUMENT.PO_NUMBER, \n");            // 60
        sql.append("DM_DOCUMENT.PRIORITY_RATING, \n");
        sql.append("DM_DOCUMENT.PRODUCT_GROUP, \n");
        sql.append("DM_DOCUMENT.PRODUCT_SUBGROUP, \n");
        sql.append("DM_DOCUMENT.PROGRAM_CODE, \n");
        sql.append("DM_DOCUMENT.PROJECT, \n");             // 65
        sql.append("DM_DOCUMENT.RELEASE_NUM, \n");
        sql.append("DM_DOCUMENT.REL_MTSN, \n");
        sql.append("DM_DOCUMENT.REVISION, \n");
        sql.append("DM_DOCUMENT.REV_SUPERSEDES_PRE_REV, \n");
        sql.append("DM_DOCUMENT.STATUS_CHKOUTINUNDO, \n");          // 70
        sql.append("DM_DOCUMENT.STATUS_SECONDARY, \n");
        sql.append("DM_DOCUMENT.TASK_PLAN_READY_TO_EXECUTE, \n");
        sql.append("DM_DOCUMENT.VERIFIED_BY, \n");
        sql.append("DM_DOCUMENT.WHO_MODIFIED, \n");
        sql.append("DM_DOCUMENT.WHO_MODIFIED_SECONDARY, \n");       // 75
        sql.append("DM_DOCUMENT.WHO_RESP, \n");

//        sql.append("DM_CHILD_DOCS.OWNED_BY_PARENT, \n");
//        sql.append("DM_CHILD_DOCS.DMSN PARENT_DMSN, \n");
//        sql.append("DM_CHILD_DOCS.DOC_REV PARENT_DOC_REV, \n");   // 79

        sql.append("DM_RELEASED.DOCUMENT_STORED_AS, \n");   // 80

        sql.append("DM_DOCUMENT.CHECKEDOUT_DOC_PATH, "); // 81
        sql.append("DM_DOCUMENT.CM_RECORD_PK, "); //82
        sql.append("G_PROJECT.PROJECT_DESC"); //79

    }
}
