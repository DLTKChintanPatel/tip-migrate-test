package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class ConditionalOpGroup implements java.io.Serializable {

    private String name;
    private String query;

    public ConditionalOpGroup() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

}
