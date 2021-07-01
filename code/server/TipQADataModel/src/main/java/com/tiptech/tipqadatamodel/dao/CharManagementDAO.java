// LINT_TAG 3DC83A67C5D93147ECEE952C9B99B967AA9B39B7605F401DBEF16CE11D1AC50
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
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
        GCharManagement response = querySingle(session, GCharManagement.class, queryConditionList);
        if(response != null) {
            session.detach(response);
        }
        return response;
    }
}

