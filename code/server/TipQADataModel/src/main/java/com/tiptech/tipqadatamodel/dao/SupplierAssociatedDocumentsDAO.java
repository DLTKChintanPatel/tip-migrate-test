/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierProcessCapabilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAssociatedDocumentsResponseDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository
@Transactional
public class SupplierAssociatedDocumentsDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SupplierAssociatedDocumentsResponseDTO> getSupplierAssociatedDocuments(PortalRequestDTO portalRequest) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select V.SITE_CODE, " +
              " D.BUSINESS_UNIT, " +
              " D.DMSN, " +
              " D.FILENAME, " +
              " D.DOC_TITLE, " +
              " D.DOC_REV, " +
              " D.DM_TYPE_CODE, " +
              " D.DM_CATEGORY, " +
              " D.DEPT_NUMBER, " +
              " D.DOC_AUTHOR, " +
              " D.OWNER, " +
              " D.DM_STATUS, " +
              " R.DOC_SUPERSEDED, " +
              " D.DOC_REVIEW_DATE, " +
              " T.ALW_VIEW_OBS_DOC, " +
              " T.ALW_VIEW_SUPERSEDED_DOC, " +
              " T.ALW_VIEW_EXP_REVIEW_DATE_DOC ");
        sql.append(" from G_DM_VENDOR_REL V, " +
              " DM_RELEASED R, " +
              " DM_DOCUMENT_HIST D, " +
              " DM_TYPE T ");
        sql.append(" where  ( V.DMSN = D.DMSN ) " +
              " and ( V.BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
              " and ( SUPPLIER = :SUPPLIER )");

        if ((portalRequest.getActivateSupplierBySiteCode()) && (portalRequest.getSiteCode() != null)) {
            sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }

        sql.append("and ( R.DMSN = D.DMSN ) " +
                      " and ( R.BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
                      " and ( R.DOC_REV = D.DOC_REV ) " +
                      " and D.REVISION = (select Max(REVISION) " +
                      "       from   DM_DOCUMENT_HIST X " +
                      "       where  ( X.DOC_REV = R.DOC_REV ) " +
                      "        and ( X.DMSN = D.DMSN ) " +
                      "        and ( X.BUSINESS_UNIT = D.BUSINESS_UNIT )) " +
                      " and R.DOC_REV_INDEX = (select Max(DOC_REV_INDEX) " +
                      "      from   DM_RELEASED X " +
                      "      where  ( X.DMSN = R.DMSN ) " +
                      "       and ( X.BUSINESS_UNIT = R.BUSINESS_UNIT )) " +
                      " and ( T.DM_TYPE_CODE = D.DM_TYPE_CODE ) " +
                      " and ( T.BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
                      " and D.DM_TYPE_CODE not in (select DM_TYPE_CODE " +
                      "          from   G_SEC_TO_DM_TYPE " +
                      "          where " +
                      "     SECURITY_GROUP in (select SECURITY_GROUP " +
                      "      from   AC_ID_SECGRP_REL " +
                      "      where " +
                      "     ( LOGINID = :LOGINID ) " +
                      "     and ( BUSINESS_UNIT = " +
                      "     D.BUSINESS_UNIT )) " +
                      "     and ( BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
                      "     and ( DENY_VIEW_EDIT = 'T' )) " +
                      " and ( ( T.ALW_VIEW_OBS_DOC <> 'P' ) " +
                      "  or ( D.DM_STATUS <> 'OBS' ) ) " +
                      " and ( ( T.ALW_VIEW_EXP_REVIEW_DATE_DOC <> 'P' ) " +
                      "  or ( D.DOC_REVIEW_DATE < :NOW ) ) " +
                      " and ( ( T.ALW_VIEW_SUPERSEDED_DOC <> 'P' ) " +
                      "  or ( D.DOC_SUPERSEDED = 'F' ) ) ");
        sql.append(" union " +
                      "select null as SITE_CODE, " +
                      " D.BUSINESS_UNIT, " +
                      " D.DMSN, " +
                      " D.FILENAME, " +
                      " D.DOC_TITLE, " +
                      " D.DOC_REV, " +
                      " D.DM_TYPE_CODE, " +
                      " D.DM_CATEGORY, " +
                      " D.DEPT_NUMBER, " +
                      " D.DOC_AUTHOR, " +
                      " D.OWNER, " +
                      " D.DM_STATUS, " +
                      " R.DOC_SUPERSEDED, " +
                      " D.DOC_REVIEW_DATE, " +
                      " T.ALW_VIEW_OBS_DOC, " +
                      " T.ALW_VIEW_SUPERSEDED_DOC, " +
                      " T.ALW_VIEW_EXP_REVIEW_DATE_DOC " +
                      "from   G_DM_VENDOR_REL V, " +
                      " DM_RELEASED R, " +
                      " DM_DOCUMENT_HIST D, " +
                      " DM_TYPE T " +
                      "where  ( D.ALLOW_VIEW_FROM_PORTAL = 'T' ) " +
                      " and ( R.DMSN = D.DMSN ) " +
                      " and ( R.BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
                      " and ( R.DOC_REV = D.DOC_REV ) " +
                      " and D.REVISION = (select Max(REVISION) " +
                      "       from   DM_DOCUMENT_HIST X " +
                      "       where  ( X.DOC_REV = R.DOC_REV ) " +
                      "        and ( X.DMSN = D.DMSN ) " +
                      "        and ( X.BUSINESS_UNIT = D.BUSINESS_UNIT )) " +
                      " and R.DOC_REV_INDEX = (select Max(DOC_REV_INDEX) " +
                      "      from   DM_RELEASED X " +
                      "      where  ( X.DMSN = R.DMSN ) " +
                      "       and ( X.BUSINESS_UNIT = R.BUSINESS_UNIT )) " +
                      " and ( T.DM_TYPE_CODE = D.DM_TYPE_CODE ) " +
                      " and ( T.BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
                      " and D.DM_TYPE_CODE not in (select DM_TYPE_CODE " +
                      "          from   G_SEC_TO_DM_TYPE " +
                      "          where " +
                      "     SECURITY_GROUP in (select SECURITY_GROUP " +
                      "      from   AC_ID_SECGRP_REL " +
                      "      where " +
                      "     ( LOGINID = :LOGINID ) " +
                      "     and ( BUSINESS_UNIT = " +
                      "     D.BUSINESS_UNIT )) " +
                      "     and ( BUSINESS_UNIT = D.BUSINESS_UNIT ) " +
                      "     and ( DENY_VIEW_EDIT = 'T' )) " +
                      " and ( ( T.ALW_VIEW_OBS_DOC <> 'P' ) " +
                      "  or ( D.DM_STATUS <> 'OBS' ) ) " +
                      " and ( ( T.ALW_VIEW_EXP_REVIEW_DATE_DOC <> 'P' ) " +
                      "  or ( D.DOC_REVIEW_DATE < :NOW ) ) " +
                      " and ( ( T.ALW_VIEW_SUPERSEDED_DOC <> 'P' ) " +
                      "  or ( D.DOC_SUPERSEDED = 'F' ) ) ");

        //dm types

        sql.append(" AND (R.BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU)) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if (portalRequest.getMBU() != null) {
            query.setParameter("MBU", portalRequest.getMBU());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((portalRequest.getActivateSupplierBySiteCode()) && (portalRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", portalRequest.getSiteCode());
        }
        
        query.setParameter("LOGINID", portalRequest.getLoginId());
        query.setParameter("SUPPLIER", portalRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", portalRequest.getBusinessUnit());
        
        Calendar calendar = Calendar.getInstance(); // this would default to now
        query.setParameter("NOW", calendar.getTime());


        List<Object[]> resultList = query.list();
        List<SupplierAssociatedDocumentsResponseDTO> associatedDocuments = new ArrayList(resultList.size());
        for (Object[] results: resultList){
            SupplierAssociatedDocumentsResponseDTO documentsDTO = new SupplierAssociatedDocumentsResponseDTO();
            documentsDTO.setSiteCode((String)results[0]);
            documentsDTO.setBusinessUnit((String)results[1]);
            documentsDTO.setDmsn((BigDecimal)results[2]);
            documentsDTO.setFileName((String)results[3]);
            documentsDTO.setDocTitle((String)results[4]);
            documentsDTO.setDocRev((String)results[5]);
            documentsDTO.setDmTypeCode((String)results[6]);
            documentsDTO.setDmCategory((String)results[7]);
            documentsDTO.setDeptNumber((String)results[8]);
            documentsDTO.setDocAuthor((String)results[9]);
            documentsDTO.setOwner((String)results[10]);
            documentsDTO.setDmStatus((String)results[11]);
//            documentsDTO.setDocSuperseded((String)results[12]);
//            documentsDTO.setDateModified((Date)results[13]);

            associatedDocuments.add(documentsDTO);
        }
        
        return associatedDocuments;
  
    }
}
