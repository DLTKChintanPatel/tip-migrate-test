// LINT_TAG BA6DB2052298AD25797FF8C3575305AD6226059726D6E9642558FE033391C705
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GModelNumberDAO")
@Transactional
public class GModelNumberDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GModelNumber> getModelNumberList(List<String> businessUnitList,
                                                 String modelNumber,
                                                 String modelDesc,
                                                 String loginid,
                                                 String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT * FROM G_MODEL_NUMBER ")
                .append("WHERE BUSINESS_UNIT IN (:businessUnitList) ")
                .append("AND R_STATUS = RStatus ");

        if (!StringHelper.isNullorEmpty(modelNumber)) {
            if (modelNumber.contains("%") || modelNumber.contains("_")) {
                sb.append("AND MODEL_NUMBER LIKE :modelNumber ");
            } else {
                sb.append("AND MODEL_NUMBER = :modelNumber ");
            }
        }
        if (!StringHelper.isNullorEmpty(modelDesc)) {
            if (modelDesc.contains("%") || modelDesc.contains("_")) {
                sb.append("AND MODEL_DESC LIKE :modelDesc ");
            } else {
                sb.append("AND MODEL_DESC = :modelDesc ");
            }
        }
        if (!StringHelper.isNullorEmpty(loginid)) {
            sb.append(" AND (SELECT COUNT(*) FROM G_MODEL_TO_LOGINID_REL WHERE ")
                    .append(" G_MODEL_NUMBER.MODEL_NUMBER = G_MODEL_TO_LOGINID_REL.MODEL_NUMBER ")
                    .append(" AND G_MODEL_NUMBER.BUSINESS_UNIT = G_MODEL_TO_LOGINID_REL.BUSINESS_UNIT ")
                    .append(" AND G_MODEL_NUMBER.LOGINID = :loginid) > 0 ");
        }

        NativeQuery query = session.createNativeQuery(sb.toString(), GModelNumber.class);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("RStatus", RStatus);

        if (!StringHelper.isNullorEmpty(modelNumber)) {
            query.setParameter("modelNumber", modelNumber);
        }

        if (!StringHelper.isNullorEmpty(modelDesc)) {
            query.setParameter("modelDesc", modelDesc);
        }

        if (!StringHelper.isNullorEmpty(loginid)) {
            query.setParameter("loginid", loginid);
        }
        return query.list();
    }

    public GModelNumber getModelNumberByModelNumber(List<String> businessUnitList,
                                                    String modelNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        GModelNumber response =  querySingle(session, GModelNumber.class, conditions);
        session.detach(response);
        return response;
    }

    public Boolean saveOrUpdateModelNumberRecord(GModelNumber record, boolean isNew) {
        if (isNew) {
            record.setGModelNumberPk(0);
        }
        return saveOrUpdate(record);
    }
}
