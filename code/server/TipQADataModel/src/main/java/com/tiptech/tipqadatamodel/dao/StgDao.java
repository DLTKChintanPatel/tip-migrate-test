// LINT_TAG 4622197755DF2055A8C95E20486385BFB0E8EC84E5BA9429053098701F65A591
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Identifiable;

import java.util.List;

/**
 * @author touhid
 */
public interface StgDao<S, G extends Identifiable> {
    G getById(long id, String businessUnit);

    List<S> getList(String businessUnit);

    void save(G b) throws Exception;

    void create(S e) throws Exception;

    void update(S e) throws Exception;
}
