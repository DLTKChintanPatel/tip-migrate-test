// LINT_TAG D581CD62B909B935B006666F5D743CE3DC90074E420335801D19B06E54815E0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QueryUserSavedResponseDTO extends BaseDTO {
    private List<QSavedQueryDTO> queries;
    List<LoginIdSecurityGroupDTO> securityGroupList;
    
    public QueryUserSavedResponseDTO() {}
    
    public QueryUserSavedResponseDTO(List<QSavedQuery> queryList) {
        queries = new ArrayList<>();
        for (QSavedQuery q : queryList) {
            QSavedQueryDTO newQ = new QSavedQueryDTO();
            newQ.setId(q.getId());
            newQ.setConditions(q.getConditions());
            newQ.setName(q.getName());
            newQ.setOwnerId(q.getOwnerId());
            newQ.setqDefault(q.getqDefault());
            newQ.setqType(q.getqType());
            newQ.setSavePublic(q.getSavePublic());
            newQ.setBusinessUnit(q.getBusinessUnit());
            newQ.setSupervisedLoginId(q.getSupervisedLoginId());
            newQ.setAdditionalProperties(q.getAdditionalProperties());
            queries.add(newQ);
        }
    }

    public List<QSavedQueryDTO> getQueries() {
        return queries;
    }

    public void setQueries(List<QSavedQueryDTO> queries) {
        this.queries = queries;
    }

    public List<LoginIdSecurityGroupDTO> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<LoginIdSecurityGroupDTO> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
}
