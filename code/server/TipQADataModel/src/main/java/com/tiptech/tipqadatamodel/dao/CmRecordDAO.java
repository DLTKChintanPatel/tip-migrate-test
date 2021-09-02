// LINT_TAG A032822A4620033C422CA29B4737728252D23E93D8238064CA89C17A398BF188
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmRecordHist;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmRecordDAO")
@Transactional
public class CmRecordDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(CmRecordDAO.class);

    public CmRecord getCmRecordByCmsn(long cmsn, String businessUnit) {
        return getCmRecordByCmsn(sessionFactory.getCurrentSession(), cmsn, businessUnit);
    }
    public CmRecord getCmRecordByCmsn(Session session, long cmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, CmRecord.class, conditions);
    }

    public Boolean saveOrUpdate(Session session, CmRecord cmRecord) {
        List<Object> objectsToBeSaved = new ArrayList<>();
        objectsToBeSaved.add(cmRecord);
        CmRecordHist cmRecordHist = new CmRecordHist();
        PropertyHelper.copyProperties(cmRecord, cmRecordHist);
        objectsToBeSaved.add(cmRecordHist);
        return session == null ? saveOrUpdateObjects(objectsToBeSaved): saveOrUpdateObjects(session, objectsToBeSaved);
    }

    public List<CmListResultDTO> getCmList(List<String> suppliers, String customer, String businessUnit,
                                             List<String> buList, List<String> cmTypes, QueryOptionsDTO qOptions,
                                             int limit, boolean showDetail) {
        return getCmList(null, suppliers, customer, businessUnit, buList, cmTypes, qOptions, limit, 0,
                null, showDetail);
    }

    public List<CmListResultDTO> getCmList(Session session, List<String> suppliers, String customer, String businessUnit,
                                             List<String> buList, List<String> cmTypes, QueryOptionsDTO qOptions, int limit,
                                             long cmsn, List<Long> cmsnList, boolean showDetail) {
        List<CmListResultDTO> response = new ArrayList<>();
        return response;
    }
}
