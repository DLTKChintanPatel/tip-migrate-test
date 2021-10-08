// LINT_TAG A7AF3B06F6DDC9D70F5629AAB34BACBD5C6D864AA7BBD39CA9F2208ED17AA9B2

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmRecordHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

@Repository(value = "ChangeManagementDAO")
@Transactional
public class ChangeManagementDAO extends BaseDAO {
    public List<FindFormChangeManagementResponseDTO> getChangeManagementList(FindFormChangeManagementRequestDTO req) {
        List<FindFormChangeManagementResponseDTO> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_RECORD.CMNUMBER, \n");
        sql.append(" CM_RECORD.CM_SUMMARY, \n");
        sql.append(" CM_TYPE_HIST.TYPE, \n");
        sql.append(" CM_TYPE_HIST.CM_STYLE, \n");
        sql.append(" CM_RECORD.CM_PN, \n");
        sql.append(" CM_RECORD.CM_SUPPLIER, \n");
        sql.append(" CM_RECORD.BUSINESS_UNIT, \n");
        sql.append(" CM_RECORD.CM_STATUS \n");
        sql.append("FROM CM_RECORD \n");
        sql.append("    LEFT JOIN CM_TYPE_HIST ON (CM_RECORD.TYPE_REV = CM_TYPE_HIST.TYPE_REV) \n");
        sql.append("    AND (CM_RECORD.CM_TYPE = CM_TYPE_HIST.TYPE) \n");
        sql.append("    AND (CM_RECORD.BUSINESS_UNIT = CM_TYPE_HIST.BUSINESS_UNIT) \n");
        
        sql.append("WHERE CM_RECORD.BUSINESS_UNIT = :businessUnit ");
        if (!StringHelper.isNullorEmpty(req.getCmnumber())) {
            if (req.getCmnumber().contains("%")) {
                sql.append("AND CM_RECORD.CMNUMBER LIKE :cmnumber ");
            } else {
                sql.append("AND CM_RECORD.CMNUMBER = :cmnumber ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmSummary())) {
            if (req.getCmSummary().contains("%")) {
                sql.append("AND CM_RECORD.CM_SUMMARY LIKE :cmSummary ");
            } else {
                sql.append("AND CM_RECORD.CM_SUMMARY = :cmSummary ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmType())) {
            sql.append("AND CM_TYPE_HIST.TYPE = :cmType ");
        }
        if (!StringHelper.isNullorEmpty(req.getCmStyle())) {
            if (req.getCmStyle().contains("%")) {
                sql.append("AND CM_TYPE_HIST.CM_STYLE LIKE :cmStyle ");
            } else {
                sql.append("AND CM_TYPE_HIST.CM_STYLE = :cmStyle ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%")) {
                sql.append("AND CM_RECORD.CM_PN LIKE :partNumber ");
            } else {
                sql.append("AND CM_RECORD.CM_PN = :partNumber ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmSupplier())) {
            if (req.getCmSupplier().contains("%")) {
                sql.append("AND CM_RECORD.CM_SUPPLIER LIKE :cmSupplier ");
            } else {
                sql.append("AND CM_RECORD.CM_SUPPLIER = :cmSupplier ");
            }
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if (!StringHelper.isNullorEmpty(req.getCmnumber())) {
            query.setParameter("cmnumber", req.getCmnumber());
        }
        if (!StringHelper.isNullorEmpty(req.getCmSummary())) {
            query.setParameter("cmSummary", req.getCmSummary());
        }
        if (!StringHelper.isNullorEmpty(req.getCmType())) {
            query.setParameter("cmType", req.getCmType());
        }
        if (!StringHelper.isNullorEmpty(req.getCmStyle())) {
            query.setParameter("cmStyle", req.getCmStyle());
        }
        if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        if (!StringHelper.isNullorEmpty(req.getCmSupplier())) {
            query.setParameter("cmSupplier", req.getCmSupplier());
        }
            
        List<Object[]> queryResponse = query.list();

        for (Object item[] : queryResponse) {
            FindFormChangeManagementResponseDTO changeManagement = new FindFormChangeManagementResponseDTO();
            changeManagement.setCmnumber((String) item[0]);
            changeManagement.setCmSummary((String) item[1]);
            changeManagement.setCmType((String) item[2]);
            changeManagement.setCmStyle((String) item[3]);
            changeManagement.setPartNumber((String) item[4]);
            changeManagement.setCmSupplier((String) item[5]);
            changeManagement.setBusinessUnit((String) item[6]);
            changeManagement.setCmStatus((String) item[7]);
            response.add(changeManagement);
        }
        return response;
    }

    public void updateCmRecord(Session session, CmRecord cmRecord) {
        ZNextId zNextIdCm;
        if(cmRecord.getCmsn() == 0){
            zNextIdCm = getNext("CM_RECORD", cmRecord.getBusinessUnit(), "CMSN");
            cmRecord.setCmsn(zNextIdCm.getNextId());
            String cmnumber = cmRecord.getCmType() + getPaddedCmsn(cmRecord.getCmsn());
            cmRecord.setCmnumber(cmnumber);
        }
        CmRecordHist cmRecordHist = new CmRecordHist();
        copyProperties(cmRecord, cmRecordHist);
        session.saveOrUpdate(cmRecord);
        session.save(cmRecordHist);
    }

    private String getPaddedCmsn(long aCmsn) {
        String cmsn = String.valueOf(aCmsn);
        String paddedCmsn = "00000000".substring(cmsn.length()) + cmsn;
        return paddedCmsn;
    }
}
