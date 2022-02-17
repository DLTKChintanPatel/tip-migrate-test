// LINT_TAG 80A4516F803894C09D41EAEEACD57BF601BEE993ED63BED7D27ADD5576883A2C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.dto.GCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import org.hibernate.Session;

import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GCategoryDAO")
@Transactional
public class GCategoryDAO extends BaseDAO {

    public List<GCategory> getGCategoryList(GCategoryListRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(request.getCategory())) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "category", request.getCategory()));
        }
        if (!StringHelper.isNullorEmpty(request.getCategoryDesc())) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "categoryDesc", request.getCategoryDesc()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToCa())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", request.getAppliesToCa()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToApq())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToApq", request.getAppliesToApq()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToFme())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToFme", request.getAppliesToFme()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToRsk())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRsk", request.getAppliesToRsk()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToCm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCm", request.getAppliesToCm()));
        }
        if (!StringHelper.isNullorEmpty(request.getAppliesToSfe())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSfe", request.getAppliesToSfe()));
        }
        if (!StringHelper.isNullorEmpty(request.getRStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getRStatus()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GCategory.class, conditions);
    }

    public GCategory getGCategoryByCategory(String category, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "category", category));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(GCategory.class, conditions);
    }

    public List<GCategory> getCaCategories (List<String> businessUnitList, String caType, String useCaToCategory){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT G_CATEGORY.G_CATEGORY_PK, \n");
        sql.append("    G_CATEGORY.CATEGORY, \n");
        sql.append("    G_CATEGORY.CATEGORY_DESC, \n");
        sql.append("    G_CATEGORY.R_STATUS, \n");
        sql.append("    G_CATEGORY.BUSINESS_UNIT, \n");
        sql.append("    G_CATEGORY.REVISED_BY, \n");
        sql.append("    G_CATEGORY.DATE_REVISED, \n");
        sql.append("    G_CATEGORY.APPLIES_TO_CA , \n");
        sql.append("    G_CATEGORY.APPLIES_TO_APQ, \n");
        sql.append("    G_CATEGORY.APPLIES_TO_FME, \n");
        sql.append("    G_CATEGORY.APPLIES_TO_RSK, \n");
        sql.append("    G_CATEGORY.APPLIES_TO_CM, \n");
        sql.append("    G_CATEGORY.APPLIES_TO_SFE \n");
        sql.append("    FROM G_CATEGORY \n");
        if(useCaToCategory.equalsIgnoreCase("T")){
            sql.append("    LEFT JOIN CA_TYPE_CATEGORY_CD_REL\n");
            sql.append("    ON G_CATEGORY.CATEGORY = CA_TYPE_CATEGORY_CD_REL.CA_CATEGORY\n");
            sql.append("    AND G_CATEGORY.BUSINESS_UNIT = CA_TYPE_CATEGORY_CD_REL.BUSINESS_UNIT\n");
            sql.append("    WHERE CA_TYPE_CATEGORY_CD_REL.CA_TYPE = :caType\n");
            sql.append("    AND G_CATEGORY.BUSINESS_UNIT IN (:businessUnitList)\n");
            sql.append("    AND G_CATEGORY.R_STATUS = 'A'\n");
            sql.append("    AND G_CATEGORY.APPLIES_TO_CA = 'T'\n");
        }
        else {
            sql.append("    WHERE G_CATEGORY.BUSINESS_UNIT IN (:businessUnitList)\n");
            sql.append("    AND G_CATEGORY.R_STATUS = 'A'\n");
            sql.append("    AND G_CATEGORY.APPLIES_TO_CA = 'T'\n");
        }
        sql.append("        ORDER BY G_CATEGORY.CATEGORY\n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(useCaToCategory.equalsIgnoreCase("T")) {
            query.setParameter("caType", caType);
        }
        query.setParameter("businessUnitList", businessUnitList);

        query.addEntity(GCategory.class);
        List<GCategory> response = query.list();

        return response;
    }

    public List<GCategory> getGCategoryList(List<String> categoryCodesList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "category", categoryCodesList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GCategory.class, conditions);
    }

}
