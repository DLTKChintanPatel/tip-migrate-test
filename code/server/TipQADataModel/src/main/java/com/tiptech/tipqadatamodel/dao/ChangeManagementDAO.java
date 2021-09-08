// LINT_TAG AE6C2A8668DB3D72890F3B9F6F6D0B8024D2A2FD9A9C5770B0EE092F6E056784

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "ChangeManagementDAO")
@Transactional
public class ChangeManagementDAO extends BaseDAO {
    public List<FindFormChangeManagementResponseDTO> getChangeManagementList(FindFormChangeManagementRequestDTO req) {
        List<FindFormChangeManagementResponseDTO> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_RECORD.CMNUMBER, \n");
        sql.append(" CM_RECORD.CM_SUMMARY, \n");
        sql.append(" CM_TYPE.TYPE, \n");
        sql.append(" CM_TYPE.CM_STYLE, \n");
        sql.append(" CM_RECORD.MFG_PART_NUMBER, \n");
        sql.append(" CM_RECORD.CM_SUPPLIER, \n");
        sql.append(" CM_RECORD.BUSINESS_UNIT \n");
        sql.append("FROM CM_RECORD \n");
        sql.append("    LEFT JOIN CM_TYPE ON (CM_RECORD.CM_TYPE = CM_TYPE.TYPE) \n");
        sql.append("    AND (CM_RECORD.BUSINESS_UNIT = CM_TYPE.BUSINESS_UNIT) \n");
        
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
            sql.append("AND CM_TYPE.TYPE = :cmType ");
        }
        if (!StringHelper.isNullorEmpty(req.getCmStyle())) {
            if (req.getCmStyle().contains("%")) {
                sql.append("AND CM_TYPE.CM_STYLE LIKE :cmStyle ");
            } else {
                sql.append("AND CM_TYPE.CM_STYLE = :cmStyle ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getMfgPartNumber())) {
            if (req.getMfgPartNumber().contains("%")) {
                sql.append("AND CM_RECORD.MFG_PART_NUMBER LIKE :partNumber ");
            } else {
                sql.append("AND CM_RECORD.MFG_PART_NUMBER = :partNumber ");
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
        if (!StringHelper.isNullorEmpty(req.getMfgPartNumber())) {
            query.setParameter("partNumber", req.getMfgPartNumber());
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
            changeManagement.setMfgPartNumber((String) item[4]);
            changeManagement.setCmSupplier((String) item[5]);
            changeManagement.setBusinessUnit((String) item[6]);
            response.add(changeManagement);
        }
        return response;
    }
}
