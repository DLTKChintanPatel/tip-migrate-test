// LINT_TAG FD74CA21B6F0265107F1F94951859E62C1E940E72C65A07D3D0997DDBD7C87B1
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmType;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmTypeDAO")
@Transactional
public class CmTypeDAO extends BaseDAO {

    public List<CmType> getCmTypeList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmType.class, conditions);
    }
}
