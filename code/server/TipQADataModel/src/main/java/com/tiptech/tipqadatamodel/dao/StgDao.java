// LINT_TAG ABB57B82280090AB12728138ECD5AB926CEDEFAABDBDFCFA5C9CA8EA5AE1B1AB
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
