/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.DMRepositoryResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author jmc
 */

@Repository(value = "DMDocumentDAO")
@Transactional

public class DMDocumentDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<DmDocumentResultDTO> getDmDocumentList(String businessUnit, String supplier, String siteCode) {
    StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DM_DOCUMENT.DMSN, \n");
        sql.append("       DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n");
        sql.append("       DM_DOCUMENT.DOC_TITLE, \n");
        sql.append("       DM_DOCUMENT.DOC_REV, \n");
        sql.append("       DM_DOCUMENT.DM_STATUS, \n");
        sql.append("       DM_DOCUMENT.DM_TYPE_CODE, \n");
        sql.append("       DM_DOCUMENT.DM_CATEGORY, \n");
        sql.append("       DM_DOCUMENT.DEPT_NUMBER, \n");
        sql.append("       DM_DOCUMENT.DOC_AUTHOR, \n");
        sql.append("       DM_DOCUMENT.OWNER, \n");
        sql.append("       DM_DOCUMENT.DATE_MODIFIED, \n");
        sql.append("       DM_DOCUMENT.FILENAME \n");
        sql.append("FROM DM_DOCUMENT \n");
        sql.append("INNER JOIN G_DM_VENDOR_REL ON G_DM_VENDOR_REL.DMSN = DM_DOCUMENT.DMSN \n");
        sql.append("    AND G_DM_VENDOR_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        sql.append("INNER JOIN DM_RELEASED ON DM_RELEASED.DMSN = DM_DOCUMENT.DMSN \n");
        sql.append("    AND DM_RELEASED.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        sql.append("WHERE G_DM_VENDOR_REL.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND G_DM_VENDOR_REL.SUPPLIER = :supplier \n");
        sql.append("AND G_DM_VENDOR_REL.SITE_CODE = :siteCode\n");
        sql.append("UNION \n");
        sql.append("SELECT DM_DOCUMENT.DMSN, \n");
        sql.append("  DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n");
        sql.append("  DM_DOCUMENT.DOC_TITLE, \n");
        sql.append("  DM_DOCUMENT.DOC_REV, \n");
        sql.append("  DM_DOCUMENT.DM_STATUS, \n");
        sql.append("  DM_DOCUMENT.DM_TYPE_CODE, \n");
        sql.append("  DM_DOCUMENT.DM_CATEGORY, \n");
        sql.append("  DM_DOCUMENT.DEPT_NUMBER, \n");
        sql.append("  DM_DOCUMENT.DOC_AUTHOR, \n");
        sql.append("  DM_DOCUMENT.OWNER, \n");
        sql.append("  DM_DOCUMENT.DATE_MODIFIED, \n");
        sql.append("  DM_DOCUMENT.FILENAME \n");
        sql.append("FROM DM_DOCUMENT \n");
        sql.append("INNER JOIN DM_RELEASED ON DM_RELEASED.DMSN = DM_DOCUMENT.DMSN \n");
        sql.append("  AND DM_RELEASED.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        sql.append("WHERE DM_DOCUMENT.BUSINESS_UNIT = :businessUnit \n");
        sql.append("  AND DM_DOCUMENT.ALLOW_VIEW_FROM_PORTAL = 'T' \n");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplier", supplier);
        query.setParameter("siteCode", siteCode);

        List<Object[]> queryResponse = query.list();
        List<DmDocumentResultDTO> response = new ArrayList();
        for(Object item[] : queryResponse){

            DmDocumentResultDTO document = new DmDocumentResultDTO();

            document.setDmsn(((BigDecimal)item[0]).longValueExact());
            document.setDocumentIdentifier((String)item[1]);
            document.setDocTitle((String)item[2]);
            document.setDocRev((String)item[3]);
            document.setDmStatus((String)item[4]);
            document.setDmTypeCode((String)item[5]);
            document.setDmCategory((String)item[6]);
            document.setDeptNumber((String)item[7]);
            document.setDocAuthor((String)item[8]);
            document.setOwner((String)item[9]);
            document.setDateModified((Date)item[10]);
            document.setFilename((String)item[11]);

           response.add(document);
        }

        return response;
    }

    public DmDocumentResultDTO getDmDocument(long dmsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmDocument.class);
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        DmDocument vendor = (DmDocument) cr.uniqueResult();

        DmDocumentResultDTO result = new DmDocumentResultDTO();

        if((DmDocument)vendor==null){
            vendor = new DmDocument();
        }
        BeanUtils.copyProperties(vendor, result);

        if (vendor.getFilename()!=null){
            result.setSuccess(Boolean.TRUE);
        } else {
            result.setSuccess(Boolean.FALSE);
        }
        return result;
    }

    public DmDocumentResultDTO getMaxDmDocument(String businessUnit) {

        Session session = sessionFactory.getCurrentSession();

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(DmDocument.class);
        Projection proj = Projections.max("dmsn");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(DmDocument.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("dmsn", maxRevisionQuery));

        DmDocument dmDocument = (DmDocument) cr.uniqueResult();
        DmDocumentResultDTO result = new DmDocumentResultDTO();
        BeanUtils.copyProperties(dmDocument, result);

        return result;
    }


        public Boolean saveDmDocument(DmDocument smRecord) throws Exception{
            Transaction tx = null;
        ZNextId zNextIdDmDocument = null;
        if(smRecord.getDmsn() == 0){
            zNextIdDmDocument = getNext("DM_DOCUMENT", smRecord.getBusinessUnit(), "DMSN");
            smRecord.setDmsn(zNextIdDmDocument.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(smRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

}

