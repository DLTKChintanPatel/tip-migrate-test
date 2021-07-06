// LINT_TAG 3A54F5AC283BCF8C819A6E9BC495C085383EB8D0D3096870B042B15E717AD440
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

@Repository(value = "CharManagementDAO")
@Transactional
public class CharManagementDAO extends BaseDAO {

    public void saveOrUpdateCharManagement(GCharManagement charManagement) {
        Session session = sessionFactory.getCurrentSession();
        GCharManagementHist charManagementHist = new GCharManagementHist();
        copyProperties(charManagement, charManagementHist);
        session.saveOrUpdate(charManagement);
        session.save(charManagementHist);
    }

    public GCharManagement getCharManagementRecord(String drawingNo, String drawingRev, String partNumber,
                                                   String partRevision, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingNo", drawingNo));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingRev", drawingRev));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, GCharManagement.class, queryConditionList);
    }

    public List<GCharManagement> getCharManagementList(String drawingNo, String drawingRev, String partNumber, String rStatus,
                                                       String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        if(!StringHelper.isNullorEmpty(drawingNo)){
            if(drawingNo.contains("%") || drawingNo.contains("_")){
                queryConditionList.add(new QueryCondition(ConditionType.LIKE, "drawingNo", drawingNo));
            }else{
                queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingNo", drawingNo));
            }
        }
        if(!StringHelper.isNullorEmpty(drawingRev)){
            if(drawingRev.contains("%") || drawingRev.contains("_")){
                queryConditionList.add(new QueryCondition(ConditionType.LIKE, "drawingRev", drawingRev));
            }else{
                queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingRev", drawingRev));
            }
        }
        if(!StringHelper.isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                queryConditionList.add(new QueryCondition(ConditionType.LIKE, "partNumber", partNumber));
            }else{
                queryConditionList.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
            }
        }
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        return queryList(GCharManagement.class, queryConditionList, session);
    }
}

