// LINT_TAG 995503CC0888872DF1BC21F9415ADAD720306EDD7138AD40EB612C39FB0D4F47
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;
import com.tiptech.tipqadatamodel.dto.EndUsePartModelLoginRelationDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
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
                .append("AND R_STATUS = :RStatus ");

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
                    .append(" AND G_MODEL_TO_LOGINID_REL.LOGINID = :loginid) > 0 ");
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
        return response;
    }

    public List<GModelNumber> getModelNumberByModelNumberList(List<String> businessUnitList,
                                                    String modelNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        List<GModelNumber> response =  queryList(GModelNumber.class, conditions);
        return response;
    }

    public Boolean saveOrUpdateModelNumberRecord(GModelNumber record, boolean isNew) {
        if (isNew) {
            record.setGModelNumberPk(0);
        }
        return saveOrUpdate(record);
    }

    public Boolean saveOrUpdateGModelNumToLoginRelation(GModelToLoginidRel record, boolean isNew) {
        if (isNew) {
            record.setGModelToLoginidRelPk(0);
        }
        return saveOrUpdate(record);
    }

    public GModelToLoginidRel getGModelToLoginRel(long GModelToLoginidRelPk){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "GModelToLoginidRelPk", GModelToLoginidRelPk));
        return querySingle(session, GModelToLoginidRel.class, conditions);
    }

    public List<GModelToLoginidRel> getGModelToLoginRelationListByModelNumbersAndLoginId(List<String> modelNumbers, String loginId, String businessUnit){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "modelNumber", modelNumbers));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GModelToLoginidRel.class, conditions);
    }

    public GModelToLoginidRel getGModelToLoginRelByModelNumberAndLoginId(String modelNumber, String loginId, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GModelToLoginidRel.class, conditions);
    }

    public List<GModelToLoginidRel> getGModelToLoginIdRelationsByModelNumber(String modelNumber, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "modelNumber", modelNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GModelToLoginidRel.class, conditions, session);
    }

    public EndUsePartModelLoginRelationDTO getGModelToLoginIdRelation(
            String modelNumber,
            String loginId,
            List<String> businessUnitList) throws Exception {
        EndUsePartModelLoginRelationDTO modelToLoginidRelDto = new EndUsePartModelLoginRelationDTO();
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GModelToLoginidRel.MODEL_NUMBER modelNumber, ");
            nativeQueryStr.append(" Acids.LOGINID loginId, Acids.FIRSTNAME firstName, ");
            nativeQueryStr.append(" Acids.LASTNAME lastName, Acids.PHONE phoneNumber, ");
            nativeQueryStr.append(" AcidsBum.DEPT_NUM departmentNumber, AcidsBum.PERSONNEL_TITLE title, ");
            nativeQueryStr.append(" GModelToLoginidRel.BUSINESS_UNIT businessUnit, ");
            nativeQueryStr.append(" GModelToLoginidRel.G_MODEL_TO_LOGINID_REL_PK GModelToLoginIdRelPk, ");
            nativeQueryStr.append(" GModelToLoginidRel.EMAIL_RECIPIENT emailRecipient ");
            nativeQueryStr.append(" FROM ");
            nativeQueryStr.append(" AC_IDS Acids, G_MODEL_TO_LOGINID_REL GModelToLoginidRel, AC_IDS_BUM AcidsBum ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GModelToLoginidRel.MODEL_NUMBER like (:modelNumber) ");
            nativeQueryStr.append(" AND GModelToLoginidRel.LOGINID like (:loginId) ");
            nativeQueryStr.append(" AND GModelToLoginidRel.LOGINID = Acids.LOGINID ");
            nativeQueryStr.append(" AND GModelToLoginidRel.BUSINESS_UNIT IN (:buList) ");
            nativeQueryStr.append(" AND AcidsBum.LOGINID = Acids.LOGINID ");
            nativeQueryStr.append(" AND AcidsBum.BUSINESS_UNIT = GModelToLoginidRel.BUSINESS_UNIT ");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery gModelToLoginRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            gModelToLoginRelQuery.setParameter("modelNumber", modelNumber);
            gModelToLoginRelQuery.setParameter("loginId", loginId);
            gModelToLoginRelQuery.setParameterList("buList", businessUnitList);
            Object[] queryResult = (Object[])gModelToLoginRelQuery.uniqueResult();
            if (queryResult != null) {
                modelToLoginidRelDto.setModelNumber((String) queryResult[0]);
                modelToLoginidRelDto.setLoginId((String) queryResult[1]);
                modelToLoginidRelDto.setFirstName((String) queryResult[2]);
                modelToLoginidRelDto.setLastName((String) queryResult[3]);
                modelToLoginidRelDto.setPhoneNumber((String) queryResult[4]);
                modelToLoginidRelDto.setDepartmentNumber((String) queryResult[5]);
                modelToLoginidRelDto.setTitle((String) queryResult[6]);
                modelToLoginidRelDto.setBusinessUnit((String) queryResult[7]);
                modelToLoginidRelDto.setGModelToLoginidRelPk(((BigDecimal) queryResult[8]).longValue());
                modelToLoginidRelDto.setEmailRecipient(((String) queryResult[9]));
            }
        } catch (Exception ex) {
            throw ex;
        }
        return modelToLoginidRelDto;
    }

    public List<EndUsePartModelLoginRelationDTO> getGModelToLoginIdRelationList(
            String modelNumber,
            List<String> businessUnitList) throws Exception {
        List<EndUsePartModelLoginRelationDTO> modelToLoginidRelDtoList = new ArrayList<>();
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GModelToLoginidRel.MODEL_NUMBER modelNumber, ");
            nativeQueryStr.append(" Acids.LOGINID loginId, Acids.FIRSTNAME firstName, ");
            nativeQueryStr.append(" Acids.LASTNAME lastName, Acids.PHONE phoneNumber, ");
            nativeQueryStr.append(" AcidsBum.DEPT_NUM departmentNumber, AcidsBum.PERSONNEL_TITLE title, ");
            nativeQueryStr.append(" GModelToLoginidRel.BUSINESS_UNIT businessUnit, ");
            nativeQueryStr.append(" GModelToLoginidRel.G_MODEL_TO_LOGINID_REL_PK GModelToLoginIdRelPk, ");
            nativeQueryStr.append(" GModelToLoginidRel.EMAIL_RECIPIENT emailRecipient ");
            nativeQueryStr.append(" FROM ");
            nativeQueryStr.append(" AC_IDS Acids, G_MODEL_TO_LOGINID_REL GModelToLoginidRel, AC_IDS_BUM AcidsBum ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GModelToLoginidRel.MODEL_NUMBER like (:modelNumber) ");
            nativeQueryStr.append(" AND GModelToLoginidRel.LOGINID = Acids.LOGINID ");
            nativeQueryStr.append(" AND GModelToLoginidRel.BUSINESS_UNIT IN (:buList) ");
            nativeQueryStr.append(" AND AcidsBum.LOGINID = Acids.LOGINID ");
            nativeQueryStr.append(" AND AcidsBum.BUSINESS_UNIT = GModelToLoginidRel.BUSINESS_UNIT ");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery gModelToLoginRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            gModelToLoginRelQuery.setParameter("modelNumber", modelNumber);
            gModelToLoginRelQuery.setParameterList("buList", businessUnitList);
            List<Object[]> queryResultList = gModelToLoginRelQuery.getResultList();
            if (queryResultList != null && queryResultList.size() > 0) {
                for(Object[] queryResult : queryResultList) {
                    EndUsePartModelLoginRelationDTO modelToLoginidRelDto = new EndUsePartModelLoginRelationDTO();
                    modelToLoginidRelDto.setModelNumber((String) queryResult[0]);
                    modelToLoginidRelDto.setLoginId((String) queryResult[1]);
                    modelToLoginidRelDto.setFirstName((String) queryResult[2]);
                    modelToLoginidRelDto.setLastName((String) queryResult[3]);
                    modelToLoginidRelDto.setPhoneNumber((String) queryResult[4]);
                    modelToLoginidRelDto.setDepartmentNumber((String) queryResult[5]);
                    modelToLoginidRelDto.setTitle((String) queryResult[6]);
                    modelToLoginidRelDto.setBusinessUnit((String) queryResult[7]);
                    modelToLoginidRelDto.setGModelToLoginidRelPk(((BigDecimal) queryResult[8]).longValue());
                    modelToLoginidRelDto.setEmailRecipient(((String) queryResult[9]));
                    modelToLoginidRelDtoList.add(modelToLoginidRelDto);
                }
            }
        } catch (Exception ex) {
            throw ex;
        }
        return modelToLoginidRelDtoList;
    }
}
