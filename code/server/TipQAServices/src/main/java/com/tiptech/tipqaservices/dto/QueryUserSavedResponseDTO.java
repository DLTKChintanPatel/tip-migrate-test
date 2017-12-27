/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QueryUserSavedResponseDTO extends BaseDTO {
    private List<QSavedQuery> queries;
    
    public QueryUserSavedResponseDTO() {}
    
    public QueryUserSavedResponseDTO(List<QSavedQuery> queries) {
        this.queries = queries;
    }

    public List<QSavedQuery> getQueries() {
        return queries;
    }

    public void setQueries(List<QSavedQuery> queries) {
        this.queries = queries;
    }
    
}
